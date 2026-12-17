import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoModule } from '@jsverse/transloco';
import type { AppLoginRow } from '../smart-access-projects.types';
import { SmartAccessProjectsService } from '../smart-access-projects.service';

@Component({
    selector: 'smart-access-login-detail',
    standalone: true,
    imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule, TranslocoModule],
    template: `
        <div class="flex min-h-screen min-w-0 flex-auto flex-col bg-[#FAFAFA] dark:bg-zinc-950">
            @if (loading()) {
                <div class="flex justify-center py-20"><mat-spinner diameter="36"></mat-spinner></div>
            } @else if (error()) {
                <div class="mx-auto mt-8 w-full max-w-3xl px-5">
                    <div class="rounded-2xl border border-rose-200/90 bg-rose-50/90 p-4 text-sm text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
                        {{ error()! | transloco }}
                    </div>
                </div>
            } @else {
                @if (row(); as r) {
                    <header class="border-b border-zinc-200/80 bg-white px-5 py-5 dark:border-zinc-800 dark:bg-zinc-950 md:px-8 md:py-6">
                        <div class="mx-auto max-w-3xl">
                            <nav class="flex flex-wrap items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                <a routerLink="/chat" class="text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white">{{ 'smartAccessProjects.detail.breadcrumbBrand' | transloco }}</a>
                                <span class="text-zinc-300 dark:text-zinc-700">/</span>
                                <a routerLink="/smart-access/projects" class="text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white">{{ 'smartAccessProjects.title' | transloco }}</a>
                                <span class="text-zinc-300 dark:text-zinc-700">/</span>
                                <a [routerLink]="['/smart-access/projects', projectId]" class="text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white">{{ projectName || projectId }}</a>
                                <span class="text-zinc-300 dark:text-zinc-700">/</span>
                                <a [routerLink]="['/smart-access/projects', projectId, 'records']" class="text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white">{{ 'smartAccessProjects.recordsTitle' | transloco }}</a>
                                <span class="text-zinc-300 dark:text-zinc-700">/</span>
                                <span class="break-all font-mono font-semibold text-zinc-900 dark:text-white">{{ r._id }}</span>
                            </nav>
                            <div class="mt-4 flex items-center gap-3">
                                <button
                                    type="button"
                                    (click)="back()"
                                    class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 shadow-xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                                    [attr.aria-label]="'smartAccessProjects.backToProject' | transloco"
                                >
                                    <mat-icon class="!h-4.5 !w-4.5 !text-[18px]">arrow_back</mat-icon>
                                </button>
                                <div>
                                    <h1 class="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white md:text-2xl">{{ 'smartAccessProjects.loginDetail.title' | transloco }}</h1>
                                    <p class="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">{{ r.status ?? '—' }}</p>
                                </div>
                            </div>
                        </div>
                    </header>
                    <main class="mx-auto w-full max-w-3xl px-5 py-8 md:px-8">
                        <div class="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
                            <div class="flex items-center justify-between gap-4 border-b border-zinc-100 px-5 py-3.5 text-sm dark:border-zinc-800">
                                <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartAccessProjects.colName' | transloco }}</span>
                                <strong class="font-semibold text-zinc-900 dark:text-white">{{ r.name ?? '—' }}</strong>
                            </div>
                            <div class="flex items-center justify-between gap-4 border-b border-zinc-100 px-5 py-3.5 text-sm dark:border-zinc-800">
                                <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartAccessProjects.colEmail' | transloco }}</span>
                                <strong class="font-semibold text-zinc-900 dark:text-white">{{ r.email ?? '—' }}</strong>
                            </div>
                            <div class="flex items-center justify-between gap-4 border-b border-zinc-100 px-5 py-3.5 text-sm dark:border-zinc-800">
                                <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartAccessProjects.colPhone' | transloco }}</span>
                                <strong class="font-semibold tabular-nums text-zinc-900 dark:text-white">{{ r.phone ?? '—' }}</strong>
                            </div>
                            <div class="flex items-center justify-between gap-4 px-5 py-3.5 text-sm">
                                <span class="text-zinc-500 dark:text-zinc-400">{{ 'smartAccessProjects.colCreated' | transloco }}</span>
                                <strong class="font-semibold tabular-nums text-zinc-900 dark:text-white">{{ r.createdAt ?? '—' }}</strong>
                            </div>
                        </div>
                    </main>
                }
            }
        </div>
    `,
    styles: `
        :host {
            display: flex;
            flex: 1 1 auto;
            min-width: 0;
        }
    `,
})
export class AccessLoginDetailComponent implements OnInit {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _projectsService = inject(SmartAccessProjectsService);

    loading = signal(true);
    error = signal<string | null>(null);
    row = signal<AppLoginRow | null>(null);
    projectId = '';
    projectName = '';

    ngOnInit(): void {
        this.projectId = this._route.snapshot.paramMap.get('projectId') ?? '';
        const loginId = this._route.snapshot.paramMap.get('loginId');
        if (!this.projectId || !loginId) {
            void this._router.navigate(['/smart-access/projects']);
            return;
        }
        this._projectsService.getProject(this.projectId).subscribe({
            next: (p) => {
                this.projectName = p?.name ?? '';
            },
        });
        this._projectsService.getAppLogin(loginId).subscribe({
            next: (r) => {
                if (!r) this.error.set('smartAccessProjects.projectNotFound');
                this.row.set(r);
                this.loading.set(false);
            },
            error: () => {
                this.error.set('smartAccessProjects.recordsLoadError');
                this.loading.set(false);
            },
        });
    }

    back(): void {
        void this._router.navigate(['/smart-access/projects', this.projectId, 'records']);
    }
}
