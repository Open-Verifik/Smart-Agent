import { describe, expect, it } from 'vitest';

import { contrastRatio } from '../preview-v4/v4-palette';
import { VERIFY_STYLE_COLOR_DEFAULTS, VerifyStyleId } from './verify-style';
import { scenePalette, verifyBackgroundOf } from './verify-scene';

const LOOKS: VerifyStyleId[] = ['a', 'b', 'c', 'd', 'e', 'f'];

describe('the background beside the steps', () => {
    it('always has one, also for a project that never chose', () => {
        expect(verifyBackgroundOf(null, false)).toBe('scene');
        expect(verifyBackgroundOf('solid', false)).toBe('scene');
        expect(verifyBackgroundOf('something-new', false)).toBe('scene');
    });

    it('keeps the picture a project already has', () => {
        expect(verifyBackgroundOf('solid', true)).toBe('picture');
        expect(verifyBackgroundOf('picture', true)).toBe('picture');
        expect(verifyBackgroundOf('picture', false)).toBe('scene');
    });

    it('draws what the project chose, with or without a picture', () => {
        for (const choice of ['scene', 'plain', 'frost', 'night', 'crystal', 'aurora', 'silk']) {
            expect(verifyBackgroundOf(choice, false)).toBe(choice as any);
            expect(verifyBackgroundOf(choice, true)).toBe(choice as any);
        }
    });

    it("uses the look's own colors until the project has another button color", () => {
        expect(scenePalette('scene', 'a')['--sc-stage']).toBe('#163300');
        expect(scenePalette('scene', 'a', VERIFY_STYLE_COLOR_DEFAULTS.a.buttonColor)['--sc-stage']).toBe('#163300');
        expect(scenePalette('scene', 'a', '#111111')['--sc-stage']).toBe('#163300');
        expect(scenePalette('scene', 'a', '#2642ff')['--sc-stage']).not.toBe('#163300');
    });

    it('can be read in every look and color', () => {
        for (const look of LOOKS) {
            for (const color of ['', '#2642ff', '#e0246e', '#0d9488', '#ffd23f', '#7c3aed', '#dc2626', '#000000', '#ffffff']) {
                const scene = scenePalette('scene', look, color);
                const plain = scenePalette('plain', look, color);

                expect(contrastRatio(scene['--sc-on'], scene['--sc-stage']) ?? 0, `${look} ${color}`).toBeGreaterThanOrEqual(4.5);
                expect(contrastRatio(scene['--sc-on-hot'], scene['--sc-hot']) ?? 0, `${look} ${color} badge`).toBeGreaterThanOrEqual(4.5);
                expect(contrastRatio(plain['--sc-on'], plain['--sc-stage']) ?? 0, `plain ${color}`).toBeGreaterThanOrEqual(4.5);
            }
        }
    });
});
