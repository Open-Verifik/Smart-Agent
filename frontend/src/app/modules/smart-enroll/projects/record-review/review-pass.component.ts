import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import type { SafeUrl } from '@angular/platform-browser';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DateTime } from 'luxon';
import type { RecordChecklistItem, RecordDetailTabId } from '../project-record-detail.util';
import type { RecordReview, ReviewOutcome, ReviewSeal } from './record-review.util';
import type { ReviewPhotoOpened } from './review-question.component';

/** Who it is, which checks passed and which one waits for the reviewer. */
@Component({
    selector: 'review-pass',
    standalone: true,
    imports: [TranslocoPipe],
    templateUrl: './review-pass.component.html',
    styleUrls: ['./review-pass.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewPassComponent {
    private readonly _transloco = inject(TranslocoService);
    private readonly _lang = toSignal(this._transloco.langChanges$, { initialValue: this._transloco.getActiveLang() });

    readonly review = input.required<RecordReview>();
    readonly name = input.required<string>();
    readonly selfie = input<SafeUrl | string>('');
    readonly createdAt = input<string | undefined>();

    readonly outcome = input<ReviewOutcome | null>(null);

    /** Every check of the record; the ones without a line of their own above are listed below. */
    readonly checks = input<RecordChecklistItem[]>([]);

    readonly openPhoto = output<ReviewPhotoOpened>();
    readonly openCheck = output<RecordDetailTabId>();

    readonly more = computed(() =>
        this.checks().filter((item) => ['consent', 'biometrics', 'humanId'].includes(item.key))
    );
    readonly states: Partial<Record<RecordChecklistItem['tone'], string>> = { ok: 'passed', error: 'failed' };
    readonly sealTab: Record<ReviewSeal['key'], RecordDetailTabId> = {
        email: 'overview',
        phone: 'overview',
        document: 'document',
        face: 'biometrics',
        name: 'names',
        background: 'names',
    };

    readonly sealsInPlace = computed(() => this.review().seals.filter((seal) => seal.ok).length);
    readonly sent = computed(() => {
        const iso = this.createdAt();
        return iso ? DateTime.fromISO(iso).setLocale(this._lang()).toRelative() : null;
    });
}
