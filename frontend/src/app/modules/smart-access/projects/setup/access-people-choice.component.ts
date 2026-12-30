import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, EventEmitter, OnInit, Output, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoModule } from '@jsverse/transloco';

import { SmartAccessProjectsService } from '../smart-access-projects.service';
import type { AuthDirectory } from '../smart-access-projects.types';

let nextId = 0;

/**
 * For a new project: start with its own list of people, or use one the account already shares.
 * Accounts with no shared list see nothing, so their setup stays as it is.
 */
@Component({
    selector: 'access-people-choice',
    standalone: true,
    imports: [NgClass, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <ng-container *transloco="let t">
            @if (lists().length) {
                <div class="mt-5" role="radiogroup" [attr.aria-labelledby]="groupName">
                    <div [id]="groupName" class="mb-3 text-sm font-semibold text-zinc-900 dark:text-white">{{ t('smartAccessPeople.setup.title') }}</div>
                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <label class="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-solid bg-white p-4 transition-colors focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 dark:bg-zinc-900 dark:focus-within:ring-offset-zinc-900" [ngClass]="chosen() ? idleClass : pickedClass">
                            <input type="radio" class="mt-0.5 accent-indigo-600" [name]="groupName" [checked]="!chosen()" (change)="choose('')" />
                            <span class="min-w-0">
                                <span class="block text-sm font-semibold text-zinc-900 dark:text-white">{{ t('smartAccessPeople.setup.own') }}</span>
                                <span class="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">{{ t('smartAccessPeople.setup.own_detail') }}</span>
                            </span>
                        </label>
                        @for (list of lists(); track list._id) {
                            <label class="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-solid bg-white p-4 transition-colors focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 dark:bg-zinc-900 dark:focus-within:ring-offset-zinc-900" [ngClass]="chosen() === list._id ? pickedClass : idleClass">
                                <input type="radio" class="mt-0.5 accent-indigo-600" [name]="groupName" [checked]="chosen() === list._id" (change)="choose(list._id)" />
                                <span class="min-w-0">
                                    <span class="block break-words text-sm font-semibold text-zinc-900 dark:text-white">{{ list.name }}</span>
                                    <span class="mt-0.5 block break-words text-xs text-zinc-500 dark:text-zinc-400">
                                        {{
                                            list.projects.length
                                                ? t('smartAccessPeople.setup.shared_detail', { projects: names(list) })
                                                : list.projectCount
                                                  ? t('smartAccessPeople.card.hidden', { count: list.projectCount })
                                                  : t('smartAccessPeople.setup.unused')
                                        }}
                                    </span>
                                </span>
                            </label>
                        }
                    </div>
                </div>
            }
        </ng-container>
    `,
})
export class AccessPeopleChoiceComponent implements OnInit {
    private _projects = inject(SmartAccessProjectsService);
    private _destroyRef = inject(DestroyRef);

    /** The shared list picked, or an empty text for the project's own list. */
    @Output() readonly choice = new EventEmitter<string>();

    readonly groupName = `people-choice-${nextId++}`;

    readonly pickedClass = 'border-indigo-600 dark:border-indigo-400';
    readonly idleClass = 'border-zinc-200 dark:border-zinc-700';

    lists = signal<AuthDirectory[]>([]);
    chosen = signal('');

    ngOnInit(): void {
        this._projects
            .listDirectories()
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (lists) => this.lists.set(lists),
                // Without the lists the project gets its own, and can join one later from its page.
                error: () => this.lists.set([]),
            });
    }

    choose(listId: string): void {
        this.chosen.set(listId);
        this.choice.emit(listId);
    }

    names(list: AuthDirectory): string {
        return list.projects.map((project) => project.name).join(', ');
    }
}
