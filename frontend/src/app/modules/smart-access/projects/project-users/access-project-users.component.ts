import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import type { Observable } from 'rxjs';
import type { AuthDirectory, AuthSessionRow, AuthUserRow, PasskeyCredentialRow } from '../smart-access-projects.types';
import { SmartAccessProjectsService } from '../smart-access-projects.service';
import { UnopenedProjectService } from 'app/core/projects/unopened-project.service';

type DirectoryTab = 'users' | 'sessions' | 'passkeys';
type UserStatusFilter = 'all' | 'active' | 'blocked';
type SessionStatusFilter = 'active' | 'revoked' | 'expired' | 'all';
type PasskeyStatusFilter = 'active' | 'revoked' | 'all';

@Component({
    selector: 'smart-access-project-users',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        MatButtonModule,
        MatButtonToggleModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatPaginatorModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatSlideToggleModule,
        MatSnackBarModule,
        TranslocoModule,
    ],
    templateUrl: './access-project-users.component.html',
    styleUrls: ['./access-project-users.component.scss'],
})
export class AccessProjectUsersComponent implements OnInit, OnDestroy {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _unopened = inject(UnopenedProjectService);
    private _projectsService = inject(SmartAccessProjectsService);
    private _snack = inject(MatSnackBar);
    private _transloco = inject(TranslocoService);
    private _searchDebounce: ReturnType<typeof setTimeout> | null = null;

    readonly userStatusOptions: UserStatusFilter[] = ['all', 'active', 'blocked'];
    readonly sessionStatusOptions: SessionStatusFilter[] = ['active', 'revoked', 'expired', 'all'];
    readonly passkeyStatusOptions: PasskeyStatusFilter[] = ['active', 'revoked', 'all'];
    readonly pageSizeOptions = [10, 20, 50];

    projectId = '';
    projectName = signal<string | null>(null);
    activeTab = signal<DirectoryTab>('users');

    // Users tab state
    users = signal<AuthUserRow[]>([]);
    usersTotal = signal(0);
    usersLoading = signal(true);
    usersPageIndex = 0;
    usersPageSize = 20;
    userSearchInput = '';
    userStatusFilter = signal<UserStatusFilter>('all');
    busyUserId = signal<string | null>(null);
    confirmEraseUserId = signal<string | null>(null);
    confirmBlockUserId = signal<string | null>(null);

    /** The list this project shares with others, if any. */
    directory = signal<AuthDirectory | null>(null);
    /** Several projects use this list, so what happens here to a person happens in all of them. */
    sharedWithOthers = computed(() => (this.directory()?.projectCount ?? 0) > 1);
    onlyUsedHere = signal(false);

    // Sessions tab state
    sessions = signal<AuthSessionRow[]>([]);
    sessionsTotal = signal(0);
    sessionsLoading = signal(false);
    sessionsPageIndex = 0;
    sessionsPageSize = 20;
    sessionStatusFilter = signal<SessionStatusFilter>('active');
    selectedUserFilter = signal<AuthUserRow | null>(null);
    busySessionId = signal<string | null>(null);
    confirmRevokeAll = signal(false);

    // Passkeys tab state
    passkeys = signal<PasskeyCredentialRow[]>([]);
    passkeysTotal = signal(0);
    passkeysLoading = signal(false);
    passkeysPageIndex = 0;
    passkeysPageSize = 20;
    passkeyStatusFilter = signal<PasskeyStatusFilter>('active');
    busyPasskeyId = signal<string | null>(null);

    errorKey = signal<string | null>(null);

    hasActiveSessions = computed(() =>
        this.sessions().some((s) => s.status === 'active') || this.sessionStatusFilter() === 'active'
    );

    ngOnInit(): void {
        this.projectId = this._route.snapshot.paramMap.get('projectId') ?? '';
        if (!this.projectId) {
            void this._router.navigate(['/smart-access/projects']);
            return;
        }
        const initialTab = this._route.snapshot.queryParamMap.get('tab');
        if (initialTab === 'sessions' || initialTab === 'passkeys') {
            this.activeTab.set(initialTab);
        }

        this._projectsService.getProject(this.projectId).subscribe({
            next: (proj) => {
                if (!proj) this._unopened.leave('/smart-access/projects');
                this.projectName.set(proj?.name ?? null);
            },
        });

        this._projectsService.listDirectories(this.projectId).subscribe({
            next: ([directory]) => this.directory.set(directory ?? null),
            // The list itself still loads; only the note about sharing is missing.
            error: () => this.directory.set(null),
        });

        this.fetchUsers();
        if (this.activeTab() === 'sessions') {
            this.fetchSessions();
        } else if (this.activeTab() === 'passkeys') {
            this.fetchPasskeys();
        }
    }

    ngOnDestroy(): void {
        if (this._searchDebounce) clearTimeout(this._searchDebounce);
    }

