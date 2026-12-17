import { Clipboard, ClipboardModule } from '@angular/cdk/clipboard';
import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslocoModule } from '@jsverse/transloco';
import { DateTime } from 'luxon';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'environments/environment';
import {
    StaffPermissionService,
    TeamFilterSelectComponent,
    extractProjectTeam,
    type ProjectTeamRef,
    type TeamDto,
} from 'app/core/permissions';
import { AuthRequiredGateService } from 'app/core/services/auth-required-gate.service';
import { VerifikDocsLinkComponent } from 'app/shared/components/docs-link/verifik-docs-link.component';
import {
    hasActiveUnmigratedLegacyPlan,
    type UnifiedBillingSettingsSnapshot,
} from '../../../smart-enroll/projects/unified-billing.util';
import { UnifiedCreditChipComponent } from '../../../smart-enroll/projects/unified-credit-chip.component';
import { smartAccessLoginFlow } from '../login-flow.util';
import { isIncompleteSmartAccessWizard, resumeStepIndex } from '../setup/smart-access-setup-draft.util';
import type { AccessProject, AccessProjectFlow } from '../smart-access-projects.types';
import type { EnrollProjectMember } from '../../../smart-enroll/projects/smart-enroll-projects.types';
import { SmartAccessProjectsService } from '../smart-access-projects.service';

export type ProjectStatusFilter = 'all' | 'active' | 'draft';
export type ProjectViewMode = 'cards' | 'table';

@Component({
    selector: 'smart-access-project-list',
    standalone: true,
    imports: [
        ClipboardModule,
        CommonModule,
        RouterModule,
        MatButtonModule,
        MatIconModule,
        MatMenuModule,
        MatProgressSpinnerModule,
        MatSlideToggleModule,
        TranslocoModule,
        TeamFilterSelectComponent,
        UnifiedCreditChipComponent,
        VerifikDocsLinkComponent,
    ],
    templateUrl: './access-project-list.component.html',
    styleUrls: ['./access-project-list.component.scss'],
})
export class AccessProjectListComponent implements OnInit {
    private _clipboard = inject(Clipboard);
    private _projectsService = inject(SmartAccessProjectsService);
    private _router = inject(Router);
    private _authGate = inject(AuthRequiredGateService);
    private _permissions = inject(StaffPermissionService);

    readonly statusTabs: ReadonlyArray<ProjectStatusFilter> = ['all', 'active', 'draft'];

    projects = signal<AccessProject[]>([]);
    loading = signal(true);
    error = signal<string | null>(null);
    noActivePlan = signal(false);
    hasLegacyQuotaPlan = signal(false);
    selectedTeam = signal('');
    availableTeams = signal<TeamDto[]>([]);

    searchQuery = signal('');
    statusFilter = signal<ProjectStatusFilter>('all');
    viewMode = signal<ProjectViewMode>('cards');

    readonly statusCounts = computed(() => {
        const list = this.projects();
        let active = 0;
        for (const project of list) {
            if (!this.isDraftFlow(this.currentFlow(project))) {
                active += 1;
            }
        }
        return {
            total: list.length,
            active,
            draft: list.length - active,
        };
    });

    readonly filteredProjects = computed(() => {
        const status = this.statusFilter();
        const query = this.searchQuery().trim().toLowerCase();

        return this.projects().filter((project) => {
            const isActive = !this.isDraftFlow(this.currentFlow(project));
            if (status === 'active' && !isActive) return false;
            if (status === 'draft' && isActive) return false;

            if (!query) return true;

            const name = (project.name ?? '').toLowerCase();
            const id = (project._id ?? '').toLowerCase();
            const teamName = (this.teamBadge(project)?.name ?? '').toLowerCase();

            return name.includes(query) || id.includes(query) || teamName.includes(query);
        });
    });

    readonly hasActiveFilters = computed(
        () =>
            this.statusFilter() !== 'all' ||
            this.searchQuery().trim().length > 0 ||
            this.selectedTeam().length > 0
    );

    setStatusFilter(status: ProjectStatusFilter): void {
        this.statusFilter.set(status);
    }

    setViewMode(mode: ProjectViewMode): void {
        this.viewMode.set(mode);
    }

    onSearchInput(event: Event): void {
        const target = event.target as HTMLInputElement | null;
        this.searchQuery.set(target?.value ?? '');
    }

    clearSearch(): void {
        this.searchQuery.set('');
    }

    clearFilters(): void {
        this.searchQuery.set('');
        this.statusFilter.set('all');
        if (this.selectedTeam()) {
            this.onTeamFilterChange('');
        }
    }

    tabCount(tab: ProjectStatusFilter): number {
        const counts = this.statusCounts();
        if (tab === 'active') return counts.active;
        if (tab === 'draft') return counts.draft;
        return counts.total;
    }

    tabLabelKey(tab: ProjectStatusFilter): string {
        if (tab === 'active') return 'projectList.filterActive';
        if (tab === 'draft') return 'projectList.filterDraft';
        return 'projectList.filterAll';
    }

    shortId(id?: string): string {
        if (!id) return '';
        return id.length > 14 ? `${id.slice(0, 8)}…${id.slice(-4)}` : id;
    }

    onTeamFilterChange(teamId: string): void {
        this.selectedTeam.set(teamId || '');
        this.loading.set(true);
        this._loadProjects();
    }

    teamBadge(project: AccessProject): ProjectTeamRef | null {
        return extractProjectTeam(project.team, this.availableTeams());
    }

