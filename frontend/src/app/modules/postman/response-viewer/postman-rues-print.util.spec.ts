import { describe, expect, it } from 'vitest';
import { extractRuesPrintSummary } from './postman-rues-print.util';

describe('extractRuesPrintSummary (#1212)', () => {
    it('returns null for non-RUES payloads', () => {
        expect(extractRuesPrintSummary({ data: { fullName: 'Jane Doe' } }, 'colombia_api_cedula')).toBeNull();
    });

    it('summarizes RUES Complete response cleanly without losing populated fields or long faculty text', () => {
        const sample = {
            data: {
                commercialRegistry: {
                    NIT: '822003430',
                    acronym: null,
                    businessName: 'T.V.O. COMUNICACIONES S.A.S.',
                    chamberCity: 'Bogota',
                    chamberCommerce: 'BOGOTA',
                    commercialAddress: '',
                    registrationStatus: 'ACTIVA',
                    legalRepresentatives: {
                        faculty:
                            'La sociedad tendrá un Gerente General quien será el Representante Legal... ' +
                            'con amplias atribuciones administrativas y contractuales.',
                        legalRepresentatives: [
                            { name: 'Mario De La Cruz', documentNumber: '1567817', role: 'Gerente General' },
                        ],
                    },
                },
                economicActivities: [
                    { code: '6110', name: 'ciiu_act_econ_pri', description: 'Actividades de telecomunicaciones alámbricas' },
                ],
                establishmentOwner: [
                    { businessName: 'T.V.O. COMUNICACIONES', registration: '0000148365', registrationStatusDescription: 'ACTIVA' },
                ],
            },
            signature: {
                dateTime: '2026-12-09 20:48',
                message: 'Certified by Verifik.co',
            },
        };

        const summary = extractRuesPrintSummary(sample, 'colombia_api_rues_full_v3');
        expect(summary).not.toBeNull();
        expect(summary!.title).toBe('T.V.O. COMUNICACIONES S.A.S.');
        // Blank acronym & commercialAddress are omitted in compact print summary
        const keys = summary!.registryFields.map((f) => f.key);
        expect(keys).toContain('NIT');
        expect(keys).toContain('businessName');
        expect(keys).toContain('registrationStatus');
        expect(keys).not.toContain('acronym');
        expect(keys).not.toContain('commercialAddress');
        // Long faculty text is preserved verbatim in dedicated full-width block
        expect(summary!.legalFaculty).toContain('Gerente General');
        expect(summary!.legalRepresentatives).toHaveLength(1);
        expect(summary!.economicActivities).toHaveLength(1);
        expect(summary!.establishments).toHaveLength(1);
        expect(summary!.signatureText).toContain('Certified by Verifik.co');
    });
});
