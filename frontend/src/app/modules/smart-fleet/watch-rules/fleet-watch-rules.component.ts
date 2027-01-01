import { CommonModule } from '@angular/common';
import {
    AfterViewInit,
    Component,
    computed,
    DestroyRef,
    effect,
    ElementRef,
    inject,
    OnInit,
    signal,
    ViewChild,
    ViewEncapsulation,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FuseConfirmationService } from '@fuse/services/confirmation';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { firstValueFrom, forkJoin } from 'rxjs';
import { AuthRequiredGateService } from 'app/core/services/auth-required-gate.service';
import { VerifikDocsLinkComponent } from 'app/shared/components/docs-link/verifik-docs-link.component';
import { FleetNavComponent } from '../fleet-nav.component';
import { FleetDialogBackdropTracker, syncModalDialog } from '../fleet-modal-dialog.util';
import { FleetAccessNoticeComponent } from './fleet-access-notice.component';
import { FleetAssetRulesBoardComponent } from './fleet-asset-rules-board.component';
import { FleetVehicleIconComponent } from '../assets/fleet-vehicle-icon.component';
import { FleetChannelIconComponent, fleetChannelTone } from './fleet-channel-icon.component';
import {
    FleetAsset,
    FleetAvailableCheck,
    FleetChannel,
    FleetCheckEndpointPath,
    FleetCheckType,
    FleetFrequency,
    FleetRuleEstimate,
    FleetGroupRef,
    FleetWatchRule,
    FleetWatchRuleSchedule,
    FleetWatchRuleUpcomingAsset,
    SmartFleetService,
    fleetAssetSupportsCheck,
    parseFleetPhones,
    normalizeFleetGroup,
    FLEET_GROUP_COLOR_DEFAULT,
    FLEET_GROUP_ICON_DEFAULT,
    FleetGroupIcon,
} from '../smart-fleet.service';
import { BlueprintRuleSpec, describeBlueprint, FREQUENCY_DAYS } from './fleet-blueprint.util';

export interface PolicyBlueprint {
    id: 'ride_hailing' | 'last_mile' | 'executive_audit';
    titleKey: string;
    bodyKey: string;
    bodyFallback: string;
    icon: string;
    featured?: boolean;
    rules: BlueprintRuleSpec[];
}

const POLICY_BLUEPRINTS: PolicyBlueprint[] = [
    {
        id: 'ride_hailing',
        titleKey: 'smartFleet.rules.blueprintsRideHailingTitle',
        bodyKey: 'smartFleet.rules.blueprintsRideHailingDesc',
        bodyFallback:
            'Weekly Mandatory Insurance (SOAT), Technical Inspection (RTM), Traffic Fines, and Driver License checks (30-day alert).',
        icon: 'local_taxi',
        featured: true,
        rules: [
            { checkType: 'soat', frequency: 'weekly', thresholdDays: 30, kind: 'threshold' },
            { checkType: 'rtm', frequency: 'weekly', thresholdDays: 30, kind: 'threshold' },
            { checkType: 'comparendos', frequency: 'weekly', kind: 'delta' },
            { checkType: 'driver_license', frequency: 'weekly', thresholdDays: 30, kind: 'threshold' },
        ],
    },
    {
        id: 'last_mile',
        titleKey: 'smartFleet.rules.blueprintsLastMileTitle',
        bodyKey: 'smartFleet.rules.blueprintsLastMileDesc',
        bodyFallback:
            'Weekly SOAT and RTM (15-day notice) plus Traffic Fines and Driver Fines delta monitoring to prevent delivery holds.',
        icon: 'two_wheeler',
        rules: [
            { checkType: 'soat', frequency: 'weekly', thresholdDays: 15, kind: 'threshold' },
            { checkType: 'rtm', frequency: 'weekly', thresholdDays: 15, kind: 'threshold' },
            { checkType: 'comparendos', frequency: 'weekly', kind: 'delta' },
            { checkType: 'driver_fines', frequency: 'weekly', kind: 'delta' },
        ],
    },
    {
        id: 'executive_audit',
        titleKey: 'smartFleet.rules.blueprintsExecutiveTitle',
        bodyKey: 'smartFleet.rules.blueprintsExecutiveDesc',
        bodyFallback:
            'Full vehicle and driver compliance covering SOAT, RTM, Driver License, plus monthly Ownership and Vehicle Claims audits.',
        icon: 'verified_user',
        rules: [
            { checkType: 'soat', frequency: 'weekly', thresholdDays: 30, kind: 'threshold' },
            { checkType: 'rtm', frequency: 'weekly', thresholdDays: 30, kind: 'threshold' },
            { checkType: 'driver_license', frequency: 'weekly', thresholdDays: 30, kind: 'threshold' },
            { checkType: 'ownership', frequency: 'monthly', kind: 'delta' },
            { checkType: 'claims', frequency: 'monthly', kind: 'delta' },
        ],
    },
];

