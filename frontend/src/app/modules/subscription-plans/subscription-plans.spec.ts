import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const HTML_PATH = path.resolve(__dirname, 'subscription-plans.component.html');
const SCSS_PATH = path.resolve(__dirname, 'subscription-plans.component.scss');
const TS_PATH = path.resolve(__dirname, 'subscription-plans.component.ts');

describe('SubscriptionPlansComponent dark-mode contrast & volume calculator checks (#1210)', () => {
    it('suppresses native browser number spinners and sets color-scheme: dark in dark mode', () => {
        const scss = fs.readFileSync(SCSS_PATH, 'utf8');
        const html = fs.readFileSync(HTML_PATH, 'utf8');

        expect(scss).toContain('color-scheme: dark');
        expect(scss).toContain('.estimator-number-input');
        expect(scss).toContain('::-webkit-inner-spin-button');
        expect(scss).toContain('-webkit-appearance: none');
        expect(scss).toContain('appearance: textfield');

        expect(html).toContain('estimator-number-input');
        expect(html).toContain('stepRequests(-1)');
        expect(html).toContain('stepRequests(1)');
        expect(html).toContain('stepBudget(-1)');
        expect(html).toContain('stepBudget(1)');
    });

    it('maintains crisp dark-mode contrast on suffix, slider ticks, track, and reset link', () => {
        const html = fs.readFileSync(HTML_PATH, 'utf8');
        const scss = fs.readFileSync(SCSS_PATH, 'utf8');
        const ts = fs.readFileSync(TS_PATH, 'utf8');

        expect(html).toContain('dark:text-zinc-300');
        expect(html).toContain('dark:text-indigo-200');
        expect(html).toContain('dark:border-zinc-700');
        expect(html).not.toContain('dark:text-zinc-500');
        expect(html).not.toContain('dark:placeholder:text-zinc-500');

        expect(scss).toContain('--slider-track-color: #52525b');
        expect(ts).toContain('stepRequests(delta: number)');
        expect(ts).toContain('stepBudget(delta: number)');
    });

    it('respects Zero-Yellow Alert and avoids forbidden utility classes or @apply shadow-xs', () => {
        const html = fs.readFileSync(HTML_PATH, 'utf8');
        const scss = fs.readFileSync(SCSS_PATH, 'utf8');

        for (const forbidden of ['bg-amber-', 'bg-yellow-', 'bg-purple-']) {
            expect(html).not.toContain(forbidden);
            expect(scss).not.toContain(forbidden);
        }
        expect(scss).not.toContain('@apply shadow-xs');
    });
});
