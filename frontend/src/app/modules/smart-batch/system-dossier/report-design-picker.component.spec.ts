import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SYSTEM_REPORT_DESIGNS, defaultSystemBranding } from '../smart-report.service';

const LANGUAGES = ['en', 'es', 'fr', 'ja', 'ko', 'pt', 'zh'];

describe('Report designs', () => {
    it('does not send a design until the client picks one, so older servers keep accepting the template', () => {
        expect(defaultSystemBranding()).not.toHaveProperty('design');
    });

    it.each(LANGUAGES)('names every design in %s', (language) => {
        const texts = JSON.parse(readFileSync(resolve(process.cwd(), `public/i18n/${language}.json`), 'utf8')).systemDossier;
        expect(texts.designTitle).toBeTruthy();
        for (const design of SYSTEM_REPORT_DESIGNS) {
            expect(texts.designs[design].name).toBeTruthy();
            expect(texts.designs[design].hint).toBeTruthy();
        }
    });
});
