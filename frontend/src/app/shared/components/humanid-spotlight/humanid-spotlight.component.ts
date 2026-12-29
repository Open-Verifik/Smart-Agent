import { CommonModule } from '@angular/common';
import {
    AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    EventEmitter,
    Input,
    OnDestroy,
    Output,
    inject,
    signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { HUMANID_PRICING, SPOTLIGHT_COMPARISON_ROWS } from './humanid-spotlight.data';

const COUNT_UP_MS = 900;

/**
 * HumanID promotion card: headline liveness price, the no-stored-biometrics promise, and a
 * comparison against typical identity verification providers (never named).
 */
@Component({
    selector: 'humanid-spotlight',
    standalone: true,
    imports: [CommonModule, RouterModule, MatIconModule, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrls: ['./humanid-spotlight.component.scss'],
    templateUrl: './humanid-spotlight.component.html',
})
export class HumanIdSpotlightComponent implements AfterViewInit, OnDestroy {
    private _host = inject<ElementRef<HTMLElement>>(ElementRef);
    private _observer?: IntersectionObserver;
    private _frame: number | null = null;

    @Input() dismissible = false;
    @Output() dismissed = new EventEmitter<void>();

    readonly pricing = HUMANID_PRICING;
    readonly rows = SPOTLIGHT_COMPARISON_ROWS;
    readonly visible = signal(false);
    readonly cents = signal(0);

    ngAfterViewInit(): void {
        const reduceMotion =
            typeof window === 'undefined' ||
            typeof IntersectionObserver === 'undefined' ||
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (reduceMotion) {
            this._reveal(false);
            return;
        }

        this._observer = new IntersectionObserver(
            (entries) => {
                if (!entries.some((entry) => entry.isIntersecting)) return;
                this._observer?.disconnect();
                this._reveal(true);
            },
            { threshold: 0.25 }
        );
        this._observer.observe(this._host.nativeElement);
    }

    ngOnDestroy(): void {
        this._observer?.disconnect();
        if (this._frame != null) window.cancelAnimationFrame(this._frame);
    }

    private _reveal(animate: boolean): void {
        this.visible.set(true);
        const target = Math.round(this.pricing.liveness * 100);
        if (!animate) {
            this.cents.set(target);
            return;
        }

        const start = performance.now();
        const step = (now: number): void => {
            const progress = Math.min(1, (now - start) / COUNT_UP_MS);
            this.cents.set(Math.round(target * (1 - Math.pow(1 - progress, 3))));
            this._frame = progress < 1 ? window.requestAnimationFrame(step) : null;
        };
        this._frame = window.requestAnimationFrame(step);
    }
}
