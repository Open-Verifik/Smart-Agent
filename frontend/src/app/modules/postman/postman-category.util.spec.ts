import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { formatPostmanCategoryLabel } from './postman-category.util';

describe('formatPostmanCategoryLabel (#1211)', () => {
    it('resolves flattened @jsverse/transloco dictionary keys in the active language', () => {
        const fakeTransloco = {
            getActiveLang: () => 'es',
            getTranslation: (lang?: string) =>
                lang === 'es'
                    ? {
                          'categories.identity': 'Identidad',
                          'categories.background_check': 'Antecedentes',
                          'categories.COMPANY': 'Empresas',
                      }
                    : {},
            translate: (key: string) => key,
        };

        expect(formatPostmanCategoryLabel(fakeTransloco, 'IDENTITY')).toBe('Identidad');
        expect(formatPostmanCategoryLabel(fakeTransloco, 'BACKGROUND_CHECK')).toBe('Antecedentes');
        expect(formatPostmanCategoryLabel(fakeTransloco, 'company')).toBe('Empresas');
    });

    it('supports nested categories maps and translate() fallback', () => {
        const fakeTransloco = {
            getActiveLang: () => 'pt',
            getTranslation: () => ({
                categories: {
                    certificates: 'Certificados',
                },
            }),
            translate: (key: string) =>
                key === 'categories.HEALTH' ? 'Saúde' : key,
        };

        expect(formatPostmanCategoryLabel(fakeTransloco, 'CERTIFICATES')).toBe('Certificados');
        expect(formatPostmanCategoryLabel(fakeTransloco, 'health')).toBe('Saúde');
    });

    it('has non-empty translations for all Postman catalog categories across all 7 locales', () => {
        const catalogRaw = JSON.parse(
            readFileSync(resolve(__dirname, 'postman-endpoints-io.json'), 'utf8')
        );
        const endpoints = Array.isArray(catalogRaw)
            ? catalogRaw
            : catalogRaw.endpoints ?? catalogRaw.data ?? [];
        const catalogCats = Array.from(
            new Set(
                endpoints
                    .map((e: any) => e?.baseCategory || e?.category)
                    .filter((c: unknown): c is string => typeof c === 'string' && c.trim().length > 0)
            )
        );

        const langs = ['en', 'es', 'fr', 'pt', 'ja', 'ko', 'zh'];
        for (const lang of langs) {
            const dict = JSON.parse(
                readFileSync(resolve(__dirname, `../../../../public/i18n/${lang}.json`), 'utf8')
            );
            const cats = dict.categories ?? {};
            for (const cat of catalogCats) {
                const match =
                    cats[cat] || cats[cat.toLowerCase()] || cats[cat.toUpperCase()];
                expect(
                    typeof match === 'string' && match.trim().length > 0,
                    `Missing categories.${cat} in ${lang}.json`
                ).toBe(true);
            }
        }
    });
});