    ngOnInit(): void {
        this._authGate.runWithAuthOrDialog({
            onAuthenticated: () => this._loadProjectsAfterAuthGate(),
            panelClass: 'auth-required-dialog',
        });
    }

    private _loadProjectsAfterAuthGate(): void {
        const user = this._projectsService.parseStoredUser();
        if (user?.staff) {
            this._loadProjects();
            return;
        }
        forkJoin({
            plans: this._projectsService
                .getActiveSmartAccessPlans()
                .pipe(catchError(() => of({ data: [] }))),
            settings: this._projectsService
                .getClientSettings()
                .pipe(catchError(() => of({ data: undefined }))),
        }).subscribe({
            next: ({ plans, settings }) => {
                const rows = plans?.data ?? [];
                const settingsData = settings?.data as UnifiedBillingSettingsSnapshot | undefined;
                this.hasLegacyQuotaPlan.set(hasActiveUnmigratedLegacyPlan(settingsData, rows.length));
                // UX-2: Never block project creation with a legacy SmartAccess subscription wall.
                this.noActivePlan.set(false);
                this._loadProjects();
            },
            error: () => {
                this.hasLegacyQuotaPlan.set(false);
                this.noActivePlan.set(false);
                this._loadProjects();
            },
        });
    }

    goToPlans(): void {
        this._router.navigate(['/subscription-plans'], { queryParams: { focus: 'smart-access' } });
    }

    isWorkspaceStaff(): boolean {
        return !!this._projectsService.parseStoredUser()?.staff;
    }

    canCreateProject(): boolean {
        return this._permissions.can('smartAccess', 'create');
    }

    canUpdateProject(): boolean {
        return this._permissions.can('smartAccess', 'update');
    }

    createProject(): void {
        void this._router.navigate(['/smart-access/projects', 'new', 'setup', '0']);
    }

    openProject(project: AccessProject, event?: Event): void {
        event?.stopPropagation();
        void this._router.navigate(['/smart-access/projects', project._id]);
    }

    /** Incomplete drafts reopen the wizard on the step that was saved. */
    openProjectOrResume(project: AccessProject, event?: Event): void {
        event?.stopPropagation();
        if (!isIncompleteSmartAccessWizard(project)) {
            this.openProject(project);
            return;
        }
        void this._router.navigate([
            '/smart-access/projects',
            project._id,
            'setup',
            resumeStepIndex(project),
        ]);
    }

    openRecords(project: AccessProject, event?: Event): void {
        event?.stopPropagation();
        void this._router.navigate(['/smart-access/projects', project._id, 'records']);
    }

    openStaff(project: AccessProject, event?: Event): void {
        event?.stopPropagation();
        void this._router.navigate(['/smart-access/projects', project._id, 'staff']);
    }

    liveSignInUrl(project: AccessProject): string {
        const base = `${environment.kycBaseUrl ?? ''}`.replace(/\/+$/, '');
        return `${base}/sign-in/${project._id}`;
    }

    openLiveSignIn(project: AccessProject, event?: Event): void {
        event?.stopPropagation();
        const url = this.liveSignInUrl(project);
        if (typeof window !== 'undefined') {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    }

    copyLiveSignInUrl(project: AccessProject, event?: Event): void {
        event?.stopPropagation();
        this._clipboard.copy(this.liveSignInUrl(project));
    }

    gotoSetup(project: AccessProject, step: number, event: Event): void {
        event.stopPropagation();
        void this._router.navigate(['/smart-access/projects', project._id, 'setup', step]);
    }

    membersForCard(project: AccessProject): EnrollProjectMember[] {
        return (project.projectMembers ?? []).filter((m) => m.staff);
    }

    formatAcronym(name?: string): string {
        if (!name?.trim()) return '?';
        const matches = name.match(/\b(\w)/g);
        return matches?.slice(0, 2).join('').toUpperCase() ?? '?';
    }

    onFlowStatusToggle(event: MatSlideToggleChange, project: AccessProject): void {
        const flow = smartAccessLoginFlow(project);
        if (!flow?._id) {
            event.source.checked = !event.source.checked;
            return;
        }
        const nextStatus = event.checked ? 'active' : 'draft';
        this._projectsService.updateProjectFlow(flow._id, { status: nextStatus }).subscribe({
            next: (res) => {
                const status = res?.data?.status ?? nextStatus;
                this.projects.update((list) =>
                    list.map((p) => {
                        if (p._id !== project._id) return p;
                        return {
                            ...p,
                            projectFlows:
                                p.projectFlows?.map((f) =>
                                    f._id === flow._id ? { ...f, status } : f
                                ) ?? [],
                        };
                    })
                );
            },
            error: () => {
                event.source.checked = !event.checked;
            },
        });
    }

    flowToggleChecked(flow: AccessProjectFlow | null): boolean {
        return !!flow?.status && flow.status !== 'draft';
    }

    currentFlow(project: AccessProject): AccessProjectFlow | null {
        return smartAccessLoginFlow(project);
    }

    isDraftFlow(flow: AccessProjectFlow | null): boolean {
        return !flow?.status || flow.status === 'draft';
    }

    formatUpdated(date?: string): string {
        if (!date) return '—';
        return DateTime.fromISO(date).toFormat('MMM dd, yyyy');
    }

    private _loadProjects(): void {
        const team = this.selectedTeam() || undefined;
        this._projectsService.listProjects(team).subscribe({
            next: (list) => {
                this.projects.set(list);
                this.loading.set(false);
            },
            error: () => {
                this.error.set('smartAccessProjects.loadError');
                this.loading.set(false);
            },
        });
    }
}
