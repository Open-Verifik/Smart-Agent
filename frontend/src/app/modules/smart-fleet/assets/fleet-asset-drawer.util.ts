import { FleetAsset, FleetAvailableCheck, FleetCheckType } from '../smart-fleet.service';

export type FleetVehicleIdentifierMode = 'plateOnly' | 'plate' | 'vin';
export type FleetImportEntityType = 'vehicle' | 'driver';

/** Column order for vehicle CSV bulk import template (matches backend parser). */
export const VEHICLE_IMPORT_HEADERS = [
    'plate',
    'vin',
    'nickname',
    'group',
    'documentType',
    'documentNumber',
] as const;

/** Column order for driver CSV bulk import template. */
export const DRIVER_IMPORT_HEADERS = [
    'nickname',
    'documentType',
    'documentNumber',
    'licenseCategory',
    'assignedPlate',
    'group',
    'notes',
] as const;

export interface FleetCapabilityPreviewItem {
    checkType: FleetCheckType;
    labelKey: string;
    ready: boolean;
    requiresOwnerId: boolean;
    conditionKey?: string;
}

export interface FleetDraftValidationResult {
    valid: boolean;
    errors: Record<string, string>;
    duplicateAsset: FleetAsset | null;
}

export interface BulkImportParsedRow {
    rowIndex: number;
    entityType: FleetImportEntityType;
    primaryId: string;
    secondaryLabel: string;
    group: string;
    valid: boolean;
    errorKey: string | null;
    plate?: string;
    vin?: string;
    nickname?: string;
    documentType?: string;
    documentNumber?: string;
    licenseCategory?: string;
    assignedPlate?: string;
    notes?: string;
}

export interface BulkImportPreviewResult {
    totalRows: number;
    validCount: number;
    invalidCount: number;
    previewRows: BulkImportParsedRow[];
    parsedRows: BulkImportParsedRow[];
}

export interface FleetImportRejectionRow {
    rowIndex: number;
    plate?: string;
    identifier?: string;
    reason: string;
}

const DEFAULT_VEHICLE_CAPABILITIES: FleetCheckType[] = ['soat', 'rtm', 'comparendos', 'claims'];
const DEFAULT_DRIVER_CAPABILITIES: FleetCheckType[] = ['driver_license', 'driver_fines'];

/**
 * Normalizes a license plate to uppercase alphanumeric characters (`abc-123` -> `ABC123`).
 */
export function normalizeFleetPlate(raw?: string | null): string {
    if (!raw) return '';

    return String(raw)
        .trim()
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '');
}

/**
 * Normalizes a VIN to uppercase alphanumeric characters with spaces/hyphens removed.
 */
export function normalizeFleetVin(raw?: string | null): string {
    if (!raw) return '';

    return String(raw)
        .trim()
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '');
}

/**
 * Normalizes an identity document number by trimming spaces and stripping punctuation separators.
 */
export function normalizeDocumentNumber(raw?: string | null): string {
    if (!raw) return '';

    return String(raw)
        .trim()
        .replace(/[\s.-]/g, '');
}

/**
 * Returns an existing vehicle in the fleet whose normalized plate matches `plate`,
 * excluding `excludeId` when editing an existing record.
 */
export function findDuplicatePlateAsset(
    plate: string | null | undefined,
    existingAssets: FleetAsset[],
    excludeId?: string | null
): FleetAsset | null {
    const normalized = normalizeFleetPlate(plate);

    if (!normalized) return null;

    return (
        existingAssets.find(
            (asset) =>
                (asset.type || 'vehicle') !== 'driver' &&
                asset._id !== excludeId &&
                normalizeFleetPlate(asset.plate) === normalized
        ) ?? null
    );
}

/**
 * Returns an existing driver in the fleet whose document type and number match.
 */
