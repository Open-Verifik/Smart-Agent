import { BooleanInput } from '@angular/cdk/coercion';
import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    inject,
    Injector,
    Input,
    OnDestroy,
    OnInit,
    ViewChild,
    ViewEncapsulation,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { AuthService } from 'app/core/auth/auth.service';
import { AuthUtils } from 'app/core/auth/auth.utils';
import { SessionService } from 'app/core/services/session.service';
import { WalletEncryptionService } from 'app/core/services/wallet-encryption.service';
import { UserService } from 'app/core/user/user.service';
import { User } from 'app/core/user/user.types';
import { environment } from 'environments/environment';
import { Subject, takeUntil } from 'rxjs';
import {
    SYSTEM_ROLE_METADATA,
    StaffAction,
    StaffPermissionService,
    StaffResource,
    SystemRoleSlug,
} from 'app/core/permissions';
import { LanguagesComponent } from 'app/layout/common/languages/languages.component';
import { QuickChatService } from 'app/layout/common/quick-chat/quick-chat.service';
import { FuseDrawerService } from '@fuse/components/drawer/drawer.service';
import { FuseConfig, FuseConfigService, Scheme } from '@fuse/services/config';
import type { AgentWalletService } from '../../../modules/chat/services/agent-wallet.service';
import { AuthModalComponent } from '../auth-modal/auth-modal.component';
import { AccountMenuService } from './account-menu.service';

/** Quick link rendered in the account menu shortcut grid. */
interface AccountMenuShortcut {
    id: string;
    icon: string;
    labelKey: string;
    link?: string;
    action?: 'support';
    permission?: { resource: StaffResource; action?: StaffAction };
}

@Component({
    selector: 'user',
    templateUrl: './user.component.html',
    styleUrl: './user.component.scss',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    exportAs: 'user',
    standalone: true,
    imports: [
        CommonModule,
        LanguagesComponent,
        MatButtonModule,
        MatDividerModule,
        MatIconModule,
        MatMenuModule,
        MatDialogModule,
        MatProgressSpinnerModule,
        MatSnackBarModule,
        MatTooltipModule,
        TranslocoModule,
    ],
})
export class UserComponent implements OnInit, OnDestroy {
    /* eslint-disable @typescript-eslint/naming-convention */
    static ngAcceptInputType_showAvatar: BooleanInput;
    /* eslint-enable @typescript-eslint/naming-convention */

    @Input() showAvatar: boolean = true;
    @ViewChild(MatMenuTrigger) menuTrigger?: MatMenuTrigger;

    user: any;
    tokenTicker = environment.tokenTicker || 'VKA';

    private _unsubscribeAll: Subject<any> = new Subject<any>();

    private readonly _injector = inject(Injector);
    private _walletServicePromise: Promise<AgentWalletService> | null = null;
    private _destroyed = false;

    /**
     * Constructor
     */
    constructor(
        private _changeDetectorRef: ChangeDetectorRef,
        private _router: Router,
        private _userService: UserService,
        private _matDialog: MatDialog,
        private _authService: AuthService,
        private _encryptionService: WalletEncryptionService,
        private _sessionService: SessionService,
        private _snackBar: MatSnackBar
    ) {}

    walletAddress: string | null = null;
    avaxBalance: string | null = null;
    tokenBalance: string | null = null;
    hasWeb2Auth: boolean = false; // Track if user has Web2 authentication

    readonly accountMenu = inject(AccountMenuService);
    readonly env = inject(AccountEnvironmentService);
    readonly permissions = inject(StaffPermissionService);
    private readonly _quickChatService = inject(QuickChatService);
    private readonly _fuseConfigService = inject(FuseConfigService);
    private readonly _fuseDrawerService = inject(FuseDrawerService);

    readonly fuseConfig = toSignal<FuseConfig | undefined>(this._fuseConfigService.config$);
    readonly quickLayouts: readonly string[] = ['compact', 'dense', 'classy'];

