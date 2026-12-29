import { FLOW_COST_RATES } from 'app/modules/smart-enroll/projects/setup/flow-cost.util';

/**
 * Published list prices of other identity verification providers, read from their public pricing
 * pages on 2026-12-23. Providers are deliberately not named anywhere in the product (see AGENTS.md).
 * Re-check these before each release; they are public claims.
 */
export const TYPICAL_PROVIDER_PRICING = {
    /** Document check + liveness + face match, per verification (USD). */
    fullCheckLow: 0.33,
    fullCheckHigh: 1.35,
    /** Highest monthly minimum commitment on an entry self-serve plan (USD). */
    monthlyMinimumHigh: 149,
    checkedOn: '2026-12-23',
} as const;

const round = (value: number): number => Math.round(value * 1000) / 1000;

/** Verifik pay-as-you-go prices, derived from the same table the setup cost card uses. */
export const HUMANID_PRICING = {
    liveness: FLOW_COST_RATES.liveness.payg,
    livenessFrom: FLOW_COST_RATES.liveness.enterprise,
    fullCheck: round(
        FLOW_COST_RATES.documentScan.payg + FLOW_COST_RATES.liveness.payg + FLOW_COST_RATES.faceMatch.payg
    ),
    monthlyMinimum: 0,
} as const;

/** Texts live in `humanIdSpotlight.rows.<id>` (label, humanId, typical); prices go in as params. */
export interface SpotlightComparisonRow {
    id: 'fullCheck' | 'minimum' | 'images' | 'holder';
    params: Record<string, string>;
}

const usd = (value: number): string => `$${value.toFixed(2)}`;

export const SPOTLIGHT_COMPARISON_ROWS: SpotlightComparisonRow[] = [
    {
        id: 'fullCheck',
        params: {
            price: usd(HUMANID_PRICING.fullCheck),
            low: usd(TYPICAL_PROVIDER_PRICING.fullCheckLow),
            high: usd(TYPICAL_PROVIDER_PRICING.fullCheckHigh),
        },
    },
    { id: 'minimum', params: { max: `$${TYPICAL_PROVIDER_PRICING.monthlyMinimumHigh}` } },
    { id: 'images', params: {} },
    { id: 'holder', params: {} },
];