interface RuleDraft {
    scope: 'fleet' | 'group' | 'asset';
    asset?: string;
    group?: string;
    checkType?: FleetCheckType;
    frequency: FleetFrequency;
    intervalDays?: number;
    thresholdDays?: number;
    channels: FleetChannel[];
    emailRecipients: string;
    webhookUrl?: string;
    smsRecipients: string;
    whatsappRecipients: string;
}

const EMPTY_DRAFT: RuleDraft = {
    scope: 'fleet',
    frequency: 'weekly',
    intervalDays: 3,
    channels: ['email', 'inApp'],
    emailRecipients: '',
    smsRecipients: '',
    whatsappRecipients: '',
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

@Component({
    selector: 'fleet-watch-rules',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TranslocoModule,
        RouterModule,
        MatButtonModule,
        MatIconModule,
        MatTooltipModule,
        MatProgressSpinnerModule,
        MatSnackBarModule,
        FleetNavComponent,
        FleetAccessNoticeComponent,
        FleetAssetRulesBoardComponent,
        FleetChannelIconComponent,
        FleetVehicleIconComponent,
        VerifikDocsLinkComponent,
    ],
    templateUrl: './fleet-watch-rules.component.html',
    encapsulation: ViewEncapsulation.None,
})
export class FleetWatchRulesComponent implements OnInit, AfterViewInit {
    private _fleetService = inject(SmartFleetService);
    private _authGate = inject(AuthRequiredGateService);
    private _transloco = inject(TranslocoService);
    private _snackBar = inject(MatSnackBar);
    private _confirm = inject(FuseConfirmationService);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _destroyRef = inject(DestroyRef);

    private _lastSandboxRevision = 0;
    private _viewReady = signal(false);
    private _ruleBackdrop = new FleetDialogBackdropTracker();

    @ViewChild('ruleFormDialog') private _ruleFormDialog?: ElementRef<HTMLDialogElement>;

    rules = this._fleetService.watchRules;
    isLoading = this._fleetService.isLoadingRules;

    availableChecks = signal<FleetAvailableCheck[]>([]);
    assets = signal<FleetAsset[]>([]);
    savedGroups = signal<FleetGroupRef[]>([]);
    groups = computed(() => {
        const names = new Set<string>(this.savedGroups().map((group) => group.name));

        for (const asset of this.assets()) {
            if (asset.group) names.add(asset.group);
        }

        return [...names].sort((left, right) => left.localeCompare(right));
    });

    applyingBlueprintId = signal<string | null>(null);
    /** Every ready-made set with the settings its checks really have today. */
    blueprintCards = computed(() => {
        const fleetRules = this.rules().filter((rule) => this._isFleetWideActiveRule(rule));

        return POLICY_BLUEPRINTS.map((blueprint) => {
            const checks = describeBlueprint(blueprint.rules, fleetRules);

            return {
                blueprint,
                checks,
                isActive: checks.every((check) => check.isCovered),
                isCustom: checks.some((check) => check.isCustom),
            };
        });
    });

    groupColor(name: string): string {
        return this.savedGroups().find((group) => group.name === name)?.color || FLEET_GROUP_COLOR_DEFAULT;
    }

    groupIcon(name: string): FleetGroupIcon {
        return this.savedGroups().find((group) => group.name === name)?.icon || FLEET_GROUP_ICON_DEFAULT;
    }

    readonly frequencies: FleetFrequency[] = [
        'daily',
        'weekly',
        'biweekly',
        'monthly',
        'custom',
    ];
    readonly channelOptions: FleetChannel[] = ['email', 'webhook', 'inApp', 'sms', 'whatsapp'];

    channelTone(channel: FleetChannel, selected: boolean): string {
        return selected
            ? 'bg-white/15 text-white dark:bg-zinc-900/15 dark:text-zinc-900'
            : fleetChannelTone(channel);
    }

    readonly scopes: RuleDraft['scope'][] = ['fleet', 'group', 'asset'];

    showForm = signal(false);
    showTargetPicker = signal(false);
    /** Vehicle or driver opened from the list via "Edit rules". */
    composeAssetId = signal<string | null>(null);
    composeGroup = signal<string | null>(null);
    composeFleet = signal(false);
    composeLibrary = signal(false);
    composing = computed(
        () =>
            Boolean(
                this.composeAssetId() || this.composeGroup() || this.composeFleet() || this.composeLibrary()
            )
    );
    assigningRuleId = signal<string | null>(null);
    /** Which list is open on the first screen: an asset or a group. */
    pickKind = signal<'asset' | 'group' | null>(null);
    isSaving = signal(false);
    /** When set, Save updates this rule instead of creating a new one. */
    editingRuleId = signal<string | null>(null);
    draft = signal<RuleDraft>({ ...EMPTY_DRAFT });