    readonly shortcuts: AccountMenuShortcut[] = [
        {
            id: 'api-key',
            icon: 'heroicons_outline:key',
            labelKey: 'userMenu.shortcuts.apiKey',
            link: '/settings/api-key',
            permission: { resource: 'apiKeys', action: 'read' },
        },
        {
            id: 'postman',
            icon: 'heroicons_outline:command-line',
            labelKey: 'userMenu.shortcuts.postman',
            link: '/postman',
            permission: { resource: 'smartCheckPlayground', action: 'read' },
        },
        {
            id: 'payment-history',
            icon: 'heroicons_outline:document-text',
            labelKey: 'userMenu.shortcuts.paymentHistory',
            link: '/settings/payment-history',
            permission: { resource: 'billingCredits', action: 'read' },
        },
        {
            id: 'usage-history',
            icon: 'heroicons_outline:chart-bar',
            labelKey: 'userMenu.shortcuts.usageHistory',
            link: '/settings/usage-history',
            permission: { resource: 'billingUsage', action: 'read' },
        },
        {
            id: 'support',
            icon: 'heroicons_outline:lifebuoy',
            labelKey: 'userMenu.support',
            action: 'support',
        },
    ];

    get visibleShortcuts(): AccountMenuShortcut[] {
        return this.shortcuts.filter(
            (shortcut) =>
                !shortcut.permission ||
                this.permissions.can(
                    shortcut.permission.resource,
                    shortcut.permission.action || 'read'
                )
        );
    }

    get canAddCredits(): boolean {
        return this.permissions.can('billingCredits', 'create');
    }

    get canViewPlans(): boolean {
        return this.permissions.can('billingSubscriptions', 'read');
    }

    get canViewTeam(): boolean {
        return this.permissions.can('team', 'read');
    }

    get canViewBilling(): boolean {
        return this.permissions.can('billingCredits', 'read');
    }

    get staffTeamBudget(): {
        name: string;
        used: number;
        cap: number;
        remaining: number;
        percent: number;
        paused: boolean;
    } | null {
        const team = this.permissions.team();
        if (!team || team.budget?.effectiveCap == null) {
            return null;
        }
        const used = team.budget.currentPeriodUsage ?? 0;
        const cap = team.budget.effectiveCap;
        const remaining = team.budget.remaining ?? Math.max(0, cap - used);
        const percent = cap > 0 ? Math.min(100, Math.round((used / cap) * 100)) : 100;
        return {
            name: team.name,
            used,
            cap,
            remaining,
            percent,
            paused: team.status === 'paused',
        };
    }

    get displayRoleLabel(): string {
        const customName = this.permissions.customRole()?.name;
        if (customName) {
            return customName;
        }
        const canonical = this.permissions.canonicalRole();
        if (canonical && canonical in SYSTEM_ROLE_METADATA) {
            return SYSTEM_ROLE_METADATA[canonical as SystemRoleSlug].name;
        }
        return this.permissions.role() || this.user?.role || '';
    }

    /**
     * Initial rendered inside the avatar circle.
     */
    get avatarInitial(): string {
        return (this.user?.name || 'U').charAt(0).toUpperCase();
    }

    /**
     * Workspace name when loaded, otherwise the account name.
     */
    get workspaceName(): string {
        return this.accountMenu.snapshot()?.workspaceName || this.user?.name || '';
    }

    /**
     * True when the account has a plan that grants at least one staff seat.
     */
    get hasSeatData(): boolean {
        const snapshot = this.accountMenu.snapshot();
        return !!snapshot && snapshot.hasSubscription && snapshot.seatLimit > 0;
    }

    get seatsUsed(): number {
        return this.accountMenu.snapshot()?.seatsUsed ?? 0;
    }

    get seatLimit(): number {
        return this.accountMenu.snapshot()?.seatLimit ?? 0;
    }

