import { describe, expect, it } from 'vitest';

import { doorLook } from './door-look.util';

describe('doorLook', () => {
    const own = { app: 'Aurora', backgroundStyle: 'frost', color: '#112233', logo: 'logo.png' };

    it("dresses Verifik's own sign-in as Verifik, in production and in sandbox", () => {
        for (const id of ['6332941ccde4f719d9c00f9e', '6266193db77ccc8111730c90']) {
            expect(doorLook(id, own)).toMatchObject({ app: 'Verifik', backgroundStyle: 'silk', logo: '' });
        }
    });

    it('leaves every other project, and a new one, with its own design', () => {
        expect(doorLook('6b33e25ba38b6a6145407f8a', own)).toBe(own);
        expect(doorLook('new', own)).toBe(own);
        expect(doorLook(null, own)).toBe(own);
    });
});
