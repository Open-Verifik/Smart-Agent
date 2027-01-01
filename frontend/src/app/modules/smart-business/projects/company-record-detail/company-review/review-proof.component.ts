import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import type { Proof, ProofPhoto } from './company-proof.util';
import { listTitleKey, readable } from './company-review.util';

/** What each source says side by side, with the words that differ marked, and the photos next to it. */
@Component({
    selector: 'review-proof',
    standalone: true,
    imports: [TranslocoPipe],
    templateUrl: './review-proof.component.html',
    styleUrl: './review-proof.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewProofComponent {
    readonly proof = input.required<Proof>();
    /** What the photos without a name of their own show, such as a paper. */
    readonly photoName = input('');
    readonly openPhoto = output<ProofPhoto>();

    readonly listTitleKey = listTitleKey;
    readonly readable = readable;
}
