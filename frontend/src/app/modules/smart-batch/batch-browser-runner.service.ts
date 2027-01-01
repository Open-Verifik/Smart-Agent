import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { environment } from 'environments/environment';
import { firstValueFrom } from 'rxjs';
import { resolveStepParams } from './batch-param-resolver';
import { CURRENT_OWNER_KEY, rankVehicleOwners } from './current-owner.util';
import {
    AppFeature,
    BatchStep,
    getEffectiveSmartBatchSuccessWhen,
    SmartBatch,
    SmartBatchRow,
    SmartBatchRowStatus,
    SmartBatchService,
} from './smart-batch.service';

/** Same limit as the reports of reports.verifik.co. */
const OWNERS_TO_TRY = 3;
const OWNER_HISTORY_CODES = ['colombia_api_runt_owners', 'colombia_api_vehicle_owners'];
const VEHICLE_RECORD_CODE = 'colombia_api_vehicle_complete_by_plate';
const NOT_FOUND = /not[\s_]*found|current_owners_dont_match|owner_document_mismatch|no corresponden con los propietarios/i;
const EARLIER_ANSWER = /^\{\{\s*(?:results|steps)\.\d+\./;

type StepFailure = { ok: false; message: string; code: string };
/** `notFound`: the source answered that it has no record. It counts as an answer, except from the first source. */
type StepAnswer = { ok: true; body: unknown; notFound?: boolean } | StepFailure;
type StepOutcome = StepAnswer & { credits: number };

@Injectable({ providedIn: 'root' })
export class BatchBrowserRunnerService {
    readonly running = signal(false);
    private _abort = false;

    constructor(
        private _http: HttpClient,
        private _smartBatch: SmartBatchService
    ) {}

    stop(): void {
        this._abort = true;
        this.running.set(false);
    }

    async runBatch(
        batch: SmartBatch,
        steps: BatchStep[],
        onBatch: (next: SmartBatch) => void,
        onError?: (error: unknown) => void,
        hooks?: {
            onStepStart?: (info: { step: BatchStep; rowIndex: number }) => void;
            onStepComplete?: (info: { step: BatchStep; rowIndex: number; ok: boolean; message?: string }) => void;
        }
    ): Promise<void> {
        const batchId = batch._id;
        if (!batchId || this.running()) return;

        this._abort = false;
        this.running.set(true);

        const pending = (batch.rows || []).filter(
            (row) => row.status === 'pending' || row.status === 'processing'
        );

        let current = batch;
        try {
            for (const row of pending) {
                if (this._abort) return;
                current = await this._runRow(batchId, row, steps, current, onBatch, hooks);
            }
        } catch (error) {
            onError?.(error);
        } finally {
            this.running.set(false);
        }
    }

    async retryRowSteps(
        batch: SmartBatch,
        steps: BatchStep[],
        rowIndex: number,
        sequences: number[],
        onBatch: (next: SmartBatch) => void
    ): Promise<SmartBatch> {
        const batchId = batch._id;
        const row = (batch.rows || []).find((item) => item.rowIndex === rowIndex);
        if (!batchId || !row) return batch;

        const wanted = [...new Set(sequences.map(Number).filter(Number.isFinite))];
        const enabled = steps.filter((step) => step.enabled !== false).sort((a, b) => a.sequence - b.sequence);
        const results: Record<number, unknown> = { ...(row.results || {}) };
        const errors = (row.errors || []).filter((error) => !wanted.includes(Number(error.step)));
        let creditsSpent = 0;

        for (const sequence of wanted) {
            delete results[sequence];
        }

        this.running.set(true);
        try {
            // Closing the tab now must not make the report look complete, so the old errors stay until the end.
            const pending = await this._putRow(batchId, rowIndex, {
                status: 'pending',
                results,
                errors: row.errors || [],
            });
            onBatch(pending.data);

            for (const step of this._stepsToAsk(enabled, wanted, results, errors)) {
                if (this._abort) break;
                const outcome = await this._askStep(step, row.inputData || {}, results);
                creditsSpent += outcome.credits;
                if (outcome.ok) {
                    results[step.sequence] = outcome.body;
                    continue;
                }
                if ('message' in outcome) {
                    errors.push({ step: step.sequence, message: outcome.message, code: outcome.code });
                }
                if (step.primary) break;
            }

            const status: SmartBatchRowStatus =
                errors.length === 0 ? 'completed' : Object.keys(results).length ? 'partial' : 'failed';
            const res = await this._putRow(batchId, rowIndex, { status, results, errors, creditsSpent });
            onBatch(res.data);
            return res.data;
        } finally {
            this.running.set(false);
            this._abort = false;
        }
    }

    private async _runRow(
        batchId: string,
        row: SmartBatchRow,
        steps: BatchStep[],
        batch: SmartBatch,
        onBatch: (next: SmartBatch) => void,
        hooks?: {
            onStepStart?: (info: { step: BatchStep; rowIndex: number }) => void;
            onStepComplete?: (info: { step: BatchStep; rowIndex: number; ok: boolean; message?: string }) => void;
        }
    ): Promise<SmartBatch> {
        const enabled = steps.filter((step) => step.enabled !== false).sort((a, b) => a.sequence - b.sequence);
        const results: Record<number, unknown> = { ...(row.results || {}) };
        const errors: { step: number; message: string; code: string }[] = [];
        let creditsSpent = 0;

        for (const step of enabled) {
            if (this._abort) return batch;
            if (results[step.sequence] != null) continue;
            hooks?.onStepStart?.({ step, rowIndex: row.rowIndex });
            const outcome = await this._askStep(step, row.inputData || {}, results);
            hooks?.onStepComplete?.({ step, rowIndex: row.rowIndex, ok: outcome.ok });
            creditsSpent += outcome.credits;
            if (outcome.ok) {
                results[step.sequence] = outcome.body;
                continue;
            }
            if ('message' in outcome) {
                errors.push({ step: step.sequence, message: outcome.message, code: outcome.code });
            }
            // Without the first source nobody knows what the others would be asked about.
            if (step.primary) break;
        }

        const status: SmartBatchRowStatus =
            errors.length === 0 ? 'completed' : Object.keys(results).length ? 'partial' : 'failed';
        const payload = { status, results, errors, creditsSpent };
        const res = await this._putRow(batchId, row.rowIndex, payload);
        onBatch(res.data);
        return res.data;
    }

    private async _putRow(
        batchId: string,
        rowIndex: number,
        payload: {
            status: SmartBatchRow['status'];
            results: Record<number, unknown>;
            errors: { step: number; message: string; code: string }[];
            creditsSpent?: number;
        }
    ) {
        try {
            return await firstValueFrom(this._smartBatch.updateBatchRow(batchId, rowIndex, payload));
        } catch (error) {
            if (!this._isServerSideManaged(error)) throw error;
            await firstValueFrom(this._smartBatch.getBatchProgress(batchId));
            return await firstValueFrom(this._smartBatch.updateBatchRow(batchId, rowIndex, payload));
        }
    }

    private _isServerSideManaged(error: unknown): boolean {
        const http = error as HttpErrorResponse;
        const code = String(http?.error?.code || http?.error?.error?.code || '');
        const message = String(http?.error?.message || http?.message || '');
        return code === 'batch_is_server_side_managed' || message.includes('batch_is_server_side_managed');
    }

    /** After the first source answers at last, the ones that weren't asked because of it are asked too. */
    private _stepsToAsk(
        enabled: BatchStep[],
        wanted: number[],
        results: Record<number, unknown>,
        errors: { step: number }[]
    ): BatchStep[] {
        const first = enabled.find((step) => step.primary && wanted.includes(step.sequence));
        return enabled.filter(
            (step) =>
                wanted.includes(step.sequence) ||
                (first && results[step.sequence] == null && !errors.some((error) => Number(error.step) === step.sequence))
        );
    }

    private async _askStep(
        step: BatchStep,
        inputData: Record<string, unknown>,
        results: Record<number, unknown>
    ): Promise<StepOutcome> {
        const outcome = await this._askWithOtherOwners(step, inputData, results);
        if (!step.primary || !outcome.ok || !this._foundNothing(step, outcome)) return outcome;
        const message = (outcome.body as { message?: unknown } | null)?.message;
        return { ok: false, message: typeof message === 'string' && message ? message : 'Record not found', code: 'NotFound', credits: outcome.credits };
    }

    private _foundNothing(step: BatchStep, outcome: { body: unknown; notFound?: boolean }): boolean {
        if (outcome.notFound) return true;
        return OWNER_HISTORY_CODES.includes(this._codeOf(step)) && !rankVehicleOwners(outcome.body).length;
    }

    /**
     * A vehicle can have several owners at once, and the record may be under another of them than the one
     * asked about first.
     */
    private async _askWithOtherOwners(
        step: BatchStep,
        inputData: Record<string, unknown>,
        results: Record<number, unknown>
    ): Promise<StepOutcome> {
        const first = await this._invokeStep(step, inputData, results);
        const fed = String(step.parameterDefaults?.documentNumber ?? '').includes(CURRENT_OWNER_KEY);
        if (this._codeOf(step) !== VEHICLE_RECORD_CODE || !fed || !this._isNotFound(first)) return first;
        const owners = Object.values(results)
            .flatMap(rankVehicleOwners)
            .filter((owner) => owner.active)
            .slice(1, OWNERS_TO_TRY);
        let last = first;
        let credits = first.credits;
        for (const { documentType, documentNumber } of owners) {
            if (this._abort) break;
            last = await this._invokeStep(step, inputData, results, { documentType, documentNumber });
            credits += last.credits;
            if (!this._isNotFound(last)) break;
        }
        return { ...last, credits };
    }

    private _isNotFound(outcome: StepOutcome): boolean {
        return 'message' in outcome ? NOT_FOUND.test(`${outcome.code} ${outcome.message}`) : Boolean(outcome.notFound);
    }

    private _codeOf(step: BatchStep): string {
        return typeof step.appFeature === 'object' ? step.appFeature.code : '';
    }

    /** Fields that an earlier source had to give and didn't. Asking without them is a sure failure. */
    private _neverGiven(step: BatchStep, feature: AppFeature | null, params: Record<string, unknown>): string[] {
        const awaited = Object.entries(step.parameterDefaults ?? {})
            .filter(([field, value]) => typeof value === 'string' && EARLIER_ANSWER.test(value.trim()) && params[field] == null)
            .map(([field]) => field);
        const required = (feature?.dependencies ?? []).filter((dependency) => dependency.required).map((dependency) => dependency.field);
        return required.length ? awaited.filter((field) => required.includes(field)) : awaited;
    }

    /**
     * `includeCost` makes the endpoint return what it actually billed, the same figure the
     * server-side runner records, so browser-run batches report real spend too.
     */
    private async _invokeStep(
        step: BatchStep,
        inputData: Record<string, unknown>,
        results: Record<number, unknown>,
        instead: Record<string, unknown> = {}
    ): Promise<StepOutcome> {
        const feature = typeof step.appFeature === 'object' ? step.appFeature : null;
        const url = this._featureUrl(feature);
        if (!url) return { ok: false, message: 'Step is missing an AppFeature URL', code: 'MissingFeature', credits: 0 };

        const params = {
            ...resolveStepParams({
                step,
                dependencies: feature?.dependencies,
                inputData,
                results: results as Record<string, unknown>,
            }),
            ...instead,
        };
        const missing = this._neverGiven(step, feature, params);
        if (missing.length) {
            return { ok: false, message: `Not asked: an earlier source did not give ${missing.join(', ')}`, code: 'MissingFromEarlierSource', credits: 0 };
        }
        const method = String(feature?.method || 'GET').toUpperCase();
        const query =
            method === 'GET' || method === 'DELETE'
                ? {
                      ...(method === 'GET'
                          ? Object.fromEntries(
                                Object.entries(params).map(([key, value]) => [key, value == null ? '' : String(value)])
                            )
                          : {}),
                      includeCost: 'true',
                  }
                : undefined;

        try {
            const body = await firstValueFrom(
                this._http.request(method, url, {
                    ...(query ? { params: query } : {}),
                    ...(method === 'GET' ? {} : { body: method === 'DELETE' ? params : { ...params, includeCost: true } }),
                })
            );
            return { ok: true, body: (body as { data?: unknown })?.data ?? body, credits: this._creditsOf(body) };
        } catch (error) {
            return { ...this._stepFailure(error, feature), credits: this._creditsOf((error as HttpErrorResponse)?.error) };
        }
    }

    private _creditsOf(body: unknown): number {
        const value = Number((body as { creditsCharged?: unknown })?.creditsCharged);
        return Number.isFinite(value) && value > 0 ? value : 0;
    }

    private _featureUrl(feature: AppFeature | null): string | null {
        const path = feature?.url || feature?.endpoint;
        if (!path) return null;
        return `${environment.apiUrl}/${String(path).replace(/^\//, '')}`;
    }

    private _stepFailure(
        error: unknown,
        feature: AppFeature | null
    ): StepAnswer {
        const http = error as HttpErrorResponse;
        const code = http?.error?.code || http?.error?.error?.code || 'RequestFailed';
        const rules = feature ? getEffectiveSmartBatchSuccessWhen(feature) : undefined;
        const matched = rules?.some(
            (rule) =>
                rule.httpStatus === http?.status &&
                (!rule.responseCodes?.length || rule.responseCodes.includes(code))
        );
        if (matched) return { ok: true, body: http.error?.data ?? http.error ?? {}, notFound: true };
        return {
            ok: false,
            message: http?.error?.message || http?.message || 'Request failed',
            code,
        };
    }
}
