import type { HttpClient } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { describe, expect, it } from 'vitest';
import { BatchBrowserRunnerService } from './batch-browser-runner.service';
import type { BatchStep, SmartBatch, SmartBatchRow, SmartBatchService } from './smart-batch.service';

type Answer = { status: number; error: object } | object;

const owners = (...numbers: string[]) => ({
    data: { owners: numbers.map((documentNumber, ownerId) => ({ documentType: 'CC', documentNumber, ownerId: 9 - ownerId })) },
});
const notFound = { status: 404, error: { code: 'NotFound', message: 'Record not found.' } };

const step = (sequence: number, code: string, extra: object = {}, required: string[] = ['plate']): BatchStep =>
    ({
        sequence,
        enabled: true,
        appFeature: { _id: code, code, name: code, url: `v2/${code}`, dependencies: required.map((field) => ({ field, required: true })) },
        ...extra,
    }) as unknown as BatchStep;
const fromOwner = {
    parameterDefaults: {
        documentType: '{{results.1.activeOwner.documentType}}',
        documentNumber: '{{results.1.activeOwner.documentNumber}}',
    },
};
const FULL = [
    step(1, 'colombia_api_runt_owners', { primary: true }),
    step(2, 'colombia_api_vehicle_complete_by_plate', fromOwner, ['documentType', 'documentNumber', 'plate']),
    step(3, 'colombia_api_simit_complete', fromOwner, ['documentType', 'documentNumber']),
];

const run = async (steps: BatchStep[], answers: Record<string, Answer | ((params: Record<string, string>) => Answer)>) => {
    const asked: string[] = [];
    const http = {
        request: (_method: string, url: string, { params }: { params: Record<string, string> }) => {
            const code = url.split('/').at(-1)!;
            asked.push([code, params['documentNumber']].filter(Boolean).join(' '));
            const given = answers[code] ?? { data: { ok: true } };
            const answer = (typeof given === 'function' ? given(params) : given) as { status?: number };
            return answer.status ? throwError(() => answer) : of(answer);
        },
    } as unknown as HttpClient;
    let row = { rowIndex: 0, status: 'pending', inputData: { plate: 'JKX482' } } as unknown as SmartBatchRow;
    const service = new BatchBrowserRunnerService(http, {
        updateBatchRow: (_id: string, _row: number, patch: object) => {
            row = { ...row, ...patch } as SmartBatchRow;
            return of({ data: { _id: 'b', rows: [row] } });
        },
    } as unknown as SmartBatchService);
    const batch = () => ({ _id: 'b', rows: [row] }) as unknown as SmartBatch;
    await service.runBatch(batch(), steps, () => undefined);
    return { asked, row: () => row, service, batch, answers };
};

describe('a report in this tab', () => {
    it('asks the other sources about the owner found with the plate', async () => {
        const { asked, row } = await run(FULL, { colombia_api_runt_owners: owners('111') });

        expect(asked).toEqual(['colombia_api_runt_owners', 'colombia_api_vehicle_complete_by_plate 111', 'colombia_api_simit_complete 111']);
        expect(row().status).toBe('completed');
    });

    it.each([
        ['has no record', notFound],
        ['is down', { status: 503, error: { code: 'Unavailable', message: 'Try later' } }],
        ['knows no owner', { data: { owners: [] } }],
    ])('asks nothing else when the first source %s', async (_why, answer) => {
        const { asked, row } = await run(FULL, { colombia_api_runt_owners: answer });

        expect(asked).toEqual(['colombia_api_runt_owners']);
        expect(row().status).toBe('failed');
        expect(row().errors?.map((error) => error.step)).toEqual([1]);
    });

    it('goes on when another source fails', async () => {
        const { asked, row } = await run(FULL, { colombia_api_runt_owners: owners('111'), colombia_api_vehicle_complete_by_plate: { status: 503, error: {} } });

        expect(asked).toHaveLength(3);
        expect(row().status).toBe('partial');
    });

    it('looks for the vehicle under its other owners, up to three', async () => {
        const { asked, row } = await run(FULL, {
            colombia_api_runt_owners: owners('111', '222', '333', '444'),
            colombia_api_vehicle_complete_by_plate: ({ documentNumber }) => (documentNumber === '222' ? { data: { plate: 'JKX482' } } : notFound),
        });
        expect(asked.filter((call) => call.includes('by_plate'))).toEqual(['111', '222'].map((id) => `colombia_api_vehicle_complete_by_plate ${id}`));
        expect(row().status).toBe('completed');

        const none = await run(FULL, { colombia_api_runt_owners: owners('111', '222', '333', '444'), colombia_api_vehicle_complete_by_plate: notFound });
        expect(none.asked.filter((call) => call.includes('by_plate'))).toHaveLength(3);
    });

    it("doesn't ask a source for which an earlier one had to give the name", async () => {
        const byName = step(2, 'world_api_ofac', { parameterDefaults: { fullName: '{{results.1.fullName}}' } }, []);
        const { asked, row } = await run([step(1, 'identity'), byName], { identity: { status: 503, error: {} } });

        expect(asked).toEqual(['identity']);
        expect(row().errors?.map((error) => error.code)).toEqual(['RequestFailed', 'MissingFromEarlierSource']);
    });

    it('asks the rest when the first source answers on a second try', async () => {
        const { asked, row, service, batch, answers } = await run(FULL, { colombia_api_runt_owners: notFound });
        answers['colombia_api_runt_owners'] = owners('111');

        await service.retryRowSteps(batch(), FULL, 0, [1], () => undefined);

        expect(asked).toHaveLength(4);
        expect(row().status).toBe('completed');
    });

    it('keeps the source marked as failed until the second try ends', async () => {
        const { service, batch, answers } = await run(FULL, { colombia_api_runt_owners: owners('111'), colombia_api_simit_complete: { status: 503, error: {} } });
        answers['colombia_api_simit_complete'] = { data: { ok: true } };
        const failed: number[] = [];

        await service.retryRowSteps(batch(), FULL, 0, [3], (next) => failed.push(next.rows![0].errors!.length));

        expect(failed).toEqual([1, 0]);
    });
});
