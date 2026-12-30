import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { SeasonalThemeService } from 'app/core/appearance/seasonal-theme.service';

/**
 * Renders the Verifik brand logo and, around the New Year, confetti over the emblem
 * and a tag with the year being welcomed.
 */
@Component({
    selector: 'verifik-seasonal-logo',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <span class="seasonal-logo relative inline-flex shrink-0 items-center justify-center">
            @if (darkSrc()) {
                <img
                    [class]="'flex dark:hidden ' + imgClass()"
                    [src]="src()"
                    [alt]="alt()"
                />
                <img
                    [class]="'hidden dark:flex ' + imgClass()"
                    [src]="darkSrc()"
                    [alt]="alt()"
                />
            } @else {
                <img
                    [class]="imgClass()"
                    [src]="src()"
                    [alt]="alt()"
                />
            }

            @if (seasonalTheme.isNewYear()) {
                <span
                    class="new-year pointer-events-none select-none"
                    [class.new-year--wordmark]="variant() === 'wordmark'"
                    aria-hidden="true"
                >
                    <svg class="new-year__confetti" viewBox="0 0 64 40" fill="none">
                        <rect x="6" y="19" width="5" height="3" rx="1" fill="#FF5C8A" transform="rotate(-35 8 20)" />
                        <circle cx="17" cy="9" r="2" fill="#FFB800" />
                        <rect x="27" y="2" width="3" height="6" rx="1" fill="#00C2D1" transform="rotate(18 28 5)" />
                        <path d="M38 9c2-3 4 1 6-2" stroke="#8B5CF6" stroke-width="2" stroke-linecap="round" />
                        <rect x="50" y="9" width="5" height="3" rx="1" fill="#FFB800" transform="rotate(40 52 10)" />
                        <circle cx="58" cy="21" r="2" fill="#FF5C8A" />
                    </svg>
                    <span class="new-year__tag">{{ seasonalTheme.celebratedYear }}</span>
                </span>
            }
        </span>
    `,
    styles: [
        `
            :host {
                display: inline-flex;
                align-items: center;
                justify-content: center;
            }

            .new-year__confetti {
                position: absolute;
                left: 50%;
                bottom: 72%;
                width: 160%;
                transform: translateX(-50%);
            }

            .new-year__tag {
                position: absolute;
                left: 50%;
                top: calc(100% + 3px);
                transform: translateX(-50%);
                padding: 2px 6px;
                border-radius: 999px;
                background: linear-gradient(100deg, #ffe08a, #ffc933);
                color: #13162c;
                font-size: 11px;
                font-weight: 800;
                line-height: 1.2;
                letter-spacing: 0.04em;
                font-variant-numeric: tabular-nums;
            }

            /* The emblem is the first quarter of the wordmark. */
            .new-year--wordmark .new-year__confetti {
                left: 12%;
                width: 32%;
            }

            .new-year--wordmark .new-year__tag {
                left: calc(100% + 6px);
                top: 50%;
                transform: translateY(-50%);
            }
        `,
    ],
})
export class VerifikSeasonalLogoComponent {
    readonly seasonalTheme = inject(SeasonalThemeService);

    readonly variant = input<'icon' | 'wordmark'>('icon');
    readonly src = input<string>('https://verifik.co/wp-content/uploads/2024/05/icon_blue-brand.svg');
    readonly darkSrc = input<string>('');
    readonly imgClass = input<string>('w-10');
    readonly alt = input<string>('Verifik');
}