    switchTab(tab: DirectoryTab): void {
        if (!tab || this.activeTab() === tab) return;
        this.activeTab.set(tab);
        this.confirmEraseUserId.set(null);
        this.confirmRevokeAll.set(false);
        if (tab === 'users') {
            this.fetchUsers();
        } else if (tab === 'sessions') {
            this.fetchSessions();
        } else {
            this.fetchPasskeys();
        }
    }

    onUserSearchInput(): void {
        if (this._searchDebounce) clearTimeout(this._searchDebounce);
        this._searchDebounce = setTimeout(() => {
            this._searchDebounce = null;
            this.usersPageIndex = 0;
            this.fetchUsers();
        }, 350);
    }

    onUserStatusChange(status: UserStatusFilter): void {
        this.userStatusFilter.set(status);
        this.usersPageIndex = 0;
        this.fetchUsers();
    }

    onUsedHereChange(onlyUsedHere: boolean): void {
        this.onlyUsedHere.set(onlyUsedHere);
        this.usersPageIndex = 0;
        this.fetchUsers();
    }

    onUsersPageChange(event: PageEvent): void {
        this.usersPageIndex = event.pageIndex;
        this.usersPageSize = event.pageSize;
        this.fetchUsers();
    }

    onSessionStatusChange(status: SessionStatusFilter): void {
        this.sessionStatusFilter.set(status);
        this.sessionsPageIndex = 0;
        this.fetchSessions();
    }

    onSessionsPageChange(event: PageEvent): void {
        this.sessionsPageIndex = event.pageIndex;
        this.sessionsPageSize = event.pageSize;
        this.fetchSessions();
    }

    fetchUsers(): void {
        this.usersLoading.set(true);
        this.errorKey.set(null);
        this._projectsService
            .listAuthUsers(this.projectId, this.usersPageIndex + 1, this.usersPageSize, {
                search: this.userSearchInput,
                status: this.userStatusFilter(),
                usedHere: this.onlyUsedHere(),
            })
            .subscribe({
                next: (res) => {
                    this.users.set(res?.data ?? []);
                    this.usersTotal.set(res?.total ?? 0);
                    this.usersLoading.set(false);
                },
                error: () => {
                    this.errorKey.set('smartAccessProjects.loadError');
                    this.usersLoading.set(false);
                },
            });
    }

    fetchSessions(): void {
        this.sessionsLoading.set(true);
        this.errorKey.set(null);
        this._projectsService
            .listAuthSessions(this.projectId, this.sessionsPageIndex + 1, this.sessionsPageSize, {
                authUser: this.selectedUserFilter()?._id,
                status: this.sessionStatusFilter(),
            })
            .subscribe({
                next: (res) => {
                    this.sessions.set(res?.data ?? []);
                    this.sessionsTotal.set(res?.total ?? 0);
                    this.sessionsLoading.set(false);
                },
                error: () => {
                    this.errorKey.set('smartAccessProjects.loadError');
                    this.sessionsLoading.set(false);
                },
            });
    }

    viewUserSessions(user: AuthUserRow): void {
        this.selectedUserFilter.set(user);
        this.sessionsPageIndex = 0;
        this.activeTab.set('sessions');
        this.fetchSessions();
    }

    viewUserPasskeys(user: AuthUserRow): void {
        this.selectedUserFilter.set(user);
        this.passkeysPageIndex = 0;
        this.activeTab.set('passkeys');
        this.fetchPasskeys();
    }

    onPasskeyStatusChange(status: PasskeyStatusFilter): void {
        this.passkeyStatusFilter.set(status);
        this.passkeysPageIndex = 0;
        this.fetchPasskeys();
    }

    onPasskeysPageChange(event: PageEvent): void {
        this.passkeysPageIndex = event.pageIndex;
        this.passkeysPageSize = event.pageSize;
        this.fetchPasskeys();
    }

    fetchPasskeys(): void {
        this.passkeysLoading.set(true);
        this.errorKey.set(null);
        this._projectsService
            .listPasskeys(this.projectId, this.passkeysPageIndex + 1, this.passkeysPageSize, {
                authUser: this.selectedUserFilter()?._id,
                status: this.passkeyStatusFilter(),
            })
            .subscribe({
                next: (res) => {
                    this.passkeys.set(res?.data ?? []);
                    this.passkeysTotal.set(res?.total ?? 0);
                    this.passkeysLoading.set(false);
                },
                error: () => {
                    this.errorKey.set('smartAccessProjects.loadError');
                    this.passkeysLoading.set(false);
                },
            });
    }

    revokePasskey(passkey: PasskeyCredentialRow): void {
        if (this.busyPasskeyId() || passkey.status !== 'active') return;
        this.busyPasskeyId.set(passkey._id);

        this._projectsService.revokePasskey(passkey._id).subscribe({
            next: () => {
                this.busyPasskeyId.set(null);
                this._toast('smartAccessProjects.users.passkeyRevokedToast');
                this.fetchPasskeys();
            },
            error: () => {
                this.busyPasskeyId.set(null);
                this._toast('smartAccessProjects.setup.api_error');
            },
        });
    }

