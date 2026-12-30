import {
    AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    NgZone,
    OnDestroy,
    computed,
    effect,
    inject,
    input,
    viewChild,
} from '@angular/core';

import { Backdrop, backdropTones } from './backdrop';
import { Paint, paintAurora, paintCrystal, paintSilk } from './backdrop-paint';
import { parseHexRgb } from './hex';

const PAINTS: Partial<Record<Backdrop, Paint>> = { aurora: paintAurora, crystal: paintCrystal, silk: paintSilk };

/** A big preview is drawn at this size and stretched. A thumbnail is drawn bigger than it is, to look like the page. */
const MIN_WIDTH = 480;
const MAX_WIDTH = 640;

/** What the hosted pages have behind them, filling the box it is in. That box needs a position and `isolation: isolate`. */
@Component({
    selector: 'page-backdrop',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { 'aria-hidden': 'true', '[attr.data-look]': 'backdrop()', '[style]': 'variables()' },
    styleUrl: './page-backdrop.component.scss',
    template: `
        @if (isPainted()) {
            <canvas #canvas></canvas>
        } @else if (backdrop() !== 'solid') {
            <i></i><i></i><i></i>
        }
    `,
})
export class PageBackdropComponent implements AfterViewInit, OnDestroy {
    backdrop = input<Backdrop>('solid');
    /** The page's own field color. */
    color = input('');
    isDark = input(false);

    readonly canvas = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
    readonly isPainted = computed(() => this.backdrop() in PAINTS);
    readonly variables = computed(() =>
        Object.fromEntries(
            backdropTones(this.backdrop(), this.color()).map((tone, index) => [`--bd-${index + 1}`, (parseHexRgb(tone) || []).join(' ')])
        )
    );

    private readonly _host: HTMLElement = inject(ElementRef).nativeElement;
    private readonly _zone = inject(NgZone);
    private _drawn = '';
    private _frame = 0;
    private _sizes?: ResizeObserver;

    constructor() {
        effect(() => {
            this.backdrop();
            this.color();
            this.isDark();
            this.canvas();
            this._later();
        });
    }

    ngAfterViewInit(): void {
        if (typeof ResizeObserver === 'undefined') return;

        this._zone.runOutsideAngular(() => {
            this._sizes = new ResizeObserver(() => this._later());
            this._sizes.observe(this._host);
        });
    }

    ngOnDestroy(): void {
        cancelAnimationFrame(this._frame);
        this._sizes?.disconnect();
    }

    private _later(): void {
        cancelAnimationFrame(this._frame);
        this._zone.runOutsideAngular(() => (this._frame = requestAnimationFrame(() => this._paint())));
    }

    private _paint(): void {
        const paint = PAINTS[this.backdrop()];
        const canvas = this.canvas()?.nativeElement;
        const { clientHeight, clientWidth } = this._host;

        if (!canvas) this._drawn = '';
        if (!paint || !canvas || !clientHeight || !clientWidth) return;

        const look = [this.backdrop(), this.color(), this.isDark(), clientWidth, clientHeight].join();

        if (look === this._drawn) return;

        const scale = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, clientWidth)) / clientWidth;

        canvas.width = Math.round(clientWidth * scale);
        canvas.height = Math.max(1, Math.round(clientHeight * scale));
        paint(canvas, backdropTones(this.backdrop(), this.color()), this.isDark());
        this._drawn = look;
    }
}
