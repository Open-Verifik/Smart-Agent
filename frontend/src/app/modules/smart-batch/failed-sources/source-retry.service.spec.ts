import { Injector, runInInjectionContext } from '@angular/core';
import { of, throwError } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BatchBrowserRunnerService } from '../batch-browser-runner.service';
import { BatchConfiguration, SmartBatch, SmartBatchService } from '../smart-batch.service';
import { SourceRetryService } from './source-retry.service';

const config = { _id: 'c', steps: [] } as unknown as BatchConfiguration;
const batchIn = (executor: string, status = 'partial') =>
    ({ _id: 'b', executor, rows: [{ rowIndex: 0, status }] }) as unknown as SmartBatch;

const setUp = (batches: object, runner: object = {}) => {
    const injector = Injector.create({
        providers: [
            { provide: SmartBatchService, useValue: batches },
            { provide: BatchBrowserRunnerService, useValue: runner },
        ],
    });
    return runInInjectionContext(injector, () => new SourceRetryService());
};

describe('asking the failed sources again', () => {
    beforeEach(() => void vi.useFakeTimers());
    afterEach(() => void vi.useRealTimers());

    it('waits for the server when the report ran there', async () => {
        const answers = [batchIn('queue', 'processing'), batchIn('queue', 'completed')];
        const retrySmartBatchSteps = vi.fn(() => of({ data: { batch: batchIn('queue', 'pending'), retried: 1 } }));
        const service = setUp({ retrySmartBatchSteps, getSmartBatch: () => of({ data: answers.shift() }) });
        const seen: string[] = [];

        const done = service.retry(batchIn('queue'), config, 0, [2], (next) => seen.push(next.rows![0].status));
        expect(service.retrying()).toEqual([2]);
        await vi.advanceTimersByTimeAsync(5000);
        await done;

        expect(retrySmartBatchSteps).toHaveBeenCalledWith('b', { rowIndex: 0, sequences: [2] });
        expect(seen).toEqual(['pending', 'processing', 'completed']);
        expect(service.retrying()).toEqual([]);
        expect(service.last()).toMatchObject({ batchId: 'b', rowIndex: 0, result: 'done' });
    });

    it('stops waiting for a server that never finishes', async () => {
        const service = setUp({
            retrySmartBatchSteps: () => of({ data: { batch: batchIn('queue', 'pending'), retried: 1 } }),
            getSmartBatch: () => of({ data: batchIn('queue', 'pending') }),
        });

        const done = service.retry(batchIn('queue'), config, 0, [2], () => undefined);
        await vi.advanceTimersByTimeAsync(6 * 60 * 1000);
        await done;

        expect(service.last()?.result).toBe('stillRunning');
        expect(service.retrying()).toEqual([]);
    });

    it('says when it could not ask, and frees the button', async () => {
        const service = setUp({ retrySmartBatchSteps: () => throwError(() => new Error('409')) });

        await service.retry(batchIn('queue'), config, 0, [2], () => undefined);

        expect(service.last()?.result).toBe('error');
        expect(service.retrying()).toEqual([]);
    });

    it('asks one retry at a time in this tab', async () => {
        const retryRowSteps = vi.fn(async () => batchIn('browser'));
        const service = setUp({}, { retryRowSteps });

        await Promise.all([1, 2].map((sequence) => service.retry(batchIn('browser'), config, 0, [sequence], () => undefined)));

        expect(retryRowSteps).toHaveBeenCalledTimes(1);
    });
});
