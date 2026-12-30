import { describe, expect, it } from 'vitest';
import {
    isNewYearDate,
    isSeasonalHolidayDate,
    parseHolidayQueryOverride,
    resolveCelebratedYear,
    resolveInitialSnowEnabled,
    toLocalDayKey,
} from './seasonal-theme.util';

describe('seasonal-theme pure helpers', () => {
    describe('isSeasonalHolidayDate', () => {
        it('returns false immediately before December 1', () => {
            expect(isSeasonalHolidayDate(new Date(2026, 10, 30, 23, 59))).toBe(false);
        });

        it('returns true throughout December (Dec 1 through Dec 31)', () => {
            expect(isSeasonalHolidayDate(new Date(2026, 11, 1, 0, 0))).toBe(true);
            expect(isSeasonalHolidayDate(new Date(2026, 11, 7, 12, 0))).toBe(true);
            expect(isSeasonalHolidayDate(new Date(2026, 11, 25, 9, 30))).toBe(true);
            expect(isSeasonalHolidayDate(new Date(2026, 11, 31, 23, 59))).toBe(true);
        });

        it('returns true through January 6 (Epiphany) and false starting January 7', () => {
            expect(isSeasonalHolidayDate(new Date(2027, 0, 1, 0, 0))).toBe(true);
            expect(isSeasonalHolidayDate(new Date(2027, 0, 6, 23, 59))).toBe(true);
            expect(isSeasonalHolidayDate(new Date(2027, 0, 7, 0, 0))).toBe(false);
        });
    });

    describe('New Year', () => {
        it('runs from December 26 through January 6', () => {
            expect(isNewYearDate(new Date(2026, 11, 25, 23, 59))).toBe(false);
            expect(isNewYearDate(new Date(2026, 11, 26, 0, 0))).toBe(true);
            expect(isNewYearDate(new Date(2027, 0, 6, 23, 59))).toBe(true);
            expect(isNewYearDate(new Date(2027, 0, 7, 0, 0))).toBe(false);
        });

        it('welcomes the same year on both sides of midnight', () => {
            expect(resolveCelebratedYear(new Date(2026, 11, 31, 23, 59))).toBe(2027);
            expect(resolveCelebratedYear(new Date(2027, 0, 1, 0, 0))).toBe(2027);
        });

        it('gives each calendar day its own key', () => {
            expect(toLocalDayKey(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31');
            expect(toLocalDayKey(new Date(2027, 0, 1, 0, 0))).toBe('2027-1-1');
        });
    });

    describe('parseHolidayQueryOverride', () => {
        it('returns null when holiday parameter is missing or unrecognized', () => {
            expect(parseHolidayQueryOverride('')).toBeNull();
            expect(parseHolidayQueryOverride('?country=world')).toBeNull();
            expect(parseHolidayQueryOverride('?holiday=maybe')).toBeNull();
        });

        it('parses truthy overrides cleanly', () => {
            expect(parseHolidayQueryOverride('?holiday=true')).toBe(true);
            expect(parseHolidayQueryOverride('?country=col&holiday=1')).toBe(true);
            expect(parseHolidayQueryOverride('?holiday=ON')).toBe(true);
        });

        it('parses falsy overrides cleanly', () => {
            expect(parseHolidayQueryOverride('?holiday=false')).toBe(false);
            expect(parseHolidayQueryOverride('?country=col&holiday=0')).toBe(false);
            expect(parseHolidayQueryOverride('?holiday=off')).toBe(false);
        });
    });

    describe('resolveInitialSnowEnabled', () => {
        it('defaults to enabled unless reduced motion is preferred', () => {
            expect(resolveInitialSnowEnabled(null, false)).toBe(true);
            expect(resolveInitialSnowEnabled(null, true)).toBe(false);
        });

        it('honors explicit user toggle persisted in localStorage', () => {
            expect(resolveInitialSnowEnabled('false', false)).toBe(false);
            expect(resolveInitialSnowEnabled('true', true)).toBe(true);
        });
    });
});
