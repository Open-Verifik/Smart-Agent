import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (path: string): string => readFileSync(resolve(process.cwd(), 'src/app/modules/home', path), 'utf8');

/** Production shows the previous Home, so what Home says for the season has to be on both. */
describe('New Year greeting on Home', () => {
    it.each(['home.component.html', 'previous/home-previous.component.html'])('is on %s', (path) => {
        expect(read(path)).toMatch(/@if \(seasonalTheme\.isNewYear\(\)\) \{\s*<verifik-new-year-greeting \/>/);
    });

    it('takes the place of the December badge', () => {
        expect(read('previous/home-previous.component.html')).toMatch(
            /<verifik-new-year-greeting \/>\s*\} @else if \(seasonalTheme\.isHolidaySeason\(\)\) \{\s*<div class="home-holiday-chip/
        );
    });

    it('ends the snow and its button', () => {
        const home = read('previous/home-previous.component.html');

        expect(home).toMatch(/@if \(!seasonalTheme\.isNewYear\(\)\) \{\s*<verifik-snowfall/);
        expect(home).toMatch(
            /@if \(seasonalTheme\.isHolidaySeason\(\) && !seasonalTheme\.isNewYear\(\)\) \{\s*<button\s+type="button"\s+class="home-snow-toggle"/
        );
    });
});
