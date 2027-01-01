import { Directive, ElementRef, inject, NgZone, OnDestroy, OnInit } from '@angular/core';

/** The farthest the content trails behind the page, in pixels. Smaller than the gap above it, so it never leaves the window. */
const MAX_TRAIL = 18;
/** A bigger move in one go is a jump (a dialog closing, the Home key), which isn't followed with a glide. */
const JUMP = 600;

/** Where the content is one frame later: part of the page's move is added, and the rest settles back to zero. */
export function nextTrail(trail: number, moved: number, elapsedMs: number): number {
    const added = Math.abs(moved) > JUMP ? 0 : moved * 0.18;
    const settled = (trail - added) * Math.exp(-elapsedMs / 110);
    const kept = Math.max(-MAX_TRAIL, Math.min(MAX_TRAIL, settled));
    return Math.abs(kept) < 0.2 ? 0 : kept;
}

/**
 * For a `position: sticky` column: while it stands still in the window, its content glides a little behind the page and
 * settles, and it lifts with a shadow. CSS does the sticking, so without this directive the column still follows.
 *
 * The `follows-window` class also makes the layout's wrappers let the column stick (see `layout.component.scss`).
 */
@Directive({
    selector: '[followWindow]',
    host: { class: 'follows-window' },
})
export class FollowWindowDirective implements OnInit, OnDestroy {
    private _el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    private _zone = inject(NgZone);

    private _frame = 0;
    private _trail = 0;
    private _lastY = 0;
    private _lastTime = 0;

    private _onScroll = (): void => {
        if (this._frame) return;
        this._lastTime = performance.now();
        this._frame = requestAnimationFrame(this._step);
    };

    private _step = (now: number): void => {
        const y = window.scrollY;
        const moved = y - this._lastY;
        const elapsed = Math.max(1, Math.min(50, now - this._lastTime));
        this._lastY = y;
        this._lastTime = now;

        const stuck = this._isStuck();
        this._el.classList.toggle('is-stuck', stuck);

        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this._trail = stuck && !still ? nextTrail(this._trail, moved, elapsed) : 0;
        const content = this._el.firstElementChild as HTMLElement | null;
        if (content) content.style.transform = this._trail ? `translate3d(0, ${this._trail.toFixed(2)}px, 0)` : '';

        this._frame = this._trail ? requestAnimationFrame(this._step) : 0;
    };

    ngOnInit(): void {
        this._lastY = window.scrollY;
        this._zone.runOutsideAngular(() => window.addEventListener('scroll', this._onScroll, { passive: true }));
    }

    ngOnDestroy(): void {
        window.removeEventListener('scroll', this._onScroll);
        cancelAnimationFrame(this._frame);
    }

    /** Held at its `top` by the browser, and not yet pushed up by the end of the row it stands in. */
    private _isStuck(): boolean {
        const style = getComputedStyle(this._el);
        if (style.position !== 'sticky') return false;
        const box = this._el.getBoundingClientRect();
        const row = this._el.parentElement?.getBoundingClientRect();
        return Math.abs(box.top - parseFloat(style.top)) < 1 && !!row && row.top < box.top - 1;
    }
}
