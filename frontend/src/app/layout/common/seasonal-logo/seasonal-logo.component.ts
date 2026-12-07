import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { SeasonalThemeService } from 'app/core/appearance/seasonal-theme.service';

let nextLogoGradientSeed = 0;

/**
 * Renders the Verifik brand logo with a seasonal Red Santa Hat placed cleanly on the
 * top-right curve of the blue emblem during the holiday window.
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

            @if (seasonalTheme.isHolidaySeason()) {
                <svg
                    class="seasonal-logo__hat pointer-events-none select-none"
                    [class.seasonal-logo__hat--icon]="variant() === 'icon'"
                    [class.seasonal-logo__hat--wordmark]="variant() === 'wordmark'"
                    viewBox="0 0 64 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                >
                    <defs>
                        <linearGradient
                            [id]="redGradientId"
                            x1="12"
                            y1="8"
                            x2="48"
                            y2="42"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop offset="0%" stop-color="#EF4444" />
                            <stop offset="60%" stop-color="#DC2626" />
                            <stop offset="100%" stop-color="#991B1B" />
                        </linearGradient>
                        <linearGradient
                            [id]="furGradientId"
                            x1="6"
                            y1="36"
                            x2="46"
                            y2="48"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop offset="0%" stop-color="#FFFFFF" />
                            <stop offset="100%" stop-color="#E2E8F0" />
                        </linearGradient>
                    </defs>
                    <g transform="rotate(20 32 28)">
                        <path
                            d="M13 36C14 21 23 11 35 11C44 11 49 17 52 24C46 21 41 24 39 30C37 33 37 36 37 36H13Z"
                            [attr.fill]="'url(#' + redGradientId + ')'"
                            stroke="#991B1B"
                            stroke-width="1.2"
                            stroke-linejoin="round"
                        />
                        <path
                            d="M19 30C21 21 26 16 33 15"
                            stroke="#FCA5A5"
                            stroke-opacity="0.55"
                            stroke-width="2"
                            stroke-linecap="round"
                        />
                        <rect
                            x="8"
                            y="34"
                            width="34"
                            height="10"
                            rx="5"
                            [attr.fill]="'url(#' + furGradientId + ')'"
                            stroke="#CBD5E1"
                            stroke-width="1.2"
                        />
                        <circle
                            cx="53"
                            cy="25"
                            r="5.5"
                            [attr.fill]="'url(#' + furGradientId + ')'"
                            stroke="#CBD5E1"
                            stroke-width="1.2"
                        />
                    </g>
                </svg>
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

            .seasonal-logo__hat {
                position: absolute;
                height: auto;
                aspect-ratio: 64 / 56;
                filter: drop-shadow(0 2px 4px rgba(15, 23, 42, 0.28));
                transform-origin: center center;
                transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
            }

            :host-context(.dark) .seasonal-logo__hat {
                filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.55));
            }

            .seasonal-logo:hover .seasonal-logo__hat {
                transform: rotate(6deg) translateY(-1px);
            }

            .seasonal-logo__hat--icon {
                top: -27%;
                right: -27%;
                width: 70%;
            }

            .seasonal-logo__hat--wordmark {
                top: -32%;
                left: 14.5%;
                width: 21%;
            }

            @media (prefers-reduced-motion: reduce) {
                .seasonal-logo__hat {
                    transition: none;
                }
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

    private readonly _seed = nextLogoGradientSeed++;
    readonly redGradientId = `verifik-santa-red-${this._seed}`;
    readonly furGradientId = `verifik-santa-fur-${this._seed}`;
}
