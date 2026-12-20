import { CommonModule } from '@angular/common';
import {
    AfterViewInit,
    Component,
    computed,
    effect,
    ElementRef,
    EventEmitter,
    inject,
    input,
    Output,
    signal,
    ViewChild,
    ViewEncapsulation,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import {
    FleetCountryChoice,
    getFleetCountryFlag,
    getFleetCountryPlaceholders,
} from '../fleet-country.util';
import { FleetDialogBackdropTracker, syncModalDialog } from '../fleet-modal-dialog.util';
import {
    FleetAsset,
    FleetAvailableCheck,
    SmartFleetService,
} from '../smart-fleet.service';
import {
    buildPlainCapabilityPreview,
    filterAssignableVehicles,
    FleetVehicleIdentifierMode,
    normalizeDocumentNumber,
    normalizeFleetPlate,
    normalizeFleetVin,
    validateFleetAssetDraft,
} from './fleet-asset-drawer.util';

const CO_DOCUMENT_TYPES = ['CC', 'NIT', 'CE', 'TI', 'PA', 'RC'] as const;
const DRIVER_DOCUMENT_TYPES = ['CC', 'CE', 'PA', 'PPT'] as const;
const DRIVER_LICENSE_CATEGORIES = ['A2', 'B1', 'B2', 'C1', 'C2', 'C3'] as const;

export interface FleetAssetSavedEvent {
    asset: FleetAsset;
    isEdit: boolean;
    runInitialCheck: boolean;
}

const createEmptyDraft = (type: 'vehicle' | 'driver'): FleetAsset => ({
    country: 'co',
    type,
    plate: '',
    vin: '',
    nickname: '',
    group: '',
    ownerDocumentType: type === 'driver' ? 'CC' : 'CC',
    ownerDocumentNumber: '',
    notes: '',
    metadata: {},
});

@Component({
    selector: 'fleet-asset-drawer',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TranslocoModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatSnackBarModule,
    ],
    templateUrl: './fleet-asset-drawer.component.html',
    styleUrls: ['./fleet-asset-drawer.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class FleetAssetDrawerComponent implements AfterViewInit {
    private _fleetService = inject(SmartFleetService);
    private _transloco = inject(TranslocoService);
    private _snackBar = inject(MatSnackBar);
    private _router = inject(Router);
    private _backdrop = new FleetDialogBackdropTracker();
    private _viewReady = signal(false);

    @ViewChild('drawerDialog') private _drawerDialog?: ElementRef<HTMLDialogElement>;

    open = input<boolean>(false);
    initialType = input<'vehicle' | 'driver'>('vehicle');
    editingAsset = input<FleetAsset | null>(null);
    existingAssets = input<FleetAsset[]>([]);
    groups = input<string[]>([]);
    countryOptions = input<FleetCountryChoice[]>([]);
    availableChecks = input<FleetAvailableCheck[]>([]);

    @Output() closed = new EventEmitter<void>();
    @Output() saved = new EventEmitter<FleetAssetSavedEvent>();
    @Output() groupCreated = new EventEmitter<string>();

    readonly coDocumentTypes = CO_DOCUMENT_TYPES;
    readonly driverDocumentTypes = DRIVER_DOCUMENT_TYPES;
    readonly driverLicenseCategories = DRIVER_LICENSE_CATEGORIES;

    draft = signal<FleetAsset>(createEmptyDraft('vehicle'));
    identifierMode = signal<FleetVehicleIdentifierMode>('plateOnly');
    ownerDisclosureOpen = signal(false);
    runInitialCheck = signal(false);
    isSaving = signal(false);
    submitAttempted = signal(false);
    touchedFields = signal<Record<string, boolean>>({});
    serverError = signal<string | null>(null);

    // Inline "+ Create group" state
    creatingGroupOpen = signal(false);
    newGroupName = signal('');
    isCreatingGroup = signal(false);
    newGroupError = signal<string | null>(null);
    localCreatedGroups = signal<string[]>([]);

    // Driver searchable assigned vehicle combobox state
    vehicleComboOpen = signal(false);
    vehicleComboQuery = signal('');

    isEditMode = computed(() => Boolean(this.editingAsset()?._id));
    isDriver = computed(() => this.draft().type === 'driver');

    liveCountries = computed(() => {
        const list = this.countryOptions().filter((entry) => entry.available);

        return list.length ? list : [{ code: 'co', available: true }];
    });

    upcomingCountryCodes = computed(() =>
        this.countryOptions()
            .filter((entry) => !entry.available)
            .map((entry) => entry.code.toUpperCase())
    );

    allGroups = computed(() => {
        const merged = new Set<string>([...this.groups(), ...this.localCreatedGroups()]);
        const current = this.draft().group?.trim();

        if (current) merged.add(current);

        return [...merged].sort((left, right) => left.localeCompare(right));
    });

    placeholders = computed(() => getFleetCountryPlaceholders(this.draft().country));

    normalizedPlatePreview = computed(() => {
        const raw = this.draft().plate || '';
        const normalized = normalizeFleetPlate(raw);

        if (!raw.trim() || raw.trim() === normalized) return '';

        return normalized;
    });

    normalizedVinPreview = computed(() => {
        const raw = this.draft().vin || '';
        const normalized = normalizeFleetVin(raw);

        if (!raw.trim() || raw.trim() === normalized) return '';

        return normalized;
    });

    effectiveVehicleMode = computed<FleetVehicleIdentifierMode>(() => {
        if (this.identifierMode() === 'vin') return 'vin';

        const hasOwnerNumber = Boolean(this.draft().ownerDocumentNumber?.trim());

        if (this.ownerDisclosureOpen() && hasOwnerNumber) return 'plate';
        if (this.identifierMode() === 'plate' && hasOwnerNumber) return 'plate';

        return 'plateOnly';
    });

    validation = computed(() =>
        validateFleetAssetDraft(this.draft(), {
            mode: this.effectiveVehicleMode(),
            existingAssets: this.existingAssets(),
            editingAssetId: this.editingAsset()?._id ?? null,
        })
    );

    capabilities = computed(() =>
        buildPlainCapabilityPreview(
            this.availableChecks(),
            this.draft(),
            this.effectiveVehicleMode()
        )
    );

    assignableVehicles = computed(() =>
        filterAssignableVehicles(this.existingAssets(), this.vehicleComboQuery())
    );

    drawerTitleKey = computed(() => {
        if (this.isEditMode()) {
            return this.isDriver() ? 'smartFleet.drivers.editDriver' : 'smartFleet.assets.editAsset';
        }

        return this.isDriver() ? 'smartFleet.drivers.addDriver' : 'smartFleet.assets.addAsset';
    });

    constructor() {
        effect(() => {
            const isOpen = this.open();
            const editing = this.editingAsset();
            const type = this.initialType();

            if (isOpen) {
                this._hydrateFromInputs(editing, type);
            }
        });

        effect(() => {
            const ready = this._viewReady();
            const isOpen = this.open();

            if (!ready) return;

            syncModalDialog(this._drawerDialog?.nativeElement, isOpen);
        });
    }

    ngAfterViewInit(): void {
        this._viewReady.set(true);
    }

    private _hydrateFromInputs(editing: FleetAsset | null, initialType: 'vehicle' | 'driver'): void {
        this.submitAttempted.set(false);
        this.touchedFields.set({});
        this.serverError.set(null);
        this.creatingGroupOpen.set(false);
        this.newGroupName.set('');
        this.newGroupError.set(null);
        this.vehicleComboOpen.set(false);
        this.runInitialCheck.set(false);

        if (editing && editing._id) {
            const isDriver = editing.type === 'driver';
            const mode: FleetVehicleIdentifierMode =
                !isDriver && editing.vin && !editing.plate
                    ? 'vin'
                    : !isDriver && editing.ownerDocumentNumber
                      ? 'plate'
                      : 'plateOnly';

            this.identifierMode.set(mode);
            this.ownerDisclosureOpen.set(mode === 'plate');
            this.draft.set({
                country: editing.country || 'co',
                type: isDriver ? 'driver' : 'vehicle',
                plate: isDriver ? '' : editing.plate || '',
                vin: isDriver ? '' : editing.vin || '',
                nickname: editing.nickname || '',
                group: editing.group || '',
                ownerDocumentType: editing.ownerDocumentType || 'CC',
                ownerDocumentNumber: editing.ownerDocumentNumber || '',
                notes: editing.notes || '',
                metadata: { ...(editing.metadata ?? {}) },
            });
            this.vehicleComboQuery.set(
                typeof editing.metadata?.['assignedPlate'] === 'string'
                    ? editing.metadata['assignedPlate']
                    : ''
            );

            return;
        }

        this.identifierMode.set('plateOnly');
        this.ownerDisclosureOpen.set(false);
        this.draft.set(createEmptyDraft(initialType));
        this.vehicleComboQuery.set('');
    }

    setEntityType(type: 'vehicle' | 'driver'): void {
        if (this.isEditMode() || this.draft().type === type) return;

        this.submitAttempted.set(false);
        this.touchedFields.set({});
        this.serverError.set(null);
        this.vehicleComboOpen.set(false);

        this.draft.update((current) => {
            if (type === 'driver') {
                const validDocType =
                    current.ownerDocumentType &&
                    (DRIVER_DOCUMENT_TYPES as readonly string[]).includes(current.ownerDocumentType)
                        ? current.ownerDocumentType
                        : 'CC';

                return {
                    ...current,
                    type: 'driver',
                    plate: '',
                    vin: '',
                    ownerDocumentType: validDocType,
                    metadata: { ...(current.metadata ?? {}) },
                };
            }

            return {
                ...current,
                type: 'vehicle',
                ownerDocumentType: current.ownerDocumentType || 'CC',
            };
        });

        if (type === 'vehicle') {
            this.identifierMode.set('plateOnly');
            this.ownerDisclosureOpen.set(false);
        }
    }

    toggleVinMode(): void {
        const next: FleetVehicleIdentifierMode =
            this.identifierMode() === 'vin'
                ? this.ownerDisclosureOpen()
                    ? 'plate'
                    : 'plateOnly'
                : 'vin';

        this.identifierMode.set(next);
        this.serverError.set(null);

        if (next === 'vin') {
            this.ownerDisclosureOpen.set(false);
            this.draft.update((d) => ({
                ...d,
                plate: '',
                ownerDocumentNumber: '',
            }));
        } else {
            this.draft.update((d) => ({ ...d, vin: '' }));
        }
    }

    toggleOwnerDisclosure(): void {
        const next = !this.ownerDisclosureOpen();

        this.ownerDisclosureOpen.set(next);

        if (this.identifierMode() !== 'vin') {
            this.identifierMode.set(next ? 'plate' : 'plateOnly');
        }

        if (!next) {
            this.draft.update((d) => ({ ...d, ownerDocumentNumber: '' }));
        } else {
            this.draft.update((d) => ({
                ...d,
                ownerDocumentType: d.ownerDocumentType || 'CC',
            }));
        }
    }

    markTouched(field: string): void {
        this.touchedFields.update((map) => ({ ...map, [field]: true }));
    }

    fieldError(field: string): string | null {
        if (!this.submitAttempted() && !this.touchedFields()[field]) return null;

        return this.validation().errors[field] ?? null;
    }

    updateField(field: keyof FleetAsset, value: string): void {
        this.serverError.set(null);
        this.draft.update((current) => ({ ...current, [field]: value }));
    }

    metadataString(key: string): string {
        const value = this.draft().metadata?.[key];

        return typeof value === 'string' ? value : '';
    }

    updateMetadata(key: string, value: string): void {
        this.serverError.set(null);
        this.draft.update((current) => {
            const nextMeta = { ...(current.metadata ?? {}) };
            const cleaned = key === 'assignedPlate' ? normalizeFleetPlate(value) : value.trim();

            if (cleaned) nextMeta[key] = cleaned;
            else delete nextMeta[key];

            return { ...current, metadata: nextMeta };
        });
    }

    // Searchable Assigned Vehicle Combobox handlers
    onVehicleComboInput(value: string): void {
        this.vehicleComboQuery.set(value);
        this.vehicleComboOpen.set(true);
        this.updateMetadata('assignedPlate', value);
    }

    onVehicleComboFocus(): void {
        this.vehicleComboOpen.set(true);
    }

    onVehicleComboBlur(): void {
        setTimeout(() => this.vehicleComboOpen.set(false), 160);
    }

    onVehicleComboKeydown(event: KeyboardEvent): void {
        if (event.key === 'Escape' && this.vehicleComboOpen()) {
            event.preventDefault();
            event.stopPropagation();
            this.vehicleComboOpen.set(false);
        }
    }

    selectAssignedVehicle(vehicle: FleetAsset): void {
        const plate = normalizeFleetPlate(vehicle.plate);

        this.vehicleComboQuery.set(plate);
        this.updateMetadata('assignedPlate', plate);
        this.vehicleComboOpen.set(false);
    }

    clearAssignedVehicle(): void {
        this.vehicleComboQuery.set('');
        this.updateMetadata('assignedPlate', '');
    }

    // Inline "+ Create group"
    toggleInlineCreateGroup(): void {
        this.creatingGroupOpen.update((open) => !open);
        this.newGroupError.set(null);
        if (!this.creatingGroupOpen()) {
            this.newGroupName.set('');
        }
    }

    async createGroupInline(): Promise<void> {
        const name = this.newGroupName().trim();

        if (!name || this.isCreatingGroup()) return;

        const duplicate = this.allGroups().some((g) => g.toLowerCase() === name.toLowerCase());

        if (duplicate) {
            this.newGroupError.set(this._transloco.translate('smartFleet.groups.duplicate'));

            return;
        }

        this.isCreatingGroup.set(true);
        this.newGroupError.set(null);

        try {
            await firstValueFrom(this._fleetService.createGroup(name));
            this.localCreatedGroups.update((list) => [...list, name]);
            this.draft.update((d) => ({ ...d, group: name }));
            this.newGroupName.set('');
            this.creatingGroupOpen.set(false);
            this.groupCreated.emit(name);
        } catch (err) {
            console.error('[SmartFleet] inline createGroup error', err);
            this.newGroupError.set(this._transloco.translate('smartFleet.groups.moveFailed'));
        } finally {
            this.isCreatingGroup.set(false);
        }
    }

    getCountryFlag(code?: string | null): string {
        return getFleetCountryFlag(code);
    }

    countryLabel(code: string): string {
        return this._transloco.translate(`smartFleet.countries.${code}`);
    }

    driverDocTypeLabel(type: string): string {
        if (type === 'PPT') return 'PPT';

        return this._transloco.translate(`smartFleet.assets.docType.${type}`);
    }

    closeDrawer(): void {
        if (this.isSaving()) return;

        this.closed.emit();
    }

    onNativeClose(): void {
        if (this.open()) {
            this.closed.emit();
        }
    }

    onPointerDown(event: PointerEvent): void {
        this._backdrop.onPointerDown(event, this._drawerDialog?.nativeElement);
    }

    onPointerUp(event: PointerEvent): void {
        if (this._backdrop.shouldDismissOnPointerUp(event, this._drawerDialog?.nativeElement)) {
            this.closeDrawer();
        }
    }

    async submit(event?: Event): Promise<void> {
        event?.preventDefault();
        this.submitAttempted.set(true);
        this.serverError.set(null);

        const check = this.validation();

        if (!check.valid || this.isSaving()) return;

        const draft = this.draft();
        const isDriver = draft.type === 'driver';
        const editingId = this.editingAsset()?._id ?? null;
        const mode = this.effectiveVehicleMode();

        this.isSaving.set(true);

        const groupValue = draft.group?.trim() || (editingId ? null : undefined);
        const normalizedPlate = !isDriver && mode !== 'vin' ? normalizeFleetPlate(draft.plate) : undefined;
        const normalizedVin = !isDriver && mode === 'vin' ? normalizeFleetVin(draft.vin) : undefined;
        const ownerDocType = isDriver
            ? draft.ownerDocumentType?.trim()
            : mode === 'plate'
              ? draft.ownerDocumentType?.trim()
              : editingId
                ? ''
                : undefined;
        const ownerDocNumber = isDriver
            ? normalizeDocumentNumber(draft.ownerDocumentNumber)
            : mode === 'plate'
              ? normalizeDocumentNumber(draft.ownerDocumentNumber)
              : editingId
                ? ''
                : undefined;

        const payload: FleetAsset = isDriver
            ? {
                  type: 'driver',
                  country: draft.country || 'co',
                  nickname: draft.nickname?.trim(),
                  group: groupValue,
                  ownerDocumentType: ownerDocType,
                  ownerDocumentNumber: ownerDocNumber,
                  notes: draft.notes?.trim() || undefined,
                  metadata: draft.metadata ?? {},
              }
            : {
                  type: 'vehicle',
                  country: draft.country || 'co',
                  ...(normalizedPlate ? { plate: normalizedPlate } : {}),
                  ...(normalizedVin ? { vin: normalizedVin } : {}),
                  nickname: draft.nickname?.trim() || undefined,
                  group: groupValue,
                  ...(ownerDocType !== undefined ? { ownerDocumentType: ownerDocType } : {}),
                  ...(ownerDocNumber !== undefined ? { ownerDocumentNumber: ownerDocNumber } : {}),
                  notes: draft.notes?.trim() || undefined,
              };

        try {
            const response = editingId
                ? await firstValueFrom(this._fleetService.updateAsset(editingId, payload))
                : await firstValueFrom(this._fleetService.createAsset(payload));

            const savedAsset = response.data;
            const shouldCheck = !editingId && this.runInitialCheck() && Boolean(savedAsset?._id);

            this._snackBar.open(
                this._transloco.translate(
                    isDriver
                        ? editingId
                            ? 'smartFleet.drivers.updated'
                            : 'smartFleet.drivers.created'
                        : editingId
                          ? 'smartFleet.assets.updated'
                          : 'smartFleet.assets.created'
                ),
                undefined,
                { duration: 3000 }
            );

            if (shouldCheck && savedAsset?._id) {
                this._fleetService.checkAssetNow(savedAsset._id).subscribe({
                    next: (checkRes) => {
                        const count = checkRes.data?.checkTypes?.length ?? 0;
                        if (checkRes.data?.settled) {
                            this._snackBar.open(
                                this._transloco.translate('smartFleet.assets.checkCompleted', { count }),
                                undefined,
                                { duration: 4000 }
                            );
                        }
                    },
                    error: () => {
                        // Initial check is best-effort (e.g., if no active watch rules exist yet).
                    },
                });
            }

            this.saved.emit({
                asset: savedAsset,
                isEdit: Boolean(editingId),
                runInitialCheck: shouldCheck,
            });
            this.closed.emit();
        } catch (err) {
            this._handleSaveError(err, Boolean(editingId));
        } finally {
            this.isSaving.set(false);
        }
    }

    private _handleSaveError(error: unknown, isEdit: boolean): void {
        const detail = (error as { error?: { message?: string; code?: string } })?.error;
        const code = `${detail?.code || ''} ${detail?.message || ''}`;

        if (code.includes('fleet_asset_limit_reached')) {
            this.serverError.set(this._transloco.translate('smartFleet.assets.limitReached'));
            this._snackBar
                .open(
                    this._transloco.translate('smartFleet.assets.limitReached'),
                    this._transloco.translate('smartFleet.assets.limitReachedAction'),
                    { duration: 8000 }
                )
                .onAction()
                .subscribe(() =>
                    void this._router.navigate(['/subscription-plans'], {
                        queryParams: { focus: 'smart-fleet' },
                    })
                );

            return;
        }

        if (code.includes('fleet_asset_already_exists') || code.includes('fleet_driver_already_exists')) {
            this.serverError.set(this._transloco.translate('smartFleet.drawer.duplicateExistsError'));

            return;
        }

        const fallback = this._transloco.translate(
            isEdit ? 'smartFleet.assets.updateFailed' : 'smartFleet.assets.createFailed'
        );

        this.serverError.set(detail?.message ? `${fallback}: ${detail.message}` : fallback);
    }
}
