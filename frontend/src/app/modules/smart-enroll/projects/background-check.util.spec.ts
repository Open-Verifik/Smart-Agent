import { describe, expect, it } from 'vitest';
import { backgroundStepState, summarizeBackgroundCheck } from './background-check.util';
import {
    buildRecordChecklist,
    resolveTabDotTone,
    type RecordChecklistInputs,
} from './project-record-detail.util';
import type { AppRegistrationDetail } from './smart-enroll-projects.types';

const answered = { success: true, foundRecords: false };
const local = (sources: Record<string, unknown>, extra: Record<string, unknown> = {}) => ({
    supported: true,
    foundRecords: false,
    sources,
    requestedAt: '2026-12-20T10:00:00.000Z',
    ...extra,
});
const world = (answers: Record<string, unknown>) => ({
    ...answers,
    foundKeys: [],
    endpointCodes: Object.keys(answers),
});

const record = (criminalData: unknown, extra: Record<string, unknown> = {}, enabled = true) =>
    ({
        _id: 'rec_1',
        status: 'COMPLETED',
        projectFlow: { documents: { criminalHistoryVerification: enabled } },
        documentValidation: { documentType: 'CC', criminalData },
        ...extra,
    }) as unknown as AppRegistrationDetail;

describe('background check summary', () => {
    it('is clean only when every source answered and found nothing', () => {
        const summary = summarizeBackgroundCheck(
            record({
                local: local({ a: answered, b: answered }),
                ...world({ x: { foundInList: false }, y: { foundInList: false } }),
            })
        );

        expect(summary).toEqual({
            result: 'clean',
            groups: [
                { key: 'local', answered: 2, total: 2, result: 'clean' },
                { key: 'world', answered: 2, total: 2, result: 'clean' },
            ],
            requestedAt: '2026-12-20T10:00:00.000Z',
        });
    });

    it('counts the sources that did not answer', () => {
        const summary = summarizeBackgroundCheck(
            record({
                local: local({ a: answered, b: { success: false } }),
                ...world({ x: null, y: { foundInList: false } }),
            })
        );

        expect(summary?.result).toBe('incomplete');
        expect(summary?.groups.map((group) => [group.answered, group.total])).toEqual([
            [1, 2],
            [1, 2],
        ]);
    });

    it('reports a hit even when another source did not answer', () => {
        const summary = summarizeBackgroundCheck(
            record({
                local: local({ a: { success: false } }),
                ...world({ x: { foundInList: true } }),
            })
        );

        expect(summary?.result).toBe('possibleMatch');
        expect(summary?.groups.map((group) => group.result)).toEqual([
            'incomplete',
            'possibleMatch',
        ]);
    });

    it('puts a local record before a possible match by name', () => {
        const summary = summarizeBackgroundCheck(
            record({
                local: local({ a: { success: true, foundRecords: true } }),
                ...world({ x: { foundInList: true } }),
            })
        );

        expect(summary?.result).toBe('found');
    });

    it('says there is no result when a required check never ran', () => {
        expect(summarizeBackgroundCheck(record({}))?.result).toBe('notRun');
        expect(summarizeBackgroundCheck(record(undefined))?.result).toBe('notRun');
    });

    it('is absent when the check does not apply, there is no document, or the data was purged', () => {
        expect(summarizeBackgroundCheck(record({}, {}, false))).toBeNull();
        expect(summarizeBackgroundCheck(record({}, { documentValidation: null }))).toBeNull();
        expect(
            summarizeBackgroundCheck(
                record(
                    {},
                    {
                        documentValidation: {
                            documentType: 'CC',
                            retention: { purgedAt: '2026-12-20T10:00:00.000Z' },
                        },
                    }
                )
            )
        ).toBeNull();
        expect(summarizeBackgroundCheck(null)).toBeNull();
    });
});

describe('background check on the record page', () => {
    const base = {
        consentState: 'ok',
        emailState: 'ok',
        phoneState: 'ok',
        documentState: 'ok',
        biometricsState: 'ok',
        compareState: 'ok',
        nameState: 'ok',
        livenessPercent: 78,
        comparePercent: 91,
        humanIdIssued: true,
        hasHumanIdFlow: true,
    } as Omit<RecordChecklistInputs, 'background' | 'backgroundState'>;
    const row = (target: AppRegistrationDetail) => {
        const background = summarizeBackgroundCheck(target);
        return buildRecordChecklist(target, {
            ...base,
            background,
            backgroundState: backgroundStepState(background, target.status),
        }).find((item) => item.key === 'background');
    };

    it('asks for a look at a missing result only while the record waits for a review', () => {
        expect(row(record({}, { status: 'NEEDS_MANUAL_VERIFICATION' }))).toMatchObject({
            tone: 'review',
            targetTab: 'names',
        });
        expect(row(record({}))).toMatchObject({ tone: 'pending' });
    });

    it('shows a hit as an error and leaves the row out when the check does not apply', () => {
        expect(row(record(world({ x: { foundInList: true } })))).toMatchObject({ tone: 'error' });
        expect(row(record({}, {}, false))).toBeUndefined();
    });

    it('colors the names tab for a background result too', () => {
        const states = {
            documentState: 'ok',
            biometricsState: 'ok',
            compareState: 'ok',
            nameState: 'ok',
            status: 'COMPLETED',
        } as const;
        expect(resolveTabDotTone('names', { ...states, backgroundState: 'error' } as never)).toBe(
            'error'
        );
        expect(resolveTabDotTone('names', { ...states, backgroundState: 'warn' } as never)).toBe(
            'review'
        );
        expect(resolveTabDotTone('names', { ...states, backgroundState: null } as never)).toBe(
            'ok'
        );
    });
});
