import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { HasStaffPermissionDirective } from 'app/core/permissions';
import { ReviewDecisionService } from './review-decision.service';

/** The decision, always in sight: under the comparison and under the full list of checks. */
@Component({
    selector: 'review-decision-bar',
    standalone: true,
    imports: [HasStaffPermissionDirective, TranslocoPipe],
    templateUrl: './review-decision-bar.component.html',
    styleUrls: ['./review-decision-bar.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewDecisionBarComponent {
    private readonly _decisions = inject(ReviewDecisionService);

    readonly recordId = input.required<string>();

    readonly approve = output<void>();
    readonly decline = output<void>();
    readonly askNewPhoto = output<void>();
    readonly otherResult = output<void>();

    readonly decided = computed(() => this._decisions.find(this.recordId()));
    readonly canUndo = computed(() => this._decisions.pending()?.recordId === this.recordId());

    undo(): void {
        this._decisions.undo();
    }
}