    estimate = signal<FleetRuleEstimate | null>(null);
    isEstimating = signal(false);

    detailRule = signal<FleetWatchRule | null>(null);
    schedule = signal<FleetWatchRuleSchedule | null>(null);
    isLoadingSchedule = signal(false);

    selectedCheck = computed(() =>
        this.availableChecks().find((check) => check.checkType === this.draft().checkType)
    );

    selectedFormAsset = computed(() => {
        const assetId = this.draft().asset;

        return assetId ? (this.assets().find((entry) => entry._id === assetId) ?? null) : null;
    });

    /** When the rule targets one vehicle, which dual-path endpoint that vehicle unlocks. */
    selectedAssetResolvedPath = computed<'plate' | 'vin' | null>(() => {
        const draft = this.draft();

        if (draft.scope !== 'asset' || !draft.asset) return null;

        const asset = this.assets().find((entry) => entry._id === draft.asset);

        if (!asset || asset.type === 'driver') return null;

        const hasPlatePath = Boolean(
            asset.plate?.trim() &&
                asset.ownerDocumentType?.trim() &&
                asset.ownerDocumentNumber?.trim()
        );

        if (hasPlatePath) return 'plate';

        if (asset.vin?.trim()) return 'vin';

        return null;
    });

    /** A threshold rule needs a lead time; a delta rule has nothing to threshold on. */
    needsThreshold = computed(() => this.selectedCheck()?.kind === 'threshold');

    thresholdLabelKey = computed(() => {
        const checkType = this.selectedCheck()?.checkType;

        if (checkType === 'soat') return 'smartFleet.rules.thresholdDaysSoat';

        if (checkType === 'rtm') return 'smartFleet.rules.thresholdDaysRtm';

        if (checkType === 'driver_license') return 'smartFleet.rules.thresholdDaysDriverLicense';

        return 'smartFleet.rules.thresholdDays';
    });

    formTitleKey = computed(() =>
        this.editingRuleId() ? 'smartFleet.rules.editRule' : 'smartFleet.rules.addRule'
    );

    canSave = computed(() => {
        const draft = this.draft();

        if (!draft.checkType) return false;

        if (draft.scope === 'asset' && !draft.asset) return false;

        if (draft.scope === 'group' && !draft.group) return false;

        if (draft.frequency === 'custom') {
            const days = Number(draft.intervalDays);

            if (!Number.isFinite(days) || days < 1 || days > 90) return false;
        }

        return true;
    });

    /** Live cron-style preview while editing frequency (anchor = now). */
    draftNextRuns = computed(() => {
        const draft = this.draft();
        const presetDays =
            draft.frequency === 'custom' ? null : FREQUENCY_DAYS[draft.frequency];
        const days =
            draft.frequency === 'custom'
                ? Math.max(1, Number(draft.intervalDays) || 7)
                : (presetDays ?? 7);
        const intervalMs = days * MS_PER_DAY;
        const anchor = Date.now();

        return Array.from({ length: 10 }, (_, index) => ({
            index: index + 1,
            at: new Date(anchor + index * intervalMs),
        }));
    });

    constructor() {
        effect(() => {
            const revision = this._fleetService.sandboxRevision();

            if (revision > 0 && revision !== this._lastSandboxRevision) {
                this._lastSandboxRevision = revision;
                this._reloadFromSandbox();
            }
        });

        effect(() => {
            const ready = this._viewReady();
            const open = this.showForm();

            if (!ready) return;

            syncModalDialog(this._ruleFormDialog?.nativeElement, open);
        });
    }

    ngAfterViewInit(): void {
        this._viewReady.set(true);
    }

