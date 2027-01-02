import { refusalKind } from 'app/core/account/refusal-kind';
import { isInsufficientCreditsError } from 'app/core/utils/insufficient-credits.util';
import type { SmartBatchRow } from '../smart-batch.service';

/**
 * `noAnswer`: the source was down or slow, so asking again can work.
 * `noCredits`: the balance ran out before it was asked.
 * `limit`: the account used the live requests it can make without identity verification.
 * `notAsked`: it needs something that another source, or the form, didn't give.
 * `noRecord`: it answered that it has no record. Asking again gives the same answer.
 */
export type FailedSourceReason = 'noAnswer' | 'noCredits' | 'limit' | 'notAsked' | 'noRecord';

export interface FailedSource {
    sequence: number;
    label: string;
    code?: string;
    reason: FailedSourceReason;
}

type RowError = NonNullable<SmartBatchRow['errors']>[number];

const NO_RECORD_CODES = ['NotFound', 'RecordNotFound'];
const NOT_ASKED_CODES = ['MissingFromEarlierSource', 'MissingParameter', 'InvalidParameter', 'MissingFeature', 'FeatureUnavailable'];

export const failedSourceReason = (error: Pick<RowError, 'code' | 'message'>): FailedSourceReason => {
    const code = error.code ?? '';
    if (NO_RECORD_CODES.includes(code)) return 'noRecord';
    if (NOT_ASKED_CODES.includes(code)) return 'notAsked';
    if (refusalKind(error.message)) return 'limit';
    return isInsufficientCreditsError(error) ? 'noCredits' : 'noAnswer';
};

export const failedSourcesOf = (
    row: Pick<SmartBatchRow, 'errors'> | null | undefined,
    steps: readonly { sequence: number; label: string; code?: string }[]
): FailedSource[] =>
    steps.flatMap(({ sequence, label, code }) => {
        const error = row?.errors?.find((item) => Number(item.step) === sequence);
        return error ? [{ sequence, label, code, reason: failedSourceReason(error) }] : [];
    });

/** What stopped it can be different next time. */
export const canAnswerLater = ({ reason }: FailedSource): boolean =>
    reason === 'noAnswer' || reason === 'noCredits' || reason === 'limit';

/** A source that depends on another is worth asking only together with one that can answer now. */
export const sourcesToRetry = (sources: readonly FailedSource[]): FailedSource[] => {
    const canAnswer = sources.some(canAnswerLater);
    return canAnswer ? sources.filter(({ reason }) => reason !== 'noRecord') : [];
};
