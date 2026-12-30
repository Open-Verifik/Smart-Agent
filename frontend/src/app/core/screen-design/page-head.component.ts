import { ChangeDetectionStrategy, Component, ElementRef, input, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DesignSwitchComponent } from './design-switch.component';

/** The admin panel's page header: where you are, the title and what the page is for. */
@Component({
    selector: 'page-head',
    standalone: true,
    imports: [DesignSwitchComponent, RouterLink],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'block' },
    styles: `
        h1:focus {
            outline: 0;
        }
    `,
    template: `
        <header
            class="border-b border-stone-200/90 bg-white/90 px-4 py-4 dark:border-gray-800 dark:bg-gray-950/90 md:px-8 md:py-6"
        >
            <div class="mx-auto flex w-full max-w-7xl flex-col gap-4">
                <div
                    class="flex flex-wrap items-center text-xs font-medium leading-none text-stone-600 dark:text-stone-300"
                >
                    <a routerLink="/home" class="underline-offset-4 hover:underline">Verifik</a>
                    @for (step of steps(); track step.name) {
                        <svg
                            class="mx-1.5 h-4 w-4 fill-none stroke-current text-stone-400"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path d="M9 6l6 6-6 6" />
                        </svg>
                        @if (step.link) {
                            <a
                                [routerLink]="step.link"
                                class="underline-offset-4 hover:underline"
                                >{{ step.name }}</a
                            >
                        } @else {
                            <span>{{ step.name }}</span>
                        }
                    }
                </div>
                <div class="flex flex-wrap items-start justify-between gap-4">
                    <div class="min-w-0 max-w-2xl">
                        <h1
                            #heading
                            tabindex="-1"
                            class="text-2xl font-semibold tracking-tight text-stone-950 [overflow-wrap:anywhere] dark:text-white md:text-3xl"
                        >
                            {{ name() }}
                        </h1>
                        @if (about()) {
                            <p
                                class="mt-2 text-sm leading-6 text-stone-500 dark:text-stone-400 md:text-base"
                            >
                                {{ about() }}
                            </p>
                        }
                    </div>
                    <div class="flex flex-wrap items-center gap-3">
                        @if (hasSwitch()) {
                            <design-switch />
                        }
                        <ng-content />
                    </div>
                </div>
            </div>
        </header>
    `,
})
export class PageHeadComponent {
    readonly name = input.required<string>();
    readonly about = input('');
    readonly steps = input<{ name: string; link?: string | unknown[] }[]>([]);
    readonly hasSwitch = input(true);

    private readonly _heading = viewChild<ElementRef<HTMLElement>>('heading');

    get heading(): HTMLElement | undefined {
        return this._heading()?.nativeElement;
    }
}
