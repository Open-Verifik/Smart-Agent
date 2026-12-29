import { DashboardDistribution, DashboardTopCodeEntry, TopUsedApi } from './home.service';

export interface PodiumEntry {
    code: string;
    count: number;
    failed: number;
    displayName: string;
}

export interface ServiceDistributionItem {
    key: string;
    label: string;
    count: number;
    percentage: number;
    color: string;
}

export const SERVICE_DISTRIBUTION_PALETTE = [
    '#2642FF',
    '#0EA5E9',
    '#10B981',
    '#6366F1',
    '#F43F5E',
    '#14B8A6',
    '#71717A',
] as const;

const SERVICE_KEY_ALIASES: Record<string, string> = {
    applookup: 'smartCheck',
    app_lookup: 'smartCheck',
    smartcheck: 'smartCheck',
    smart_check: 'smartCheck',
    verifik: 'smartCheck',
    facerecognition: 'faceRecognition',
    face_recognition: 'faceRecognition',
    smartaccess: 'smartAccess',
    smart_access: 'smartAccess',
    smartenroll: 'smartEnroll',
    smart_enroll: 'smartEnroll',
    smartlink: 'smartLink',
    smart_link: 'smartLink',
    smartscan: 'smartScan',
    smart_scan: 'smartScan',
    smartreports: 'smartReports',
    smart_reports: 'smartReports',
    smartreport: 'smartReports',
    smartbatch: 'smartBatch',
    smart_batch: 'smartBatch',
    smartfleet: 'smartFleet',
    smart_fleet: 'smartFleet',
    smartmonitor: 'smartMonitor',
    smart_monitor: 'smartMonitor',
    smarttools: 'smartTools',
    smart_tools: 'smartTools',
    humanauthn: 'humanAuthn',
    ocr: 'ocr',
    biometrics: 'faceRecognition',
};

/**
 * Converts a raw camelCase or snake_case service identifier into clean title-cased prose.
 */
export const humanizeServiceCode = (raw: string): string => {
    const cleaned = raw.trim().replace(/[_-]+/g, ' ').replace(/([a-z0-9])([A-Z])/g, '$1 $2');
    if (!cleaned) {
        return '';
    }
    if (cleaned.toLowerCase() === 'ocr') {
        return 'OCR';
    }
    return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
};

/**
 * Normalizes backend service distribution categories into canonical i18n subkeys.
 */
export const canonicalizeServiceCategory = (category: string): string => {
    const compact = category.trim().toLowerCase().replace(/[\s-]+/g, '');
    return SERVICE_KEY_ALIASES[compact] ?? category.trim();
};

/**
 * Builds sorted, color-matched Service Distribution items for the Donut chart + breakdown bars.
 */
export const resolveServiceDistributionItems = (
    distribution: DashboardDistribution | null | undefined,
    translateLabel: (canonicalKey: string, rawCategory: string) => string
): ServiceDistributionItem[] => {
    const categories = distribution?.categories ?? [];
    const counts = distribution?.series?.[1]?.data ?? distribution?.series?.[0]?.data ?? [];
    if (categories.length === 0) {
        return [];
    }

    const rawCounts = categories.map((_, idx) => Math.max(0, Number(counts[idx]) || 0));
    const total = rawCounts.reduce((acc, value) => acc + value, 0);

    return categories
        .map((rawCategory, idx) => {
            const count = rawCounts[idx];
            const canonicalKey = canonicalizeServiceCategory(rawCategory);
            const percentage = total > 0 ? Number(((count * 100) / total).toFixed(2)) : 0;
            return {
                key: canonicalKey || rawCategory,
                label: translateLabel(canonicalKey, rawCategory),
                count,
                percentage,
                color: '#2642FF',
            };
        })
        .sort((a, b) => b.count - a.count || b.percentage - a.percentage || a.label.localeCompare(b.label))
        .map((item, sortedIndex) => ({
            ...item,
            color: SERVICE_DISTRIBUTION_PALETTE[sortedIndex % SERVICE_DISTRIBUTION_PALETTE.length],
        }));
};

/**
 * Builds up to 5 ranked API endpoint rows, seamlessly falling back to monthly `topSalesData`
 * when `dashboard.topCodes.overall` is empty.
 */
export const buildTopEndpointsPodium = (
    overallCodes: DashboardTopCodeEntry[] | null | undefined,
    topSalesData: TopUsedApi[] | null | undefined,
    resolveDisplayName: (code: string) => string
): PodiumEntry[] => {
    const failedByCode = new Map<string, number>();
    for (const sale of topSalesData ?? []) {
        failedByCode.set(sale._id, Math.max(0, Number(sale.failed) || 0));
    }

    const overall = (overallCodes ?? []).filter((entry) => (Number(entry?.count) || 0) > 0);
    if (overall.length > 0) {
        return overall.slice(0, 5).map((entry) => ({
            code: entry._id,
            count: Number(entry.count) || 0,
            failed: failedByCode.get(entry._id) ?? 0,
            displayName: resolveDisplayName(entry._id),
        }));
    }

    return [...(topSalesData ?? [])]
        .filter((entry) => (Number(entry?.total) || 0) > 0)
        .sort((a, b) => (Number(b.total) || 0) - (Number(a.total) || 0))
        .slice(0, 5)
        .map((entry) => ({
            code: entry._id,
            count: Number(entry.total) || 0,
            failed: Math.max(0, Number(entry.failed) || 0),
            displayName: resolveDisplayName(entry._id),
        }));
};

/**
 * Sums daily request buckets into integer per-bucket counts for the weekly usage column chart.
 */
export const aggregateWeeklyBuckets = (
    series: { date: string; count: number }[][] | null | undefined
): number[] =>
    (series ?? []).map((bucket) =>
        Math.max(
            0,
            Math.round(
                (bucket ?? []).reduce((acc, item) => acc + (Number(item?.count) || 0), 0)
            )
        )
    );

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/**
 * The API answers with the whole calendar week (labels such as "28-Dec"), days ahead included.
 * Drops the days that haven't happened yet; keeps everything when today isn't among the labels.
 */
export const dropFutureDays = <T extends { labels: string[]; series: unknown[] }>(
    week: T,
    today: Date = new Date()
): T => {
    const labels = week.labels ?? [];
    const todayIndex = labels.findIndex((label) => {
        const [day, month] = String(label).split('-');
        return Number(day) === today.getDate() && MONTHS.indexOf((month ?? '').toLowerCase()) === today.getMonth();
    });
    if (todayIndex < 0) return week;
    return {
        ...week,
        labels: labels.slice(0, todayIndex + 1),
        series: (week.series ?? []).slice(0, todayIndex + 1),
    };
};

/**
 * Returns true when at least one weekly bucket has non-zero requests.
 */
export const hasWeeklyActivity = (values: number[]): boolean => values.some((value) => value > 0);

/**
 * Computes a clean integer upper bound divisible by `tickAmount` so Y-axis never renders
 * fractional ticks like `0.5` or `1.5` for discrete request counts.
 */
export const computeNiceIntegerYAxisMax = (values: number[], tickAmount = 4): number => {
    const peak = Math.max(0, ...values.map((v) => Math.ceil(Number(v) || 0)));
    if (peak <= tickAmount) {
        return tickAmount;
    }
    return Math.ceil(peak / tickAmount) * tickAmount;
};
