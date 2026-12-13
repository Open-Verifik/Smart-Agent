import { Clipboard, ClipboardModule } from '@angular/cdk/clipboard';
import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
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
    hasActiveUnmigratedLegacyPlan,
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
import { SmartEnrollPlansService } from '../../plans/smart-enroll-plans.service';
import {
    UsageQuotaPreviewComponent,
    type EnrollUsagePlanPreview,
} from '../../plans/usage-quota-preview.component';
import {
    PROJECT_SECURITY_DIALOG_PANEL_CLASS,
    ProjectSecurityModalComponent,
} from '../project-security-modal/project-security-modal.component';
import { ProjectDeleteDialogComponent } from '../dialogs/project-delete-dialog.component';
import { SmartEnrollProjectsService } from '../smart-enroll-projects.service';
import type {
    EnrollProject,
    EnrollProjectFlow,
    EnrollProjectMember,
} from '../smart-enroll-projects.types';
import { isIncompleteSmartAccessWizard, resumeStepIndex } from 'app/modules/smart-access/projects/setup/smart-access-setup-draft.util';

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
        UsageQuotaPreviewComponent,
    ],
    templateUrl: './project-list.component.html',
    styleUrls: ['./project-list.component.scss'],
})
export class ProjectListComponent implements OnInit {
    private _clipboard = inject(Clipboard);
    private _enrollPlansService = inject(SmartEnrollPlansService);
    private _projectsService = inject(SmartEnrollProjectsService);
    private _router = inject(Router);
    private _authGate = inject(AuthRequiredGateService);
    private _dialog = inject(MatDialog);
    private _snackBar = inject(MatSnackBar);
    private _transloco = inject(TranslocoService);
    private _onboardingService = inject(OnboardingService);
    projects = signal<EnrollProject[]>([]);
    loading = signal(true);
    error = signal<string | null>(null);
    noActivePlan = signal(false);
    activePlan = signal<EnrollUsagePlanPreview | null>(null);
    hasLegacyQuotaPlan = signal(false);
    teaserPlan = signal<EnrollUsagePlanPreview | null>(null);
    selectedTeam = signal('');
    availableTeams = signal<TeamDto[]>([]);

    onTeamFilterChange(teamId: string): void {
        this.selectedTeam.set(teamId || '');
        this.loading.set(true);
        this._loadProjects();
    }

    teamBadge(project: EnrollProject): ProjectTeamRef | null {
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
                this.noActivePlan.set(false);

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
                this.noActivePlan.set(false);
                this._loadProjects();
            },
        });
    }

    goToPlans(): void {
        this._router.navigate(['/subscription-plans'], { queryParams: { focus: 'smart-enroll' } });
    }

    private readonly _permissions = inject(StaffPermissionService);

    /** Staff users cannot create workspace projects — list is scoped to assignments only. */
    isWorkspaceStaff(): boolean {
        return !!this._projectsService.parseStoredUser()?.staff;
    }

    canCreateProject(): boolean {
        return this._permissions.can('smartEnrollProjects', 'create');
    }

    canUpdateProject(): boolean {
        return this._permissions.can('smartEnrollProjects', 'update');
    }

    canDeleteProject(): boolean {
        return this._permissions.can('smartEnrollProjects', 'delete');
    }

    /** Opens the Smart Enroll setup wizard (`/projects/new/setup/0`). */
    createProject(): void {
        this._router.navigate(['/smart-enroll/projects', 'new', 'setup', '0']);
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
     * Public Smart Enroll entry on the KYC / access host (`/sign-up/:projectId`), same as Verifik access app.
     */
    liveEnrollmentUrl(project: EnrollProject): string {
        const base = (environment.kycBaseUrl ?? '').replace(/\/+$/, '');
        const segment = enrollmentSegment(readEnrollmentClient(this.currentFlow(project)));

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

    flowToggleChecked(flow: EnrollProjectFlow | null): boolean {
        return !!flow?.status && flow.status !== 'draft';
    }

    currentFlow(project: EnrollProject): EnrollProjectFlow | null {
        const flows = project.projectFlows;
        if (!flows?.length) return null;
        const onboardingFlows = flows.filter((f) => f.type === 'onboarding');
        const candidates = onboardingFlows.length ? onboardingFlows : flows;
        const active = candidates.find((f) => f.status && f.status !== 'draft');
        return active ?? candidates[0];
    }

    isV2Project(project: EnrollProject): boolean {
        return readEnrollmentClient(this.currentFlow(project)) === 'v2';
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

    private _buildTeaserPlan(catalog: unknown[]): EnrollUsagePlanPreview {
        const rows = catalog as Array<{
            backgroundCheckLimit?: number;
            basicLimit?: number;
            code?: string;
            emailsLimit?: number;
            scanDocsLimit?: number;
            validateNamesLimit?: number;
        }>;
        const free = rows.find((row) => row?.code === 'smart_enroll_pyg');
        const enrolls = Number(free?.basicLimit) || 100;
        const scans = Number(free?.scanDocsLimit) || enrolls;

        return {
            backgroundCheckCount: 0,
            backgroundCheckLimit: Number(free?.backgroundCheckLimit) || 10,
            basicCount: 0,
            basicLimit: enrolls,
            biometricsLimit: 0,
            emailCount: 0,
            emailsLimit: Number(free?.emailsLimit) || 25,
            scanDocsCount: 0,
            scanDocsLimit: scans,
            validateNamesCount: 0,
            validateNamesLimit: Number(free?.validateNamesLimit) || 10,
        };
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
