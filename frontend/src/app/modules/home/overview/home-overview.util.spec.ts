import type { AppRegistrationDetail } from 'app/modules/smart-enroll/projects/smart-enroll-projects.types';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
    isRecentAccount,
    lastTouched,
    latestFirst,
    readableName,
    toWaitingPerson,
    waitedFor,
    type RecentItem,
} from './home-overview.util';

const LANGS = ['en', 'es', 'fr', 'ja', 'ko', 'pt', 'zh'];
const NOW = new Date(2026, 11, 29, 9, 0).getTime();
const ago = (hours: number): string => new Date(NOW - hours * 3_600_000).toISOString();

const signUp = (extra: Record<string, unknown> = {}): AppRegistrationDetail =>
    ({
        _id: 'rec_1',
        status: 'NEEDS_MANUAL_VERIFICATION',
        createdAt: ago(2),
        project: { _id: 'proj_1', name: 'Drivers' },
        informationValidation: { fullName: 'ANDRES MORALES' },
        documentValidation: { status: 'ACTIVE', OCRExtraction: { 'Full Name': 'SERGIO CARDONA' } },
        ...extra,
    }) as unknown as AppRegistrationDetail;

describe('toWaitingPerson', () => {
    it('opens with the question of the review page and links to that person', () => {
        expect(toWaitingPerson(signUp())).toMatchObject({
            name: 'Andres Morales',
            firstName: 'Andres',
            project: 'Drivers',
            openSeal: 'name',
            link: ['/smart-enroll/projects', 'proj_1', 'records', 'rec_1'],
        });
    });

    it('falls back to the email, and to the whole list when the project is not known', () => {
        const person = toWaitingPerson(
            signUp({ project: null, informationValidation: null, email: 'ana@example.com' })
        );
        expect(person.name).toBe('ana@example.com');
        expect(person.link).toEqual(['/smart-enroll/review-queue']);
    });

    it('asks a question that has a text in every language', () => {
        const { headlineKey } = toWaitingPerson(signUp());
        for (const lang of LANGS)
            expect(typeof textAt(catalog(lang), headlineKey), lang).toBe('string');
    });
});

describe('readableName', () => {
    it('only changes names written in capitals', () => {
        expect(readableName(" MARÍA  D'ANGELO-ÑUSTES ")).toBe("María D'Angelo-Ñustes");
        expect(readableName('Ana de la Torre')).toBe('Ana de la Torre');
    });
});

describe('latestFirst', () => {
    const item = (id: string, at: string, name = id): RecentItem => ({
        kind: 'chat',
        id,
        name,
        at,
        link: ['/chat'],
    });

    it('mixes the lists by date and leaves out what has no name or date', () => {
        const items = [
            item('old', ago(90)),
            item('new', ago(1)),
            item('undated', ''),
            item('unnamed', ago(1), ''),
        ];
        expect(latestFirst(items).map(({ id }) => id)).toEqual(['new', 'old']);
        expect(latestFirst(items, 1).map(({ id }) => id)).toEqual(['new']);
    });
});

describe('times', () => {
    it('says how long someone has waited', () => {
        expect(waitedFor(ago(2), 'en', NOW)).toBe('2 hours');
        expect(waitedFor(ago(24 * 13 + 3), 'es', NOW)).toBe('13 días');
        expect(waitedFor(ago(0), 'en', NOW)).toBe('1 minute');
        expect(waitedFor('', 'en', NOW)).toBe('');
    });

    it('counts days by the calendar', () => {
        expect(lastTouched(ago(10), 'en', NOW)).toBe('yesterday');
        expect(lastTouched(ago(3), 'en', NOW)).toBe('3 hours ago');
        expect(lastTouched(ago(24 * 4), 'es', NOW)).toBe('hace 4 días');
        expect(lastTouched('', 'en', NOW)).toBe('');
    });
});

describe('isRecentAccount', () => {
    it('is the first month, and never an account without a date', () => {
        expect(isRecentAccount(ago(24 * 5), NOW)).toBe(true);
        expect(isRecentAccount(ago(24 * 31), NOW)).toBe(false);
        expect(isRecentAccount(null, NOW)).toBe(false);
    });
});

type Texts = { [key: string]: string | Texts };
const catalog = (lang: string): Texts =>
    JSON.parse(readFileSync(resolve(process.cwd(), `public/i18n/${lang}.json`), 'utf8'));
const textAt = (texts: Texts, path: string): unknown =>
    path.split('.').reduce<unknown>((at, key) => (at as Texts | undefined)?.[key], texts);
/** `path {{param}} {{param}}` of every text, so a missing text or parameter shows. */
const shape = (texts: Texts, path = ''): string[] =>
    Object.entries(texts).flatMap(([key, text]) =>
        typeof text === 'string'
            ? [`${path}${key} ${(text.match(/{{\w+}}/g) ?? []).sort().join(' ')}`]
            : shape(text, `${path}${key}.`)
    );

describe('texts', () => {
    it('are the same set, with the same values to fill in, in the seven languages', () => {
        const english = shape(textAt(catalog('en'), 'home.overview') as Texts).sort();
        for (const lang of LANGS) {
            expect(shape(textAt(catalog(lang), 'home.overview') as Texts).sort(), lang).toEqual(
                english
            );
        }
    });

    it('exist for every key the page asks for', () => {
        const page = readFileSync(
            resolve(process.cwd(), 'src/app/modules/home/overview/home-overview.component.html'),
            'utf8'
        );
        const keys = [...page.matchAll(/'((?:home|smartEnrollProjects)\.[\w.]*\w)'/g)].map(
            ([, key]) => key
        );
        expect(keys.length).toBeGreaterThan(40);
        for (const key of keys) expect(typeof textAt(catalog('en'), key), key).toBe('string');
    });
});