    clearUserFilter(): void {
        this.selectedUserFilter.set(null);
        this.sessionsPageIndex = 0;
        this.passkeysPageIndex = 0;
        if (this.activeTab() === 'passkeys') {
            this.fetchPasskeys();
        } else {
            this.fetchSessions();
        }
    }

    resetUserMfa(user: AuthUserRow): void {
        if (this.busyUserId() || !user.mfaEnabled) return;
        this.busyUserId.set(user._id);
        this.confirmEraseUserId.set(null);

        this._projectsService.resetAuthUserMfa(user._id).subscribe({
            next: () => {
                this.busyUserId.set(null);
                this._toast('smartAccessProjects.users.mfaResetToast');
                this.fetchUsers();
            },
            error: () => {
                this.busyUserId.set(null);
                this._toast('smartAccessProjects.setup.api_error');
            },
        });
    }

    toggleBlockUser(user: AuthUserRow): void {
        if (this.busyUserId()) return;
        this.confirmEraseUserId.set(null);
        if (user.status !== 'blocked' && this.sharedWithOthers() && this.confirmBlockUserId() !== user._id) {
            this.confirmBlockUserId.set(user._id);
            return;
        }
        this.busyUserId.set(user._id);
        this.confirmBlockUserId.set(null);

        const req$: Observable<unknown> =
            user.status === 'blocked'
                ? this._projectsService.unblockAuthUser(user._id)
                : this._projectsService.blockAuthUser(user._id, 'admin_blocked');

        req$.subscribe({
            next: () => {
                this.busyUserId.set(null);
                this._toast(
                    user.status === 'blocked'
                        ? 'smartAccessProjects.users.unblockedToast'
                        : 'smartAccessProjects.users.blockedToast'
                );
                this.fetchUsers();
            },
            error: () => {
                this.busyUserId.set(null);
                this._toast('smartAccessProjects.setup.api_error');
            },
        });
    }

    requestEraseUser(user: AuthUserRow): void {
        if (this.confirmEraseUserId() !== user._id) {
            this.confirmEraseUserId.set(user._id);
            this.confirmBlockUserId.set(null);
            return;
        }
        if (this.busyUserId()) return;
        this.busyUserId.set(user._id);
        this.confirmEraseUserId.set(null);

        this._projectsService.eraseAuthUser(user._id).subscribe({
            next: () => {
                this.busyUserId.set(null);
                this._toast('smartAccessProjects.users.erasedToast');
                this.fetchUsers();
            },
            error: () => {
                this.busyUserId.set(null);
                this._toast('smartAccessProjects.setup.api_error');
            },
        });
    }

    cancelBlock(): void {
        this.confirmBlockUserId.set(null);
    }

    cancelErase(): void {
        this.confirmEraseUserId.set(null);
    }

    revokeSession(session: AuthSessionRow): void {
        if (this.busySessionId() || session.status !== 'active') return;
        this.busySessionId.set(session._id);

        this._projectsService.revokeAuthSession(session._id).subscribe({
            next: () => {
                this.busySessionId.set(null);
                this._toast('smartAccessProjects.users.sessionRevokedToast');
                this.fetchSessions();
            },
            error: () => {
                this.busySessionId.set(null);
                this._toast('smartAccessProjects.setup.api_error');
            },
        });
    }

    triggerRevokeAll(): void {
        if (!this.confirmRevokeAll()) {
            this.confirmRevokeAll.set(true);
            return;
        }
        this.confirmRevokeAll.set(false);
        const filterUser = this.selectedUserFilter();
        const payload = filterUser ? { authUser: filterUser._id } : { project: this.projectId };

        this._projectsService.revokeAllAuthSessions(payload).subscribe({
            next: () => {
                this._toast('smartAccessProjects.users.allRevokedToast');
                this.fetchSessions();
                this.fetchUsers();
            },
            error: () => this._toast('smartAccessProjects.setup.api_error'),
        });
    }

    cancelRevokeAll(): void {
        this.confirmRevokeAll.set(false);
    }

    userDisplayLabel(user?: AuthUserRow | string | null): string {
        if (!user || typeof user === 'string') return typeof user === 'string' ? user : '—';
        return user.fullName?.trim() || user.email || user.phone || user.externalUserId || user._id;
    }

    deviceLabel(session: AuthSessionRow): string {
        const browser = session.deviceInfo?.browser;
        const os = session.deviceInfo?.os;
        if (browser && browser !== 'unknown' && os && os !== 'unknown') return `${browser} · ${os}`;
        if (browser && browser !== 'unknown') return browser;
        if (os && os !== 'unknown') return os;
        return session.deviceInfo?.device || '—';
    }

    goToProject(): void {
        void this._router.navigate(['/smart-access/projects', this.projectId]);
    }

    private _toast(key: string): void {
        this._snack.open(this._transloco.translate(key), this._transloco.translate('close'), { duration: 2800 });
    }
}
