import { describe, expect, it } from 'vitest';
import {
    aggregateWeeklyBuckets,
    buildTopEndpointsPodium,
    canonicalizeServiceCategory,
    computeNiceIntegerYAxisMax,
    dropFutureDays,
    hasWeeklyActivity,
    humanizeServiceCode,
    resolveServiceDistributionItems,
} from './home-dashboard.util';

describe('home-dashboard utilities', () => {
    describe('humanizeServiceCode & canonicalizeServiceCategory', () => {
        it('normalizes known backend camelCase/snake_case category aliases', () => {
            expect(canonicalizeServiceCategory('appLookup')).toBe('smartCheck');
            expect(canonicalizeServiceCategory('faceRecognition')).toBe('faceRecognition');
            expect(canonicalizeServiceCategory('smartAccess')).toBe('smartAccess');
            expect(canonicalizeServiceCategory('OCR')).toBe('ocr');
        });

        it('converts arbitrary camelCase codes to readable title case', () => {
            expect(humanizeServiceCode('biometricReport')).toBe('Biometric Report');
            expect(humanizeServiceCode('ocr')).toBe('OCR');
        });
    });

    describe('resolveServiceDistributionItems', () => {
        it('sorts categories descending, computes exact shares, and binds localized labels', () => {
            const labels: Record<string, string> = {
                smartCheck: 'SmartCheck',
                smartEnroll: 'SmartEnroll',
                faceRecognition: 'Face Recognition',
                smartAccess: 'SmartAccess',
                ocr: 'Document OCR',
            };

            const items = resolveServiceDistributionItems(
                {
                    categories: ['smartAccess', 'OCR', 'faceRecognition', 'appLookup', 'smartEnroll'],
                    series: [
                        { name: 'Prev', data: [0, 0, 0, 0, 0] },
                        { name: 'Current', data: [3, 1, 6, 81, 13] },
                    ],
                },
                (canonicalKey, raw) => labels[canonicalKey] ?? humanizeServiceCode(raw)
            );

            expect(items.map((i) => i.label)).toEqual([
                'SmartCheck',
                'SmartEnroll',
                'Face Recognition',
                'SmartAccess',
                'Document OCR',
            ]);
            expect(items[0].percentage).toBeCloseTo(77.88, 2);
            expect(items[4].percentage).toBeCloseTo(0.96, 2);
            expect(new Set(items.map((i) => i.color)).size).toBe(5);
        });

        it('returns safe zero percentages when all service counts are 0', () => {
            const items = resolveServiceDistributionItems(
                {
                    categories: ['smartLink', 'OCR'],
                    series: [{ name: 'Current', data: [0, 0] }],
                },
                (key) => key
            );
            expect(items.every((i) => i.percentage === 0 && i.count === 0)).toBe(true);
        });
    });

    describe('buildTopEndpointsPodium', () => {
        it('prefers dashboard.topCodes.overall enriched with failed counts when non-empty', () => {
            const result = buildTopEndpointsPodium(
                [
                    { _id: 'co_cedula', count: 42 },
                    { _id: 'ofac', count: 12 },
                ],
                [{ _id: 'ofac', total: 10, ok: 8, failed: 2, credits: 5 }],
                (code) => code.toUpperCase()
            );

            expect(result).toEqual([
                { code: 'co_cedula', count: 42, failed: 0, displayName: 'CO_CEDULA' },
                { code: 'ofac', count: 12, failed: 2, displayName: 'OFAC' },
            ]);
        });

        it('falls back to topSalesData sorted descending when topCodes.overall is empty', () => {
            const result = buildTopEndpointsPodium(
                [],
                [
                    { _id: 'low_api', total: 4, ok: 4, failed: 0, credits: 1 },
                    { _id: 'high_api', total: 15, ok: 12, failed: 3, credits: 8 },
                    { _id: 'zero_api', total: 0, ok: 0, failed: 0, credits: 0 },
                ],
                (code) => `API:${code}`
            );

            expect(result).toEqual([
                { code: 'high_api', count: 15, failed: 3, displayName: 'API:high_api' },
                { code: 'low_api', count: 4, failed: 0, displayName: 'API:low_api' },
            ]);
        });
    });

    describe('weekly usage integer axis helpers', () => {
        it('aggregates daily buckets and computes integer Y-axis ceilings cleanly', () => {
            const empty = aggregateWeeklyBuckets([[], [{ date: '2026-12-07', count: 0 }]]);
            expect(empty).toEqual([0, 0]);
            expect(hasWeeklyActivity(empty)).toBe(false);
            expect(computeNiceIntegerYAxisMax(empty, 4)).toBe(4);

            const populated = aggregateWeeklyBuckets([
                [{ date: 'd1', count: 3 }, { date: 'd2', count: 2 }],
                [{ date: 'd3', count: 11 }],
            ]);
            expect(populated).toEqual([5, 11]);
            expect(hasWeeklyActivity(populated)).toBe(true);
            expect(computeNiceIntegerYAxisMax(populated, 4)).toBe(12);
        });

        it('drops the days of the week that have not happened yet', () => {
            const week = {
                labels: ['28-Dec', '29-Dec', '30-Dec', '31-Dec', '01-Jan', '02-Jan', '03-Jan'],
                series: [[1], [2], [], [], [], [], []],
            };
            expect(dropFutureDays(week, new Date(2026, 11, 29))).toEqual({
                labels: ['28-Dec', '29-Dec'],
                series: [[1], [2]],
            });
            expect(dropFutureDays(week, new Date(2027, 0, 1)).labels).toHaveLength(5);
            expect(dropFutureDays(week, new Date(2027, 5, 1))).toBe(week);
        });
    });
});
