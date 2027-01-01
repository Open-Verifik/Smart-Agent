export type LivenessVerdict = 'passed' | 'failed';

/** What a selfie check saved. */
export interface LivenessCheck {
    status?: string | null;
    livenessScore?: number | string | null;
}

const DEFAULT_LIVENESS_MIN = 0.65;

/** Labels shared by every screen that tells how a selfie check ended. */
export const LIVENESS_VERDICT_KEYS: Record<LivenessVerdict, string> = {
    passed: 'smartEnrollProjects.recordDetail.livenessPassed',
    failed: 'smartEnrollProjects.recordDetail.livenessFailed',
};

const toUnit = (value: number): number => (value > 1 ? value / 100 : value);

/**
 * How a selfie check ended. The check answers pass or fail, so screens show that and not its number.
 *
 * @param check the saved check
 * @param min minimum of the flow, as 0-1 or 0-100
 * @returns null when no check has an answer yet
 */
export const livenessVerdict = (
    check: LivenessCheck | null | undefined,
    min: number = DEFAULT_LIVENESS_MIN
): LivenessVerdict | null => {
    if (!check) return null;
    if (check.status === 'failed') return 'failed';

    const score = check.livenessScore;
    if (score == null || score === '' || !Number.isFinite(Number(score))) return null;

    // A check that hasn't run is saved with 0.
    if (Number(score) === 0 && check.status) return null;

    return toUnit(Number(score)) > toUnit(min) ? 'passed' : 'failed';
};
