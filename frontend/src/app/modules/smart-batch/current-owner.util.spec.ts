import { describe, expect, it } from 'vitest';
import { resolveStepParams } from './batch-param-resolver';
import { rankVehicleOwners, withCurrentOwners } from './current-owner.util';

const past = { documentType: 'CC', documentNumber: '1.111', ownershipStartDate: '01/02/2012', ownershipEndDate: '03/04/2019' };
const current = { documentType: 'CC', documentNumber: '2.222', ownershipStartDate: '03/04/2019', ownershipEndDate: null };

describe('the current owner of a vehicle', () => {
    it('is the one without an end date, wherever it is in the list', () => {
        expect(rankVehicleOwners({ owners: [past, current] })[0].documentNumber).toBe('2222');
        expect(rankVehicleOwners({ data: { owners: [current, past] } })[0].documentNumber).toBe('2222');
    });

    it('is the latest of two, and never one whose status says it is in the past', () => {
        const later = { documentType: 'CE', documentNumber: '3333', fechaInicio: '2023-05-06' };
        const former = { documentType: 'CC', documentNumber: '4444', fechaInicio: '2024-05-06', tipoPropietario: 'ANTERIOR' };

        expect(rankVehicleOwners({ owners: [later, current, former] }).map((owner) => [owner.documentNumber, owner.active])).toEqual([
            ['3333', true],
            ['2222', true],
            ['4444', false],
        ]);
    });

    it('leaves out who has no document, and other answers as they are', () => {
        expect(rankVehicleOwners({ owners: [{ fullName: 'ANA' }] })).toEqual([]);
        expect(withCurrentOwners({ 1: { plate: 'JKX482' } })).toEqual({ 1: { plate: 'JKX482' } });
    });

    it("gives the other sources the owner's document", () => {
        const params = resolveStepParams({
            step: {
                parameterDefaults: {
                    documentType: '{{results.1.activeOwner.documentType}}',
                    documentNumber: '{{results.1.activeOwner.documentNumber}}',
                },
            },
            dependencies: [{ field: 'documentType' }, { field: 'documentNumber' }, { field: 'plate' }],
            inputData: { plate: 'JKX482' },
            results: { 1: { owners: [past, current] } },
        });

        expect(params).toEqual({ plate: 'JKX482', documentType: 'CC', documentNumber: '2222' });
    });
});
