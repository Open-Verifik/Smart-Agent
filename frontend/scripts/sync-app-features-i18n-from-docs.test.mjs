import { describe, expect, it } from 'vitest';
import { matchesOnlyFilter } from './sync-app-features-i18n-from-docs.mjs';

describe('matchesOnlyFilter', () => {
    it('matches a case-insensitive literal substring', () => {
        expect(matchesOnlyFilter('docs/co/runt.mdx', '')).toBe(true);
        expect(matchesOnlyFilter('docs/co/runt.mdx', 'co/runt')).toBe(true);
        expect(matchesOnlyFilter('docs/co/RUNT.mdx', 'runt')).toBe(true);
        expect(matchesOnlyFilter('docs/co/runt.mdx', 'co/xunt')).toBe(false);
    });

    it('does not treat regex metacharacters as wildcards', () => {
        expect(matchesOnlyFilter('docs/abc.mdx', 'a.c')).toBe(false);
        expect(matchesOnlyFilter('docs/a.c.mdx', 'a.c')).toBe(true);
        expect(matchesOnlyFilter('docs/colombia.mdx', 'co.*')).toBe(false);
    });
});
