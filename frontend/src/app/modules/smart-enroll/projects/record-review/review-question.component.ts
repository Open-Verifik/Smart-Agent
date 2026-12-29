import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import type { SafeUrl } from '@angular/platform-browser';
import { TranslocoPipe } from '@jsverse/transloco';
import type { RecordReview, ReviewOutcome, ReviewReason } from './record-review.util';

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

export interface ReviewPhotoOpened {
    src: SafeUrl | string;
    labelKey: string;
}

interface ShownPhoto extends ReviewPhotoOpened {
    portrait: boolean;
}

/** The one thing the reviewer has to answer, with what was typed next to what the ID says. */
@Component({
    selector: 'review-question',
    standalone: true,
    imports: [TranslocoPipe],
    templateUrl: './review-question.component.html',
    styleUrls: ['./review-question.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewQuestionComponent {
    readonly review = input.required<RecordReview>();
    readonly photos = input.required<ReviewPhotos>();
    /** Set once a reviewer decided: the page then tells the decision instead of asking. */
    readonly outcome = input<ReviewOutcome | null>(null);

    readonly openPhoto = output<ReviewPhotoOpened>();
    readonly seeBackground = output<void>();

    /** What the sign-up was waiting for, without the note that nothing was saved. */
    readonly needed = computed(() =>
        [this.review().main, ...this.review().others].filter(({ id }) => id !== 'notRecorded')
    );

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
