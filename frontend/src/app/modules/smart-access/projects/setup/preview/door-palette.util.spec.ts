import { describe, expect, it } from 'vitest';
import { contrast, doorPalette } from './door-palette.util';

describe('doorPalette', () => {
    it('keeps the text readable on any brand color', () => {
        for (const color of ['#2642ff', '#ffd23f', '#000', '#7a7a7a', '#ffffff', 'blue', '', null]) {
            const palette = doorPalette(color);

            expect(contrast(palette['--on'], palette['--field'])).toBeGreaterThanOrEqual(4.5);
            expect(palette['--deep']).not.toBe(palette['--field']);
        }
    });

    it('uses the brand color unless the white door would disappear on it', () => {
        expect(doorPalette('#FFD23F')['--field']).toBe('#ffd23f');
        expect(doorPalette('#ffffff')['--field']).toBe('#2642ff');
    });
});
