import {
    isDocPurged,
    resolveBackgroundCheck,
    type StepState,
} from './app-registration-record.utils';
import type { AppRegistrationDetail } from './smart-enroll-projects.types';

/** International lists are searched by name, so a hit there is only a possible match. */
export type BackgroundResult = 'clean' | 'found' | 'possibleMatch' | 'incomplete' | 'notRun';

export interface BackgroundCheckGroup {
    key: 'local' | 'world';
    answered: number;
    total: number;
    result: BackgroundResult;
}

export interface BackgroundCheckSummary {
    result: BackgroundResult;
    groups: BackgroundCheckGroup[];
    requestedAt: string | null;
}

/** Keys the server saves beside the international answers. */
const NOT_A_LIST = new Set(['local', 'foundKeys', 'endpointCodes', 'requestedAt', 'source']);

const asObject = (value: unknown): Record<string, unknown> | null =>
    value && typeof value === 'object' && !Array.isArray(value)
        ? (value as Record<string, unknown>)
        : null;

const answeredResult = (answered: number, total: number): BackgroundResult =>
    answered < total ? 'incomplete' : 'clean';

const localGroup = (
    criminalData: Record<string, unknown>,
    required: boolean
): BackgroundCheckGroup | null => {
    const local = asObject(criminalData['local']);
    const sources = Object.values(asObject(local?.['sources']) ?? {}).map(asObject);

    if (local?.['supported'] === false || !sources.length) {
        return required ? { key: 'local', answered: 0, total: 0, result: 'notRun' } : null;
    }

    const answered = sources.filter((source) => source?.['success'] === true).length;
    const found =
        local?.['foundRecords'] === true ||
        sources.some((source) => source?.['foundRecords'] === true);

    return {
        key: 'local',
        answered,
        total: sources.length,
        result: found ? 'found' : answeredResult(answered, sources.length),
    };
};

const worldGroup = (criminalData: Record<string, unknown>): BackgroundCheckGroup | null => {
    const answers = Object.entries(criminalData)
        .filter(([key]) => !NOT_A_LIST.has(key))
        .map(([, value]) => asObject(value))
        .filter((value) => value !== null);
    // A list that failed is asked for in `endpointCodes` and has no answer of its own.
    const asked = Array.isArray(criminalData['endpointCodes'])
        ? criminalData['endpointCodes'].length
        : 0;
    const total = Math.max(asked, answers.length);

    if (!total) return null;

    const found = answers.some((answer) =>
        Object.entries(answer).some(([key, value]) => key.startsWith('foundIn') && value === true)
    );

    return {
        key: 'world',
        answered: answers.length,
        total,
        result: found ? 'possibleMatch' : answeredResult(answers.length, total),
    };
};

const overallResult = (groups: BackgroundCheckGroup[]): BackgroundResult => {
    const results = groups.map((group) => group.result);

    if (results.includes('found')) return 'found';
    if (results.includes('possibleMatch')) return 'possibleMatch';
    if (results.every((result) => result === 'notRun')) return 'notRun';
    return results.every((result) => result === 'clean') ? 'clean' : 'incomplete';
};

/**
 * What the background check answered, without naming the sources.
 * `null` when the check doesn't apply to this record, or its data was purged.
 */
export const summarizeBackgroundCheck = (
    record: AppRegistrationDetail | null
): BackgroundCheckSummary | null => {
    if (!record?.documentValidation || isDocPurged(record)) return null;

    const criminalData =
        asObject((record.documentValidation as Record<string, unknown>)['criminalData']) ?? {};
    const required = resolveBackgroundCheck(record).state !== 'notRequired';
    const groups = [localGroup(criminalData, required), worldGroup(criminalData)].filter(
        (group) => group !== null
    );

    if (!groups.length) return null;

    const requestedAt = asObject(criminalData['local'])?.['requestedAt'];

    return {
        result: overallResult(groups),
        groups,
        requestedAt: typeof requestedAt === 'string' ? requestedAt : null,
    };
};

/** A missing answer asks for a look only while the record waits for a review. */
export const backgroundStepState = (
    summary: BackgroundCheckSummary | null,
    status: string | undefined
): StepState | null => {
    if (!summary) return null;
    if (summary.result === 'clean') return 'ok';
    if (summary.result === 'found' || summary.result === 'possibleMatch') return 'error';
    return status === 'NEEDS_MANUAL_VERIFICATION' ? 'warn' : 'pending';
};