export function findDuplicateDriverAsset(
    docType: string | null | undefined,
    docNumber: string | null | undefined,
    existingAssets: FleetAsset[],
    excludeId?: string | null
): FleetAsset | null {
    const normalizedType = String(docType || '').trim().toUpperCase();
    const normalizedNumber = normalizeDocumentNumber(docNumber);

    if (!normalizedType || !normalizedNumber) return null;

    return (
        existingAssets.find(
            (asset) =>
                asset.type === 'driver' &&
                asset._id !== excludeId &&
                String(asset.ownerDocumentType || '').trim().toUpperCase() === normalizedType &&
                normalizeDocumentNumber(asset.ownerDocumentNumber) === normalizedNumber
        ) ?? null
    );
}

/**
 * Validates a vehicle or driver draft and checks for duplicates against loaded fleet assets.
 */
export function validateFleetAssetDraft(
    draft: FleetAsset,
    options: {
        mode: FleetVehicleIdentifierMode;
        existingAssets?: FleetAsset[];
        editingAssetId?: string | null;
    }
): FleetDraftValidationResult {
    const errors: Record<string, string> = {};
    const existing = options.existingAssets ?? [];
    const editingId = options.editingAssetId ?? null;

    if (draft.type === 'driver') {
        const nickname = draft.nickname?.trim() || '';
        const docType = draft.ownerDocumentType?.trim() || '';
        const docNumber = normalizeDocumentNumber(draft.ownerDocumentNumber);

        if (!nickname) {
            errors['nickname'] = 'smartFleet.drawer.errorDriverNameRequired';
        }
        if (!docType) {
            errors['ownerDocumentType'] = 'smartFleet.drawer.errorDocumentTypeRequired';
        }
        if (docNumber.length < 4) {
            errors['ownerDocumentNumber'] = 'smartFleet.drawer.errorDocumentNumberMin';
        }

        const duplicateAsset = findDuplicateDriverAsset(docType, docNumber, existing, editingId);

        return {
            valid: Object.keys(errors).length === 0,
            errors,
            duplicateAsset,
        };
    }

    const plate = normalizeFleetPlate(draft.plate);
    const vin = normalizeFleetVin(draft.vin);
    const docType = draft.ownerDocumentType?.trim() || '';
    const docNumber = normalizeDocumentNumber(draft.ownerDocumentNumber);

    if (options.mode === 'vin') {
        if (vin.length < 5) {
            errors['vin'] = 'smartFleet.drawer.errorVinMin';
        }
    } else {
        if (plate.length < 4) {
            errors['plate'] = 'smartFleet.drawer.errorPlateMin';
        }

        if (options.mode === 'plate') {
            if (!docType) {
                errors['ownerDocumentType'] = 'smartFleet.drawer.errorDocumentTypeRequired';
            }
            if (docNumber.length < 4) {
                errors['ownerDocumentNumber'] = 'smartFleet.drawer.errorOwnerDocRequired';
            }
        }
    }

    const duplicateAsset = options.mode === 'vin' ? null : findDuplicatePlateAsset(plate, existing, editingId);

    return {
        valid: Object.keys(errors).length === 0,
        errors,
        duplicateAsset,
    };
}

/**
 * Builds plain-English monitoring capabilities preview (zero raw API routes or upstream vendor names).
 */
