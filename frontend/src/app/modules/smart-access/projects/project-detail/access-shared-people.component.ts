import { ChangeDetectionStrategy, Component, DestroyRef, Input, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RouterModule } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { Observable, Subscription, catchError, of, switchMap } from 'rxjs';

import { StaffPermissionService } from 'app/core/permissions';
import { SmartAccessProjectsService } from '../smart-access-projects.service';
import type { AuthDirectory, AuthDirectoryAddPreview, AuthDirectoryRemovePreview } from '../smart-access-projects.types';

const NEW_LIST = 'new';
const KNOWN_ERRORS = [
    'directory_has_matching_people',
    'test_mode_mismatch',
    'project_has_too_many_people',
    'project_without_sign_in',
    'directory_busy',
    'directory_name_in_use',
];

/** Who can sign in to a project: its own list of people, or one it shares with other projects. */
@Component({
    selector: 'access-shared-people',
    standalone: true,
    imports: [
        FormsModule,
        MatButtonModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatSelectModule,
        RouterModule,
        TranslocoModule,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <section
            *transloco="let t"
            class="rounded-2xl border border-zinc-200/85 bg-white p-4 shadow-xs sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/90"
        >
            <div class="flex flex-wrap items-start justify-between gap-4">
                <div class="min-w-0 max-w-2xl flex-1 max-sm:basis-full">
                    <h2 class="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">{{ t('smartAccessPeople.card.title') }}</h2>
                    @if (failed()) {
                        <p class="mt-1 text-sm text-zinc-600 dark:text-zinc-300">{{ t('smartAccessPeople.card.load_failed') }}</p>
                    } @else if (!loading()) {
                        <p class="mt-1 break-words text-sm font-medium text-zinc-800 dark:text-zinc-100">
                            {{ directory() ? t('smartAccessPeople.card.shared', { name: directory()!.name }) : t('smartAccessPeople.card.own') }}
                        </p>
                        <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                            {{ t(directory() ? 'smartAccessPeople.card.shared_detail' : 'smartAccessPeople.card.own_detail') }}
                        </p>
                    }
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    @if (failed()) {
                        <button mat-stroked-button type="button" class="!rounded-lg !text-xs" (click)="load()">{{ t('smartAccessPeople.card.retry') }}</button>
                    } @else if (!loading()) {
                        <a mat-stroked-button class="!rounded-lg !text-xs" [routerLink]="['/smart-access/projects', projectId, 'users']">
                            {{ t('smartAccessPeople.card.see_people') }}
                        </a>
                        @if (canUpdate() && !open()) {
                            <button mat-stroked-button type="button" class="!rounded-lg !text-xs" data-testid="open" (click)="start()">
                                {{ t(directory() ? 'smartAccessPeople.stop.start' : 'smartAccessPeople.share.start') }}
                            </button>
                        }
                    }
                </div>
            </div>

            @if (directory(); as list) {
                <div class="mt-4 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    <p class="text-xs text-zinc-600 dark:text-zinc-300">{{ t('smartAccessPeople.card.people', { count: list.peopleCount }) }}</p>
                    <h3 class="mt-3 text-xs font-semibold text-zinc-700 dark:text-zinc-200">{{ t('smartAccessPeople.card.projects') }}</h3>
                    <ul class="mt-2 flex flex-wrap gap-2 text-xs">
                        @for (project of list.projects; track project._id) {
                            <li class="max-w-full truncate rounded-lg border border-zinc-200 px-2.5 py-1 text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">
                                @if (project._id === projectId) {
                                    {{ project.name }} <span class="text-zinc-500 dark:text-zinc-400">({{ t('smartAccessPeople.card.this_project') }})</span>
                                } @else {
                                    <a class="underline underline-offset-2" [routerLink]="['/smart-access/projects', project._id]">{{ project.name }}</a>
                                }
                            </li>
                        }
                        @if (list.projectCount > list.projects.length) {
                            <li class="px-1 py-1 text-zinc-500 dark:text-zinc-400">
                                {{ t('smartAccessPeople.card.hidden', { count: list.projectCount - list.projects.length }) }}
                            </li>
                        }
                    </ul>
                </div>
            }

            @if (open()) {
                <div class="mt-4 border-t border-zinc-100 pt-4 dark:border-zinc-800" data-testid="panel">
                    @if (directory(); as list) {
                        <h3 class="text-sm font-semibold text-zinc-900 dark:text-white">{{ t('smartAccessPeople.stop.title') }}</h3>
                        @if (removal(); as effect) {
                            <ul class="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-300">
                                @if (list.projectCount <= 1) {
                                    <li>{{ t('smartAccessPeople.stop.last') }}</li>
                                } @else {
                                    <li>{{ t('smartAccessPeople.stop.returning', { count: effect.returning }) }}</li>
                                    @if (effect.returningButUsedElsewhere) {
                                        <li>{{ t('smartAccessPeople.stop.elsewhere', { count: effect.returningButUsedElsewhere }) }}</li>
                                    }
                                    @if (effect.stayingButUsedHere) {
                                        <li>{{ t('smartAccessPeople.stop.here', { count: effect.stayingButUsedHere }) }}</li>
                                    }
                                }
                            </ul>
                        }
                    } @else {
                        <div class="grid max-w-2xl grid-cols-1 items-start gap-4 sm:grid-cols-2">
                            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                <mat-label>{{ t('smartAccessPeople.share.which') }}</mat-label>
                                <mat-select [ngModel]="chosen()" (ngModelChange)="choose($event)" [disabled]="saving()">
                                    @for (list of lists(); track list._id) {
                                        <mat-option [value]="list._id">{{ list.name }}</mat-option>
                                    }
                                    <mat-option [value]="newList">{{ t('smartAccessPeople.share.new') }}</mat-option>
                                </mat-select>
                            </mat-form-field>
                            @if (chosen() === newList) {
                                <mat-form-field appearance="outline" subscriptSizing="dynamic">
                                    <mat-label>{{ t('smartAccessPeople.share.name') }}</mat-label>
                                    <input matInput maxlength="80" autocomplete="off" [ngModel]="name()" (ngModelChange)="name.set($event)" [disabled]="saving()" />
                                    <mat-hint>{{ t('smartAccessPeople.share.name_hint') }}</mat-hint>
                                </mat-form-field>
                            }
                        </div>
                        <div aria-live="polite" class="text-sm text-zinc-600 dark:text-zinc-300">
                            @if (checking()) {
                                <p class="mt-3">{{ t('smartAccessPeople.share.checking') }}</p>
                            }
                            @if (addition(); as effect) {
                                <p class="mt-3">
                                    {{
                                        effect.canAdd
                                            ? t('smartAccessPeople.share.joining', { count: effect.peopleCount })
                                            : t('smartAccessPeople.share.matches', { count: effect.matchCount })
                                    }}
                                </p>
                                @if (!effect.canAdd) {
                                    <ul class="mt-2 list-disc space-y-0.5 pl-5 text-xs">
                                        @for (person of effect.matches; track person._id) {
                                            <li class="break-words">{{ person.fullName || person.email || person.phone || person._id }}</li>
                                        }
                                    </ul>
                                }
                            }
                        </div>
                    }
                    @if (error()) {
                        <p
                            role="alert"
                            class="mt-3 rounded-xl border border-rose-200/90 bg-gradient-to-r from-rose-50/95 to-indigo-50/80 p-3 text-sm text-rose-950 dark:border-rose-900/60 dark:from-rose-950/50 dark:to-indigo-950/40 dark:text-rose-100"
                        >
                            {{ t('smartAccessPeople.errors.' + error()) }}
                        </p>
                    }
                    <div class="mt-4 flex flex-wrap gap-2">
                        <button mat-flat-button color="primary" type="button" class="!rounded-lg !text-xs" data-testid="confirm" [disabled]="!ready()" (click)="confirm()">
                            {{ t(saving() ? 'smartAccessPeople.share.saving' : directory() ? 'smartAccessPeople.stop.confirm' : 'smartAccessPeople.share.confirm') }}
                        </button>
                        <button mat-button type="button" class="!rounded-lg !text-xs" [disabled]="saving()" (click)="open.set(false)">{{ t('smartAccessPeople.cancel') }}</button>
                    </div>
                </div>
            }

            <p role="status" class="text-xs font-medium text-emerald-700 dark:text-emerald-300" [class.mt-3]="done()">
                {{ done() ? t(done()!) : '' }}
            </p>
        </section>
    `,
})
export class AccessSharedPeopleComponent {
    private _projects = inject(SmartAccessProjectsService);
    private _permissions = inject(StaffPermissionService);
    private _destroyRef = inject(DestroyRef);
    private _preview?: Subscription;
    private _loading?: Subscription;

    @Input({ required: true }) set projectId(value: string) {
        this._projectId = value;
        this.done.set(null);
        this.load();
    }
    get projectId(): string {
        return this._projectId;
    }
    private _projectId = '';

    readonly newList = NEW_LIST;

    loading = signal(true);
    failed = signal(false);
    directory = signal<AuthDirectory | null>(null);
    lists = signal<AuthDirectory[]>([]);

    open = signal(false);
    chosen = signal<string>(NEW_LIST);
    name = signal('');
    checking = signal(false);
    addition = signal<AuthDirectoryAddPreview | null>(null);
    removal = signal<AuthDirectoryRemovePreview | null>(null);
    saving = signal(false);
    error = signal<string | null>(null);
    done = signal<string | null>(null);

    ready = computed(() => {
        if (this.saving()) return false;
        if (this.directory()) return Boolean(this.removal());

        return this.chosen() === NEW_LIST ? Boolean(this.name().trim()) : Boolean(this.addition()?.canAdd);
    });

    canUpdate(): boolean {
        return this._permissions.can('smartAccess', 'update');
    }

    load(): void {
        this._loading?.unsubscribe();
        this._preview?.unsubscribe();
        this.open.set(false);
        this.loading.set(true);
        this.failed.set(false);
        this.directory.set(null);
        if (!this.projectId) return;

        this._loading = this._projects
            .listDirectories(this.projectId)
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: ([directory]) => {
                    this.directory.set(directory ?? null);
                    this.loading.set(false);
                },
                error: () => {
                    this.failed.set(true);
                    this.loading.set(false);
                },
            });
    }

    start(): void {
        const directory = this.directory();

        this.done.set(null);
        this.error.set(null);
        this.removal.set(null);
        this.name.set('');
        this.open.set(true);

        if (directory) {
            this._show(this._projects.previewDirectoryRemove(directory._id, this.projectId), (effect) => this.removal.set(effect));
            return;
        }

        this.choose(NEW_LIST);
        this._show(this._projects.listDirectories(), (lists) => {
            this.lists.set(lists);
            if (lists.length) this.choose(lists[0]._id);
        });
    }

    choose(listId: string): void {
        this._preview?.unsubscribe();
        this.checking.set(false);
        this.chosen.set(listId);
        this.addition.set(null);
        this.error.set(null);
        if (listId === NEW_LIST) return;

        this.checking.set(true);
        this._show(this._projects.previewDirectoryAdd(listId, this.projectId), (effect) => this.addition.set(effect));
    }

    confirm(): void {
        if (!this.ready()) return;

        const directory = this.directory();
        const work: Observable<unknown> = directory
            ? this._stopSharing(directory)
            : this.chosen() === NEW_LIST
              ? this._projects.createDirectory(this.name().trim(), this.projectId)
              : this._projects.addToDirectory(this.chosen(), this.projectId);

        this.saving.set(true);
        this.error.set(null);
        work.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
            next: () => {
                this.saving.set(false);
                this.done.set(directory ? 'smartAccessPeople.stop.done' : 'smartAccessPeople.share.done');
                this.load();
            },
            error: (error) => {
                this.saving.set(false);
                this._fail(error);
            },
        });
    }

    /** A list nobody uses any more goes away with its last project. If that fails, an empty list stays, which is harmless. */
    private _stopSharing(directory: AuthDirectory): Observable<unknown> {
        const stop = this._projects.removeFromDirectory(directory._id, this.projectId);

        if (directory.projectCount > 1) return stop;

        return stop.pipe(switchMap(() => this._projects.deleteDirectory(directory._id).pipe(catchError(() => of(null)))));
    }

    private _show<T>(source: Observable<T>, show: (value: T) => void): void {
        this._preview?.unsubscribe();
        this._preview = source.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
            next: (value) => {
                this.checking.set(false);
                show(value);
            },
            error: (error) => {
                this.checking.set(false);
                this._fail(error);
            },
        });
    }

    private _fail(error: { error?: { message?: string } }): void {
        const reason = error?.error?.message ?? '';

        this.error.set(KNOWN_ERRORS.includes(reason) ? reason : 'other');
    }
}
