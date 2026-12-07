import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    ElementRef,
    HostListener,
    inject,
    output,
    signal,
    viewChild,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoPipe } from '@jsverse/transloco';

const TOUR_SEEN_KEY = 'postman.tourSeen.v1';

export interface PostmanTourStep {
    targetId: 'country' | 'categories' | 'params' | 'send' | 'response';
    titleKey: string;
    bodyKey: string;
    tipKey: string;
    requireEndpoint: boolean;
}

const POSTMAN_TOUR_STEPS: readonly PostmanTourStep[] = [
    {
        targetId: 'country',
        titleKey: 'postman.tour.step1Title',
        bodyKey: 'postman.tour.step1Body',
        tipKey: 'postman.tour.step1Tip',
        requireEndpoint: false,
    },
    {
        targetId: 'categories',
        titleKey: 'postman.tour.step2Title',
        bodyKey: 'postman.tour.step2Body',
        tipKey: 'postman.tour.step2Tip',
        requireEndpoint: false,
    },
    {
        targetId: 'params',
        titleKey: 'postman.tour.step3Title',
        bodyKey: 'postman.tour.step3Body',
        tipKey: 'postman.tour.step3Tip',
        requireEndpoint: true,
    },
    {
        targetId: 'send',
        titleKey: 'postman.tour.step4Title',
        bodyKey: 'postman.tour.step4Body',
        tipKey: 'postman.tour.step4Tip',
        requireEndpoint: true,
    },
    {
        targetId: 'response',
        titleKey: 'postman.tour.step5Title',
        bodyKey: 'postman.tour.step5Body',
        tipKey: 'postman.tour.step5Tip',
        requireEndpoint: true,
    },
] as const;

const _readTourSeen = (): boolean => {
    try {
        return localStorage.getItem(TOUR_SEEN_KEY) === '1';
    } catch {
        return false;
    }
};

