import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

const SEAL_SHAPE =
    'M43.8 24Q45.6 28.3 42.3 31.6Q42.3 36.2 38 38Q36.2 42.3 31.6 42.3Q28.3 45.6 24 43.8Q19.7 45.6 16.4 42.3Q11.8 42.3 10 38Q5.7 36.2 5.7 31.6Q2.4 28.3 4.2 24Q2.4 19.7 5.7 16.4Q5.7 11.8 10 10Q11.8 5.7 16.4 5.7Q19.7 2.4 24 4.2Q28.3 2.4 31.6 5.7Q36.2 5.7 38 10Q42.3 11.8 42.3 16.4Q45.6 19.7 43.8 24Z';

export interface ShownSeal {
    isOk: boolean;
    /** Translation key. */
    labelKey: string;
}

/** A green seal for each part that passed, and a dashed circle for each one that is still open. */
@Component({
    selector: 'review-seals',
    standalone: true,
    imports: [TranslocoPipe],
    templateUrl: './review-seals.component.html',
    styleUrl: './review-seals.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewSealsComponent {
    readonly seals = input.required<ShownSeal[]>();
    /** A reviewer approved it with parts still open. Those get an outlined seal, never a green one. */
    readonly isAccepted = input(false);

    readonly inPlace = computed(() => this.seals().filter(({ isOk }) => isOk).length);
    readonly shape = SEAL_SHAPE;
}
