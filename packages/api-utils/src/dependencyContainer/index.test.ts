import { beforeEach, describe, expect, it } from 'vitest';

import { DependencyContainer } from '.';

class Foo {
    constructor(public readonly n: number) {}
}

interface Deps extends Record<string, unknown> {
    foo: Foo;
}

describe('DependencyContainer', () => {
    beforeEach(() => {
        // reset the private singleton between tests
        DependencyContainer['instance'] = undefined;
    });

    it('registers and resolves singletons', () => {
        const di = DependencyContainer.getInstance<Deps>();

        di.registerSingleton('foo', Foo);

        const foo1 = di.resolve('foo', 1);
        const foo2 = di.resolve('foo', 2);

        expect(foo1).toBeInstanceOf(Foo);
        expect(foo1.n).toBe(1);
        expect(foo2).toBe(foo1);
    });

    it('keeps constructors and instances as plain objects keyed by token (consumers reset them in tests)', () => {
        const di = DependencyContainer.getInstance<Deps>();

        di.registerSingleton('foo', Foo);
        di.resolve('foo', 1);

        expect(Object.keys(di['constructors'])).toEqual(['foo']);
        expect('foo' in di['instances']).toBe(true);

        di['instances'] = {};
        di['constructors'] = {};

        expect(() => di.resolve('foo')).toThrow(/not registered/);
    });

    it('throws when resolving unregistered token', () => {
        const di = DependencyContainer.getInstance<Deps>();

        expect(() => di.resolve('foo')).toThrow(/not registered/);
    });

    it('prevents double registration', () => {
        const di = DependencyContainer.getInstance<Deps>();

        di.registerSingleton('foo', Foo);
        expect(() => di.registerSingleton('foo', Foo)).toThrow(/already registered/);
    });
    it('registers a factory that runs once, on first resolve', () => {
        const di = DependencyContainer.getInstance<Deps>();
        let calls = 0;

        di.registerFactory('foo', () => {
            calls += 1;

            return new Foo(7);
        });

        expect(calls).toBe(0);
        expect(di.resolve('foo').n).toBe(7);
        expect(di.resolve('foo')).toBe(di.resolve('foo'));
        expect(calls).toBe(1);
        expect(() => di.registerFactory('foo', () => new Foo(8))).toThrow(/already registered/);
    });
});
