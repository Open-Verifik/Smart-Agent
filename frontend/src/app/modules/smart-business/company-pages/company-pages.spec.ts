import '@angular/compiler';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { backgroundNameKey } from './company-background-picker.component';
import { companyLink, usesCompanyFile } from './company-pages.util';
import { companyBackgroundOf } from './company-scene';

const flow = (enrollmentClient?: string) => ({ onboardingSettings: { enrollmentClient } });
const LANGUAGES = ['en', 'es', 'fr', 'ja', 'ko', 'pt', 'zh'];
const textsOf = (language: string) =>
    JSON.parse(readFileSync(join(process.cwd(), `public/i18n/${language}.json`), 'utf8')).smartBusiness.companyPages;
const keysOf = (texts: object, path = ''): string[] =>
    Object.entries(texts).flatMap(([key, value]) => (typeof value === 'string' ? `${path}${key} ${(value.match(/{{\w+}}/g) || []).sort()}` : keysOf(value, `${path}${key}.`)));

describe('the pages where a company verifies', () => {
    it('links to the pages the project chose', () => {
        expect(companyLink('p1', flow('v4'))).toMatch(/\/company\/p1$/);
        expect(companyLink('p1', flow('v2'))).toMatch(/\/verify-business\/p1$/);
        expect(companyLink('p1')).toMatch(/\/verify-business\/p1$/);
        expect(companyLink(undefined, flow('v4'))).toBe('');
    });

    it('is the company file only for who chose it', () => {
        expect(['v4', 'v2', 'legacy', undefined].map((client) => usesCompanyFile(flow(client)))).toEqual([true, false, false, false]);
    });

    it('shows the street until there is something else to show', () => {
        expect(companyBackgroundOf('solid')).toBe('scene');
        expect(companyBackgroundOf('solid', 'https://cdn.example/a.jpg')).toBe('picture');
        expect(companyBackgroundOf('picture')).toBe('scene');
        expect(companyBackgroundOf('silk', 'https://cdn.example/a.jpg')).toBe('silk');
        expect(backgroundNameKey('scene')).toBe('smartBusiness.companyPages.street');
    });

    it('has every text in every language', () => {
        const expected = keysOf(textsOf('en')).sort();

        for (const language of LANGUAGES) expect(keysOf(textsOf(language)).sort(), language).toEqual(expected);
    });
});
