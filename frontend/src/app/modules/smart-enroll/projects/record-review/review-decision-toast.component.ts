import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import type { ReviewDecision } from './review-decision.service';

/** Says what was just decided, on whatever page the reviewer is by now. */
@Component({
    selector: 'review-decision-toast',
    standalone: true,
    imports: [TranslocoPipe],
    template: `
        <div role="status" aria-live="polite">
            @if (pending(); as decision) {
                <div class="toast">
                    <p>
                        {{
                            (decision.status === 'COMPLETED'
                                ? 'smartEnrollProjects.review.toast.approved'
                                : 'smartEnrollProjects.review.toast.declined'
                            ) | transloco: { name: decision.name }
                        }}
                    </p>
                    <button type="button" (click)="undo.emit()">
                        {{ 'smartEnrollProjects.review.undo' | transloco }}
                    </button>
                    @for (key of [decision.recordId]; track key) {
                        <span class="time" aria-hidden="true" [style.animation-duration.ms]="undoMs()"></span>
                    }
                </div>
            }
        </div>
        <div role="alert" class="failed">
            @for (decision of failed(); track decision) {
                <div class="toast toast--failed">
                    <p>{{ 'smartEnrollProjects.review.toast.failed' | transloco: { name: decision.name } }}</p>
                    <button type="button" (click)="reopen.emit(decision)">
                        {{ 'smartEnrollProjects.review.toast.open' | transloco }}
                    </button>
                    <button type="button" (click)="dismiss.emit(decision)">
                        {{ 'smartEnrollProjects.review.toast.close' | transloco }}
                    </button>
                </div>
            }
        </div>
    `,
    styleUrls: ['./review-decision-toast.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewDecisionToastComponent {
    readonly pending = input<ReviewDecision | null>(null);
    readonly failed = input<ReviewDecision[]>([]);
    readonly undoMs = input(0);
    readonly undo = output<void>();
    readonly reopen = output<ReviewDecision>();
    readonly dismiss = output<ReviewDecision>();
}
