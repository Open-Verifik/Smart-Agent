import { BreakpointObserver } from '@angular/cdk/layout';
import { Clipboard, ClipboardModule } from '@angular/cdk/clipboard';
import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { environment } from 'environments/environment';
import { Subscription } from 'rxjs';
import { normalizeProjectFlows, smartAccessLoginFlow } from '../login-flow.util';
import {
    flowStatusTranslationKey,
    isIncompleteSmartAccessWizard,
    resumeStepIndex,
} from '../setup/smart-access-setup-draft.util';
import { formatUsd } from 'app/modules/smart-enroll/projects/unified-billing.util';
import { normalizeHumanIdBilling, readHumanIdUsage, readPeopleUsage } from '../smart-access-billing.util';
import type {
    AccessProject,
    AuthDeviceRow,
    AuthProtectionPolicyAction,
    AuthUserRow,
    SmartAccessAuthProtectionConfig,
    SmartAccessFlowIntegrations,
    SmartAccessLoginSettings,
    SmartAccessOidcClientConfig,
    SmartAccessSecurity,
    SmartAccessSessionSettings,
    SmartAccessUsageSummary,
    SmartAccessWebhookConnectedEvent,
    SmartAccessWebhookSigningConfig,
    SmartAccessWebhookTestResult,
    StepUpChallengeResponse,
    StepUpMethod,
    VerifyStepUpProofResponse,
} from '../smart-access-projects.types';
import { SmartAccessProjectsService } from '../smart-access-projects.service';
import { AccessSignInDesignComponent } from '../setup/access-sign-in-design.component';
import { FollowWindowDirective } from 'app/modules/smart-enroll/projects/setup/preview/follow-window.directive';
import { AccessSignInPreviewComponent } from '../setup/preview/access-sign-in-preview.component';
import {
    SmartAccessDeveloperKitComponent,
    SmartAccessNavTarget,
} from '../developer-kit/smart-access-developer-kit.component';
import { SmartAccessWebhookConnectComponent } from '../webhook-connect/smart-access-webhook-connect.component';
import { isValidWebhookUrl } from '../webhook-connect/smart-access-webhook-connect.util';
import {
    SMART_ACCESS_DETAIL_TABS,
    SmartAccessChecklistItem,
    SmartAccessDetailTab,
    countActiveLoginMethods,
    evaluateSmartAccessReadiness,
    unconfirmedOldRedirectUrl,
    isValidDetailTab,
    resolveDetailTabForFragment,
} from './smart-access-project-readiness.util';
import { AccessSharedPeopleComponent } from './access-shared-people.component';
import { ProjectFlowOtpEmailEditorComponent } from 'app/core/project-flow-otp-email/project-flow-otp-email-editor.component';
import { thresholdScoreBarClass } from 'app/modules/smart-enroll/projects/app-registration-record.utils';
import { PROJECT_NOT_IN_ACCOUNT_KEY } from 'app/core/projects/openable-project.util';

interface BrandingPreview {
    logo?: string;
    image?: string;
    titleColor: string;
    textColor: string;
    buttonColor: string;
    buttonTextColor: string;
    backgroundColor: string;
    backgroundStyle?: string;
    imageBackgroundColor: string;
}

interface SwatchEntry {
    labelKey: string;
    value: string;
}

interface LoginPreview {
    email: boolean;
    emailGateway: string;
    phone: boolean;
    phoneGateway: string;
    faceLiveness: boolean;
    livenessMinScorePct: number;
    searchMinScorePct: number;
    searchMode: string;
    allowPasskeys: boolean;
    magicLink: boolean;
    magicLinkTtlSeconds: number;
    magicLinkSameBrowser: boolean;
    mfaPolicy: 'off' | 'optional' | 'required';
    showFaceLivenessRecommendation: boolean;
}

@Component({
    selector: 'smart-access-project-detail',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        ClipboardModule,
        MatButtonModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatSlideToggleModule,
        MatSnackBarModule,
        TranslocoModule,
        AccessSignInDesignComponent,
        AccessSharedPeopleComponent,
        AccessSignInPreviewComponent,
        FollowWindowDirective,
        ProjectFlowOtpEmailEditorComponent,
        SmartAccessDeveloperKitComponent,
        SmartAccessWebhookConnectComponent,
    ],
    templateUrl: './access-project-detail.component.html',
    styleUrls: ['./access-project-detail.component.scss'],
})
export class AccessProjectDetailComponent implements OnInit, OnDestroy {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _projectsService = inject(SmartAccessProjectsService);
    private _clipboard = inject(Clipboard);
    private _transloco = inject(TranslocoService);
    private _snack = inject(MatSnackBar);
    private _fb = inject(FormBuilder);
    /** From the theme's `xl` on there is room for a column beside the page. */
    private _wideWindow = toSignal(inject(BreakpointObserver).observe('(min-width: 1440px)'));

    private _paramSub?: Subscription;
    private _fragmentSub?: Subscription;
    private _pendingFragment: string | null = null;
    private _scrollTimer: ReturnType<typeof setTimeout> | null = null;

    project = signal<AccessProject | null>(null);
    loading = signal(true);
    statusSaving = signal(false);
    sessionSaving = signal(false);
    oidcSaving = signal(false);
    magicLinkSaving = signal(false);
    mfaSaving = signal(false);
    errorKey = signal<string | null>(null);
    showOtpEmailEditor = signal(false);

    /** Reactive form used only to drive the sign-in preview widget. */
    previewForm = signal<FormGroup | null>(null);
    signInDesignSaving = signal(false);
    sessionPolicyForm = signal<FormGroup | null>(null);
    magicLinkForm = signal<FormGroup | null>(null);
    mfaForm = signal<FormGroup | null>(null);
    oidcConfig = signal<SmartAccessOidcClientConfig | null>(null);
    oidcForm = signal<FormGroup | null>(null);
    rotatedClientSecret = signal<string | null>(null);
    webhookSigningConfig = signal<SmartAccessWebhookSigningConfig | null>(null);
    rotatedWebhookSecret = signal<string | null>(null);
    webhookSigningBusy = signal(false);
    webhookTestBusy = signal(false);
    showWebhookVerifySnippet = signal(false);
    webhookTestResult = signal<SmartAccessWebhookTestResult | null>(null);
    editingRedirectUrl = signal(false);
    redirectUrlDraft = signal('');
    redirectSaving = signal(false);
    redirectUrlError = signal(false);
    /** Result of the last attempt to save the redirect address, shown next to the field. */
    redirectSaveResult = signal<'saved' | 'cleared' | 'failed' | 'noSettings' | null>(null);
    editingWebhookSection = signal(false);
    authProtectionConfig = signal<SmartAccessAuthProtectionConfig | null>(null);
    authProtectionForm = signal<FormGroup | null>(null);
    authProtectionSaving = signal(false);
    attackModeBusy = signal(false);
    attackModeDurationHours = signal<number>(1);
    authDevices = signal<AuthDeviceRow[]>([]);
    deviceActionBusyId = signal<string | null>(null);
    showStepUpSnippet = signal(false);
    usageSummary = signal<SmartAccessUsageSummary | null>(null);
    sandboxModeBusy = signal(false);
    activeTab = signal<SmartAccessDetailTab>('overview');
    copiedKey = signal<string | null>(null);

    hasRoomBeside = computed(() => !!this._wideWindow()?.matches);
    /** The same on every tab, so the page doesn't move when the tab changes. */
    pageWidth = computed(() => (this.hasRoomBeside() ? 'max-w-[1424px]' : 'max-w-5xl'));
    showsSidePreview = computed(
        () => this.hasRoomBeside() && !!this.previewForm() && ['overview', 'auth'].includes(this.activeTab())
    );
    private _copyTimer: ReturnType<typeof setTimeout> | null = null;

