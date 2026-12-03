import { describe, expect, it } from 'vitest';

import { cn } from '.';

describe('cn', () => {
    it('drops falsy values and lets later tailwind classes win', () => {
        expect(cn('p-2 text-sm', false, undefined, { hidden: false, block: true }, 'p-4')).toBe('text-sm block p-4');
    });
});