export function buildPlainCapabilityPreview(
    availableChecks: FleetAvailableCheck[],
    draft: FleetAsset,
    mode: FleetVehicleIdentifierMode
): FleetCapabilityPreviewItem[] {
    const draftType = draft.type === 'driver' ? 'driver' : 'vehicle';
    const plate = normalizeFleetPlate(draft.plate);
    const vin = normalizeFleetVin(draft.vin);
    const hasOwnerDoc = Boolean(
        draft.ownerDocumentType?.trim() && normalizeDocumentNumber(draft.ownerDocumentNumber).length >= 4
    );
    const hasPlateOnly = mode !== 'vin' && plate.length >= 4;
    const hasPlateWithOwner = hasPlateOnly && hasOwnerDoc;
    const hasVin = mode === 'vin' && vin.length >= 5;

    const matching = availableChecks.filter((check) => (check.assetType || 'vehicle') === draftType);

    if (matching.length > 0) {
        return matching.map((check) => {
            const byPlateRequires = check.requiresByPlate?.length
                ? check.requiresByPlate
                : check.endpoints?.byPlate?.requires ?? [];
            const byVinRequires = check.requiresByVin?.length
                ? check.requiresByVin
                : check.endpoints?.byVin?.requires ?? [];
            const requires = check.requires ?? [];

            const needsOwnerOnPlate =
                byPlateRequires.includes('ownerDocumentNumber') ||
                requires.includes('ownerDocumentNumber');

            let ready = false;

            if (draftType === 'driver') {
                ready = hasOwnerDoc;
            } else if (byPlateRequires.length || byVinRequires.length) {
                const plateReady =
                    byPlateRequires.length > 0 &&
                    (needsOwnerOnPlate ? hasPlateWithOwner : hasPlateOnly);
                const vinReady = byVinRequires.length > 0 && hasVin;

                ready = plateReady || vinReady;
            } else if (requires.length) {
                ready = requires.every((field) => {
                    if (field === 'plate') return hasPlateOnly;
                    if (field === 'vin') return hasVin;
                    if (field === 'ownerDocumentType' || field === 'ownerDocumentNumber') return hasOwnerDoc;

                    return true;
                });
            } else {
                ready = hasPlateOnly || hasVin;
            }

            return {
                checkType: check.checkType,
                labelKey: `smartFleet.checkType.${check.checkType}`,
                ready,
                requiresOwnerId: draftType === 'vehicle' && !ready && needsOwnerOnPlate && hasPlateOnly,
                conditionKey: check.condition?.summaryKey,
            };
        });
    }

    if (draftType === 'driver') {
        return DEFAULT_DRIVER_CAPABILITIES.map((checkType) => ({
            checkType,
            labelKey: `smartFleet.checkType.${checkType}`,
            ready: hasOwnerDoc,
            requiresOwnerId: false,
        }));
    }

    return DEFAULT_VEHICLE_CAPABILITIES.map((checkType) => {
        const needsOwner = checkType === 'soat' || checkType === 'rtm' || checkType === 'claims';
        const ready = needsOwner ? hasPlateWithOwner || hasVin : hasPlateOnly || hasVin;

        return {
            checkType,
            labelKey: `smartFleet.checkType.${checkType}`,
            ready,
            requiresOwnerId: needsOwner && hasPlateOnly && !hasOwnerDoc,
        };
    });
}

/**
 * Filters assignable vehicles for the Driver drawer's searchable combobox.
 */
export function filterAssignableVehicles(assets: FleetAsset[], query: string): FleetAsset[] {
    const vehicles = assets.filter((asset) => (asset.type || 'vehicle') !== 'driver' && Boolean(asset.plate?.trim()));
    const term = query.trim().toLowerCase();
    const normalizedPlateTerm = normalizeFleetPlate(query);

    if (!term) return vehicles.slice(0, 12);

    return vehicles
        .filter((vehicle) => {
            const plateNorm = normalizeFleetPlate(vehicle.plate);
            const nickname = (vehicle.nickname || '').toLowerCase();
            const group = (vehicle.group || '').toLowerCase();

            return (
                (normalizedPlateTerm && plateNorm.includes(normalizedPlateTerm)) ||
                nickname.includes(term) ||
                group.includes(term)
            );
        })
        .slice(0, 12);
}

/**
 * Finds all drivers in `assets` assigned to `vehicle` by normalized plate.
 */
export function findDriversForVehicle(
    vehicle: FleetAsset | null | undefined,
    assets: FleetAsset[]
): FleetAsset[] {
    const vehiclePlate = normalizeFleetPlate(vehicle?.plate);

    if (!vehiclePlate) return [];

    return assets.filter((asset) => {
        if (asset.type !== 'driver') return false;
        const assigned = asset.metadata?.['assignedPlate'];

        return typeof assigned === 'string' && normalizeFleetPlate(assigned) === vehiclePlate;
    });
}

/**
 * Finds the fleet vehicle matching a driver's `metadata.assignedPlate`.
 */