    get seatsRemaining(): number {
        return Math.max(0, this.seatLimit - this.seatsUsed);
    }

    get seatUsagePercentage(): number {
        if (!this.seatLimit) return 0;
        return Math.min(100, Math.round((this.seatsUsed / this.seatLimit) * 100));
    }

    /**
     * Plan label for the capacity stack; empty until the snapshot resolves.
     */
    get planName(): string {
        return this.accountMenu.snapshot()?.planName || '';
    }

    /**
     * Check if user is authenticated via Web3 only (no Web2 account)
     */
    get isWeb3Only(): boolean {
        return !this.hasWeb2Auth && !!this.walletAddress;
    }

    /**
     * Check if user is authenticated via Web2 only (has credits but no wallet)
     */
    get isWeb2Only(): boolean {
        return this.hasWeb2Auth && !this.walletAddress;
    }

    /**
     * Check if user has both Web2 and Web3 authentication (hybrid)
     */
    get isHybrid(): boolean {
        return this.hasWeb2Auth && !!this.walletAddress;
    }

    /**
     * Get total credits
     */
    get totalCredits(): number {
        if (!this.user) return 0;
        const credits = Number(this.user.credits) || 0;
        // Round to 2 decimal places to avoid floating point precision issues
        return Math.round(credits * 100) / 100;
    }

    async fetchWalletInfo() {
        // Same key AgentWalletService.getAddress() reads; kept here so accounts without
        // a wallet never download the wallet code.
        this.walletAddress = localStorage.getItem('x402_agent_address') || '';
        // Mark for check to update UI state (isWeb2Only, etc.)
        this._changeDetectorRef.markForCheck();
        if (this.walletAddress) {
            const wallet = await this._loadWalletService();
            if (this._destroyed) return;
            wallet.refreshBalance();
        }
    }

    /**
     * Refreshes wallet balances and lazily loads the plan / seat snapshot.
     */
    onMenuOpened(): void {
        this.fetchWalletInfo();

        if (this.hasWeb2Auth) {
            this.accountMenu.load(this.user);
        }
    }