@Component({
    selector: 'postman-tour',
    standalone: true,
    imports: [CommonModule, MatIconModule, TranslocoPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <div
            #tourPopover
            id="postman-guided-tour"
            [attr.popover]="'manual'"
            role="dialog"
            aria-labelledby="postman-tour-title"
            class="postman-tour-card"
            [class.postman-tour-card--fallback-open]="fallbackOpen()"
        >
            @if (currentStep(); as step) {
                <div
                    class="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3.5 py-2 dark:border-slate-800 dark:bg-slate-950/70"
                >
                    <span
                        class="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400"
                    >
                        {{
                            'postman.tour.stepCounter'
                                | transloco
                                    : {
                                          current: activeStepIndex()! + 1,
                                          total: totalSteps,
                                      }
                        }}
                    </span>
                    <button
                        type="button"
                        (click)="close()"
                        [attr.aria-label]="'postman.tour.close' | transloco"
                        class="inline-flex h-6 w-6 items-center justify-center rounded text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                    >
                        <mat-icon class="!h-4 !w-4 !text-[16px]" aria-hidden="true">close</mat-icon>
                    </button>
                </div>

                <div class="p-3.5">
                    <h2
                        id="postman-tour-title"
                        class="text-sm font-semibold text-slate-900 dark:text-slate-100"
                    >
                        {{ step.titleKey | transloco }}
                    </h2>
                    <p
                        class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                        {{ step.bodyKey | transloco }}
                    </p>
                    <div
                        class="mt-2.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400"
                    >
                        {{ step.tipKey | transloco }}
                    </div>
                </div>

                <div
                    class="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/70"
                >
                    <button
                        type="button"
                        (click)="close()"
                        class="text-xs font-medium text-slate-500 transition-colors hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-slate-400 dark:hover:text-white"
                    >
                        {{ 'postman.tour.skip' | transloco }}
                    </button>
                    <div class="flex items-center gap-1.5">
                        @if (activeStepIndex()! > 0) {
                            <button
                                type="button"
                                (click)="previous()"
                                class="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-white"
                            >
                                {{ 'postman.tour.back' | transloco }}
                            </button>
                        }
                        <button
                            #nextBtn
                            type="button"
                            (click)="next()"
                            class="rounded-md bg-blue-600 px-3 py-1 text-xs font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:bg-blue-500 dark:hover:bg-blue-600"
                        >
                            {{
                                (isLastStep() ? 'postman.tour.done' : 'postman.tour.next')
                                    | transloco
                            }}
                        </button>
                    </div>
                </div>
            }
        </div>
    `,
    styles: [
        `
            :host {
                display: contents;
            }

            [popover].postman-tour-card {
                position: fixed;
                inset: auto;
                margin: 0;
                padding: 0;
                width: min(22.5rem, calc(100vw - 1.5rem));
                border: 1px solid rgb(191 219 254);
                border-radius: 0.875rem;
                background: #ffffff;
                color: rgb(15 23 42);
                box-shadow:
                    0 22px 48px -12px rgb(15 23 42 / 0.28),
                    0 4px 14px -2px rgb(15 23 42 / 0.12);
                overflow: hidden;
                z-index: 80;
            }

            :host-context(.dark) [popover].postman-tour-card {
                border-color: rgb(59 130 246 / 0.45);
                background: rgb(15 23 42);
                color: rgb(248 250 252);
                box-shadow:
                    0 24px 52px -12px rgb(0 0 0 / 0.6),
                    0 4px 14px -2px rgb(0 0 0 / 0.4);
            }

            [popover].postman-tour-card:is(:popover-open, .\\:popover-open),
            .postman-tour-card.postman-tour-card--fallback-open {
                display: block;
                animation: postman-tour-pop 160ms ease-out both;
            }

            @media (prefers-reduced-motion: no-preference) {
                [popover].postman-tour-card:is(:popover-open, .\\:popover-open),
                .postman-tour-card.postman-tour-card--fallback-open {
                    animation: postman-tour-pop-scale 200ms ease-out both;
                }
            }

            @keyframes postman-tour-pop {
                from {
                    opacity: 0;
                }
            }

            @keyframes postman-tour-pop-scale {
                from {
                    opacity: 0;
                    scale: 0.96;
                }
            }
        `,
    ],
})
export class PostmanTourComponent {
    private _destroyRef = inject(DestroyRef);

    readonly ensureEndpoint = output<void>();
    readonly stepPrepare = output<PostmanTourStep>();
    readonly tourSeenChange = output<boolean>();

    readonly tourPopover = viewChild<ElementRef<HTMLElement>>('tourPopover');
    readonly nextBtn = viewChild<ElementRef<HTMLButtonElement>>('nextBtn');

    readonly totalSteps = POSTMAN_TOUR_STEPS.length;
    readonly activeStepIndex = signal<number | null>(null);
    readonly tourSeen = signal<boolean>(_readTourSeen());
    readonly fallbackOpen = signal(false);

    private _highlightedEl: HTMLElement | null = null;
    private _prevTriggerEl: HTMLElement | null = null;

    constructor() {
        this._destroyRef.onDestroy(() => this._clearHighlight());
    }

    currentStep(): PostmanTourStep | null {
        const idx = this.activeStepIndex();
        return idx === null ? null : (POSTMAN_TOUR_STEPS[idx] ?? null);
    }

    isLastStep(): boolean {
        return this.activeStepIndex() === this.totalSteps - 1;
    }

    start(stepIndex = 0): void {
        if (typeof document !== 'undefined') {
            this._prevTriggerEl = document.activeElement as HTMLElement | null;
        }
        this._markSeen();
        this._goToStep(stepIndex);
    }

    next(): void {
        const idx = this.activeStepIndex();
        if (idx === null) return;
        if (idx + 1 >= this.totalSteps) {
            this.close();
            return;
        }
        this._goToStep(idx + 1);
    }

    previous(): void {
        const idx = this.activeStepIndex();
        if (idx === null || idx <= 0) return;
        this._goToStep(idx - 1);
    }

    close(): void {
        this._clearHighlight();
        this.activeStepIndex.set(null);
        const pop = this.tourPopover()?.nativeElement as
            | (HTMLElement & { hidePopover?: () => void })
            | undefined;
        if (pop && typeof pop.hidePopover === 'function') {
            try {
                if (pop.matches(':popover-open')) {
                    pop.hidePopover();
                }
            } catch {
                // Ignore if already closed
            }
        }
        this.fallbackOpen.set(false);
        this._prevTriggerEl?.focus?.();
        this._prevTriggerEl = null;
    }

    @HostListener('window:resize')
    onWindowResize(): void {
        if (this.activeStepIndex() !== null) {
            this._positionCurrentStep();
        }
    }

    @HostListener('document:keydown.escape')
    onEscape(): void {
        if (this.activeStepIndex() !== null) {
            this.close();
        }
    }

    private _goToStep(index: number): void {
        const step = POSTMAN_TOUR_STEPS[index];
        if (!step) {
            this.close();
            return;
        }
        this.activeStepIndex.set(index);
        if (step.requireEndpoint) {
            this.ensureEndpoint.emit();
        }
        this.stepPrepare.emit(step);

        queueMicrotask(() => {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    this._openPopover();
                    this._positionCurrentStep();
                    this.nextBtn()?.nativeElement.focus({ preventScroll: true });
                });
            });
        });
    }

    private _openPopover(): void {
        const pop = this.tourPopover()?.nativeElement as
            | (HTMLElement & { showPopover?: () => void })
            | undefined;
        if (!pop) return;
        if (typeof pop.showPopover === 'function') {
            try {
                if (!pop.matches(':popover-open')) {
                    pop.showPopover();
                }
            } catch {
                // Ignore if already open
            }
        } else {
            this.fallbackOpen.set(true);
        }
    }

    private _positionCurrentStep(): void {
        const step = this.currentStep();
        const pop = this.tourPopover()?.nativeElement;
        if (!step || !pop || typeof document === 'undefined') return;

        this._clearHighlight();

        const target = document.querySelector<HTMLElement>(
            `[data-tour-target="${step.targetId}"]`
        );

        const cardW = Math.min(360, window.innerWidth - 24);
        const cardH = pop.offsetHeight || 220;

        if (!target || target.offsetParent === null) {
            // Centered fallback if target is offscreen / hidden on narrow viewport
            pop.style.left = `${Math.max(12, Math.round((window.innerWidth - cardW) / 2))}px`;
            pop.style.top = `${Math.max(16, Math.round((window.innerHeight - cardH) / 2))}px`;
            return;
        }

        target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
        this._applyHighlight(target);

        const rect = target.getBoundingClientRect();
        let left = rect.right + 14;
        let top = rect.top;

        if (left + cardW > window.innerWidth - 12) {
            left = Math.max(12, Math.min(rect.left, window.innerWidth - cardW - 12));
            top = rect.bottom + 12;
        }
        if (top + cardH > window.innerHeight - 12) {
            top = Math.max(12, rect.top - cardH - 12);
        }
        if (top < 12) {
            top = 12;
        }

        pop.style.left = `${Math.round(left)}px`;
        pop.style.top = `${Math.round(top)}px`;
    }

    private _applyHighlight(el: HTMLElement): void {
        this._highlightedEl = el;
        el.dataset['postmanTourOrigShadow'] = el.style.boxShadow || '';
        el.dataset['postmanTourOrigRadius'] = el.style.borderRadius || '';
        el.dataset['postmanTourOrigZIndex'] = el.style.zIndex || '';
        el.style.boxShadow = '0 0 0 2px rgb(37 99 235), 0 0 0 6px rgb(37 99 235 / 0.18)';
        if (!el.style.borderRadius) {
            el.style.borderRadius = '0.5rem';
        }
        el.style.zIndex = '25';
    }

    private _clearHighlight(): void {
        if (!this._highlightedEl) return;
        const el = this._highlightedEl;
        el.style.boxShadow = el.dataset['postmanTourOrigShadow'] ?? '';
        el.style.borderRadius = el.dataset['postmanTourOrigRadius'] ?? '';
        el.style.zIndex = el.dataset['postmanTourOrigZIndex'] ?? '';
        delete el.dataset['postmanTourOrigShadow'];
        delete el.dataset['postmanTourOrigRadius'];
        delete el.dataset['postmanTourOrigZIndex'];
        this._highlightedEl = null;
    }

    private _markSeen(): void {
        if (this.tourSeen()) return;
        this.tourSeen.set(true);
        this.tourSeenChange.emit(true);
        try {
            localStorage.setItem(TOUR_SEEN_KEY, '1');
        } catch {
            // Ignore storage errors
        }
    }
}
