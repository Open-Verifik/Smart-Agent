import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import type { SafeUrl } from '@angular/platform-browser';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DateTime } from 'luxon';
import type { RecordReview, ReviewOutcome } from './record-review.util';
import type { ReviewPhotoOpened } from './review-question.component';

/** Twelve soft points, the seal of the Verifik passes. */
const SEAL_PATH = `${Array.from({ length: 24 }, (_, i) => {
    const angle = (i * Math.PI) / 12;
    const radius = i % 2 ? 20 : 23;
    return `${i ? 'L' : 'M'}${(24 + radius * Math.cos(angle)).toFixed(1)} ${(24 + radius * Math.sin(angle)).toFixed(1)}`;
}).join('')}Z`;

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