    oidcTestCallbackNotice = signal<'added' | 'exists' | null>(null);

    // Step-Up Playground state
    projectAuthUsers = signal<AuthUserRow[]>([]);
    stepUpAuthUserId = signal('');
    stepUpEmail = signal('');
    stepUpActionType = signal('wire_transfer');
    stepUpActionMetadataText = signal('{\n  "amount": 2500,\n  "currency": "USD"\n}');
    stepUpMetadataError = signal<string | null>(null);
    stepUpAllowedMethods = signal<StepUpMethod[]>(['totp', 'passkey']);
    stepUpIncludeReturnUrl = signal(true);
    stepUpCreating = signal(false);
    stepUpCreateError = signal<string | null>(null);
    stepUpNeedsCallbackOrigin = signal(false);
    stepUpChallenge = signal<StepUpChallengeResponse | null>(null);
    stepUpStatusRefreshing = signal(false);

    stepUpProofTokenInput = signal('');
    stepUpVerifyMatchAction = signal(true);
    stepUpVerifying = signal(false);
    stepUpVerifyError = signal<string | null>(null);
    stepUpVerifyResult = signal<VerifyStepUpProofResponse | null>(null);

    readonly stepUpActionPresets: ReadonlyArray<{ actionType: string; metadata: Record<string, unknown> }> = [
        { actionType: 'wire_transfer', metadata: { amount: 2500, currency: 'USD' } },
        { actionType: 'change_email', metadata: { newEmail: 'security@example.com' } },
        { actionType: 'delete_account', metadata: { confirmScope: 'permanent' } },
        { actionType: 'export_keys', metadata: { format: 'pem', scope: 'production' } },
    ];
    readonly stepUpMethodOptions: ReadonlyArray<{ id: StepUpMethod; label: string; hint: string }> = [
        { id: 'totp', label: 'TOTP / Recovery', hint: '6-digit code or 8-char recovery' },
        { id: 'passkey', label: 'Passkey', hint: 'WebAuthn / FIDO2 credential' },
        { id: 'face_liveness', label: 'Face Liveness', hint: 'Live selfie + 1:1 face match' },
        { id: 'human_id', label: 'HumanID (ZKP)', hint: 'Zero-Knowledge HumanAuthn proof' },
        {
            id: 'kyc',
            label: 'Gov KYC',
            hint: 'Live: fresh KYC within 15 min (single-use); demoMode / sandbox emits sandbox: true',
        },
    ];

    readonly detailTabs = SMART_ACCESS_DETAIL_TABS;
    readonly policyActions: AuthProtectionPolicyAction[] = ['off', 'log', 'challenge', 'verify', 'block'];

    readonly stepUpApiSnippet = `// 1. Create action-bound step-up challenge
const res = await fetch('https://api.verifik.co/v3/auth/step-up', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer <OPERATOR_JWT>',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    projectId: '<PROJECT_ID>',
    authUserId: '<AUTH_USER_ID>',
    actionType: 'wire_transfer',
    actionMetadata: { amount: 2500, currency: 'USD' },
    allowedMethods: ['passkey', 'totp'],
  }),
});
// 2. Verify returned ES256 proofToken via /.well-known/jwks.json or POST /v3/auth/step-up/verify`;

    readonly webhookVerifySnippet = `import crypto from 'crypto';

function verifyVerifikWebhook(rawBody, signatureHeader, secret) {
  const parts = Object.fromEntries(
    signatureHeader.split(',').map((p) => p.split('='))
  );
  const expected = crypto
    .createHmac('sha256', secret)
    .update(\`\${parts.t}.\${rawBody}\`)
    .digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(parts.v1 || '', 'hex'),
    Buffer.from(expected, 'hex')
  );
}`;

    flow = computed(() => smartAccessLoginFlow(this.project()));

    /** People signed in this month against the free amount every plan includes. */
    peopleUsage = computed(() => readPeopleUsage(this.usageSummary()));

    /** HumanID active users, checks and charges of the period (zeros when not reported). */
    humanIdUsage = computed(() => readHumanIdUsage(this.usageSummary()));

    humanIdSignInOn = computed(() => this.flow()?.loginSettings?.humanId === true);

    humanIdBilling = computed(() => normalizeHumanIdBilling(this.flow()?.loginSettings?.humanIdBilling));

    readonly formatUsd = formatUsd;

    incompleteWizard = computed(() => isIncompleteSmartAccessWizard(this.project()));

    loginActive = computed(() => {
        const f = this.flow();
        return !!f?.status && f.status !== 'draft';
    });

    activeMethodsCount = computed(() => countActiveLoginMethods(this.flow()?.loginSettings));

    readiness = computed(() =>
        evaluateSmartAccessReadiness({
            project: this.project(),
            flow: this.flow(),
            oidcConfig: this.oidcConfig(),
            webhookSigning: this.webhookSigningConfig(),
            authProtection: this.authProtectionConfig(),
            incompleteWizard: this.incompleteWizard(),
        })
    );

    liveUrl = computed(() => {
        const p = this.project();
        const base = `${environment.kycBaseUrl ?? ''}`.replace(/\/+$/, '');
        if (!p || !base) return '';
        return `${base}/sign-in/${p._id}`;
    });

    brandingPreview = computed<BrandingPreview>(() => {
        const b = (this.project()?.branding ?? {}) as Record<string, unknown>;
        return {
            logo: b['logo'] as string | undefined,
            image: b['image'] as string | undefined,
            titleColor: (b['titleColor'] as string) || '#0f172a',
            textColor: (b['textColor'] as string) || (b['txtColor'] as string) || '#475569',
            buttonColor: (b['buttonColor'] as string) || '#2563eb',
            buttonTextColor: (b['buttonTextColor'] as string) || (b['buttonTxtColor'] as string) || '#ffffff',
            backgroundColor: (b['backgroundColor'] as string) || (b['bgColor'] as string) || '#ffffff',
            backgroundStyle: b['backgroundStyle'] as string | undefined,
            imageBackgroundColor: (b['imageBackgroundColor'] as string) || '#ffffff',
        };
    });

    swatchEntries = computed<SwatchEntry[]>(() => {
        const b = this.brandingPreview();
        return [
            { labelKey: 'smartAccessProjects.detail.brand.titleColor', value: b.titleColor },
            { labelKey: 'smartAccessProjects.detail.brand.textColor', value: b.textColor },
            { labelKey: 'smartAccessProjects.detail.brand.buttonColor', value: b.buttonColor },
            { labelKey: 'smartAccessProjects.detail.brand.buttonTextColor', value: b.buttonTextColor },
            { labelKey: 'smartAccessProjects.detail.brand.backgroundColor', value: b.backgroundColor },
            { labelKey: 'smartAccessProjects.detail.brand.imageBackgroundColor', value: b.imageBackgroundColor },
        ];
    });

    loginPreview = computed<LoginPreview>(() => {
        const ls = (this.flow()?.loginSettings ?? {}) as SmartAccessLoginSettings;
        const pct = (v?: number) => (typeof v === 'number' ? Math.round(v * 100) : 0);
        return {
            email: !!ls.email,
            emailGateway: ls.emailGateway || 'none',
            phone: !!ls.phone,
            phoneGateway: ls.phoneGateway || 'none',
            faceLiveness: !!ls.faceLiveness,
            livenessMinScorePct: pct(ls.livenessMinScore),
            searchMinScorePct: pct(ls.searchMinScore),
            searchMode: ls.searchMode || 'FAST',
            allowPasskeys: !!ls.allowPasskeys,
            magicLink: !!ls.magicLink,
            magicLinkTtlSeconds: typeof ls.magicLinkTtlSeconds === 'number' ? ls.magicLinkTtlSeconds : 600,
            magicLinkSameBrowser: ls.magicLinkSameBrowser !== false,
            mfaPolicy: ls.mfaPolicy === 'required' || ls.mfaPolicy === 'optional' ? ls.mfaPolicy : 'off',
            showFaceLivenessRecommendation: !!ls.showFaceLivenessRecommendation,
        };
    });

