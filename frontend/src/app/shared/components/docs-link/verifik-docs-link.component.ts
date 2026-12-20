import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { getVerifikDocsTopicUrl, type VerifikDocsTopic } from 'app/core/docs/verifik-docs-urls';

export type DocsLinkVariant = 'pill' | 'inline' | 'icon';

@Component({
    selector: 'verifik-docs-link',
    standalone: true,
    imports: [CommonModule, MatIconModule, MatTooltipModule, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <a
            [href]="href()"
            target="_blank"
            rel="noopener noreferrer"
            (click)="$event.stopPropagation()"
            [matTooltip]="tooltipText()"
            [attr.aria-label]="ariaLabel()"
            class="group/docs inline-flex shrink-0 items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1 dark:focus-visible:ring-zinc-100"
            [ngClass]="variantClasses()"
        >
            <mat-icon
                aria-hidden="true"
                class="shrink-0"
                [ngClass]="iconClasses()"
            >
                menu_book
            </mat-icon>
            @if (variant() !== 'icon') {
                <span>{{ labelText() }}</span>
                <mat-icon
                    aria-hidden="true"
                    class="!h-3 !w-3 !text-[12px] opacity-60 transition-transform duration-150 group-hover/docs:translate-x-0.5 group-hover/docs:-translate-y-0.5 group-hover/docs:opacity-100"
                >
                    arrow_outward
                </mat-icon>
            }
        </a>
    `,
})
export class VerifikDocsLinkComponent {
    private _transloco = inject(TranslocoService);
    private _activeLang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang() || 'en',
    });

    topic = input.required<VerifikDocsTopic>();
    variant = input<DocsLinkVariant>('pill');
    labelKey = input<string>('docsLink.label');
    tooltipKey = input<string>('');

    href = computed(() => getVerifikDocsTopicUrl(this.topic(), this._activeLang()));

    labelText = computed(() => {
        const key = this.labelKey();
        const translated = this._transloco.translate(key);
        return translated && translated !== key ? translated : 'Docs';
    });

    tooltipText = computed(() => {
        const key = this.tooltipKey() || `docsLink.topics.${this.topic()}`;
        const translated = this._transloco.translate(key);
        if (translated && translated !== key) return translated;
        const fallback = this._transloco.translate('docsLink.defaultTooltip');
        return fallback && fallback !== 'docsLink.defaultTooltip' ? fallback : 'Read documentation';
    });

    ariaLabel = computed(() => `${this.tooltipText()} (${this.labelText()})`);

    variantClasses = computed(() => {
        switch (this.variant()) {
            case 'icon':
                return 'h-6 w-6 justify-center rounded-full border border-zinc-200/90 bg-zinc-50 text-zinc-500 hover:border-zinc-300 hover:bg-white hover:text-zinc-900 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-100';
            case 'inline':
                return 'gap-1 rounded-md px-1 py-0.5 text-[11px] font-medium text-zinc-500 underline-offset-2 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100';
            case 'pill':
            default:
                return 'gap-1 rounded-full border border-zinc-200/90 bg-zinc-50/90 px-2 py-0.5 text-[11px] font-medium text-zinc-600 hover:border-zinc-300 hover:bg-white hover:text-zinc-900 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-100';
        }
    });

    iconClasses = computed(() => {
        if (this.variant() === 'icon') return '!h-3.5 !w-3.5 !text-[14px]';
        return '!h-3 !w-3 !text-[13px] text-zinc-400 transition-colors group-hover/docs:text-zinc-700 dark:text-zinc-500 dark:group-hover/docs:text-zinc-200';
    });
}