    ngOnInit(): void {
        this._route.queryParamMap.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
            const editing = Boolean(params.get('edit'));

            this.composeAssetId.set(editing ? null : params.get('asset'));
            this.composeGroup.set(editing || params.get('asset') ? null : params.get('group'));
            const bare = !editing && !params.get('asset') && !params.get('group');

            this.composeFleet.set(bare && params.get('scope') === 'fleet');
            this.composeLibrary.set(bare && params.get('scope') === 'library');

            if (this.composing()) this.showForm.set(false);
        });

        this._authGate.runWithAuthOrDialog({
            onAuthenticated: () => this._load(),
            panelClass: 'auth-required-dialog',
        });
    }

    async applyBlueprint(blueprint: PolicyBlueprint): Promise<void> {
        if (this.applyingBlueprintId()) return;

        const activeFleetChecks = new Set(
            this.rules()
                .filter((rule) => this._isFleetWideActiveRule(rule))
                .map((rule) => rule.checkType)
        );
        const missing = blueprint.rules.filter((spec) => !activeFleetChecks.has(spec.checkType));

        if (!missing.length) return;

        this.applyingBlueprintId.set(blueprint.id);

        try {
            let catalog = this.availableChecks();

            if (!catalog.length) {
                const checksResponse = await firstValueFrom(this._fleetService.getAvailableChecks('co'));

                catalog = checksResponse.data?.checks ?? [];
                this.availableChecks.set(catalog);
            }

            const requests = missing.map((spec) => {
                const checkDef = catalog.find((entry) => entry.checkType === spec.checkType);
                const payload: FleetWatchRule = {
                    checkType: spec.checkType,
                    ...(checkDef?.featureCode ? { featureCode: checkDef.featureCode } : {}),
                    kind: checkDef?.kind ?? spec.kind,
                    frequency: spec.frequency,
                    channels: ['inApp', 'email'],
                    asset: null,
                    group: null,
                    unassigned: false,
                    ...(spec.thresholdDays !== undefined ? { thresholdDays: spec.thresholdDays } : {}),
                };

                return this._fleetService.createWatchRule(payload);
            });

            await firstValueFrom(forkJoin(requests));

            this._snackBar.open(
                this._transloco.translate('smartFleet.rules.blueprintsApplied'),
                undefined,
                { duration: 3500 }
            );

            this._loadRules(() => this._refreshOpenDetailSchedule());
            this._fleetService.getDashboard().subscribe({ error: () => undefined });
        } catch (err) {
            this._reportFailure('smartFleet.rules.createFailed', err);
        } finally {
            this.applyingBlueprintId.set(null);
        }
    }

    checkAssetType(check?: { checkType: string; assetType?: 'vehicle' | 'driver' } | null): 'vehicle' | 'driver' {
        if (check?.assetType === 'driver' || check?.assetType === 'vehicle') {
            return check.assetType;
        }

        if (check?.checkType === 'driver_license' || check?.checkType === 'driver_fines') {
            return 'driver';
        }

        return 'vehicle';
    }

    checkAssetTypeForType(checkType: FleetCheckType): 'vehicle' | 'driver' {
        const match = this.availableChecks().find((entry) => entry.checkType === checkType);

        return this.checkAssetType(match ?? { checkType });
    }

    assetTypeLabelKey(entityType: 'vehicle' | 'driver'): string {
        return entityType === 'driver'
            ? 'smartFleet.assets.assetTypeDriver'
            : 'smartFleet.assets.assetTypeVehicle';
    }

    isCheckCompatibleWithSelectedAsset(check: FleetAvailableCheck): boolean {
        const draft = this.draft();

        if (draft.scope !== 'asset' || !draft.asset) return true;

        const asset = this.selectedFormAsset();

        return asset ? fleetAssetSupportsCheck(check, asset) : true;
    }

    assetOptionLabel(asset?: FleetAsset | null): string {
        if (!asset) return '-';

        if (asset.type === 'driver') {
            const doc = asset.ownerDocumentNumber
                ? `${asset.ownerDocumentType || 'ID'} ${asset.ownerDocumentNumber}`.trim()
                : '';

            if (asset.nickname && doc) return `${asset.nickname} (${doc})`;

            return asset.nickname || doc || '-';
        }

        const primary = asset.plate || asset.vin || '';

        if (primary && asset.nickname) return `${primary} - ${asset.nickname}`;

        return primary || asset.nickname || '-';
    }

    assetPrimaryLabel(asset?: FleetAsset | null): string {
        if (!asset) return '-';

        if (asset.type === 'driver') {
            const doc = asset.ownerDocumentNumber
                ? `${asset.ownerDocumentType || 'ID'} ${asset.ownerDocumentNumber}`.trim()
                : '';

            return asset.nickname || doc || '-';
        }

        return asset.plate || asset.vin || asset.nickname || '-';
    }

    assetSecondaryLabel(asset?: FleetAsset | null): string {
        if (!asset) return '';

        if (asset.type === 'driver') {
            const doc = asset.ownerDocumentNumber
                ? `${asset.ownerDocumentType || 'ID'} ${asset.ownerDocumentNumber}`.trim()
                : '';

            return asset.nickname && doc ? doc : '';
        }

        return asset.nickname && (asset.plate || asset.vin) ? asset.nickname : '';
    }

    upcomingAssetLabel(asset: FleetWatchRuleUpcomingAsset): string {
        const extended = asset as FleetWatchRuleUpcomingAsset & {
            type?: 'vehicle' | 'driver';
            ownerDocumentType?: string | null;
            ownerDocumentNumber?: string | null;
        };

        if (extended.type === 'driver') {
            const doc = extended.ownerDocumentNumber
                ? `${extended.ownerDocumentType || 'ID'} ${extended.ownerDocumentNumber}`.trim()
                : '';

            return asset.nickname || doc || asset.assetId;
        }

        return asset.plate || asset.nickname || asset.assetId;
    }

    toggleForm(): void {
        this.closeDetail();
        this.showForm.update((open) => !open);

        if (!this.showForm()) {
            this._resetForm();
        }
    }

    openNewRuleModal(): void {
        this.closeDetail();
        this._resetForm();
        this.showForm.set(true);
    }

    toggleTargetPicker(): void {
        this.showTargetPicker.update((open) => !open);
    }

    tr(key: string, fallback: string, params?: Record<string, unknown>): string {
        const translated = this._transloco.translate(key, params);

        return translated && translated !== key ? translated : fallback;
    }

    scopeOptionLabel(scope: RuleDraft['scope']): string {
        switch (scope) {
            case 'asset':
                return this.tr('smartFleet.rules.scopeAssetOrDriver', 'Single vehicle or driver');
            case 'group':
                return this.tr('smartFleet.rules.scopeGroup', 'Fleet group');
            default:
                return this.tr('smartFleet.rules.scopeFleetAll', 'Entire fleet');
        }
    }

    closeRuleForm(): void {
        this.showForm.set(false);
        this._resetForm();
    }

    onRuleDialogNativeClose(): void {
        if (this.showForm()) {
            this.closeRuleForm();
        }
    }

    onRuleDialogPointerDown(event: PointerEvent): void {
        this._ruleBackdrop.onPointerDown(event, this._ruleFormDialog?.nativeElement);
    }

    onRuleDialogPointerUp(event: PointerEvent): void {
        if (this._ruleBackdrop.shouldDismissOnPointerUp(event, this._ruleFormDialog?.nativeElement)) {
            this.closeRuleForm();
        }
    }

    openDetail(rule: FleetWatchRule): void {
        this.showForm.set(false);
        this._resetForm();
        this.detailRule.set(rule);
        this.schedule.set(null);
        this.isLoadingSchedule.set(true);

        this._fleetService.getWatchRuleSchedule(rule._id!).subscribe({
            next: (response) => {
                this.schedule.set(response.data ?? null);
                this.isLoadingSchedule.set(false);
            },
            error: (err) => {
                this.isLoadingSchedule.set(false);
                console.error('[SmartFleet] getWatchRuleSchedule error', err);
                this._snackBar.open(
                    this._transloco.translate('smartFleet.rules.scheduleFailed'),
                    undefined,
                    { duration: 5000 }
                );
            },
        });
    }

    closeDetail(): void {
        this.detailRule.set(null);
        this.schedule.set(null);
        this.isLoadingSchedule.set(false);
    }

    editFromDetail(): void {
        const rule = this.detailRule();

        if (!rule) return;

        this.closeDetail();
        this.openTarget(this.targetQuery(rule));
    }

    /** Fleet and unassigned open at once. An asset or a group first shows that list. */
    choosePick(kind: 'asset' | 'group' | 'fleet' | 'library'): void {
        if (kind === 'fleet') {
            this.openTarget({ scope: 'fleet' });

            return;
        }

        if (kind === 'library') {
            this.openTarget({ scope: 'library' });

            return;
        }

        this.pickKind.set(this.pickKind() === kind ? null : kind);
    }

    /** Same three targets as the assets step: one asset, one group, or the whole fleet. */
    openTarget(query: Record<string, string>): void {
        this.showForm.set(false);
        this._router.navigate(['/smart-fleet/watch-rules'], { queryParams: query });
    }

    clearTarget(): void {
        this.showForm.set(false);
        this._router.navigate(['/smart-fleet/watch-rules']);
    }

    targetQuery(rule: FleetWatchRule): Record<string, string> {
        const assetId = this._ruleAssetId(rule);

        if (rule.unassigned) return { scope: 'library' };

        if (assetId) return { asset: assetId };

        if (rule.group) return { group: rule.group };

        return { scope: 'fleet' };
    }

    unassignedRules(): FleetWatchRule[] {
        return this.rules().filter((rule) => rule.unassigned);
    }

    vehiclesForRule(rule: FleetWatchRule): FleetAsset[] {
        const check = this.availableChecks().find((entry) => entry.checkType === rule.checkType);

        if (!check) return [];

        return this.assets().filter((asset) => fleetAssetSupportsCheck(check, asset));
    }

    assignRule(rule: FleetWatchRule, target: { asset?: string; group?: string }, event: Event): void {
        event.stopPropagation();

        if (!rule._id || !(target.asset || target.group)) return;

        this.assigningRuleId.set(rule._id);

        this._fleetService
            .updateWatchRule(rule._id, {
                asset: target.asset || null,
                group: target.group || null,
                unassigned: false,
            })
            .subscribe({
                next: () => {
                    this.assigningRuleId.set(null);
                    this._snackBar.open(
                        this._transloco.translate(
                            target.group ? 'smartFleet.rules.updated' : 'smartFleet.rules.assigned'
                        ),
                        undefined,
                        { duration: 3000 }
                    );
                    this._loadRules();
                },
                error: (err) => {
                    this.assigningRuleId.set(null);
                    console.error('[SmartFleet] assign rule error', err);
                    this._snackBar.open(this._transloco.translate('smartFleet.rules.assignFailed'), undefined, {
                        duration: 5000,
                    });
                },
            });
    }

    groupSize(name: string): number {
        return this.assets().filter((asset) => asset.group === name).length;
    }

    intervalLabel(intervalMs?: number): string {
        if (!intervalMs) return '-';

        const hours = Math.round(intervalMs / (60 * 60 * 1000));

        if (hours < 48) {
            return this._transloco.translate('smartFleet.rules.intervalHours', { hours });
        }

        const days = Math.round(hours / 24);

        return this._transloco.translate('smartFleet.rules.intervalDays', { days });
    }

    private _resetForm(): void {
        this.draft.set({ ...EMPTY_DRAFT });
        this.editingRuleId.set(null);
        this.estimate.set(null);
    }

    setScope(scope: RuleDraft['scope']): void {
        this.draft.update((draft) => ({ ...draft, scope, asset: undefined, group: undefined }));
        this._refreshEstimate();
    }

    selectCheck(checkType: FleetCheckType): void {
        const definition = this.availableChecks().find((check) => check.checkType === checkType);

        this.draft.update((draft) => ({
            ...draft,
            checkType,
            thresholdDays: definition?.defaultThresholdDays ?? undefined,
        }));

        this._refreshEstimate();
    }

    setFrequency(frequency: FleetFrequency): void {
        this.draft.update((draft) => ({
            ...draft,
            frequency,
            intervalDays:
                frequency === 'custom' ? draft.intervalDays || 3 : draft.intervalDays,
        }));
        this._refreshEstimate();
    }

    setField<K extends keyof RuleDraft>(field: K, value: RuleDraft[K]): void {
        this.draft.update((draft) => ({ ...draft, [field]: value }));

        if (field === 'asset' || field === 'group' || field === 'intervalDays') {
            this._refreshEstimate();
        }
    }

    apiRequestLabel(check?: FleetAvailableCheck | null): string {
        if (!check?.url) return check?.featureCode || '-';

        return `${(check.method || 'GET').toUpperCase()} ${check.url}`;
    }

    endpointPathLabel(path?: FleetCheckEndpointPath | null): string {
        if (!path?.url) return path?.featureCode || '-';

        return `${(path.method || 'GET').toUpperCase()} ${path.url}`;
    }

    endpointLabelForFeature(featureCode?: string): string {
        if (!featureCode) return '-';

        const check = this.availableChecks().find((entry) => entry.featureCode === featureCode);
        const label = this.apiRequestLabel(check);

        return label === '-' ? featureCode : label;
    }

    sharedCheckLabels(types?: FleetCheckType[]): string {
        if (!types?.length) return '';

        return types
            .map((type) => this._transloco.translate(`smartFleet.checkType.${type}`))
            .join(', ');
    }

    frequencyLabel(rule: { frequency?: FleetFrequency; intervalDays?: number | null }): string {
        const frequency = rule.frequency || 'weekly';
        const base = this._transloco.translate(`smartFleet.frequency.${frequency}`);

        if (frequency === 'custom' && rule.intervalDays) {
            return this._transloco.translate('smartFleet.rules.customFrequencySummary', {
                days: rule.intervalDays,
            });
        }

        return base;
    }

    toggleChannel(channel: FleetChannel): void {
        this.draft.update((draft) => ({
            ...draft,
            channels: draft.channels.includes(channel)
                ? draft.channels.filter((entry) => entry !== channel)
                : [...draft.channels, channel],
        }));
    }

    isChannelSelected(channel: FleetChannel): boolean {
        return this.draft().channels.includes(channel);
    }

    startEdit(rule: FleetWatchRule, event?: Event): void {
        event?.stopPropagation();
        this.closeDetail();

        const assetId = this._ruleAssetId(rule) ?? undefined;

        this.editingRuleId.set(rule._id!);
        this.draft.set({
            scope: assetId ? 'asset' : rule.group ? 'group' : 'fleet',
            asset: assetId,
            group: rule.group || undefined,
            checkType: rule.checkType,
            frequency: rule.frequency || 'weekly',
            intervalDays: rule.intervalDays || 3,
            thresholdDays: rule.thresholdDays,
            channels: [...(rule.channels || ['email', 'inApp'])],
            emailRecipients: (rule.emailRecipients || []).join(', '),
            webhookUrl: rule.webhookUrl || undefined,
            smsRecipients: (rule.smsRecipients || []).join(', '),
            whatsappRecipients: (rule.whatsappRecipients || []).join(', '),
        });
        this.showForm.set(true);
        this._refreshEstimate();
    }

    save(): void {
        if (!this.canSave() || this.isSaving()) return;

        const draft = this.draft();
        const editingId = this.editingRuleId();
        const detailId = this.detailRule()?._id;

        this.isSaving.set(true);

        const rule: FleetWatchRule = {
            checkType: draft.checkType!,
            frequency: draft.frequency,
            channels: draft.channels,
            asset: draft.scope === 'asset' ? draft.asset : null,
            group: draft.scope === 'group' ? draft.group : null,
            intervalDays: draft.frequency === 'custom' ? Number(draft.intervalDays) : null,
            ...(this.needsThreshold() && draft.thresholdDays !== undefined
                ? { thresholdDays: Number(draft.thresholdDays) }
                : {}),
            webhookUrl: draft.webhookUrl || null,
            emailRecipients: draft.emailRecipients
                ? draft.emailRecipients
                      .split(',')
                      .map((value) => value.trim())
                      .filter(Boolean)
                : [],
            smsRecipients: draft.channels.includes('sms') ? parseFleetPhones(draft.smsRecipients) : [],
            whatsappRecipients: draft.channels.includes('whatsapp')
                ? parseFleetPhones(draft.whatsappRecipients)
                : [],
        };

        const request$ = editingId
            ? this._fleetService.updateWatchRule(editingId, rule)
            : this._fleetService.createWatchRule(rule);

        request$.subscribe({
            next: (response) => {
                this.isSaving.set(false);
                this.showForm.set(false);
                this._resetForm();
                this._snackBar.open(
                    this._transloco.translate(
                        editingId ? 'smartFleet.rules.updated' : 'smartFleet.rules.created'
                    ),
                    undefined,
                    { duration: 3000 }
                );
                this._loadRules(() => {
                    const savedId = editingId || response.data?._id;

                    if (detailId && savedId && detailId === savedId) {
                        const refreshed = this.rules().find((entry) => entry._id === savedId);

                        if (refreshed) this.openDetail(refreshed);
                    }
                });
            },
            error: (err) => {
                this.isSaving.set(false);
                this._reportFailure(
                    editingId ? 'smartFleet.rules.updateFailed' : 'smartFleet.rules.createFailed',
                    err
                );
            },
        });
    }

    toggleRule(rule: FleetWatchRule, event?: Event): void {
        event?.stopPropagation();

        this._fleetService.updateWatchRule(rule._id!, { isActive: !rule.isActive }).subscribe({
            next: () => {
                this._loadRules();

                if (this.detailRule()?._id === rule._id) {
                    this.openDetail({ ...rule, isActive: !rule.isActive });
                }
            },
            error: (err) => this._reportFailure('smartFleet.rules.updateFailed', err),
        });
    }

    async deleteRule(rule: FleetWatchRule, event?: Event): Promise<void> {
        event?.stopPropagation();

        const confirmed = await firstValueFrom(
            this._confirm
                .open({
                    title: this._transloco.translate('smartFleet.rules.deleteTitle'),
                    message: this._transloco.translate('smartFleet.rules.deleteConfirmation', {
                        name: rule.name || rule.checkType,
                    }),
                    actions: {
                        confirm: {
                            label: this._transloco.translate('smartFleet.rules.deleteConfirm'),
                        },
                        cancel: { label: this._transloco.translate('smartFleet.cancel') },
                    },
                })
                .afterClosed()
        );

        if (confirmed !== 'confirmed') return;

        this._fleetService.deleteWatchRule(rule._id!).subscribe({
            next: () => {
                if (this.detailRule()?._id === rule._id) this.closeDetail();

                this._loadRules();
            },
            error: (err) => this._reportFailure('smartFleet.rules.deleteFailed', err),
        });
    }

    scopeLabel(rule: FleetWatchRule): string {
        if (rule.unassigned) return this._transloco.translate('smartFleet.rules.scopeUnassigned');

        if (rule.asset) {
            const asset = typeof rule.asset === 'string' ? null : rule.asset;

            if (!asset) return this._transloco.translate('smartFleet.rules.scopeAsset');

            return this.assetPrimaryLabel(asset);
        }

        if (rule.group) return rule.group;

        return this._transloco.translate('smartFleet.rules.scopeFleet');
    }

    private _ruleAssetId(rule: FleetWatchRule): string | null {
        if (!rule.asset) return null;

        return typeof rule.asset === 'string' ? rule.asset : (rule.asset._id ?? null);
    }

    private _isFleetWideActiveRule(rule: FleetWatchRule): boolean {
        return (
            rule.isActive !== false &&
            !rule.unassigned &&
            !this._ruleAssetId(rule) &&
            !rule.group
        );
    }

    private _reloadFromSandbox(): void {
        this._loadRules(() => this._refreshOpenDetailSchedule());
        this._fleetService.getAssets({ perPage: 200, isActive: true }).subscribe({
            next: (response) => this.assets.set(response.data ?? []),
            error: (err) => console.error('[SmartFleet] getAssets error', err),
        });
        this._fleetService.listGroups().subscribe({
            next: (response) =>
                this.savedGroups.set((response.data ?? []).map((entry) => normalizeFleetGroup(entry))),
            error: (err) => console.error('[SmartFleet] listGroups error', err),
        });

        if (this.showForm()) {
            this._refreshEstimate();
        }
    }

    private _refreshOpenDetailSchedule(): void {
        const current = this.detailRule();

        if (!current?._id) return;

        const refreshed = this.rules().find((entry) => entry._id === current._id);

        if (refreshed) {
            this.openDetail(refreshed);
        } else {
            this.closeDetail();
        }
    }

    private _load(): void {
        this._loadRules(() => this._applyQueryParams());

        this._fleetService.getAvailableChecks('co').subscribe({
            next: (response) => this.availableChecks.set(response.data?.checks ?? []),
            error: (err) => console.error('[SmartFleet] getAvailableChecks error', err),
        });

        this._fleetService.getAssets({ perPage: 200, isActive: true }).subscribe({
            next: (response) => this.assets.set(response.data ?? []),
            error: (err) => console.error('[SmartFleet] getAssets error', err),
        });

        this._fleetService.listGroups().subscribe({
            next: (response) =>
                this.savedGroups.set((response.data ?? []).map((entry) => normalizeFleetGroup(entry))),
            error: (err) => console.error('[SmartFleet] listGroups error', err),
        });
    }

    /**
     * Deep-links from the asset detail page: create scoped to an asset, or open edit.
     */
    private _applyQueryParams(): void {
        const params = this._route.snapshot.queryParamMap;
        const editId = params.get('edit');
        const assetId = params.get('asset');
        const create = params.get('create');

        if (editId) {
            const rule = this.rules().find((entry) => entry._id === editId);

            if (rule) this.openTarget(this.targetQuery(rule));

            return;
        }

        if (assetId || params.get('group') || params.get('scope') === 'fleet') return;

        if (create === '1') this.openNewRuleModal();
    }

    private _loadRules(onLoaded?: () => void): void {
        this._fleetService.getWatchRules().subscribe({
            next: () => onLoaded?.(),
            error: (err) => this._reportFailure('smartFleet.rules.loadFailed', err),
        });
    }

    /**
     * Live cost preview. Per-asset daily checks add up fast, and bill shock is the fastest
     * way to lose a monitoring subscription, so the number is shown before the rule is saved.
     */
    private _refreshEstimate(): void {
        const draft = this.draft();
        const editingId = this.editingRuleId();

        if (!draft.checkType) {
            this.estimate.set(null);

            return;
        }

        this.isEstimating.set(true);

        this._fleetService
            .estimateWatchRule({
                ...(editingId ? { rule: editingId } : {}),
                checkType: draft.checkType,
                frequency: draft.frequency,
                ...(draft.frequency === 'custom' && draft.intervalDays
                    ? { intervalDays: Number(draft.intervalDays) }
                    : {}),
                ...(draft.scope === 'asset' && draft.asset ? { asset: draft.asset } : {}),
                ...(draft.scope === 'group' && draft.group ? { group: draft.group } : {}),
            })
            .subscribe({
                next: (response) => {
                    this.estimate.set(response.data);
                    this.isEstimating.set(false);
                },
                error: (err) => {
                    this.isEstimating.set(false);
                    console.error('[SmartFleet] estimateWatchRule error', err);
                },
            });
    }

    private _reportFailure(key: string, error: unknown): void {
        const detail = (error as { error?: { message?: string } })?.error;
        const message = this._transloco.translate(key);

        console.error('[SmartFleet]', key, error);

        this._snackBar.open(
            detail?.message ? `${message}: ${detail.message}` : message,
            this._transloco.translate('smartFleet.dismiss'),
            { duration: 6000 }
        );
    }
}