    securityPreview = computed<SmartAccessSecurity>(() => {
        const s = this.flow()?.security ?? {};
        return { source: s.source ?? null, apiUrl: s.apiUrl ?? '', strategy: s.strategy ?? 'whitelist' };
    });

    integrationsPreview = computed<SmartAccessFlowIntegrations>(() => {
        const i = this.flow()?.integrations ?? {};
        return { redirectUrl: i.redirectUrl ?? '', webhook: i.webhook ?? null };
    });

    oldRedirectUrl = computed(() => unconfirmedOldRedirectUrl(this.flow()));

    testCallbackUrl = computed(() => {
        if (typeof window !== 'undefined' && window.location?.origin) {
            return `${window.location.origin}/smart-access-callback`;
        }
        return 'https://ai.verifik.co/smart-access-callback';
    });

    isTestCallbackAuthorized = computed(() => {
        const callbackUrl = this.testCallbackUrl();
        let targetOrigin = '';
        try {
            targetOrigin = new URL(callbackUrl).origin;
        } catch {
            return false;
        }
        const candidates: string[] = [];
        const redirectUrl = this.integrationsPreview().redirectUrl;
        if (redirectUrl) candidates.push(redirectUrl);
        const oidcUris = this.oidcConfig()?.redirectUris ?? [];
        for (const u of oidcUris) {
            if (u) candidates.push(u);
        }
        return candidates.some((raw) => {
            try {
                return new URL(raw).origin === targetOrigin;
            } catch {
                return false;
            }
        });
    });

    stepUpLaunchUrl = computed(() => {
        const ch = this.stepUpChallenge();
        if (!ch?.challengeId) return '';
        const base = `${environment.kycBaseUrl ?? 'https://access.verifik.co'}`.replace(/\/+$/, '');
        const rawUrl = ch.challengeUrl || `${base}/step-up/${encodeURIComponent(ch.challengeId)}`;
        try {
            const parsed = new URL(rawUrl);
            if (this.stepUpIncludeReturnUrl()) {
                parsed.searchParams.set('returnUrl', this.testCallbackUrl());
            }
            return parsed.toString();
        } catch {
            const qs = this.stepUpIncludeReturnUrl()
                ? `?returnUrl=${encodeURIComponent(this.testCallbackUrl())}`
                : '';
            return `${rawUrl}${qs}`;
        }
    });

    stepUpDecodedClaims = computed<Record<string, unknown> | null>(() =>
        this._decodeJwtPayload(this.stepUpProofTokenInput())
    );

    stepUpActionHashMatch = computed<boolean | null>(() => {
        const res = this.stepUpVerifyResult();
        if (!res) return null;
        const ch = this.stepUpChallenge();
        if (!ch?.actionHash) return true;
        return res.actionHash === ch.actionHash;
    });

    otpEmailBranding = computed(() => {
        const b = this.brandingPreview();
        return {
            logo: b.logo,
            name: this.project()?.name,
            buttonColor: b.buttonColor,
            buttonTextColor: b.buttonTextColor,
        };
    });

    ngOnInit(): void {
        const initialTab = this._route.snapshot.queryParamMap.get('tab');
        if (isValidDetailTab(initialTab)) {
            this.activeTab.set(initialTab);
        }
        this._fragmentSub = this._route.fragment.subscribe((frag) => {
            const tabForFrag = resolveDetailTabForFragment(frag);
            if (tabForFrag) {
                this.activeTab.set(tabForFrag);
            }
            this._pendingFragment = frag || null;
            if (frag && !this.loading()) {
                this._scheduleFragmentScroll();
            }
        });
        this._paramSub = this._route.paramMap.subscribe((pm) => {
            const id = pm.get('projectId');
            if (!id) {
                void this._router.navigate(['/smart-access/projects']);
                return;
            }
            this._projectsService.getProject(id).subscribe({
                next: (proj) => {
                    if (!proj) {
                        this.errorKey.set(PROJECT_NOT_IN_ACCOUNT_KEY);
                    } else {
                        this.project.set(proj);
                        this.previewForm.set(this._buildPreviewForm(proj));
                        this.sessionPolicyForm.set(this._buildSessionPolicyForm(proj));
                        this.magicLinkForm.set(this._buildMagicLinkForm(proj));
                        this.mfaForm.set(this._buildMfaForm(proj));
                        const flowId = smartAccessLoginFlow(proj)?._id;
                        if (flowId) {
                            this._loadOidcConfig(flowId);
                            this._loadWebhookSigningConfig(flowId);
                            this._loadAuthProtection(flowId);
                        }
                        if (proj._id) {
                            this._loadUsageSummary(proj._id);
                            this._loadProjectAuthUsers(proj._id);
                        }
                    }
                    this.loading.set(false);
                    this._scheduleFragmentScroll();
                },
                error: () => {
                    this.errorKey.set('smartAccessProjects.loadError');
                    this.loading.set(false);
                },
            });
        });
    }

    ngOnDestroy(): void {
        this._paramSub?.unsubscribe();
        this._fragmentSub?.unsubscribe();
        if (this._scrollTimer) clearTimeout(this._scrollTimer);
        if (this._copyTimer) clearTimeout(this._copyTimer);
    }

    flowStatusKey(): string {
        return flowStatusTranslationKey(this.flow()?.status, 'smartAccessProjects.list');
    }

    selectTab(tab: SmartAccessDetailTab, syncUrl = true): void {
        this.activeTab.set(tab);
        this._revealTab(tab);
        if (syncUrl) {
            void this._router.navigate([], {
                relativeTo: this._route,
                queryParams: { tab },
                queryParamsHandling: 'merge',
                replaceUrl: true,
            });
        }
    }

    /** On phones the tabs scroll sideways, so bring the chosen one into the middle of the strip. */
    private _revealTab(tab: SmartAccessDetailTab): void {
        const button = document.getElementById(`sa-tab-${tab}`);
        const strip = button?.parentElement;
        if (!button || !strip || strip.scrollWidth <= strip.clientWidth) return;
        strip.scrollLeft = button.offsetLeft - strip.offsetLeft - (strip.clientWidth - button.offsetWidth) / 2;
    }

    onWorkspaceTabKeydown(event: KeyboardEvent, index: number): void {
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % this.detailTabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + this.detailTabs.length) % this.detailTabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = this.detailTabs.length - 1;
        else return;

        event.preventDefault();
        const nextTab = this.detailTabs[next];
        this.selectTab(nextTab);
        const tablist = (event.currentTarget as HTMLElement | null)?.closest('[role="tablist"]');
        const buttons = tablist?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
        const targetBtn = buttons?.[next];
        if (targetBtn) {
            targetBtn.focus();
            targetBtn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
    }

    detailTabLabelKey(tab: SmartAccessDetailTab): string {
        return `smartAccessProjects.detail.workspace.tabs.${tab}`;
    }

    detailTabIcon(tab: SmartAccessDetailTab): string {
        const icons: Record<SmartAccessDetailTab, string> = {
            overview: 'dashboard',
            auth: 'fingerprint',
            security: 'verified_user',
            integrations: 'link',
            usage: 'bar_chart',
        };
        return icons[tab];
    }

