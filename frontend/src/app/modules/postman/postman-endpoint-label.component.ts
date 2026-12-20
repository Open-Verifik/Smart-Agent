import { CommonModule, DOCUMENT } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    ElementRef,
    ViewEncapsulation,
    computed,
    inject,
    input,
    signal,
    viewChild,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltip, MatTooltipModule, TooltipPosition } from '@angular/material/tooltip';
import {
    PostmanCountryFlagUi,
    postmanCountryFlagUi,
    stripCountryPrefixFromTitle,
} from './postman-country.util';

@Component({
    selector: 'postman-endpoint-label',
    standalone: true,
    imports: [CommonModule, MatIconModule, MatTooltipModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None,
    host: {
        class: 'block min-w-0 w-full',
    },
    styles: [
        `
            .mat-mdc-tooltip-panel:has(.postman-endpoint-tooltip),
            .mat-mdc-tooltip-panel.postman-endpoint-tooltip,
            .mat-mdc-tooltip.postman-endpoint-tooltip,
            .mat-mdc-tooltip.postman-endpoint-tooltip * {
                pointer-events: none !important;
            }

            .mat-mdc-tooltip.postman-endpoint-tooltip {
                filter: none !important;
            }

            .mat-mdc-tooltip-panel-right .mat-mdc-tooltip.postman-endpoint-tooltip {
                margin-inline-start: 8px !important;
            }

            .mat-mdc-tooltip.postman-endpoint-tooltip::after {
                display: none !important;
                content: none !important;
            }

            .mat-mdc-tooltip.postman-endpoint-tooltip .mdc-tooltip__surface {
                background-color: #18181b !important;
                color: #fafafa !important;
                border: 1px solid rgb(39 39 42 / 0.9) !important;
                border-radius: 8px !important;
                padding: 6px 10px !important;
                max-width: 260px !important;
                font-size: 12px !important;
                font-weight: 500 !important;
                line-height: 1.35 !important;
                box-shadow: 0 10px 24px -8px rgb(9 9 11 / 0.35) !important;
            }

            .dark .mat-mdc-tooltip.postman-endpoint-tooltip .mdc-tooltip__surface {
                background-color: #18181b !important;
                color: #f4f4f5 !important;
                border: 1px solid rgb(82 82 91 / 0.95) !important;
                box-shadow: 0 12px 28px -6px rgb(0 0 0 / 0.65) !important;
            }
        `,
    ],
    template: `
        <span
            #tooltipTrigger="matTooltip"
            class="flex w-full min-w-0 items-center gap-1.5"
            [matTooltip]="tooltipText()"
            [matTooltipPosition]="tooltipPosition()"
            [matTooltipDisabled]="!shouldShowTooltip()"
            [matTooltipShowDelay]="350"
            [matTooltipHideDelay]="0"
            matTooltipTouchGestures="off"
            matTooltipClass="postman-endpoint-tooltip"
            (mouseenter)="onTooltipTriggerEnter()"
            (focusin)="onTooltipTriggerEnter()"
            (mouseleave)="dismissTooltip()"
            (focusout)="dismissTooltip()"
            (pointerdown)="dismissTooltip()"
            (click)="dismissTooltip()"
        >
            @if (showFlag() && country()) {
                @switch (flagUi().k) {
                    @case ('img') {
                        <img
                            [src]="$any(flagUi()).src"
                            alt=""
                            width="20"
                            height="20"
                            decoding="async"
                            loading="lazy"
                            class="flex-shrink-0 rounded-full object-cover shadow-sm ring-1 ring-black/10 dark:ring-white/15"
                            [class.h-3.5]="size() === 'sm'"
                            [class.w-3.5]="size() === 'sm'"
                            [class.h-5]="size() === 'md'"
                            [class.w-5]="size() === 'md'"
                        />
                    }
                    @case ('globe') {
                        <mat-icon
                            class="flex-shrink-0 text-slate-500 dark:text-slate-400"
                            [class.!w-3.5]="size() === 'sm'"
                            [class.!h-3.5]="size() === 'sm'"
                            [class.!text-[14px]]="size() === 'sm'"
                            [class.!w-5]="size() === 'md'"
                            [class.!h-5]="size() === 'md'"
                            [class.!text-[20px]]="size() === 'md'"
                        >
                            public
                        </mat-icon>
                    }
                    @case ('initials') {
                        <span
                            class="flex-shrink-0 rounded-full bg-slate-200 text-center font-bold leading-none text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                            [class.text-[8px]]="size() === 'sm'"
                            [class.px-1]="size() === 'sm'"
                            [class.py-0.5]="size() === 'sm'"
                            [class.text-[10px]]="size() === 'md'"
                            [class.px-1.5]="size() === 'md'"
                            [class.py-1]="size() === 'md'"
                        >
                            {{ $any(flagUi()).text }}
                        </span>
                    }
                }
            }
            <span
                #titleEl
                class="min-w-0 flex-1"
                [class.truncate]="truncate() && maxLines() < 2"
                [class.line-clamp-2]="maxLines() >= 2"
                [class.leading-snug]="maxLines() >= 2"
                [class.text-xl]="size() === 'md'"
                [class.font-bold]="size() === 'md'"
            >
                {{ displayTitle() }}
            </span>
        </span>
    `,
})
export class PostmanEndpointLabelComponent {
    private _document = inject(DOCUMENT, { optional: true });
    private _destroyRef = inject(DestroyRef);

    title = input.required<string>();
    /** Tooltip text; defaults to `title`. Pass catalog/full title when `title` is already stripped. */
    tooltipTitle = input<string | null | undefined>();
    /** Default `'right'` so sidebar tooltips open beside the list without overlapping adjacent rows below. */
    tooltipPosition = input<TooltipPosition>('right');
    /** When true, `title` is shown as-is (already resolved/stripped by postman-endpoint-copy). */
    preformatted = input(false);
    country = input<string | null | undefined>();
    size = input<'sm' | 'md'>('sm');
    truncate = input(true);
    /** Sidebar rows wrap to two lines so a long name stays readable. */
    maxLines = input(1);
    showFlag = input(true);

    private titleElRef = viewChild<ElementRef<HTMLElement>>('titleEl');
    private tooltipRef = viewChild<MatTooltip>('tooltipTrigger');
    private _isOverflowing = signal(false);
    private _scrollListenerAttached = false;
    private readonly _onScrollDismiss = (): void => {
        this.dismissTooltip();
    };

    constructor() {
        this._destroyRef.onDestroy(() => {
            this._detachScrollListener();
        });
    }

    tooltipText = computed(() => (this.tooltipTitle()?.trim() || this.title()?.trim()) ?? '');

    displayTitle = computed(() => {
        const raw = this.title()?.trim() ?? '';
        if (this.preformatted()) {
            return raw;
        }
        return stripCountryPrefixFromTitle(raw, this.country() ?? undefined);
    });

    shouldShowTooltip = computed(() => {
        const tip = this.tooltipText();
        if (!tip) return false;
        if (tip !== this.displayTitle()) return true;
        return this._isOverflowing();
    });

    flagUi = computed((): PostmanCountryFlagUi => {
        const country = this.country();
        if (!country) {
            return { k: 'initials', text: '?' };
        }
        return postmanCountryFlagUi(country);
    });

    onTooltipTriggerEnter(): void {
        this.refreshTruncation();
        this._attachScrollListener();
    }

    refreshTruncation(): void {
        const el = this.titleElRef()?.nativeElement;
        if (!el) {
            this._isOverflowing.set(false);
            return;
        }
        this._isOverflowing.set(
            el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1
        );
    }

    dismissTooltip(): void {
        this._detachScrollListener();
        this.tooltipRef()?.hide(0);
    }

    private _attachScrollListener(): void {
        if (this._scrollListenerAttached || !this._document) {
            return;
        }
        this._document.addEventListener('scroll', this._onScrollDismiss, {
            capture: true,
            passive: true,
        });
        this._scrollListenerAttached = true;
    }

    private _detachScrollListener(): void {
        if (!this._scrollListenerAttached || !this._document) {
            return;
        }
        this._document.removeEventListener('scroll', this._onScrollDismiss, true);
        this._scrollListenerAttached = false;
    }
}
