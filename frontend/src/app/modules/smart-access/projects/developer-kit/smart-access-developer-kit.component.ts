import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    OnDestroy,
    computed,
    effect,
    input,
    output,
    signal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoModule } from '@jsverse/transloco';
import { environment } from 'environments/environment';
import {
    AccessProject,
    AccessProjectFlow,
    SmartAccessOidcClientConfig,
    SmartAccessWebhookConnectedEvent,
    SmartAccessWebhookSigningConfig,
    SmartAccessWebhookTestResult,
} from '../smart-access-projects.types';
import { SmartAccessWebhookConnectComponent } from '../webhook-connect/smart-access-webhook-connect.component';
import {
    SMART_ACCESS_DEVELOPER_TABS,
    SMART_ACCESS_MCP_TOOL_HIGHLIGHTS,
    SmartAccessDeveloperTab,
    buildSmartAccessEmailOtpCurl,
    buildSmartAccessMagicLinkCurl,
    buildSmartAccessMcpConfigJson,
    buildSmartAccessOidcEndpoints,
    resolveActiveAuthMethodKeys,
    resolveProjectDraftState,
    resolveSmartAccessHostedUrl,
    resolveSmartAccessMcpUrl,
    resolveSmartAccessWebhookState,
} from '../project-records/smart-access-records-guide.util';

export type SmartAccessNavTarget = 'apiKeys' | 'oidc' | 'protection' | 'setup' | 'users' | 'webhooks';

const INLINE_GUIDE_TABS: readonly SmartAccessDeveloperTab[] = ['hosted', 'api', 'oidc'];

@Component({
    selector: 'app-smart-access-developer-kit',
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        TranslocoModule,
        SmartAccessWebhookConnectComponent,
    ],
    templateUrl: './smart-access-developer-kit.component.html',
    styleUrl: './smart-access-developer-kit.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmartAccessDeveloperKitComponent implements OnDestroy {
    project = input<AccessProject | null>(null);
    projectId = input.required<string>();
    flow = input<AccessProjectFlow | null>(null);
    webhookSigning = input<SmartAccessWebhookSigningConfig | null>(null);
    oidcConfig = input<SmartAccessOidcClientConfig | null>(null);
    variant = input<'inline' | 'drawer' | 'embedded'>('inline');
    requestedTab = input<SmartAccessDeveloperTab>('hosted');
    testingWebhook = input<boolean>(false);
    webhookTestResult = input<SmartAccessWebhookTestResult | null>(null);
    rotatingSecret = input<boolean>(false);

    sendTestWebhook = output<void>();
    rotateSecret = output<void>();
    webhookUpdated = output<SmartAccessWebhookConnectedEvent>();
    openWebhookTab = output<void>();
    navigateSection = output<SmartAccessNavTarget>();
    closeDrawer = output<void>();

    readonly inlineTabs = INLINE_GUIDE_TABS;
    readonly drawerTabs = SMART_ACCESS_DEVELOPER_TABS;
    readonly mcpTools = SMART_ACCESS_MCP_TOOL_HIGHLIGHTS;

    activeTab = signal<SmartAccessDeveloperTab>('hosted');
    apiSnippetMode = signal<'email_otp' | 'magic_link'>('email_otp');
    copyStates = signal<Record<string, 'copied' | 'failed'>>({});
    editingWebhook = signal(false);
    localRotatedSecret = signal<string | null>(null);

    private _copyTimers = new Map<string, ReturnType<typeof setTimeout>>();

    constructor() {
        effect(() => {
            this.activeTab.set(this.requestedTab());
        });
    }

    ngOnDestroy(): void {
        for (const timer of this._copyTimers.values()) clearTimeout(timer);
        this._copyTimers.clear();
    }

    readonly hostedUrl = computed(() => resolveSmartAccessHostedUrl(environment.kycBaseUrl, this.projectId()));
    readonly mcpUrl = computed(() => resolveSmartAccessMcpUrl(environment.smartAgentUrl));
    readonly mcpConfigJson = computed(() => buildSmartAccessMcpConfigJson({ mcpUrl: this.mcpUrl() }));
    readonly isDraft = computed(() => resolveProjectDraftState(this.project(), this.flow()));
    readonly activeMethodKeys = computed(() => resolveActiveAuthMethodKeys(this.flow()?.loginSettings));
    readonly webhookState = computed(() => resolveSmartAccessWebhookState(this.webhookSigning(), this.flow()));
    readonly oidcEndpoints = computed(() =>
        buildSmartAccessOidcEndpoints({ apiUrl: environment.apiUrl, oidcConfig: this.oidcConfig() })
    );
    readonly emailOtpCurl = computed(() =>
        buildSmartAccessEmailOtpCurl({
            apiUrl: environment.apiUrl,
            projectId: this.projectId(),
            projectFlowId: this.flow()?._id,
        })
    );
    readonly magicLinkCurl = computed(() =>
        buildSmartAccessMagicLinkCurl({
            apiUrl: environment.apiUrl,
            projectId: this.projectId(),
            projectFlowId: this.flow()?._id,
        })
    );
    readonly activeApiCurl = computed(() =>
        this.apiSnippetMode() === 'magic_link' ? this.magicLinkCurl() : this.emailOtpCurl()
    );

    selectTab(tab: SmartAccessDeveloperTab): void {
        this.activeTab.set(tab);
    }

    onTabKeydown(event: KeyboardEvent, index: number, tabs: readonly SmartAccessDeveloperTab[]): void {
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;

        event.preventDefault();
        this.selectTab(tabs[next]);
        const tablist = (event.currentTarget as HTMLElement | null)?.closest('[role="tablist"]');
        const buttons = tablist?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
        buttons?.[next]?.focus();
    }

    async copyValue(key: string, value: string): Promise<void> {
        const text = String(value || '').trim();
        if (!text) return;
        const existingTimer = this._copyTimers.get(key);
        if (existingTimer) clearTimeout(existingTimer);

        try {
            await navigator.clipboard.writeText(text);
            this.copyStates.update((cur) => ({ ...cur, [key]: 'copied' }));
        } catch {
            this.copyStates.update((cur) => ({ ...cur, [key]: 'failed' }));
        }

        const timer = setTimeout(() => {
            this.copyStates.update((cur) => {
                const next = { ...cur };
                delete next[key];
                return next;
            });
            this._copyTimers.delete(key);
        }, 1800);
        this._copyTimers.set(key, timer);
    }

    openHostedSignIn(): void {
        window.open(this.hostedUrl(), '_blank', 'noopener,noreferrer');
    }

    onWebhookConnected(event: SmartAccessWebhookConnectedEvent): void {
        this.editingWebhook.set(false);
        if (event.rotatedSecret) {
            this.localRotatedSecret.set(event.rotatedSecret);
        }
        this.webhookUpdated.emit(event);
    }

    setRotatedSecretFromHost(secret: string | null): void {
        this.localRotatedSecret.set(secret);
    }

    tabLabelKey(tab: SmartAccessDeveloperTab): string {
        const map: Record<SmartAccessDeveloperTab, string> = {
            hosted: 'smartAccessProjects.developerKit.tabs.hosted',
            api: 'smartAccessProjects.developerKit.tabs.api',
            oidc: 'smartAccessProjects.developerKit.tabs.oidc',
            webhooks: 'smartAccessProjects.developerKit.tabs.webhooks',
            mcp: 'smartAccessProjects.developerKit.tabs.mcp',
        };
        return map[tab];
    }
}
