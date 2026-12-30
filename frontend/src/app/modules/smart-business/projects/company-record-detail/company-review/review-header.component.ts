import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

/** The top of a company's page and of each person's, laid out like the one of a SmartEnroll record. */
@Component({
    selector: 'review-header',
    standalone: true,
    imports: [MatIconModule, RouterLink, TranslocoPipe],
    templateUrl: './review-header.component.html',
    styleUrl: './review-header.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReviewHeaderComponent {
    readonly projectId = input.required<string>();
    readonly name = input.required<string>();
    readonly headingId = input.required<string>();
    /** What the back button says to a screen reader. */
    readonly backLabel = input.required<string>();
    /** Set on a person's page, which hangs from the company's. */
    readonly companyName = input('');
    readonly facts = input<{ labelKey: string; value: string }[]>([]);

    readonly back = output<void>();
}
