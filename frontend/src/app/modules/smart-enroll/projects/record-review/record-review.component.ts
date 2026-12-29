import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import type { SafeUrl } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DateTime } from 'luxon';
import type { AppRegistrationDetail } from '../smart-enroll-projects.types';
import { buildRecordReview, type ReviewReason } from './record-review.util';
import { ReviewDecisionBarComponent } from './review-decision-bar.component';

/** The pictures of a sign-up. An empty one isn't there, or isn't stored any more. */
export interface ReviewPhotos {
    selfie: SafeUrl | string;
    portrait: SafeUrl | string;
    front: SafeUrl | string;
    back: SafeUrl | string;
    /** Deleted by the storage time the customer chose, or never kept. */
    documentNotStored: boolean;
    selfieNotStored: boolean;
}

export interface ReviewQueuePlace {
    current: number;
    total: number;
    hasPrevious: boolean;
    hasNext: boolean;
}

interface ShownPhoto {
    src: SafeUrl | string;
    labelKey: string;
    portrait: boolean;
}

/** Twelve soft points, the seal of the Verifik passes. */
const SEAL_PATH = `${Array.from({ length: 24 }, (_, i) => {
    const angle = (i * Math.PI) / 12;
    const radius = i % 2 ? 20 : 23;
    return `${i ? 'L' : 'M'}${(24 + radius * Math.cos(angle)).toFixed(1)} ${(24 + radius * Math.sin(angle)).toFixed(1)}`;
}).join('')}Z`;

/**
 * One sign-up, one question. Shows what is different and what passed, and leaves the rest of the
 * record one tap away.
 */
@Component({
    selector: 'record-review',
    standalone: true,
    imports: [MatIconModule, ReviewDecisionBarComponent, TranslocoPipe],
    templateUrl: './record-review.component.html',
    styleUrls: ['./record-review.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecordReviewComponent {
    private readonly _transloco = inject(TranslocoService);
    private readonly _lang = toSignal(this._transloco.langChanges$, { initialValue: this._transloco.getActiveLang() });

    readonly record = input.required<AppRegistrationDetail>();
    readonly name = input.required<string>();
    readonly projectName = input('');
    readonly photos = input.required<ReviewPhotos>();
    readonly queue = input<ReviewQueuePlace | null>(null);
    readonly fromQueue = input(false);

    readonly back = output<void>();
    readonly previous = output<void>();
    readonly next = output<void>();
    readonly seeEverything = output<void>();
    readonly openPhoto = output<{ src: SafeUrl | string; labelKey: string }>();
    readonly approve = output<void>();
    readonly decline = output<void>();
    readonly askNewPhoto = output<void>();
    readonly otherResult = output<void>();

    readonly sealPath = SEAL_PATH;

    readonly review = computed(() => {
        const lang = this._lang();
        return buildRecordReview(this.record(), (iso) =>
            DateTime.fromISO(iso).setLocale(lang).toLocaleString(DateTime.DATE_MED)
        );
    });
    readonly sealsInPlace = computed(() => this.review().seals.filter((seal) => seal.ok).length);

    readonly sent = computed(() => {
        const iso = this.record().createdAt;
        return iso ? DateTime.fromISO(iso).setLocale(this._lang()).toRelative() : null;
    });

    /** Only what helps with this question: two faces for a face, the ID for anything written on it. */
    readonly shownPhotos = computed<ShownPhoto[]>(() => {
        const { selfie, portrait, front, back } = this.photos();
        const topic = this.review().topic;
        const all: ShownPhoto[] =
            topic === 'face' || topic === 'liveness'
                ? [
                      { src: selfie, labelKey: 'smartEnrollProjects.review.photo.selfie', portrait: true },
                      { src: portrait, labelKey: 'smartEnrollProjects.review.photo.portrait', portrait: true },
                      ...(portrait
                          ? []
                          : [{ src: front, labelKey: 'smartEnrollProjects.review.photo.front', portrait: false }]),
                  ]
                : [
                      { src: front, labelKey: 'smartEnrollProjects.review.photo.front', portrait: false },
                      { src: back, labelKey: 'smartEnrollProjects.review.photo.back', portrait: false },
                  ];
        return all.filter((photo) => !!photo.src);
    });

    /** Says why a picture the reviewer expects isn't there. */
    readonly missingPhotoKey = computed(() => {
        const { documentNotStored, selfieNotStored, front, selfie } = this.photos();
        const topic = this.review().topic;
        const needsSelfie = topic === 'face' || topic === 'liveness';
        if (needsSelfie && !selfie && selfieNotStored) return 'smartEnrollProjects.review.photo.selfieNotStored';
        if (!front && documentNotStored) return 'smartEnrollProjects.review.photo.documentNotStored';
        return null;
    });

    reasonKey(reason: ReviewReason): string {
        return `smartEnrollProjects.review.reason.${reason.id}`;
    }
}
