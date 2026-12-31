import { inject, Injectable, OnDestroy, signal } from '@angular/core';
import { firstValueFrom, timer } from 'rxjs';
import { BatchBrowserRunnerService } from '../batch-browser-runner.service';
import { prepareStepsForRun } from '../batch-required-fields.util';
import { BatchConfiguration, SmartBatch, SmartBatchService } from '../smart-batch.service';

const POLL_MS = 2500;
const GIVE_UP_AFTER_MS = 5 * 60 * 1000;
const SETTLED = ['completed', 'failed', 'partial'];

export interface SourceRetry {
    batchId: string;
    rowIndex: number;
    at: Date;
    /** `stillRunning`: the server goes on, but this page stopped waiting. `error`: it couldn't be asked at all. */
    result: 'done' | 'stillRunning' | 'error';
}

/**
 * Asks chosen sources of one record again, in this tab or on the server, as the report was run.
 * Provided by each page that shows the sources, so its state ends with the page.
 */
@Injectable()
export class SourceRetryService implements OnDestroy {
    private readonly _batches = inject(SmartBatchService);
    private readonly _runner = inject(BatchBrowserRunnerService);
    private _isOpen = true;

    /** The sources being asked right now. One retry at a time: two would overwrite each other's answers. */
    readonly retrying = signal<number[]>([]);
    readonly last = signal<SourceRetry | null>(null);

    ngOnDestroy(): void {
        this._isOpen = false;
    }

    async retry(
        batch: SmartBatch,
        config: BatchConfiguration,
        rowIndex: number,
        sequences: number[],
        onBatch: (next: SmartBatch) => void
    ): Promise<void> {
        const batchId = batch._id;
        if (!batchId || !sequences.length || this.retrying().length) return;

        this.retrying.set(sequences);
        let result: SourceRetry['result'] = 'done';
        try {
            const executor = batch.executor ?? config.executor;
            if (executor === 'queue' || (executor === 'featureRunner' && batch.run)) {
                const { data } = await firstValueFrom(this._batches.retrySmartBatchSteps(batchId, { rowIndex, sequences }));
                onBatch(data.batch);
                result = await this._waitForServer(batchId, rowIndex, onBatch);
            } else {
                const steps = prepareStepsForRun(config.steps ?? [], config);
                await this._runner.retryRowSteps(batch, steps, rowIndex, sequences, onBatch);
            }
        } catch {
            result = 'error';
        }
        this.last.set({ batchId, rowIndex, at: new Date(), result });
        this.retrying.set([]);
    }

    private async _waitForServer(
        batchId: string,
        rowIndex: number,
        onBatch: (next: SmartBatch) => void
    ): Promise<'done' | 'stillRunning'> {
        const until = Date.now() + GIVE_UP_AFTER_MS;
        while (this._isOpen && Date.now() < until) {
            await firstValueFrom(timer(POLL_MS));
            if (!this._isOpen) break;
            const { data } = await firstValueFrom(this._batches.getSmartBatch(batchId));
            onBatch(data);
            const row = data.rows?.find((item) => item.rowIndex === rowIndex);
            if (row && SETTLED.includes(row.status)) return 'done';
        }
        return 'stillRunning';
    }
}
