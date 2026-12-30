import { describe, expect, it } from 'vitest';

import en from '../../../../public/i18n/en.json';
import es from '../../../../public/i18n/es.json';
import fr from '../../../../public/i18n/fr.json';
import ja from '../../../../public/i18n/ja.json';
import ko from '../../../../public/i18n/ko.json';
import pt from '../../../../public/i18n/pt.json';
import zh from '../../../../public/i18n/zh.json';
import { doorPalette } from '../../modules/smart-access/projects/setup/preview/door-palette.util';
import { v4Palette } from '../../modules/smart-enroll/projects/setup/preview/preview-v4/v4-palette';
import { BACKDROPS, backdropOf, backdropPalette, backdropTones } from './backdrop';
import { contrastRatio } from './hex';

const COLORS = ['#2642ff', '#ffd23f', '#16a34a', '#e11d48', '#000000', '#7a7a7a'];

describe('Page backgrounds', () => {
    it('reads anything it does not know as the plain color', () => {
        for (const saved of [undefined, null, '', 'glow', 'Silk']) expect(backdropOf(saved)).toBe('solid');
        expect(BACKDROPS.map((id) => backdropOf(id))).toEqual([...BACKDROPS]);
    });

    it('changes nothing on a page with the plain color', () => {
        expect(backdropPalette('solid', doorPalette('#2642ff'))).toEqual({});
    });

    it.each(COLORS)('keeps the text readable on every tone of %s', (color) => {
        for (const palette of [doorPalette(color), v4Palette(color, '#ffffff')]) {
            for (const id of BACKDROPS.filter((backdrop) => backdrop === 'crystal' || backdrop === 'silk')) {
                const text = backdropPalette(id, palette)['--on'];

                for (const tone of backdropTones(id, palette['--field'])) expect(contrastRatio(text, tone)).toBeGreaterThanOrEqual(4.5);
            }
        }
    });

    it('keeps the button the color the project chose', () => {
        const palette = v4Palette('#e11d48', '#ffffff');

        for (const id of BACKDROPS.slice(1)) expect(backdropPalette(id, palette)['--button']).toBe('#e11d48');
    });

    it('has a name and a detail for each one in every language', () => {
        for (const file of [en, es, fr, ja, ko, pt, zh]) {
            const words = (file as unknown as { backgroundStyle: Record<string, string> }).backgroundStyle;

            for (const key of ['title', 'subtitle', ...BACKDROPS.flatMap((id) => [id, `${id}_detail`])]) expect(words[key]).toBeTruthy();
        }
    });
});