    handleChecklistAction(item: SmartAccessChecklistItem): void {
        if (item.actionType === 'setup') {
            this.openSetup(item.setupStep ?? 0);
            return;
        }
        if (item.actionType === 'activate') {
            if (!this.loginActive()) {
                this.activateProjectFromChecklist();
            } else {
                this.selectTab('overview');
            }
            return;
        }
        if (item.actionType === 'edit_redirect') {
            this.selectTab('integrations');
            this.redirectUrlError.set(false);
            this.redirectUrlDraft.set(this.integrationsPreview().redirectUrl || '');
            this.editingRedirectUrl.set(true);
            this._pendingFragment = 'post-login-redirect';
            this._scheduleFragmentScroll();
            return;
        }
        if (item.actionType === 'fragment' && item.fragment) {
            this.selectTab(item.targetTab);
            this._pendingFragment = item.fragment;
            this._scheduleFragmentScroll();
            return;
        }
        this.selectTab(item.targetTab);
    }

    activateProjectFromChecklist(): void {
        this._persistFlowStatus('active');
    }

    private _persistFlowStatus(nextStatus: 'active' | 'draft', onError?: () => void): void {
        const proj = this.project();
        const flow = this.flow();
        if (!proj || !flow?._id || this.statusSaving()) {
            onError?.();
            return;
        }
        this.statusSaving.set(true);
        this._projectsService.updateProjectFlow(flow._id, { status: nextStatus }).subscribe({
            next: (res) => {
                const status = res?.data?.status ?? nextStatus;
                this.project.update((current) => {
                    if (!current) return current;
                    const flows = normalizeProjectFlows(current.projectFlows).map((f) =>
                        f._id === flow._id ? { ...f, status } : f
                    );
                    return {
                        ...current,
                        status: status === 'active' ? 'active' : current.status,
                        projectFlows: flows,
                    };
                });
                this.statusSaving.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.detail.statusUpdated'),
                    this._transloco.translate('close'),
                    { duration: 2500 }
                );
            },
            error: () => {
                onError?.();
                this.statusSaving.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.setup.api_error'),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
        });
    }

    onFlowStatusToggle(event: MatSlideToggleChange): void {
        if (this.statusSaving()) {
            event.source.checked = !event.source.checked;
            return;
        }
        const nextStatus = event.checked ? 'active' : 'draft';
        this._persistFlowStatus(nextStatus, () => {
            event.source.checked = !event.source.checked;
        });
    }

    openSetup(step = 0): void {
        const id = this.project()?._id;
        if (!id) return;
        void this._router.navigate(['/smart-access/projects', id, 'setup', step]);
    }

    continueSetup(): void {
        this.openSetup(resumeStepIndex(this.project()));
    }

    openRecords(): void {
        const id = this.project()?._id;
        if (!id) return;
        void this._router.navigate(['/smart-access/projects', id, 'records']);
    }

    openUsers(): void {
        const id = this.project()?._id;
        if (!id) return;
        void this._router.navigate(['/smart-access/projects', id, 'users']);
    }

    handleDeveloperKitNavigate(target: SmartAccessNavTarget): void {
        if (target === 'apiKeys') {
            void this._router.navigate(['/settings/api-keys']);
            return;
        }
        if (target === 'setup') {
            this.openSetup(0);
            return;
        }
        if (target === 'users') {
            this.openUsers();
            return;
        }
        const tab = resolveDetailTabForFragment(target);
        if (tab) {
            this.selectTab(tab);
        }
        this._pendingFragment = target;
        this._scheduleFragmentScroll();
    }