export function findVehicleForDriver(
    driver: FleetAsset | null | undefined,
    assets: FleetAsset[]
): FleetAsset | null {
    const assigned = driver?.metadata?.['assignedPlate'];
    const normalized = typeof assigned === 'string' ? normalizeFleetPlate(assigned) : '';

    if (!normalized) return null;

    return (
        assets.find(
            (asset) =>
                (asset.type || 'vehicle') !== 'driver' &&
                normalizeFleetPlate(asset.plate) === normalized
        ) ?? null
    );
}

/**
 * Generates an entity-specific CSV template string.
 */
export function buildImportTemplateCsv(
    entityType: FleetImportEntityType,
    placeholders: { plate: string; documentType: string } = { plate: 'ABC123', documentType: 'CC' }
): string {
    if (entityType === 'driver') {
        const sample = [
            'Carlos Mendez',
            placeholders.documentType,
            '1020745890',
            'C1',
            placeholders.plate,
            'north',
            'Night shift',
        ].join(',');

        return `${DRIVER_IMPORT_HEADERS.join(',')}\r\n${sample}`;
    }

    const sample = [
        placeholders.plate,
        '',
        'Truck 1',
        'north',
        placeholders.documentType,
        '1032386359',
    ].join(',');

    return `${VEHICLE_IMPORT_HEADERS.join(',')}\r\n${sample}`;
}

/**
 * Parses a single RFC-4180 CSV line (handles quoted fields and escaped double quotes).
 */
export function parseCsvLine(line: string): string[] {
    const cells: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i += 1) {
        const char = line[i];

        if (inQuotes) {
            if (char === '"') {
                if (line[i + 1] === '"') {
                    current += '"';
                    i += 1;
                } else {
                    inQuotes = false;
                }
            } else {
                current += char;
            }
        } else if (char === '"') {
            inQuotes = true;
        } else if (char === ',') {
            cells.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }

    cells.push(current.trim());

    return cells;
}

function readRowField(record: Record<string, string>, keys: string[]): string {
    for (const key of keys) {
        const value = record[key.toLowerCase()];

        if (value !== undefined && value !== '') return value.trim();
    }

    return '';
}

function validateParsedRecord(
    record: Record<string, string>,
    rowIndex: number,
    entityType: FleetImportEntityType
): BulkImportParsedRow {
    if (entityType === 'driver') {
        const nickname = readRowField(record, ['nickname', 'fullname', 'full_name', 'name', 'nombre']);
        const documentType = readRowField(record, [
            'documenttype',
            'ownerdocumenttype',
            'document_type',
            'tipodocumento',
        ]).toUpperCase();
        const documentNumber = normalizeDocumentNumber(
            readRowField(record, [
                'documentnumber',
                'ownerdocumentnumber',
                'document_number',
                'numerodocumento',
                'documento',
            ])
        );
        const licenseCategory = readRowField(record, ['licensecategory', 'category', 'categoria']).toUpperCase();
        const assignedPlate = normalizeFleetPlate(
            readRowField(record, ['assignedplate', 'plate', 'placa', 'assigned_plate'])
        );
        const group = readRowField(record, ['group', 'grupo']);
        const notes = readRowField(record, ['notes', 'notas']);

        let errorKey: string | null = null;

        if (!nickname) {
            errorKey = 'smartFleet.drawer.errorDriverNameRequired';
        } else if (!documentType || documentNumber.length < 4) {
            errorKey = 'smartFleet.drawer.errorDocumentNumberMin';
        }

        return {
            rowIndex,
            entityType: 'driver',
            primaryId: documentType && documentNumber ? `${documentType} ${documentNumber}` : documentNumber || '-',
            secondaryLabel: nickname || '-',
            group,
            valid: !errorKey,
            errorKey,
            nickname,
            documentType,
            documentNumber,
            licenseCategory,
            assignedPlate,
            groupName: undefined,
            notes,
        } as BulkImportParsedRow;
    }

    const plate = normalizeFleetPlate(readRowField(record, ['plate', 'placa']));
    const vin = normalizeFleetVin(readRowField(record, ['vin', 'chasis']));
    const nickname = readRowField(record, ['nickname', 'alias', 'name', 'nombre']);
    const group = readRowField(record, ['group', 'grupo']);
    const documentType = readRowField(record, ['documenttype', 'ownerdocumenttype', 'document_type']).toUpperCase();
    const documentNumber = normalizeDocumentNumber(
        readRowField(record, ['documentnumber', 'ownerdocumentnumber', 'document_number'])
    );

    let errorKey: string | null = null;

    if (!plate && !vin) {
        errorKey = 'smartFleet.importModal.errorMissingPlateOrVin';
    } else if (plate && plate.length < 4) {
        errorKey = 'smartFleet.drawer.errorPlateMin';
    } else if (!plate && vin && vin.length < 5) {
        errorKey = 'smartFleet.drawer.errorVinMin';
    }

    return {
        rowIndex,
        entityType: 'vehicle',
        primaryId: plate || vin || '-',
        secondaryLabel: nickname || (documentType && documentNumber ? `${documentType} ${documentNumber}` : '-'),
        group,
        valid: !errorKey,
        errorKey,
        plate: plate || undefined,
        vin: vin || undefined,
        nickname: nickname || undefined,
        documentType: documentType || undefined,
        documentNumber: documentNumber || undefined,
    };
}