    copyWalletAddress() {
        if (this.walletAddress) {
            navigator.clipboard.writeText(this.walletAddress);

            this._snackBar.open('Address copied to clipboard', 'Close', {
                duration: 3000,
                horizontalPosition: 'center',
                verticalPosition: 'bottom',
                panelClass: ['bg-slate-900', 'text-white'],
            });
        }
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Lifecycle hooks
    // -----------------------------------------------------------------------------------------------------

    /**
     * On init
     */
    ngOnInit(): void {
        this.fetchWalletInfo();

        // Load user from local storage as fallback before subscription emits
        try {
            const storedUser = localStorage.getItem('verifik_account');
            if (storedUser) {
                this.user = JSON.parse(storedUser);
                this.hasWeb2Auth = true; // User has Web2 authentication

                // Check if wallet also exists (hybrid auth)
                // Note: walletAddress is already fetched in fetchWalletInfo() above
                // This will be set by the time we check isWeb2Only

                this._changeDetectorRef.markForCheck();
            } else {
                this.hasWeb2Auth = false; // No Web2 authentication

                // Check if user is authenticated via agent wallet (Web3)
                const agentAddress = localStorage.getItem('x402_agent_address');
                const walletType = localStorage.getItem('x402_wallet_type');
                const isWalletEncrypted = this._encryptionService.isWalletEncrypted();
                const hasPlainTextPk = !!localStorage.getItem('x402_agent_pk');

                // Self-heal: If wallet is encrypted but type is missing, set it to 'encrypted-model'
                if (isWalletEncrypted && !walletType) {
                    localStorage.setItem('x402_wallet_type', 'encrypted-model');
                }

                // User is authenticated if they have an address AND one of:
                // 1. Encrypted wallet (agent wallet with passkey/PIN)
                // 2. Plain text pk (legacy, backwards compatibility)
                // 3. MetaMask wallet (external wallet)
                const isMetaMaskWallet = walletType === 'metamask';
                const hasValidWallet = isWalletEncrypted || hasPlainTextPk || isMetaMaskWallet;

                if (agentAddress && hasValidWallet) {
                    // Determine wallet display name
                    let walletName = 'Agent Wallet';
                    if (isMetaMaskWallet) {
                        walletName = 'MetaMask Wallet';
                    }

                    // Create a mock user object for Web3-only authentication
                    this.user = {
                        id: agentAddress,
                        name: walletName,
                        email: `${agentAddress.substring(0, 6)}...${agentAddress.substring(agentAddress.length - 4)}`,
                        credits: 0,
                        role: 'agent',
                    };
                    this._changeDetectorRef.markForCheck();
                }
            }
        } catch (error) {
            console.warn('[UserComponent] Failed to parse user from localStorage', error);
        }

        // Subscribe to user changes
        this._userService.user$.pipe(takeUntil(this._unsubscribeAll)).subscribe((user: User) => {
            this.user = user;

            // Mark for check
            this._changeDetectorRef.markForCheck();
        });

        // Starting values of the wallet service's balance streams. The live values arrive
        // from `_loadWalletService` once an account with a wallet loads it.
        this.avaxBalance = '0.00';
        this.tokenBalance = '0.00';
    }

    /**
     * Loads the wallet service (and the ethers library behind it) the first time an
     * account with a wallet needs it, then keeps the balances in sync.
     */
    private _loadWalletService(): Promise<AgentWalletService> {
        this._walletServicePromise ??= import(
            '../../../modules/chat/services/agent-wallet.service'
        ).then(({ AgentWalletService }) => {
            const wallet = this._injector.get(AgentWalletService);
            if (this._destroyed) return wallet;

            wallet.balance$.pipe(takeUntil(this._unsubscribeAll)).subscribe((balance) => {
                this.avaxBalance = balance;
                this._changeDetectorRef.markForCheck();
            });

            wallet.tokenBalance$.pipe(takeUntil(this._unsubscribeAll)).subscribe((balance) => {
                this.tokenBalance = balance;
                this._changeDetectorRef.markForCheck();
            });

            return wallet;
        });
        return this._walletServicePromise;
    }

    /**
     * On destroy
     */
    ngOnDestroy(): void {
        this._destroyed = true;

        // Unsubscribe from all subscriptions
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    openSignIn(): void {
        this._sessionService.openSignIn();
    }

    openWallet(): void {
        this._matDialog.open(AuthModalComponent, {
            data: { startWithWallet: true },
            maxWidth: '100vw',
            panelClass: 'auth-modal-dialog',
            width: '400px',
        });
    }

    /**
     * Sign out Web2 account only
     * Clears Web2 credentials but preserves wallet
     */
    signOutWeb2(): void {
        // Clear only Web2-related localStorage items
        localStorage.removeItem('accessToken');
        localStorage.removeItem(AuthUtils.ACCESS_TOKEN_EXPIRES_AT_KEY);
        localStorage.removeItem('verifik_account');
        this.accountMenu.reset();
        // Note: We don't set accessToken via setter as it would store "null" string
        // The removeItem above properly removes it from localStorage

        // Clear Web2 user data
        this.user = null;
        this._userService.user = null as any;
        this.hasWeb2Auth = false;

        // If user has wallet, create a mock user object for Web3-only display
        const walletType = localStorage.getItem('x402_wallet_type');

        if (this.walletAddress) {
            let walletName = 'Agent Wallet';
            if (walletType === 'metamask') {
                walletName = 'MetaMask Wallet';
            }

            this.user = {
                id: this.walletAddress,
                name: walletName,
                email: `${this.walletAddress.substring(0, 6)}...${this.walletAddress.substring(this.walletAddress.length - 4)}`,
                credits: 0,
                role: 'agent',
            };
        }

        this._changeDetectorRef.markForCheck();

        // Reload to ensure clean state (using safe reload to prevent loops)
        this._sessionService.safeReload();
    }

    /**
     * Sign out Web3 wallet only
     * Clears wallet data but preserves Web2 credentials
     */
    signOutWeb3(): void {
        // Clear only wallet credentials (encrypted and plain)
        // This will clear: x402_agent_pk_encrypted, x402_encryption_method,
        // x402_encryption_salt, x402_credential_id, x402_agent_pk, x402_agent_address
        this._encryptionService.clearEncryptionData();
        localStorage.removeItem('x402_agent_address');
        localStorage.removeItem('x402_wallet_type'); // Clear wallet type (metamask, etc.)

        // Clear wallet-related state
        this.walletAddress = null;
        this.avaxBalance = null;

        // If user has Web2 auth, keep the user object
        // Otherwise, clear user state
        if (!this.hasWeb2Auth) {
            this.user = null;
            this._changeDetectorRef.markForCheck();
            // Navigate to home for Web3-only users
            this._router.navigate(['/']);
        } else {
            // For hybrid users, just refresh wallet info display
            this._changeDetectorRef.markForCheck();
            // Reload to refresh the UI (using safe reload to prevent loops)
            this._sessionService.safeReload();
        }
    }

    /**
     * Sign out or Reset Wallet (legacy method for single-button scenarios)
     * - Web3-only: Reset wallet
     * - Web2-only: Sign out Web2
     * - Hybrid: This shouldn't be called, use signOutWeb2() or signOutWeb3() instead
     */
    signOut(): void {
        if (this.isWeb3Only) {
            // Web3-only: Just reset the wallet
            this.signOutWeb3();
        } else if (this.isWeb2Only) {
            // Web2-only: Sign out Web2
            this.signOutWeb2();
        } else {
            // Hybrid: Default to Web2 sign out (safer)
            this.signOutWeb2();
        }
    }

    /**
     * Navigate to Settings page
     * Only available for Web2 accounts
     */
    navigateToSettings(): void {
        this.navigateTo('/settings');
    }

    /**
     * Close the account menu and open the messages hub on the support tab.
     */
    openSupport(): void {
        this.menuTrigger?.closeMenu();
        this._quickChatService.requestOpenPanel({ tab: 'tickets' });
    }

    /**
     * Handle a shortcut tile: open support or navigate to the linked page.
     */
    onShortcutClick(shortcut: AccountMenuShortcut): void {
        if (shortcut.action === 'support') {
            this.openSupport();
            return;
        }
        if (shortcut.link) {
            this.navigateTo(shortcut.link);
        }
    }

    /**
     * Navigate to any account menu destination (shortcut tiles, capacity rows, action rows).
     *
     * @param link - Absolute router path
     */
    navigateTo(link: string): void {
        this.menuTrigger?.closeMenu();
        this._router.navigateByUrl(link);
    }

    /**
     * Updates the color scheme without dismissing the account menu so users can compare themes inline.
     */
    setScheme(event: Event, scheme: Scheme): void {
        event.stopPropagation();
        this._fuseConfigService.config = { scheme };
    }

    /**
     * Updates the shell layout inline without closing unless the layout container itself changes.
     */
    setLayout(event: Event, layout: string): void {
        event.stopPropagation();
        this._router
            .navigate([], {
                queryParams: {
                    layout: null,
                },
                queryParamsHandling: 'merge',
            })
            .then(() => {
                this._fuseConfigService.config = { layout };
            });
    }

    /**
     * Closes the account dropdown and opens the full Appearance drawer (all layouts + scheme details).
     */
    openAppearanceDrawer(event?: Event): void {
        event?.stopPropagation();
        this.menuTrigger?.closeMenu();
        setTimeout(() => {
            this._fuseDrawerService.getComponent('settingsDrawer')?.open();
        }, 0);
    }
}
