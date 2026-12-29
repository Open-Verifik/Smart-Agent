import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { HasStaffPermissionDirective } from 'app/core/permissions';
import { ReviewDecisionService } from './review-decision.service';

/**
 * Approve, decline or ask for a new photo. Sits under the pass; on a phone, where the pass is
 * further down, `bar` keeps approve and decline at the bottom of the window.
 */
@Component({
    selector: 'review-decision-actions',
    standalone: true,
    imports: [HasStaffPermissionDirective, TranslocoPipe],
    templateUrl: './review-decision-actions.component.html',
    styleUrls: ['./review-decision-actions.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { '[class.bar]': 'bar()' },
})
export class ReviewDecisionActionsComponent {
    private readonly _decisions = inject(ReviewDecisionService);

    readonly recordId = input.required<string>();
    readonly bar = input(false);
    /** The decision is saved. It can still be changed, in the dialog that says what that does. */
    readonly closed = input(false);

    readonly approve = output<void>();
    readonly decline = output<void>();
    readonly askNewPhoto = output<void>();
    readonly change = output<void>();

    readonly decided = computed(() => this._decisions.find(this.recordId()));
    readonly canUndo = computed(() => this._decisions.pending()?.recordId === this.recordId());

    undo(): void {
        this._decisions.undo();
    }
}
