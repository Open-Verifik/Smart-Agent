import { Clipboard, ClipboardModule } from '@angular/cdk/clipboard';
import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router, RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import {
    extractBillingGuardError,
    hasActiveUnmigratedLegacyPlan,
    type BillingGuardError,
    type UnifiedBillingSettingsSnapshot,
} from '../unified-billing.util';
import { UnifiedCreditChipComponent } from '../unified-credit-chip.component';
import {
    StaffPermissionService,
    TeamFilterSelectComponent,
    extractProjectTeam,
    type ProjectTeamRef,
    type TeamDto,
} from 'app/core/permissions';
import { AuthRequiredGateService } from 'app/core/services/auth-required-gate.service';
import { environment } from 'environments/environment';
import {
    enrollmentSegment,
    readEnrollmentClient,
    readVerifyStyle,
    VERIFY_STYLE_LABELS,
} from '../enrollment-client.util';
import { DateTime } from 'luxon';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { OnboardingService } from 'app/core/services/onboarding.service';
import {
    UsageQuotaPreviewComponent,
    type EnrollUsagePlanPreview,
} from '../legacy-quota/usage-quota-preview.component';
import {
    PROJECT_SECURITY_DIALOG_PANEL_CLASS,
    ProjectSecurityModalComponent,
} from '../project-security-modal/project-security-modal.component';
import { ProjectDeleteDialogComponent } from '../dialogs/project-delete-dialog.component';
import {
    isActiveUserHumanId,
    matchesEnrollModeFilter,
    pickPrimaryEnrollFlow,
    resolveEnrollModeBadge,
    type EnrollModeBadge,
    type EnrollModeFilter,
} from '../onboarding-flow.util';
import { SmartEnrollProjectsService } from '../smart-enroll-projects.service';
import type {
    EnrollProject,
    EnrollProjectFlow,
    EnrollProjectMember,
} from '../smart-enroll-projects.types';
import { VerifikDocsLinkComponent } from 'app/shared/components/docs-link/verifik-docs-link.component';
import { isIncompleteSmartAccessWizard, resumeStepIndex } from 'app/modules/smart-access/projects/setup/smart-access-setup-draft.util';

import { ProjectCardStatsComponent } from './project-card-stats.component';

@Component({
    selector: 'project-list',
    standalone: true,
    imports: [
        ClipboardModule,
        CommonModule,
        RouterModule,
        MatButtonModule,
        MatDialogModule,
        MatDividerModule,
        MatIconModule,
        MatMenuModule,
        MatProgressSpinnerModule,
        MatSlideToggleModule,
        MatSnackBarModule,
        TranslocoModule,
        TeamFilterSelectComponent,
        UnifiedCreditChipComponent,
        ProjectCardStatsComponent,
        UsageQuotaPreviewComponent,
        VerifikDocsLinkComponent,
    ],
    templateUrl: './project-list.component.html',
    styleUrls: ['./project-list.component.scss'],
})
export class ProjectListComponent implements OnInit {
    private _clipboard = inject(Clipboard);
    private _projectsService = inject(SmartEnrollProjectsService);
    private _router = inject(Router);
    private _authGate = inject(AuthRequiredGateService);
    private _dialog = inject(MatDialog);
    private _snackBar = inject(MatSnackBar);
    private _transloco = inject(TranslocoService);
    private _onboardingService = inject(OnboardingService);
    private readonly _permissions = inject(StaffPermissionService);

    projects = signal<EnrollProject[]>([]);
    loading = signal(true);
    error = signal<string | null>(null);
    activePlan = signal<EnrollUsagePlanPreview | null>(null);
    hasLegacyQuotaPlan = signal(false);
    selectedTeam = signal('');
    availableTeams = signal<TeamDto[]>([]);
    modeFilter = signal<EnrollModeFilter>('all');
    searchQuery = signal('');
    statusFilter = signal<'all' | 'active' | 'draft'>('all');
    viewMode = signal<'cards' | 'table'>('cards');
    billingGuardError = signal<BillingGuardError | null>(null);
    seedingDemo = signal(false);

