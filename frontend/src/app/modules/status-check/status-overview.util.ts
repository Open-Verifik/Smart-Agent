import { StatusLane, laneOf } from './status-lane.util';

export interface StatusCardSummaryInput {
    latestStatus?: string;
    lastStatus?: string;
    lastResponseTime?: number | null;
    subscribed?: boolean;
    lane?: StatusLane;
    history?: Array<{ status?: string; responseTime?: number | null; createdAt?: unknown }>;
}

export interface StatusOverviewSummary {
    total: number;
    operational: number;
    degraded: number;
    down: number;
    issues: number;
    unmeasured: number;
    subscribed: number;
    measuredCount: number;
    globalOperationalPct: number | null;
    medianLatencyMs: number | null;
}

export interface SparklinePoint {
    x: number;
    y: number;
    value: number;
    status: string;
    createdAt: unknown;
}

export interface LatencySparkline {
    hasData: boolean;
    width: number;
    height: number;
    linePath: string;
    areaPath: string;
    points: SparklinePoint[];
    minMs: number | null;
    avgMs: number | null;
    maxMs: number | null;
    latestMs: number | null;
}

/**
 * Resolve the effective health lane for a service card input, preferring an
 * explicit `lane` if already derived, then `latestStatus`, then `lastStatus`.
 */
const resolveLane = (item: StatusCardSummaryInput): StatusLane => {
    if (item.lane) return item.lane;

    return laneOf(item.latestStatus || item.lastStatus || '');
};

/**
 * Compute aggregate operational health and median latency across the status board.
 */
export const summarizeStatusOverview = (
    items: StatusCardSummaryInput[] | null | undefined
): StatusOverviewSummary => {
    const list = items || [];
    let operational = 0;
    let degraded = 0;
    let down = 0;
    let unmeasured = 0;
    let subscribed = 0;
    const latencies: number[] = [];

    for (const item of list) {
        const lane = resolveLane(item);

        if (lane === 'up') operational += 1;
        else if (lane === 'degraded') degraded += 1;
        else if (lane === 'down') down += 1;
        else unmeasured += 1;

        if (item.subscribed) subscribed += 1;

        if (lane !== 'awaiting' && typeof item.lastResponseTime === 'number' && Number.isFinite(item.lastResponseTime) && item.lastResponseTime > 0) {
            latencies.push(item.lastResponseTime);
        }
    }

    const measuredCount = operational + degraded + down;
    const issues = degraded + down;
    const globalOperationalPct =
        measuredCount > 0 ? Math.round((((operational + degraded) * 100) / measuredCount) * 10) / 10 : null;

    let medianLatencyMs: number | null = null;
    if (latencies.length > 0) {
        const sorted = [...latencies].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        const rawMedian =
            sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
        medianLatencyMs = Math.round(rawMedian);
    }

    return {
        total: list.length,
        operational,
        degraded,
        down,
        issues,
        unmeasured,
        subscribed,
        measuredCount,
        globalOperationalPct,
        medianLatencyMs,
    };
};

/**
 * Build dependency-free SVG polyline & area paths for a service card's response-time series.
 */
export const buildStatusLatencySparkline = (
    rawPoints: Array<{ responseTime?: number | null; status?: string; createdAt?: unknown }> | null | undefined,
    width = 260,
    height = 56
): LatencySparkline => {
    const padX = 4;
    const padY = 6;
    const usableW = Math.max(1, width - padX * 2);
    const usableH = Math.max(1, height - padY * 2);

    const valid = (rawPoints || []).filter((pt) => {
        const lane = laneOf(pt?.status || '');
        return (
            lane !== 'awaiting' &&
            pt?.createdAt != null &&
            typeof pt?.responseTime === 'number' &&
            Number.isFinite(pt.responseTime) &&
            pt.responseTime > 0
        );
    });

    if (valid.length === 0) {
        return {
            hasData: false,
            width,
            height,
            linePath: '',
            areaPath: '',
            points: [],
            minMs: null,
            avgMs: null,
            maxMs: null,
            latestMs: null,
        };
    }

    const values = valid.map((pt) => pt.responseTime as number);
    const minMs = Math.round(Math.min(...values));
    const maxMs = Math.round(Math.max(...values));
    const avgMs = Math.round(values.reduce((acc, v) => acc + v, 0) / values.length);
    const latestMs = Math.round(values[values.length - 1]);

    const rawMin = Math.min(...values);
    const rawMax = Math.max(...values);
    const span = rawMax - rawMin;

    const coords: SparklinePoint[] = valid.map((pt, index) => {
        const val = pt.responseTime as number;
        const x =
            valid.length === 1
                ? Math.round((width / 2) * 100) / 100
                : Math.round((padX + (index / (valid.length - 1)) * usableW) * 100) / 100;
        const yRatio = span === 0 ? 0.5 : (val - rawMin) / span;
        const y = Math.round((padY + usableH * (1 - yRatio)) * 100) / 100;

        return {
            x,
            y,
            value: Math.round(val),
            status: pt.status || 'ok',
            createdAt: pt.createdAt ?? null,
        };
    });

    const baselineY = Math.round((height - 2) * 100) / 100;
    let linePath = '';
    let areaPath = '';

    if (coords.length === 1) {
        const only = coords[0];
        linePath = `M ${padX},${only.y} L ${width - padX},${only.y}`;
        areaPath = `M ${padX},${only.y} L ${width - padX},${only.y} L ${width - padX},${baselineY} L ${padX},${baselineY} Z`;
    } else {
        linePath = coords.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x},${pt.y}`).join(' ');
        const first = coords[0];
        const last = coords[coords.length - 1];
        areaPath = `${linePath} L ${last.x},${baselineY} L ${first.x},${baselineY} Z`;
    }

    return {
        hasData: true,
        width,
        height,
        linePath,
        areaPath,
        points: coords,
        minMs,
        avgMs,
        maxMs,
        latestMs,
    };
};