/**
 * Parses CSV or JSONL content client-side to build a 5-row preview and valid/invalid counts.
 */
export function parseBulkImportPreview(
    content: string,
    format: 'csv' | 'jsonl',
    entityType: FleetImportEntityType,
    previewLimit = 5
): BulkImportPreviewResult {
    const clean = content.replace(/^\uFEFF/, '');
    const lines = clean
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

    if (!lines.length) {
        return { totalRows: 0, validCount: 0, invalidCount: 0, previewRows: [], parsedRows: [] };
    }

    const parsedRows: BulkImportParsedRow[] = [];

    if (format === 'jsonl') {
        lines.forEach((line, index) => {
            try {
                const raw = JSON.parse(line) as Record<string, unknown>;
                const lowerRecord: Record<string, string> = {};

                for (const [key, val] of Object.entries(raw || {})) {
                    if (val !== null && val !== undefined) {
                        lowerRecord[key.toLowerCase()] = String(val);
                    }
                }

                parsedRows.push(validateParsedRecord(lowerRecord, index, entityType));
            } catch {
                parsedRows.push({
                    rowIndex: index,
                    entityType,
                    primaryId: '-',
                    secondaryLabel: line.slice(0, 40),
                    group: '',
                    valid: false,
                    errorKey: 'smartFleet.importModal.errorInvalidJsonLine',
                });
            }
        });
    } else {
        const headers = parseCsvLine(lines[0]).map((header) => header.toLowerCase());

        for (let i = 1; i < lines.length; i += 1) {
            const values = parseCsvLine(lines[i]);
            const record: Record<string, string> = {};

            headers.forEach((header, colIndex) => {
                if (header) record[header] = values[colIndex] ?? '';
            });

            parsedRows.push(validateParsedRecord(record, i - 1, entityType));
        }
    }

    const validCount = parsedRows.filter((row) => row.valid).length;
    const invalidCount = parsedRows.length - validCount;

    return {
        totalRows: parsedRows.length,
        validCount,
        invalidCount,
        previewRows: parsedRows.slice(0, previewLimit),
        parsedRows,
    };
}

function escapeCsvCell(value: string): string {
    if (/[",\r\n]/.test(value)) {
        return `"${value.replace(/"/g, '""')}"`;
    }

    return value;
}

/**
 * Generates a downloadable CSV summarizing rows that failed during bulk import.
 */
export function buildFailedRowsCsv(rejections: FleetImportRejectionRow[]): string {
    const header = 'row,identifier,reason';
    const body = rejections.map((item) => {
        const rowNumber = String(item.rowIndex + 1);
        const identifier = item.plate || item.identifier || '';
        const reason = item.reason || '';

        return [rowNumber, identifier, reason].map(escapeCsvCell).join(',');
    });

    return [header, ...body].join('\r\n');
}