    readonly statusCounts = computed(() => {
        const all = this.projects();
        let active = 0;
        let draft = 0;
        for (const project of all) {
            if (this.isDraftFlow(this.currentFlow(project))) {
                draft += 1;
            } else {
                active += 1;
            }
        }
        return { total: all.length, active, draft };
    });

    readonly filteredProjects = computed(() => {
        const mode = this.modeFilter();
        const status = this.statusFilter();
        const query = this.searchQuery().trim().toLowerCase();

        return this.projects().filter((project) => {
            if (!matchesEnrollModeFilter(project, mode)) {
                return false;
            }
            if (status !== 'all') {
                const draft = this.isDraftFlow(this.currentFlow(project));
                if (status === 'active' && draft) return false;
                if (status === 'draft' && !draft) return false;
            }
            if (query) {
                const name = (project.name || '').toLowerCase();
                const id = (project._id || '').toLowerCase();
                const teamName = (this.teamBadge(project)?.name || '').toLowerCase();
                if (!name.includes(query) && !id.includes(query) && !teamName.includes(query)) {
                    return false;
                }
            }
            return true;
        });
    });

    readonly hasActiveFilters = computed(
        () =>
            this.searchQuery().trim().length > 0 ||
            this.statusFilter() !== 'all' ||
            this.modeFilter() !== 'all' ||
            this.selectedTeam().length > 0
    );

    readonly hasHumanIdProjects = computed(() =>
        this.projects().some((project) => resolveEnrollModeBadge(project) !== 'full_kyc')
    );

    setModeFilter(filter: EnrollModeFilter): void {
        this.modeFilter.set(filter);
    }

    setStatusFilter(status: 'all' | 'active' | 'draft'): void {
        this.statusFilter.set(status);
    }

    setViewMode(mode: 'cards' | 'table'): void {
        this.viewMode.set(mode);
    }

    onSearchInput(value: string): void {
        this.searchQuery.set(value);
    }

    clearSearch(): void {
        this.searchQuery.set('');
    }

    clearFilters(): void {
        this.searchQuery.set('');
        this.statusFilter.set('all');
        this.modeFilter.set('all');
        if (this.selectedTeam()) {
            this.onTeamFilterChange('');
        }
    }

    shortId(id?: string): string {
        if (!id) return '';
        return id.length > 14 ? `${id.slice(0, 6)}…${id.slice(-4)}` : id;
    }

    onTeamFilterChange(teamId: string): void {
        this.selectedTeam.set(teamId || '');
        this.loading.set(true);
        this._loadProjects();
    }

    teamBadge(project: EnrollProject): ProjectTeamRef | null {
        return extractProjectTeam(project.team, this.availableTeams());
    }

    modeBadge(project: EnrollProject): EnrollModeBadge {
        return resolveEnrollModeBadge(project);
    }

