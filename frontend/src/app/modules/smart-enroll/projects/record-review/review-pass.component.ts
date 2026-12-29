import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import type { SafeUrl } from '@angular/platform-browser';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DateTime } from 'luxon';
import type { RecordReview, ReviewOutcome } from './record-review.util';
import type { ReviewPhotoOpened } from './review-question.component';
import { SEAL_PATH } from './seal-path';

/** The person's pass: a seal for each check that passed and a dashed circle for the one that waits. */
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

    readonly openPhoto = output<ReviewPhotoOpened>();

    readonly sealPath = SEAL_PATH;
    readonly sealsInPlace = computed(() => this.review().seals.filter((seal) => seal.ok).length);
    readonly sent = computed(() => {
        const iso = this.createdAt();
        return iso ? DateTime.fromISO(iso).setLocale(this._lang()).toRelative() : null;
    });
}