    private _scheduleFragmentScroll(): void {
        const targetId = this._pendingFragment;
        if (!targetId) return;
        if (this._scrollTimer) clearTimeout(this._scrollTimer);
        this._scrollTimer = setTimeout(() => {
            this._scrollTimer = null;
            const el = document.getElementById(targetId);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                this._pendingFragment = null;
            }
        }, 80);
    }

    signInSettings(form: FormGroup): FormGroup {
        return form.get('projectFlow.loginSettings') as FormGroup;
    }

    saveSignInDesign(form: FormGroup): void {
        const flow = this._flowOrTell();
        if (!flow?._id || this.signInDesignSaving()) return;

        const { signInDesign, rememberLastSignIn, neutralSignInMessages } = this.signInSettings(form).getRawValue();
        const nextLoginSettings: SmartAccessLoginSettings = {
            ...(flow.loginSettings ?? {}),
            signInDesign,
            rememberLastSignIn,
            neutralSignInMessages,
        };

        this.signInDesignSaving.set(true);
        this._projectsService.updateProjectFlow(flow._id, { loginSettings: nextLoginSettings }).subscribe({
            next: (res) => {
                const updated = res?.data?.loginSettings ?? nextLoginSettings;
                this.project.update((current) => {
                    if (!current) return current;
                    const flows = normalizeProjectFlows(current.projectFlows).map((f) =>
                        f._id === flow._id ? { ...f, loginSettings: updated } : f
                    );
                    return { ...current, projectFlows: flows };
                });
                this.signInSettings(form).markAsPristine();
                this.signInDesignSaving.set(false);
                this._toast('smartAccessSignIn.saved');
            },
            error: () => {
                this.signInDesignSaving.set(false);
                this._toast('smartAccessSignIn.save_failed');
            },
        });
    }

    private _toast(key: string): void {
        this._snack.open(this._transloco.translate(key), this._transloco.translate('close'), { duration: 2500 });
    }

    saveMagicLinkSettings(): void {
        const flow = this._flowOrTell();
        const form = this.magicLinkForm();
        if (!flow?._id || !form || this.magicLinkSaving()) return;

        const raw = form.getRawValue() as {
            magicLink: boolean;
            magicLinkTtlSeconds: number;
            magicLinkSameBrowser: boolean;
        };

        const ttlRaw = Number(raw.magicLinkTtlSeconds);
        const magicLinkTtlSeconds = Number.isFinite(ttlRaw)
            ? Math.min(3600, Math.max(120, Math.trunc(ttlRaw)))
            : 600;

        const nextLoginSettings: SmartAccessLoginSettings = {
            ...(flow.loginSettings ?? {}),
            magicLink: !!raw.magicLink,
            magicLinkTtlSeconds,
            magicLinkSameBrowser: !!raw.magicLinkSameBrowser,
        };
        form.patchValue({
            magicLink: nextLoginSettings.magicLink,
            magicLinkTtlSeconds,
            magicLinkSameBrowser: nextLoginSettings.magicLinkSameBrowser,
        });

        this.magicLinkSaving.set(true);
        this._projectsService.updateProjectFlow(flow._id, { loginSettings: nextLoginSettings }).subscribe({
            next: (res) => {
                const updated = res?.data?.loginSettings ?? nextLoginSettings;
                this.project.update((current) => {
                    if (!current) return current;
                    const flows = normalizeProjectFlows(current.projectFlows).map((f) =>
                        f._id === flow._id ? { ...f, loginSettings: updated } : f
                    );
                    const nextProj = { ...current, projectFlows: flows };
                    this.previewForm.set(this._buildPreviewForm(nextProj));
                    return nextProj;
                });
                this.magicLinkSaving.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.detail.magicLink.savedToast'),
                    this._transloco.translate('close'),
                    { duration: 2500 }
                );
            },
            error: () => {
                this.magicLinkSaving.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.setup.api_error'),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
        });
    }

    saveMfaPolicy(): void {
        const flow = this._flowOrTell();
        const form = this.mfaForm();
        if (!flow?._id || !form || this.mfaSaving()) return;

        const raw = form.getRawValue() as {
            mfaPolicy: 'off' | 'optional' | 'required';
            mfaIssuer: string;
        };

        const mfaPolicy = raw.mfaPolicy === 'required' || raw.mfaPolicy === 'optional' ? raw.mfaPolicy : 'off';
        const mfaIssuer = `${raw.mfaIssuer ?? ''}`.trim().slice(0, 64);

        const nextLoginSettings: SmartAccessLoginSettings = {
            ...(flow.loginSettings ?? {}),
            mfaPolicy,
            mfaIssuer,
        };

        this.mfaSaving.set(true);
        this._projectsService.updateProjectFlow(flow._id, { loginSettings: nextLoginSettings }).subscribe({
            next: (res) => {
                const updated = res?.data?.loginSettings ?? nextLoginSettings;
                this.project.update((current) => {
                    if (!current) return current;
                    const flows = normalizeProjectFlows(current.projectFlows).map((f) =>
                        f._id === flow._id ? { ...f, loginSettings: updated } : f
                    );
                    return { ...current, projectFlows: flows };
                });
                this.mfaSaving.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.detail.mfa.savedToast'),
                    this._transloco.translate('close'),
                    { duration: 2500 }
                );
            },
            error: () => {
                this.mfaSaving.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.setup.api_error'),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
        });
    }

    saveSessionPolicy(): void {
        const flow = this.flow();
        const form = this.sessionPolicyForm();
        if (!flow?._id || !form || this.sessionSaving()) return;

        const raw = form.getRawValue() as SmartAccessSessionSettings;
        const clamp = (val: unknown, min: number, max: number, fallback: number): number => {
            const num = Number(val);
            if (!Number.isFinite(num)) return fallback;
            return Math.min(max, Math.max(min, Math.trunc(num)));
        };

        const sessionSettings: SmartAccessSessionSettings = {
            accessTokenTtlSeconds: clamp(raw.accessTokenTtlSeconds, 60, 86400, 900),
            sessionTtlSeconds: clamp(raw.sessionTtlSeconds, 300, 2592000, 86400),
            idleTimeoutSeconds: clamp(raw.idleTimeoutSeconds, 0, 86400, 0),
            maxActiveSessions: clamp(raw.maxActiveSessions, 1, 100, 10),
            singleSessionOnly: !!raw.singleSessionOnly,
        };
        form.patchValue(sessionSettings);

        this.sessionSaving.set(true);
        this._projectsService.updateProjectFlow(flow._id, { sessionSettings }).subscribe({
            next: (res) => {
                const updated = res?.data?.sessionSettings ?? sessionSettings;
                this.project.update((current) => {
                    if (!current) return current;
                    const flows = normalizeProjectFlows(current.projectFlows).map((f) =>
                        f._id === flow._id ? { ...f, sessionSettings: updated } : f
                    );
                    return { ...current, projectFlows: flows };
                });
                this.sessionSaving.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.detail.sessionPolicy.savedToast'),
                    this._transloco.translate('close'),
                    { duration: 2500 }
                );
            },
            error: () => {
                this.sessionSaving.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.setup.api_error'),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
        });
    }

    saveOidcConfig(): void {
        const flow = this.flow();
        const form = this.oidcForm();
        if (!flow?._id || !form || this.oidcSaving()) return;

        const raw = form.getRawValue() as {
            enabled: boolean;
            requirePkce: boolean;
            redirectUrisText: string;
            postLogoutRedirectUrisText: string;
        };

        const parseLines = (text: string) =>
            String(text || '')
                .split(/\r?\n/)
                .map((l) => l.trim())
                .filter(Boolean);

        this.oidcSaving.set(true);
        this._projectsService
            .updateOidcClientConfig(flow._id, {
                enabled: !!raw.enabled,
                requirePkce: !!raw.requirePkce,
                redirectUris: parseLines(raw.redirectUrisText),
                postLogoutRedirectUris: parseLines(raw.postLogoutRedirectUrisText),
            })
            .subscribe({
                next: (res) => {
                    this.oidcConfig.set(res.data);
                    this.oidcForm.set(this._buildOidcForm(res.data));
                    this.oidcSaving.set(false);
                    this._snack.open(
                        this._transloco.translate('smartAccessProjects.detail.oidc.savedToast'),
                        this._transloco.translate('close'),
                        { duration: 2500 }
                    );
                },
                error: (err: { error?: { message?: string } }) => {
                    this.oidcSaving.set(false);
                    this._snack.open(
                        err?.error?.message || this._transloco.translate('smartAccessProjects.setup.api_error'),
                        this._transloco.translate('close'),
                        { duration: 3500 }
                    );
                },
            });
    }

    rotateOidcSecret(): void {
        const flow = this.flow();
        if (!flow?._id || this.oidcSaving()) return;
        this.oidcSaving.set(true);
        this._projectsService.rotateOidcClientSecret(flow._id).subscribe({
            next: (res) => {
                this.rotatedClientSecret.set(res.data.clientSecret);
                this.oidcConfig.update((c) =>
                    c
                        ? {
                              ...c,
                              hasClientSecret: true,
                              clientSecretPreview: res.data.clientSecretPreview,
                          }
                        : c
                );
                this.oidcSaving.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.detail.oidc.secretRotatedToast'),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
            error: () => {
                this.oidcSaving.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.setup.api_error'),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
        });
    }

    startEditPostLoginRedirect(): void {
        const nextOpen = !this.editingRedirectUrl();
        this.redirectUrlError.set(false);
        this.redirectSaveResult.set(null);
        this.redirectUrlDraft.set(this.integrationsPreview().redirectUrl || '');
        this.editingRedirectUrl.set(nextOpen);
    }

    /** The sign-in settings to change. Without any, says so instead of leaving the button silent. */
    private _flowOrTell(): ReturnType<typeof smartAccessLoginFlow> {
        const flow = this.flow();
        if (!flow?._id) {
            this._snack.open(
                this._transloco.translate('smartAccessProjects.detail.noSignInSettings'),
                this._transloco.translate('close'),
                { duration: 6000 }
            );
        }
        return flow;
    }

    /** The form stays open with the address in it when it can't be saved. */
    useOldRedirectUrl(): void {
        this.redirectUrlDraft.set(this.oldRedirectUrl());
        this.editingRedirectUrl.set(true);
        this.savePostLoginRedirectUrl();
    }

    useTestCallbackForRedirect(saveImmediately = false): void {
        const url = this.testCallbackUrl();
        this.redirectUrlError.set(false);
        this.redirectSaveResult.set(null);
        this.redirectUrlDraft.set(url);
        if (saveImmediately) {
            this.savePostLoginRedirectUrl();
        } else {
            this.editingRedirectUrl.set(true);
        }
    }

    useTestCallbackInOidc(): void {
        const form = this.oidcForm();
        if (!form) return;
        const url = this.testCallbackUrl();
        const currentText = String(form.get('redirectUrisText')?.value || '');
        const lines = currentText
            .split(/\r?\n/)
            .map((l) => l.trim())
            .filter(Boolean);
        if (lines.includes(url)) {
            this.oidcTestCallbackNotice.set('exists');
            this._snack.open('Verifik Test Callback is already in OIDC Redirect URIs.', this._transloco.translate('close'), {
                duration: 2500,
            });
            return;
        }
        const updatedText = [...lines, url].join('\n');
        form.patchValue({ redirectUrisText: updatedText });
        this.oidcTestCallbackNotice.set('added');
        this.saveOidcConfig();
    }

    savePostLoginRedirectUrl(): void {
        if (this.redirectSaving()) return;
        this.redirectSaveResult.set(null);
        const flow = this.flow();
        if (!flow?._id) {
            this.redirectSaveResult.set('noSettings');
            return;
        }
        const cleanUrl = this.redirectUrlDraft().trim();
        if (cleanUrl && !isValidWebhookUrl(cleanUrl)) {
            this.redirectUrlError.set(true);
            return;
        }
        this.redirectUrlError.set(false);
        this.redirectSaving.set(true);
        this._projectsService.linkFlowIntegrations(flow._id, { redirectUrl: cleanUrl }).subscribe({
            next: () => {
                this.project.update((cur) => {
                    if (!cur) return cur;
                    const flows = normalizeProjectFlows(cur.projectFlows).map((f) =>
                        f._id === flow._id ? { ...f, integrations: { ...f.integrations, redirectUrl: cleanUrl } } : f
                    );
                    return { ...cur, projectFlows: flows };
                });
                this.redirectSaving.set(false);
                this.editingRedirectUrl.set(false);
                this.redirectSaveResult.set(cleanUrl ? 'saved' : 'cleared');
            },
            error: () => {
                this.redirectSaving.set(false);
                this.redirectSaveResult.set('failed');
            },
        });
    }

    onDetailWebhookConnected(event: SmartAccessWebhookConnectedEvent): void {
        const flowId = this.flow()?._id;
        this.webhookSigningConfig.set(event.webhookSigning);
        this.editingWebhookSection.set(false);
        this.webhookTestResult.set(null);
        if (event.rotatedSecret) {
            this.rotatedWebhookSecret.set(event.rotatedSecret);
        }
        if (flowId && event.webhookId) {
            this.project.update((cur) => {
                if (!cur) return cur;
                const flows = normalizeProjectFlows(cur.projectFlows).map((f) =>
                    f._id === flowId
                        ? { ...f, webhook: event.webhookId, integrations: { ...f.integrations, webhook: event.webhookId } }
                        : f
                );
                return { ...cur, projectFlows: flows };
            });
        }
        this._snack.open(
            this._transloco.translate('smartAccessProjects.developerKit.webhookConnect.connectedToast'),
            this._transloco.translate('close'),
            { duration: 3000 }
        );
    }

    private _loadOidcConfig(flowId: string): void {
        this._projectsService.getOidcClientConfig(flowId).subscribe({
            next: (res) => {
                if (res?.data) {
                    this.oidcConfig.set(res.data);
                    this.oidcForm.set(this._buildOidcForm(res.data));
                    this._scheduleFragmentScroll();
                }
            },
            error: () => {
                this.oidcConfig.set(null);
            },
        });
    }

    private _loadWebhookSigningConfig(flowId: string): void {
        this._projectsService.getWebhookSigningConfig(flowId).subscribe({
            next: (res) => {
                if (res?.data) {
                    this.webhookSigningConfig.set(res.data);
                }
            },
            error: () => {
                this.webhookSigningConfig.set(null);
            },
        });
    }

    rotateWebhookSecret(): void {
        const flow = this.flow();
        if (!flow?._id || this.webhookSigningBusy()) return;
        this.webhookSigningBusy.set(true);
        this._projectsService.rotateWebhookSigningSecret(flow._id).subscribe({
            next: (res) => {
                this.rotatedWebhookSecret.set(res.data.signingSecret);
                this.webhookSigningConfig.update((c) =>
                    c
                        ? {
                              ...c,
                              hasSigningSecret: true,
                              signingSecretPreview: res.data.signingSecretPreview,
                          }
                        : {
                              projectFlowId: flow._id,
                              projectId: this.project()?._id || null,
                              webhookId: null,
                              webhookName: '',
                              webhookUrl: '',
                              webhookActive: false,
                              hasSigningSecret: true,
                              signingSecretPreview: res.data.signingSecretPreview,
                              subscribedEvents: [],
                              availableEvents: [],
                          }
                );
                this.webhookSigningBusy.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.detail.webhookSigning.rotatedToast'),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
            error: () => {
                this.webhookSigningBusy.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.setup.api_error'),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
        });
    }

    sendTestWebhook(): void {
        const flow = this.flow();
        if (!flow?._id || this.webhookTestBusy()) return;
        this.webhookTestBusy.set(true);
        this.webhookTestResult.set(null);
        this._projectsService.sendTestAuthWebhook(flow._id).subscribe({
            next: (res) => {
                this.webhookTestResult.set(res.data);
                this.webhookTestBusy.set(false);
                this._snack.open(
                    this._transloco.translate(
                        res.data.delivered
                            ? 'smartAccessProjects.detail.webhookSigning.testDeliveredToast'
                            : 'smartAccessProjects.detail.webhookSigning.testFailedToast'
                    ),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
            error: () => {
                this.webhookTestBusy.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.setup.api_error'),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
        });
    }

    toggleWebhookVerifySnippet(): void {
        this.showWebhookVerifySnippet.update((v) => !v);
    }

    toggleStepUpSnippet(): void {
        this.showStepUpSnippet.update((v) => !v);
    }

    scrollToStepUpPlayground(): void {
        this._pendingFragment = 'step-up-playground';
        this._scheduleFragmentScroll();
    }

    selectStepUpUser(userId: string): void {
        this.stepUpAuthUserId.set(userId);
        const match = this.projectAuthUsers().find((u) => u._id === userId);
        if (match?.email) {
            this.stepUpEmail.set(match.email);
        }
        this.stepUpCreateError.set(null);
    }

    selectStepUpActionPreset(preset: { actionType: string; metadata: Record<string, unknown> }): void {
        this.stepUpActionType.set(preset.actionType);
        this.stepUpActionMetadataText.set(JSON.stringify(preset.metadata, null, 2));
        this.stepUpMetadataError.set(null);
        this.stepUpCreateError.set(null);
    }

    isStepUpMethodSelected(method: StepUpMethod): boolean {
        return this.stepUpAllowedMethods().includes(method);
    }

    toggleStepUpMethod(method: StepUpMethod): void {
        this.stepUpAllowedMethods.update((current) => {
            if (current.includes(method)) {
                return current.length > 1 ? current.filter((m) => m !== method) : current;
            }
            return [...current, method];
        });
        this.stepUpCreateError.set(null);
    }

    authorizeTestCallbackAndRetry(): void {
        const flow = this._flowOrTell();
        if (!flow?._id || this.redirectSaving()) return;
        const cleanUrl = this.testCallbackUrl();
        this.redirectSaving.set(true);
        this._projectsService.linkFlowIntegrations(flow._id, { redirectUrl: cleanUrl }).subscribe({
            next: () => {
                this.project.update((cur) => {
                    if (!cur) return cur;
                    const flows = normalizeProjectFlows(cur.projectFlows).map((f) =>
                        f._id === flow._id ? { ...f, integrations: { ...f.integrations, redirectUrl: cleanUrl } } : f
                    );
                    return { ...cur, projectFlows: flows };
                });
                this.redirectSaving.set(false);
                this.stepUpNeedsCallbackOrigin.set(false);
                this.stepUpCreateError.set(null);
                this._snack.open('Test callback URL added to project redirect settings.', this._transloco.translate('close'), {
                    duration: 2500,
                });
            },
            error: () => {
                this.redirectSaving.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.setup.api_error'),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
        });
    }

    createStepUpChallenge(): void {
        const proj = this.project();
        if (!proj?._id || this.stepUpCreating()) return;

        const actionType = this.stepUpActionType().trim();
        if (!actionType) {
            this.stepUpCreateError.set('Action type is required.');
            return;
        }

        const authUserId = this.stepUpAuthUserId().trim();
        const email = this.stepUpEmail().trim();
        if (!authUserId && !email) {
            this.stepUpCreateError.set('Provide an AuthUser ID or user email for the step-up subject.');
            return;
        }

        const methods = this.stepUpAllowedMethods();
        if (methods.length === 0) {
            this.stepUpCreateError.set('Select at least one allowed step-up verification method.');
            return;
        }

        let actionMetadata: Record<string, unknown> = {};
        const rawMeta = this.stepUpActionMetadataText().trim();
        if (rawMeta) {
            try {
                const parsed = JSON.parse(rawMeta);
                if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
                    this.stepUpMetadataError.set('Action metadata must be a JSON object.');
                    return;
                }
                actionMetadata = parsed as Record<string, unknown>;
                this.stepUpMetadataError.set(null);
            } catch {
                this.stepUpMetadataError.set('Invalid JSON in Action Metadata.');
                return;
            }
        } else {
            this.stepUpMetadataError.set(null);
        }

        this.stepUpCreating.set(true);
        this.stepUpCreateError.set(null);
        this.stepUpNeedsCallbackOrigin.set(false);

        this._projectsService
            .createStepUpChallenge({
                projectId: proj._id,
                projectFlowId: this.flow()?._id || undefined,
                ...(authUserId ? { authUserId } : {}),
                ...(email ? { email } : {}),
                actionType,
                actionMetadata,
                allowedMethods: methods,
                ...(this.stepUpIncludeReturnUrl() ? { returnUrl: this.testCallbackUrl() } : {}),
            })
            .subscribe({
                next: (res) => {
                    this.stepUpChallenge.set(res.data);
                    this.stepUpCreating.set(false);
                },
                error: (err: { error?: { message?: string; code?: string } }) => {
                    this.stepUpCreating.set(false);
                    const msg = err?.error?.message || 'Failed to create step-up challenge.';
                    if (msg.includes('invalid_return_url')) {
                        this.stepUpNeedsCallbackOrigin.set(true);
                        this.stepUpCreateError.set(
                            `Return URL origin is not whitelisted on this project flow yet. Click "Authorize Test Callback" to add ${this.testCallbackUrl()}.`
                        );
                    } else {
                        this.stepUpCreateError.set(msg);
                    }
                },
            });
    }

    refreshStepUpChallenge(): void {
        const ch = this.stepUpChallenge();
        if (!ch?.challengeId || this.stepUpStatusRefreshing()) return;
        this.stepUpStatusRefreshing.set(true);
        this._projectsService.getStepUpChallenge(ch.challengeId).subscribe({
            next: (res) => {
                this.stepUpChallenge.set(res.data);
                this.stepUpStatusRefreshing.set(false);
            },
            error: () => {
                this.stepUpStatusRefreshing.set(false);
            },
        });
    }

    verifyStepUpProof(): void {
        const proofToken = this.stepUpProofTokenInput().trim();
        if (!proofToken || this.stepUpVerifying()) {
            if (!proofToken) this.stepUpVerifyError.set('Paste a step_up_proof JWT to verify.');
            return;
        }

        this.stepUpVerifying.set(true);
        this.stepUpVerifyError.set(null);
        this.stepUpVerifyResult.set(null);

        const activeChallenge = this.stepUpChallenge();
        const matchAction = this.stepUpVerifyMatchAction();

        let expectedActionMetadata: Record<string, unknown> | undefined;
        if (matchAction && !activeChallenge?.actionHash && this.stepUpActionMetadataText().trim()) {
            try {
                const parsed = JSON.parse(this.stepUpActionMetadataText().trim());
                if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                    expectedActionMetadata = parsed as Record<string, unknown>;
                }
            } catch {
                // Skip metadata check if JSON is invalid
            }
        }

        this._projectsService
            .verifyStepUpProof({
                proofToken,
                ...(matchAction && activeChallenge?.actionType
                    ? { expectedActionType: activeChallenge.actionType }
                    : matchAction && this.stepUpActionType().trim()
                      ? { expectedActionType: this.stepUpActionType().trim() }
                      : {}),
                ...(matchAction && activeChallenge?.actionHash
                    ? { expectedActionHash: activeChallenge.actionHash }
                    : {}),
                ...(expectedActionMetadata ? { expectedActionMetadata } : {}),
            })
            .subscribe({
                next: (res) => {
                    this.stepUpVerifyResult.set(res.data);
                    this.stepUpVerifying.set(false);
                },
                error: (err: { error?: { message?: string } }) => {
                    this.stepUpVerifyError.set(err?.error?.message || 'Step-up proof verification failed.');
                    this.stepUpVerifying.set(false);
                },
            });
    }

    private _loadProjectAuthUsers(projectId: string): void {
        this._projectsService.listAuthUsers(projectId, 1, 25).subscribe({
            next: (res) => {
                const users = res?.data ?? [];
                this.projectAuthUsers.set(users);
                if (!this.stepUpAuthUserId() && !this.stepUpEmail() && users.length > 0) {
                    const first = users[0];
                    this.stepUpAuthUserId.set(first._id);
                    if (first.email) this.stepUpEmail.set(first.email);
                }
            },
            error: () => {
                this.projectAuthUsers.set([]);
            },
        });
    }

    private _decodeJwtPayload(token: string): Record<string, unknown> | null {
        const clean = String(token || '').trim();
        if (!clean) return null;
        const parts = clean.split('.');
        if (parts.length !== 3 || !parts[1]) return null;
        try {
            const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
            const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
            const binary = atob(padded);
            const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
            const json = new TextDecoder().decode(bytes);
            const parsed = JSON.parse(json);
            return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
        } catch {
            return null;
        }
    }

    setAttackDuration(hours: number): void {
        this.attackModeDurationHours.set(hours);
    }

    private _loadAuthProtection(flowId: string): void {
        this._projectsService.getAuthProtectionConfig(flowId).subscribe({
            next: (res) => {
                if (res?.data) {
                    this.authProtectionConfig.set(res.data);
                    this.authProtectionForm.set(this._buildAuthProtectionForm(res.data));
                    this._scheduleFragmentScroll();
                }
            },
            error: () => {
                this.authProtectionConfig.set(null);
            },
        });
        this._projectsService.listAuthDevices(flowId, 1, 10).subscribe({
            next: (res) => {
                this.authDevices.set(res?.data ?? []);
            },
            error: () => {
                this.authDevices.set([]);
            },
        });
    }

    private _buildAuthProtectionForm(cfg: SmartAccessAuthProtectionConfig): FormGroup {
        return this._fb.group({
            botDetection: [cfg.policies?.botDetection?.action || 'off'],
            credentialStuffing: [cfg.policies?.credentialStuffing?.action || 'off'],
            bruteForce: [cfg.policies?.bruteForce?.action || 'off'],
            disposableEmail: [cfg.policies?.disposableEmail?.action || 'off'],
            riskyNetwork: [cfg.policies?.riskyNetwork?.action || 'off'],
            impossibleTravel: [cfg.policies?.impossibleTravel?.action || 'off'],
        });
    }

    saveAuthProtectionPolicies(): void {
        const flow = this.flow();
        const form = this.authProtectionForm();
        if (!flow?._id || !form || this.authProtectionSaving()) return;
        const raw = form.getRawValue() as Record<string, AuthProtectionPolicyAction>;
        this.authProtectionSaving.set(true);
        this._projectsService
            .updateAuthProtectionConfig(flow._id, {
                policies: {
                    botDetection: { action: raw['botDetection'] },
                    credentialStuffing: { action: raw['credentialStuffing'] },
                    bruteForce: { action: raw['bruteForce'] },
                    disposableEmail: { action: raw['disposableEmail'] },
                    riskyNetwork: { action: raw['riskyNetwork'] },
                    impossibleTravel: { action: raw['impossibleTravel'] },
                },
            })
            .subscribe({
                next: (res) => {
                    this.authProtectionConfig.set(res.data);
                    this.authProtectionForm.set(this._buildAuthProtectionForm(res.data));
                    this.authProtectionSaving.set(false);
                    this._snack.open(
                        this._transloco.translate('smartAccessProjects.detail.protection.savedToast'),
                        this._transloco.translate('close'),
                        { duration: 2500 }
                    );
                },
                error: () => {
                    this.authProtectionSaving.set(false);
                    this._snack.open(
                        this._transloco.translate('smartAccessProjects.setup.api_error'),
                        this._transloco.translate('close'),
                        { duration: 3000 }
                    );
                },
            });
    }

    toggleAttackMode(enable: boolean): void {
        const flow = this._flowOrTell();
        if (!flow?._id || this.attackModeBusy()) return;
        this.attackModeBusy.set(true);
        this._projectsService
            .setAttackMode(flow._id, {
                enabled: enable,
                durationHours: this.attackModeDurationHours(),
            })
            .subscribe({
                next: (res) => {
                    this.authProtectionConfig.set(res.data);
                    this.attackModeBusy.set(false);
                    this._snack.open(
                        this._transloco.translate(
                            enable
                                ? 'smartAccessProjects.detail.protection.attackModeEnabledToast'
                                : 'smartAccessProjects.detail.protection.attackModeDisabledToast'
                        ),
                        this._transloco.translate('close'),
                        { duration: 3000 }
                    );
                },
                error: () => {
                    this.attackModeBusy.set(false);
                    this._snack.open(
                        this._transloco.translate('smartAccessProjects.setup.api_error'),
                        this._transloco.translate('close'),
                        { duration: 3000 }
                    );
                },
            });
    }

    toggleDeviceBlock(device: AuthDeviceRow): void {
        const flow = this._flowOrTell();
        if (!flow?._id || this.deviceActionBusyId()) return;
        this.deviceActionBusyId.set(device._id);
        const obs =
            device.status === 'blocked'
                ? this._projectsService.unblockAuthDevice(flow._id, device._id)
                : this._projectsService.blockAuthDevice(flow._id, device._id);
        obs.subscribe({
            next: (res) => {
                this.authDevices.update((list) => list.map((d) => (d._id === device._id ? res.data : d)));
                this.deviceActionBusyId.set(null);
            },
            error: () => {
                this.deviceActionBusyId.set(null);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.setup.api_error'),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
        });
    }

    private _loadUsageSummary(projectId: string): void {
        this._projectsService.getAuthUsageSummary(projectId).subscribe({
            next: (res) => {
                if (res?.data) {
                    this.usageSummary.set(res.data);
                }
            },
            error: () => {
                this.usageSummary.set(null);
            },
        });
    }

    onSandboxModeToggle(event: MatSlideToggleChange): void {
        if (this.sandboxModeBusy()) {
            event.source.checked = !event.source.checked;
            return;
        }
        const nextVal = event.checked;
        this.sandboxModeBusy.set(true);
        this._projectsService.setSandboxMode(nextVal).subscribe({
            next: (res) => {
                const enabled = res?.data?.sandboxMode ?? nextVal;
                this.usageSummary.update((u) => (u ? { ...u, sandboxMode: enabled } : u));
                this.sandboxModeBusy.set(false);
                this._snack.open(
                    this._transloco.translate(
                        enabled
                            ? 'smartAccessProjects.detail.usage.sandboxEnabledToast'
                            : 'smartAccessProjects.detail.usage.sandboxDisabledToast'
                    ),
                    this._transloco.translate('close'),
                    { duration: 2500 }
                );
            },
            error: () => {
                event.source.checked = !event.source.checked;
                this.sandboxModeBusy.set(false);
                this._snack.open(
                    this._transloco.translate('smartAccessProjects.setup.api_error'),
                    this._transloco.translate('close'),
                    { duration: 3000 }
                );
            },
        });
    }

    private _buildOidcForm(cfg: SmartAccessOidcClientConfig): FormGroup {
        return this._fb.group({
            enabled: [!!cfg.enabled],
            requirePkce: [cfg.requirePkce !== false],
            redirectUrisText: [(cfg.redirectUris || []).join('\n')],
            postLogoutRedirectUrisText: [(cfg.postLogoutRedirectUris || []).join('\n')],
        });
    }

    openLive(): void {
        const url = this.liveUrl();
        if (!url || typeof window === 'undefined') return;
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    copyValue(value: string, event?: Event, feedbackKey?: string): void {
        event?.stopPropagation();
        if (!value) return;
        this._clipboard.copy(value);
        if (feedbackKey) {
            if (this._copyTimer) clearTimeout(this._copyTimer);
            this.copiedKey.set(feedbackKey);
            this._copyTimer = setTimeout(() => {
                this.copiedKey.set(null);
                this._copyTimer = null;
            }, 1800);
        }
    }

    scoreBarClass(percent: number): string {
        return thresholdScoreBarClass(percent);
    }

    emptyOr(v: string | null | undefined): string {
        const s = `${v ?? ''}`.trim();
        return s || this._transloco.translate('smartAccessProjects.detail.noValue');
    }

    toggleOtpEmailEditor(): void {
        this.showOtpEmailEditor.update((v) => !v);
    }

    closeOtpEmailEditor(): void {
        this.showOtpEmailEditor.set(false);
    }

    onOtpEmailSaved(): void {
        const id = this.project()?._id;
        if (!id) return;
        this._projectsService.getProject(id).subscribe({
            next: (proj) => this.project.set(proj),
            error: () => {},
        });
    }

    /**
     * Build a minimal reactive form from project data so the sign-in preview
     * component can read login settings without needing the full setup wizard form.
     */
    private _buildPreviewForm(proj: AccessProject): FormGroup {
        const flow = smartAccessLoginFlow(proj);
        const ls = flow?.loginSettings ?? {};
        return this._fb.group({
            name: [proj.name ?? ''],
            projectFlow: this._fb.group({
                onboardingSettings: this._fb.group({ verifyStyle: [flow?.onboardingSettings?.verifyStyle || 'a'] }),
                loginSettings: this._fb.group({
                    email: [!!ls.email],
                    emailGateway: [ls.emailGateway || 'none'],
                    magicLink: [!!ls.magicLink],
                    magicLinkTtlSeconds: [ls.magicLinkTtlSeconds ?? 600],
                    magicLinkSameBrowser: [ls.magicLinkSameBrowser !== false],
                    phone: [!!ls.phone],
                    phoneGateway: [ls.phoneGateway || 'none'],
                    faceLiveness: [!!ls.faceLiveness],
                    allowPasskeys: [!!ls.allowPasskeys],
                    livenessMinScore: [ls.livenessMinScore ?? 0.65],
                    searchMinScore: [ls.searchMinScore ?? 0.85],
                    searchMode: [ls.searchMode || 'FAST'],
                    showFaceLivenessRecommendation: [!!ls.showFaceLivenessRecommendation],
                    humanId: [ls.humanId === true],
                    signInDesign: [ls.signInDesign === 'door' ? 'door' : 'classic'],
                    rememberLastSignIn: [ls.rememberLastSignIn !== false],
                    neutralSignInMessages: [ls.neutralSignInMessages === true],
                }),
            }),
        });
    }

    private _buildSessionPolicyForm(proj: AccessProject): FormGroup {
        const flow = smartAccessLoginFlow(proj);
        const s = flow?.sessionSettings ?? {};
        return this._fb.group({
            accessTokenTtlSeconds: [s.accessTokenTtlSeconds ?? 900],
            sessionTtlSeconds: [s.sessionTtlSeconds ?? 86400],
            idleTimeoutSeconds: [s.idleTimeoutSeconds ?? 0],
            maxActiveSessions: [s.maxActiveSessions ?? 10],
            singleSessionOnly: [!!s.singleSessionOnly],
        });
    }

    private _buildMagicLinkForm(proj: AccessProject): FormGroup {
        const flow = smartAccessLoginFlow(proj);
        const ls = flow?.loginSettings ?? {};
        return this._fb.group({
            magicLink: [!!ls.magicLink],
            magicLinkTtlSeconds: [ls.magicLinkTtlSeconds ?? 600],
            magicLinkSameBrowser: [ls.magicLinkSameBrowser !== false],
        });
    }

    private _buildMfaForm(proj: AccessProject): FormGroup {
        const flow = smartAccessLoginFlow(proj);
        const ls = flow?.loginSettings ?? {};
        return this._fb.group({
            mfaPolicy: [ls.mfaPolicy === 'required' || ls.mfaPolicy === 'optional' ? ls.mfaPolicy : 'off'],
            mfaIssuer: [ls.mfaIssuer ?? ''],
        });
    }
}
