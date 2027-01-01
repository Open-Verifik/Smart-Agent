import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { catchError, distinctUntilChanged, map, of, switchMap } from 'rxjs';
import { formatPrice } from '../reports-start/reports-start.util';
import { SmartBatchService } from '../smart-batch.service';
import { FailedSource, sourcesToRetry } from './failed-sources.util';
import { SourceRetryService } from './source-retry.service';

/**
 * Tells which sources left a report incomplete and asks them again when the person says so, with the
 * price first: a source that answers is charged, so nothing is retried by itself.
 */
@Component({
    selector: 'failed-sources-alert',
    standalone: true,
    imports: [NgClass, MatIconModule, MatProgressSpinnerModule, TranslocoModule],
    templateUrl: './failed-sources-alert.component.html',
    styles: [':host { display: block } :host(:empty) { display: none }'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FailedSourcesAlertComponent {
    private readonly _batches = inject(SmartBatchService);
    private readonly _transloco = inject(TranslocoService);
    private readonly _retry = inject(SourceRetryService);

    readonly sources = input.required<FailedSource[]>();
    readonly batchId = input.required<string | null>();
    readonly rowIndex = input.required<number>();
    readonly retry = output<number[]>();

    readonly money = formatPrice;
    readonly retrying = this._retry.retrying;
    readonly isRetrying = computed(() => this.retrying().length > 0);

    /** While they are asked again, the list stays as it was when the button was pressed. */
    private readonly _before = signal<FailedSource[]>([]);
    readonly shown = computed(() => (this.isRetrying() ? this._before() : this.sources()));
    readonly toRetry = computed(() => sourcesToRetry(this.shown()));

    private readonly _lang = toSignal(this._transloco.langChanges$, { initialValue: this._transloco.getActiveLang() });
    readonly title = computed(() => {
        this._lang();
        const retryable = this.toRetry().length;
        const count = retryable || this.shown().length;
        const key = (retryable ? 'title' : 'missingTitle') + (count === 1 ? 'One' : '');
        return this._transloco.translate(`failedSources.${key}`, { count });
    });

    private readonly _codes = computed(() =>
        [...new Set(this.toRetry().flatMap(({ code }) => (code ? [code] : [])))].sort().join(',')
    );
    private readonly _quote = toSignal(
        toObservable(this._codes).pipe(
            distinctUntilChanged(),
            switchMap((codes) =>
                codes ? this._batches.quoteReport(codes.split(',')).pipe(catchError(() => of(null))) : of(null)
            ),
            map((quote) => quote ?? null)
        ),
        { initialValue: null }
    );
    readonly isSandbox = computed(() => this._quote()?.isSandbox === true);
    private readonly _prices = computed(
        () => new Map(this._quote()?.sources.map(({ code, credits }) => [code, credits] as const))
    );
    /** Null until every source has a price: part of a total would be a wrong total. */
    readonly total = computed(() => {
        const prices = this.toRetry().map((source) => this.priceOf(source));
        if (!prices.length || prices.some((price) => price === null)) return null;
        return prices.reduce<number>((sum, price) => sum + price!, 0);
    });

    readonly last = computed(() => {
        const last = this._retry.last();
        return last && last.batchId === this.batchId() && last.rowIndex === this.rowIndex() ? last : null;
    });
    readonly lastTime = computed(
        () => this.last()?.at.toLocaleTimeString(this._lang(), { hour: 'numeric', minute: '2-digit' }) ?? ''
    );
    /** "Still no information" says nothing about sources that answered they have no record. */
    readonly showLast = computed(() => !this.isRetrying() && (this.toRetry().length > 0 || this.last()?.result !== 'done'));
    readonly isFixed = computed(() => !this.shown().length && this.last()?.result === 'done');

    constructor() {
        effect(() => {
            if (!this.isRetrying()) this._before.set(this.sources());
        });
    }

    priceOf({ code }: FailedSource): number | null {
        return this._prices().get(code ?? '') ?? null;
    }

    canRetry(source: FailedSource): boolean {
        return source.reason === 'noAnswer' || source.reason === 'noCredits';
    }

    ask(sources: FailedSource[]): void {
        if (!this.isRetrying()) this.retry.emit(sources.map(({ sequence }) => sequence));
    }
}