    isActiveUser(project: EnrollProject): boolean {
        return isActiveUserHumanId(project);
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
                .getActiveSmartEnrollPlans()
                .pipe(catchError(() => of({ data: [] }))),
            settings: this._projectsService
                .getClientSettings()
                .pipe(catchError(() => of({ data: undefined }))),
        }).subscribe({
            next: ({ plans, settings }) => {
                const rows = plans?.data ?? [];
                const settingsData = settings?.data as UnifiedBillingSettingsSnapshot | undefined;
                const showLegacyQuota = hasActiveUnmigratedLegacyPlan(settingsData, rows.length);

                this.hasLegacyQuotaPlan.set(showLegacyQuota);
                this.activePlan.set(
                    showLegacyQuota ? ((rows[0] as EnrollUsagePlanPreview) ?? null) : null
                );

                if (rows.length > 0) {
                    this._onboardingService.markTaskCompletedLocally('subscribe_smart_enroll');
                }

                // UX-2: Unified Credits accounts (and default new accounts) can create projects
                // immediately without a per-product SmartEnroll subscription wall.
                this._loadProjects();
            },
            error: () => {
                this.hasLegacyQuotaPlan.set(false);
                this.activePlan.set(null);
                this._loadProjects();
            },
        });
    }

    goToPlans(): void {
        this._router.navigate(['/subscription-plans'], { queryParams: { focus: 'smart-enroll' } });
    }

    /** Staff users cannot create workspace projects — list is scoped to assignments only. */
    isWorkspaceStaff(): boolean {
        return !!this._projectsService.parseStoredUser()?.staff;
    }

    canCreateProject(): boolean {
        return (
            this._permissions.can('smartEnrollProjects', 'create') ||
            this._permissions.can('humanAuthn', 'create')
        );
    }

    canUpdateProject(): boolean {
        return (
            this._permissions.can('smartEnrollProjects', 'update') ||
            this._permissions.can('humanAuthn', 'update')
        );
    }

    canDeleteProject(): boolean {
        return (
            this._permissions.can('smartEnrollProjects', 'delete') ||
            this._permissions.can('humanAuthn', 'delete')
        );
    }

    /** Opens the Smart Enroll setup wizard (`/projects/new/setup/0`). */
    createProject(): void {
        this._router.navigate(['/smart-enroll/projects', 'new', 'setup', '0']);
    }

    /** Loads the unified SmartEnroll + HumanID demo project (linked with SmartFleet Live Demo). */
    loadDemoProject(): void {
        if (this.seedingDemo()) return;
        this.seedingDemo.set(true);
        this._projectsService.seedDemoProject().subscribe({
            next: () => {
                this.seedingDemo.set(false);
                this._loadProjects();
            },
            error: () => {
                this.seedingDemo.set(false);
                this._snackBar.open(
                    this._transloco.translate('smartEnrollProjects.demoSeedError'),
                    undefined,
                    { duration: 4000 }
                );
            },
        });
    }

    openProject(project: EnrollProject, event?: Event): void {
        event?.stopPropagation();
        this._router.navigate(['/smart-enroll/projects', project._id]);
    }

    /** Incomplete drafts reopen the wizard on the step that was saved. */
    openProjectOrResume(project: EnrollProject, event?: Event): void {
        event?.stopPropagation();
        if (!isIncompleteSmartAccessWizard(project, 6)) {
            this.openProject(project);
            return;
        }
        void this._router.navigate([
            '/smart-enroll/projects',
            project._id,
            'setup',
            resumeStepIndex(project, 6),
        ]);
    }

    openRecords(project: EnrollProject, event?: Event): void {
        event?.stopPropagation();
        this._router.navigate(['/smart-enroll/projects', project._id, 'records']);
    }

    openStaff(project: EnrollProject, event?: Event): void {
        event?.stopPropagation();
        this._router.navigate(['/smart-enroll/projects', project._id, 'staff']);
    }

    openSecurityModal(project: EnrollProject, event?: Event): void {
        event?.stopPropagation();
        const ref = this._dialog.open(ProjectSecurityModalComponent, {
            data: { project },
            width: '600px',
            maxWidth: '90vw',
            disableClose: false,
            panelClass: PROJECT_SECURITY_DIALOG_PANEL_CLASS,
        });

        ref.afterClosed().subscribe((saved: boolean) => {
            if (saved) {
                this._loadProjects();
            }
        });
    }

    openDeleteProjectDialog(project: EnrollProject, event?: Event): void {
        event?.stopPropagation();
        if (!project?._id || !this.canDeleteProject()) return;
        const ref = this._dialog.open(ProjectDeleteDialogComponent, {
            width: '460px',
            maxWidth: '95vw',
            data: { project },
        });
        ref.afterClosed().subscribe((result) => {
            if (result?.deleted) {
                this.projects.update((list) => list.filter((p) => p._id !== project._id));
                this._snackBar.open(
                    this._transloco.translate('smartEnrollProjects.deleteDialog.successToast', {
                        name: project.name || '',
                    }),
                    undefined,
                    { duration: 2800 }
                );
            }
        });
    }

    /**
     * Public Smart Enroll entry on the KYC / access host (`/verify/:projectId` or `/sign-up/:projectId`).
     */
    liveEnrollmentUrl(project: EnrollProject): string {
        const base = (environment.kycBaseUrl ?? '').replace(/\/+$/, '');
        const flow = this.currentFlow(project);
        const isHumanIdFlow = flow?.type === 'humanAuthn' || Boolean(flow?.humanAuthn?.enabled);
        const segment = isHumanIdFlow ? 'verify' : enrollmentSegment(readEnrollmentClient(flow));

        return `${base}/${segment}/${project._id}`;
    }

    openLiveEnrollment(project: EnrollProject, event?: Event): void {
        event?.stopPropagation();
        const url = this.liveEnrollmentUrl(project);
        if (typeof window !== 'undefined') {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    }

    copyLiveEnrollmentUrl(project: EnrollProject, event?: Event): void {
        event?.stopPropagation();
        this._clipboard.copy(this.liveEnrollmentUrl(project));
    }

    openSection(project: EnrollProject, section: string, event: Event): void {
        event.stopPropagation();
        this._router.navigate(['/smart-enroll/projects', project._id], {
            queryParams: { section },
        });
    }

    membersForCard(project: EnrollProject): EnrollProjectMember[] {
        return (project.projectMembers ?? []).filter((m) => m.staff);
    }

    formatAcronym(name?: string): string {
        if (!name?.trim()) return '?';
        const matches = name.match(/\b(\w)/g);
        return matches?.slice(0, 2).join('').toUpperCase() ?? '?';
    }

    onFlowStatusToggle(event: MatSlideToggleChange, project: EnrollProject): void {
        const flow = this.currentFlow(project);
        if (!flow?._id) {
            event.source.checked = !event.source.checked;
            return;
        }
        this.billingGuardError.set(null);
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
            error: (err) => {
                event.source.checked = !event.checked;
                const billingErr = extractBillingGuardError(err);
                if (billingErr) {
                    this.billingGuardError.set(billingErr);
                    const ref = this._snackBar.open(
                        this._transloco.translate(
                            `smartEnrollProjects.billingGuard.${billingErr.code}.title`
                        ),
                        this._transloco.translate('smartEnrollProjects.billingGuard.addCredits'),
                        { duration: 5000 }
                    );
                    ref.onAction().subscribe(() => this._router.navigate(['/add-credits']));
                }
            },
        });
    }

    flowToggleChecked(flow: EnrollProjectFlow | null): boolean {
        return !!flow?.status && flow.status !== 'draft';
    }

    currentFlow(project: EnrollProject): EnrollProjectFlow | null {
        return pickPrimaryEnrollFlow(project);
    }

    isV2Project(project: EnrollProject): boolean {
        const flow = this.currentFlow(project);
        return flow?.type === 'humanAuthn' || Boolean(flow?.humanAuthn?.enabled) || readEnrollmentClient(flow) === 'v2';
    }

    projectStyleLabel(project: EnrollProject): string | null {
        const flow = this.currentFlow(project);
        const style = readVerifyStyle(flow);
        if (!style) return null;
        const labels = VERIFY_STYLE_LABELS[style];
        if (!labels) return style.toUpperCase();
        const lang = (this._transloco?.getActiveLang() || 'es').toLowerCase();
        return lang.startsWith('es') ? labels.es : labels.en;
    }

    isDraftFlow(flow: EnrollProjectFlow | null): boolean {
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
                this.projects.set((list || []).filter((p) => p.target !== 'business'));
                this.loading.set(false);
            },
            error: () => {
                this.error.set('smartEnrollProjects.loadError');
                this.loading.set(false);
            },
        });
    }
}
