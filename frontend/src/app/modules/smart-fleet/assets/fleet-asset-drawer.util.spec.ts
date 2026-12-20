import { describe, expect, it } from 'vitest';
import { FleetAsset, FleetAvailableCheck } from '../smart-fleet.service';
import {
    buildFailedRowsCsv,
    buildImportTemplateCsv,
    buildPlainCapabilityPreview,
    filterAssignableVehicles,
    findDriversForVehicle,
    findDuplicateDriverAsset,
    findDuplicatePlateAsset,
    findVehicleForDriver,
    normalizeDocumentNumber,
    normalizeFleetPlate,
    normalizeFleetVin,
    parseBulkImportPreview,
    parseCsvLine,
    validateFleetAssetDraft,
} from './fleet-asset-drawer.util';

describe('fleet-asset-drawer.util', () => {
    describe('normalizeFleetPlate & normalizeFleetVin', () => {
        it('normalizes lowercase, hyphens, spaces, and dots out of plates', () => {
            expect(normalizeFleetPlate('abc-123')).toBe('ABC123');
            expect(normalizeFleetPlate('  xyz 789 ')).toBe('XYZ789');
            expect(normalizeFleetPlate('ab.c-45d')).toBe('ABC45D');
            expect(normalizeFleetPlate('')).toBe('');
            expect(normalizeFleetPlate(null)).toBe('');
        });

        it('normalizes VIN strings to uppercase alphanumeric', () => {
            expect(normalizeFleetVin('1hgcm-82633 a004352')).toBe('1HGCM82633A004352');
            expect(normalizeFleetVin(undefined)).toBe('');
        });

        it('normalizes identity document numbers by removing separators', () => {
            expect(normalizeDocumentNumber('1.020.745-890')).toBe('1020745890');
            expect(normalizeDocumentNumber('  900 123 456 ')).toBe('900123456');
        });
    });

    describe('duplicate detection', () => {
        const fleet: FleetAsset[] = [
            { _id: 'v1', type: 'vehicle', plate: 'ABC123', nickname: 'Van 01' },
            { _id: 'v2', type: 'vehicle', plate: 'XYZ999', nickname: 'Truck 02' },
            {
                _id: 'd1',
                type: 'driver',
                nickname: 'Carlos Mendez',
                ownerDocumentType: 'CC',
                ownerDocumentNumber: '1020745890',
                metadata: { assignedPlate: 'ABC-123' },
            },
        ];

        it('detects duplicate plates regardless of formatting and ignores self when editing', () => {
            expect(findDuplicatePlateAsset('abc-123', fleet)?._id).toBe('v1');
            expect(findDuplicatePlateAsset('abc-123', fleet, 'v1')).toBeNull();
            expect(findDuplicatePlateAsset('NEW456', fleet)).toBeNull();
        });

        it('detects duplicate drivers by document type and number', () => {
            expect(findDuplicateDriverAsset('cc', '1.020.745.890', fleet)?._id).toBe('d1');
            expect(findDuplicateDriverAsset('CC', '1020745890', fleet, 'd1')).toBeNull();
            expect(findDuplicateDriverAsset('CE', '1020745890', fleet)).toBeNull();
        });
    });

    describe('validateFleetAssetDraft', () => {
        const fleet: FleetAsset[] = [{ _id: 'v1', type: 'vehicle', plate: 'ABC123' }];

        it('allows plate-only quick add when normalized plate has >= 4 chars', () => {
            const ok = validateFleetAssetDraft(
                { type: 'vehicle', country: 'co', plate: 'def-456' },
                { mode: 'plateOnly', existingAssets: fleet }
            );
            expect(ok.valid).toBe(true);
            expect(ok.duplicateAsset).toBeNull();

            const short = validateFleetAssetDraft(
                { type: 'vehicle', country: 'co', plate: 'a-1' },
                { mode: 'plateOnly', existingAssets: fleet }
            );
            expect(short.valid).toBe(false);
            expect(short.errors['plate']).toBe('smartFleet.drawer.errorPlateMin');
        });

        it('requires owner document when full coverage (plate + owner ID) mode is active', () => {
            const missingOwner = validateFleetAssetDraft(
                { type: 'vehicle', country: 'co', plate: 'DEF456', ownerDocumentType: 'CC', ownerDocumentNumber: '' },
                { mode: 'plate', existingAssets: fleet }
            );
            expect(missingOwner.valid).toBe(false);
            expect(missingOwner.errors['ownerDocumentNumber']).toBe('smartFleet.drawer.errorOwnerDocRequired');

            const validFull = validateFleetAssetDraft(
                {
                    type: 'vehicle',
                    country: 'co',
                    plate: 'DEF456',
                    ownerDocumentType: 'NIT',
                    ownerDocumentNumber: '900123456',
                },
                { mode: 'plate', existingAssets: fleet }
            );
            expect(validFull.valid).toBe(true);
        });

        it('validates VIN mode independently of plate', () => {
            const invalid = validateFleetAssetDraft(
                { type: 'vehicle', country: 'co', vin: '123' },
                { mode: 'vin', existingAssets: fleet }
            );
            expect(invalid.valid).toBe(false);
            expect(invalid.errors['vin']).toBe('smartFleet.drawer.errorVinMin');

            const valid = validateFleetAssetDraft(
                { type: 'vehicle', country: 'co', vin: '1HGCM82633A004352' },
                { mode: 'vin', existingAssets: fleet }
            );
            expect(valid.valid).toBe(true);
        });

        it('validates driver fields accurately', () => {
            const invalid = validateFleetAssetDraft(
                { type: 'driver', country: 'co', nickname: '', ownerDocumentType: 'CC', ownerDocumentNumber: '12' },
                { mode: 'plateOnly', existingAssets: fleet }
            );
            expect(invalid.valid).toBe(false);
            expect(invalid.errors['nickname']).toBe('smartFleet.drawer.errorDriverNameRequired');
            expect(invalid.errors['ownerDocumentNumber']).toBe('smartFleet.drawer.errorDocumentNumberMin');

            const valid = validateFleetAssetDraft(
                {
                    type: 'driver',
                    country: 'co',
                    nickname: 'Maria Lopez',
                    ownerDocumentType: 'CC',
                    ownerDocumentNumber: '1020745890',
                },
                { mode: 'plateOnly', existingAssets: fleet }
            );
            expect(valid.valid).toBe(true);
        });
    });

    describe('buildPlainCapabilityPreview', () => {
        const mockChecks: FleetAvailableCheck[] = [
            {
                checkType: 'soat',
                assetType: 'vehicle',
                featureCode: 'soat_check',
                kind: 'threshold',
                defaultThresholdDays: 30,
                defaultSeverity: 'critical',
                requiresByPlate: ['plate', 'ownerDocumentType', 'ownerDocumentNumber'],
                requiresByVin: ['vin'],
            },
            {
                checkType: 'comparendos',
                assetType: 'vehicle',
                featureCode: 'fines_check',
                kind: 'delta',
                defaultThresholdDays: null,
                defaultSeverity: 'warning',
                requiresByPlate: ['plate'],
            },
            {
                checkType: 'driver_license',
                assetType: 'driver',
                featureCode: 'license_check',
                kind: 'threshold',
                defaultThresholdDays: 30,
                defaultSeverity: 'critical',
                requires: ['ownerDocumentType', 'ownerDocumentNumber'],
            },
        ];

        it('marks plate-only fines ready and flags SOAT as needing Owner ID without leaking URLs', () => {
            const items = buildPlainCapabilityPreview(
                mockChecks,
                { type: 'vehicle', plate: 'ABC123' },
                'plateOnly'
            );

            expect(items).toHaveLength(2);
            expect(items.find((c) => c.checkType === 'comparendos')?.ready).toBe(true);
            expect(items.find((c) => c.checkType === 'soat')?.ready).toBe(false);
            expect(items.find((c) => c.checkType === 'soat')?.requiresOwnerId).toBe(true);
            expect(JSON.stringify(items)).not.toContain('/v2/');
        });

        it('marks SOAT ready when Owner ID is provided', () => {
            const items = buildPlainCapabilityPreview(
                mockChecks,
                {
                    type: 'vehicle',
                    plate: 'ABC123',
                    ownerDocumentType: 'CC',
                    ownerDocumentNumber: '1020745890',
                },
                'plate'
            );

            expect(items.every((c) => c.ready)).toBe(true);
        });

        it('builds driver capability preview cleanly', () => {
            const items = buildPlainCapabilityPreview(
                mockChecks,
                {
                    type: 'driver',
                    ownerDocumentType: 'CC',
                    ownerDocumentNumber: '1020745890',
                },
                'plateOnly'
            );

            expect(items).toHaveLength(1);
            expect(items[0].checkType).toBe('driver_license');
            expect(items[0].ready).toBe(true);
        });
    });

    describe('driver <-> vehicle bidirectional matching & combobox filtering', () => {
        const assets: FleetAsset[] = [
            { _id: 'v1', type: 'vehicle', plate: 'ABC123', nickname: 'Sprinter North', group: 'North' },
            { _id: 'v2', type: 'vehicle', plate: 'XYZ789', nickname: 'Cargo South', group: 'South' },
            {
                _id: 'd1',
                type: 'driver',
                nickname: 'Carlos',
                metadata: { assignedPlate: 'abc-123' },
            },
            {
                _id: 'd2',
                type: 'driver',
                nickname: 'Ana',
                metadata: { assignedPlate: 'ABC123' },
            },
        ];

        it('filters assignable vehicles by plate, nickname, or group', () => {
            expect(filterAssignableVehicles(assets, 'abc')).toHaveLength(1);
            expect(filterAssignableVehicles(assets, 'south')[0]._id).toBe('v2');
            expect(filterAssignableVehicles(assets, '')).toHaveLength(2);
        });

        it('finds all drivers assigned to a vehicle and resolves vehicle from driver', () => {
            const drivers = findDriversForVehicle(assets[0], assets);
            expect(drivers.map((d) => d._id)).toEqual(['d1', 'd2']);

            const vehicle = findVehicleForDriver(assets[2], assets);
            expect(vehicle?._id).toBe('v1');
        });
    });

    describe('CSV template & bulk import preview parsing', () => {
        it('generates distinct templates for vehicles and drivers', () => {
            const vehicleCsv = buildImportTemplateCsv('vehicle');
            expect(vehicleCsv.split('\r\n')[0]).toBe('plate,vin,nickname,group,documentType,documentNumber');

            const driverCsv = buildImportTemplateCsv('driver');
            expect(driverCsv.split('\r\n')[0]).toBe(
                'nickname,documentType,documentNumber,licenseCategory,assignedPlate,group,notes'
            );
        });

        it('parses quoted CSV fields cleanly', () => {
            expect(parseCsvLine('"Truck, 1",ABC123,"North ""A"""')).toEqual(['Truck, 1', 'ABC123', 'North "A"']);
        });

        it('parses vehicle CSV preview with valid and invalid row counts', () => {
            const csv = [
                'plate,vin,nickname,group,documentType,documentNumber',
                'abc-123,,Truck 1,North,CC,1032386359',
                ',,Missing ID,North,,',
                'XYZ789,,Van 2,South,,',
                ',1HGCM82633A004352,Chassis Only,South,,',
                'LMN456,,Van 3,East,,',
                'QRS789,,Van 4,West,,',
            ].join('\n');

            const preview = parseBulkImportPreview(csv, 'csv', 'vehicle');

            expect(preview.totalRows).toBe(6);
            expect(preview.validCount).toBe(5);
            expect(preview.invalidCount).toBe(1);
            expect(preview.previewRows).toHaveLength(5);
            expect(preview.previewRows[0].primaryId).toBe('ABC123');
            expect(preview.previewRows[1].valid).toBe(false);
            expect(preview.previewRows[1].errorKey).toBe('smartFleet.importModal.errorMissingPlateOrVin');
        });

        it('parses driver CSV preview and validates required document fields', () => {
            const csv = [
                'nickname,documentType,documentNumber,licenseCategory,assignedPlate,group,notes',
                'Carlos Mendez,CC,1020745890,C1,abc-123,North,Day shift',
                'Ana Ruiz,CC,12,B1,,South,',
            ].join('\n');

            const preview = parseBulkImportPreview(csv, 'csv', 'driver');

            expect(preview.totalRows).toBe(2);
            expect(preview.validCount).toBe(1);
            expect(preview.invalidCount).toBe(1);
            expect(preview.parsedRows[0].assignedPlate).toBe('ABC123');
            expect(preview.parsedRows[1].valid).toBe(false);
        });

        it('builds downloadable failed rows CSV with proper escaping', () => {
            const csv = buildFailedRowsCsv([
                { rowIndex: 0, plate: 'ABC123', reason: 'already_exists' },
                { rowIndex: 3, identifier: 'CC 1234', reason: 'Invalid, "quoted" value' },
            ]);

            expect(csv).toBe(
                'row,identifier,reason\r\n1,ABC123,already_exists\r\n4,CC 1234,"Invalid, ""quoted"" value"'
            );
        });
    });
});
