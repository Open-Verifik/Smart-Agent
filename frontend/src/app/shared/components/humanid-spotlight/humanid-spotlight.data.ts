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

export interface SpotlightComparisonRow {
    label: string;
    humanId: string;
    typical: string;
}

const usd = (value: number): string => `$${value.toFixed(2)}`;

export const SPOTLIGHT_COMPARISON_ROWS: SpotlightComparisonRow[] = [
    {
        label: 'Full identity check (ID + liveness + face match)',
        humanId: usd(HUMANID_PRICING.fullCheck),
        typical: `${usd(TYPICAL_PROVIDER_PRICING.fullCheckLow)} to ${usd(TYPICAL_PROVIDER_PRICING.fullCheckHigh)}`,
    },
    {
        label: 'Monthly minimum',
        humanId: 'None',
        typical: `Up to $${TYPICAL_PROVIDER_PRICING.monthlyMinimumHigh}`,
    },
    {
        label: 'Face images and templates',
        humanId: 'Never stored',
        typical: 'Usually retained by the provider',
    },
    {
        label: 'Who holds the identity',
        humanId: 'Your user, as an encrypted proof',
        typical: 'The provider',
    },
];
