import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Logger } from '.';

describe('Logger', () => {
    const originalLog = console.log;
    const originalWarn = console.warn;
    const originalError = console.error;

    beforeEach(() => {
        console.log = vi.fn();
        console.warn = vi.fn();
        console.error = vi.fn();
    });

    afterEach(() => {
        console.log = originalLog;
        console.warn = originalWarn;
        console.error = originalError;
    });

    it('writes info logs with JSON payload', () => {
        const logger = new Logger();

        logger.info('hello', { a: 1 });
        expect(console.log).toHaveBeenCalledTimes(1);
        const payload = vi.mocked(console.log).mock.calls[0][0];
        const obj = JSON.parse(payload);

        expect(obj).toMatchObject({ level: 'info', message: 'hello' });
        expect(obj.meta).toBeDefined();
    });

    it('flattens the first meta object but not a function or primitive', () => {
        const logger = new Logger();

        logger.info('obj', { userId: 'u1', level: 'ignored' });
        logger.info(
            'fn',
            Object.assign(() => {}, { userId: 'u2' })
        );
        logger.info('str', 'text');

        const [obj, fn, str] = vi.mocked(console.log).mock.calls.map(([line]) => JSON.parse(line));

        expect(obj).toMatchObject({ level: 'info', userId: 'u1' });
        expect(fn).not.toHaveProperty('userId');
        expect(str).not.toHaveProperty('0');
    });

    it('writes warn and error logs', () => {
        const logger = new Logger();

        logger.warn('be careful');
        logger.error('boom', { reason: 'x' });
        expect(console.warn).toHaveBeenCalledTimes(1);
        expect(console.error).toHaveBeenCalledTimes(1);
    });
    it('keeps the name, message and stack of Error values, top level and nested', () => {
        const logger = new Logger();
        const cause = new Error('socket closed');

        logger.error('request failed', new TypeError('bad input', { cause }), { userId: 'u1', error: cause });
        const obj = JSON.parse(vi.mocked(console.error).mock.calls[0][0]);

        expect(obj.meta[0]).toMatchObject({
            name: 'TypeError',
            message: 'bad input',
            stack: expect.stringContaining('TypeError: bad input'),
            cause: { name: 'Error', message: 'socket closed' },
        });
        expect(obj.meta[1].error).toMatchObject({ name: 'Error', message: 'socket closed' });
    });
});
