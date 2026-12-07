import { describe, expect, it } from 'vitest';
import { buildStatusLatencySparkline, summarizeStatusOverview } from './status-overview.util';

describe('status-overview.util', () => {
    describe('summarizeStatusOverview', () => {
        it('aggregates operational, degraded, down, unmeasured, subscribed, and median latency', () => {
            const summary = summarizeStatusOverview([
                { latestStatus: 'ok', lastResponseTime: 120, subscribed: true },
                { latestStatus: 'noData', lastResponseTime: 180, subscribed: false },
                { latestStatus: 'degraded', lastResponseTime: 940, subscribed: true },
                { latestStatus: 'failed', lastResponseTime: 4000, subscribed: false },
                { latestStatus: 'configError', lastResponseTime: 0, subscribed: false },
                { latestStatus: 'awaiting', lastResponseTime: 0, subscribed: false },
            ]);

            expect(summary.total).toBe(6);
            expect(summary.operational).toBe(2);
            expect(summary.degraded).toBe(1);
            expect(summary.down).toBe(1);
            expect(summary.issues).toBe(2);
            expect(summary.unmeasured).toBe(2);
            expect(summary.subscribed).toBe(2);
            expect(summary.measuredCount).toBe(4);
            expect(summary.globalOperationalPct).toBe(75);
            // Latencies > 0: [120, 180, 940, 4000] -> median is (180 + 940) / 2 = 560
            expect(summary.medianLatencyMs).toBe(560);
        });

        it('computes odd median latency and rounds operational pct to 1 decimal', () => {
            const summary = summarizeStatusOverview([
                { latestStatus: 'ok', lastResponseTime: 100 },
                { latestStatus: 'ok', lastResponseTime: 300 },
                { latestStatus: 'failed', lastResponseTime: 250 },
            ]);

            expect(summary.globalOperationalPct).toBe(66.7);
            expect(summary.medianLatencyMs).toBe(250);
        });

        it('returns nulls cleanly for empty or unmeasured boards', () => {
            expect(summarizeStatusOverview([])).toEqual({
                total: 0,
                operational: 0,
                degraded: 0,
                down: 0,
                issues: 0,
                unmeasured: 0,
                subscribed: 0,
                measuredCount: 0,
                globalOperationalPct: null,
                medianLatencyMs: null,
            });
        });
    });

    describe('buildStatusLatencySparkline', () => {
        it('returns hasData false when all points are awaiting or missing latency', () => {
            const empty = buildStatusLatencySparkline([
                { status: 'awaiting', responseTime: 0, createdAt: null },
                { status: 'ok', responseTime: 0, createdAt: '2026-12-01T00:00:00Z' },
            ]);

            expect(empty.hasData).toBe(false);
            expect(empty.points).toEqual([]);
            expect(empty.minMs).toBeNull();
        });

        it('builds flat sparkline safely without NaN when only one reading or equal readings exist', () => {
            const single = buildStatusLatencySparkline([
                { status: 'ok', responseTime: 245.4, createdAt: '2026-12-01T00:00:00Z' },
            ]);

            expect(single.hasData).toBe(true);
            expect(single.minMs).toBe(245);
            expect(single.avgMs).toBe(245);
            expect(single.maxMs).toBe(245);
            expect(single.latestMs).toBe(245);
            expect(single.linePath).not.toContain('NaN');
            expect(single.areaPath).toContain('Z');
        });

        it('maps min to bottom and max to top across multiple readings', () => {
            const multi = buildStatusLatencySparkline(
                [
                    { status: 'awaiting', responseTime: 0, createdAt: null },
                    { status: 'ok', responseTime: 100, createdAt: 't1' },
                    { status: 'ok', responseTime: 200, createdAt: 't2' },
                    { status: 'degraded', responseTime: 500, createdAt: 't3' },
                ],
                200,
                50
            );

            expect(multi.hasData).toBe(true);
            expect(multi.points).toHaveLength(3);
            expect(multi.minMs).toBe(100);
            expect(multi.maxMs).toBe(500);
            expect(multi.avgMs).toBe(267);
            expect(multi.latestMs).toBe(500);
            // Min latency sits lower (larger y) than max latency (smaller y)
            expect(multi.points[0].y).toBeGreaterThan(multi.points[2].y);
        });
    });
});
