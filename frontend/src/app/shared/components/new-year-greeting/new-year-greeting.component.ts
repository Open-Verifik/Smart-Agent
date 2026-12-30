import { DOCUMENT } from '@angular/common';
import {
    afterNextRender,
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    inject,
    NgZone,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { SeasonalThemeService } from 'app/core/appearance/seasonal-theme.service';
import { throwConfetti } from './confetti';

/**
 * New Year greeting for Home. Throws confetti by itself once a day, and again whenever
 * someone presses Celebrate.
 */
@Component({
    selector: 'verifik-new-year-greeting',
    standalone: true,
    imports: [TranslocoPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <p>
            <b>{{ seasonalTheme.celebratedYear }}</b>
            <span>{{ 'seasonal.newYear' | transloco }}</span>
        </p>
        <button type="button" (click)="celebrate()">
            {{ 'seasonal.celebrate' | transloco }}
        </button>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 6px 14px;
                margin-bottom: 16px;
                font-size: 14px;
                color: #3f3f46;
            }

            p {
                display: flex;
                align-items: center;
                gap: 8px;
                margin: 0;
                font-weight: 500;
            }

            b {
                padding: 2px 9px;
                border-radius: 999px;
                background: linear-gradient(100deg, #ffe08a, #ffc933);
                color: #13162c;
                font-weight: 800;
                letter-spacing: 0.03em;
                font-variant-numeric: tabular-nums;
            }

            button {
                padding: 4px 0;
                color: #2642ff;
                font-weight: 600;
            }

            button:hover {
                text-decoration: underline;
                text-underline-offset: 3px;
            }

            button:focus-visible {
                outline: 2px solid currentColor;
                outline-offset: 3px;
                border-radius: 4px;
            }

            :host-context(.dark) {
                color: #d4d4d8;
            }

            :host-context(.dark) button {
                color: #93a5ff;
            }
        `,
    ],
})
export class VerifikNewYearGreetingComponent {
    readonly seasonalTheme = inject(SeasonalThemeService);
    private readonly _document = inject(DOCUMENT);
    private readonly _ngZone = inject(NgZone);
    private _stop: (() => void) | null = null;

    constructor() {
        afterNextRender(() => {
            if (this.seasonalTheme.claimDailyConfetti()) {
                this.celebrate();
            }
        });
        inject(DestroyRef).onDestroy(() => this._stop?.());
    }

    celebrate(): void {
        this._stop?.();
        this._ngZone.runOutsideAngular(() => {
            this._stop = throwConfetti(this._document, this.seasonalTheme.celebratedYear, () => {
                this._stop = null;
            });
        });
    }
}
