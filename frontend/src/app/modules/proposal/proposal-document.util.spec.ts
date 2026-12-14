import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import {
    buildScopeSummary,
    showCommercialNotes,
    showGeneralitiesSection,
    showScopeSection,
    showSlaSection,
} from './proposal-document.util';
import { PublicProposal } from './proposal.service';

const LOCALES = ['en', 'es', 'pt', 'fr', 'ja', 'ko', 'zh'] as const;
const I18N_DIR = path.resolve(__dirname, '../../../../public/i18n');

const FORBIDDEN_PROPOSAL_PATTERNS: Array<{ label: string; regex: RegExp }> = [
    { label: 'Discord', regex: /Discord/i },
    { label: 'WhatsApp', regex: /WhatsApp/i },
    { label: 'support@verifik.co', regex: /support@verifik\.co/i },
    { label: '98.0%', regex: /98\.0%/i },
    { label: '48 hrs', regex: /48\s*hrs/i },
    { label: '96 hrs', regex: /96\s*hrs/i },
    { label: 'USD 100', regex: /USD\s*100\b/i },
    { label: '10%', regex: /(?<![0-9])10%/ },
    { label: 'verifik.app', regex: /verifik\.app/i },
];

const baseProposal = (): PublicProposal =>
    ({
        _id: 'proposal-1',
        status: 'sent',
        monthlyVolume: 100,
        recommendedTier: 'plus',
        selectedLineItems: [],
    }) as PublicProposal;

describe('proposal-document.util section visibility', () => {
    it('shows all sections when flags are undefined', () => {
        const proposal = baseProposal();

        expect(showScopeSection(proposal)).toBe(true);
        expect(showSlaSection(proposal)).toBe(true);
        expect(showGeneralitiesSection(proposal)).toBe(true);
        expect(showCommercialNotes(proposal)).toBe(true);
    });

    it('shows all sections when flags are explicitly true', () => {
        const proposal = {
            ...baseProposal(),
            includeScopeSection: true,
            includeSlaSection: true,
            includeGeneralitiesSection: true,
            includeCommercialNotes: true,
        };

        expect(showScopeSection(proposal)).toBe(true);
        expect(showSlaSection(proposal)).toBe(true);
        expect(showGeneralitiesSection(proposal)).toBe(true);
        expect(showCommercialNotes(proposal)).toBe(true);
    });

    it('hides all sections when flags are explicitly false', () => {
        const proposal = {
            ...baseProposal(),
            includeScopeSection: false,
            includeSlaSection: false,
            includeGeneralitiesSection: false,
            includeCommercialNotes: false,
        };

        expect(showScopeSection(proposal)).toBe(false);
        expect(showSlaSection(proposal)).toBe(false);
        expect(showGeneralitiesSection(proposal)).toBe(false);
        expect(showCommercialNotes(proposal)).toBe(false);
    });

    it('only hides sections explicitly set to false', () => {
        const proposal = {
            ...baseProposal(),
            includeScopeSection: false,
            includeSlaSection: true,
            includeGeneralitiesSection: false,
            includeCommercialNotes: true,
        };

        expect(showScopeSection(proposal)).toBe(false);
        expect(showSlaSection(proposal)).toBe(true);
        expect(showGeneralitiesSection(proposal)).toBe(false);
        expect(showCommercialNotes(proposal)).toBe(true);
    });
});

describe('buildScopeSummary', () => {
    it('deduplicates countries and categories from selected line items', () => {
        const proposal = {
            ...baseProposal(),
            selectedLineItems: [
                {
                    selected: true,
                    country: 'co',
                    category: 'apiRequest',
                    serviceName: 'Colombia CC',
                },
                {
                    selected: true,
                    country: 'co',
                    category: 'biometrics',
                    serviceName: 'Colombia Bio',
                },
                {
                    selected: false,
                    country: 'mx',
                    category: 'apiRequest',
                    serviceName: 'Ignored',
                },
            ],
        };

        expect(buildScopeSummary(proposal)).toEqual({
            countries: ['co'],
            endpointCount: 2,
            categories: ['apiRequest', 'biometrics'],
        });
    });
});

describe('proposal i18n canonical SLA, billing & commercial terms across all 7 locales', () => {
    for (const locale of LOCALES) {
        it(`${locale}.json is valid JSON with canonical 3-tier SLA, consistent availability, and zero stale clauses`, () => {
            const filePath = path.join(I18N_DIR, `${locale}.json`);
            const raw = fs.readFileSync(filePath, 'utf8');
            const parsed = JSON.parse(raw) as { proposal: Record<string, any> };
            const proposal = parsed.proposal;

            expect(proposal).toBeDefined();
            expect(proposal['nav']).toBeDefined();
            expect(proposal['sla']).toBeDefined();
            expect(proposal['commercial']).toBeDefined();
            expect(proposal['generalities']).toBeDefined();

            const serializedProposal = JSON.stringify(proposal);
            for (const { label, regex } of FORBIDDEN_PROPOSAL_PATTERNS) {
                expect(
                    regex.test(serializedProposal),
                    `${locale}.json proposal section must not contain "${label}"`
                ).toBe(false);
            }

            // 3-tier SLA response matrix
            const sla = proposal['sla'];
            expect(Object.keys(sla.responseRows)).toEqual(['critical', 'high', 'low']);
            expect(sla.responseHeaders).toHaveLength(4);
            for (const tierKey of ['critical', 'high', 'low']) {
                expect(sla.responseRows[tierKey]).toHaveLength(4);
            }

            // Canonical support channels & hours
            const channelsText = sla.channels.join(' ');
            expect(channelsText).toContain('https://ai.verifik.co/support');
            expect(channelsText).toContain('support@mg.verifik.co');
            expect(sla.hours).toContain('08:00');
            expect(sla.hours).toContain('17:00');
            expect(sla.hours).toContain('UTC-5');
            expect(sla.hours).toContain('24/7');

            // Consistent platform availability (90.00% DB / 99.00% comm, bio, doc scan)
            expect(Object.keys(sla.availabilityRows)).toEqual([
                'databases',
                'communication',
                'biometrics',
                'documentScanning',
            ]);
            expect(sla.availabilityRows.databases[1]).toContain('90.00%');
            expect(sla.availabilityRows.communication[1]).toContain('99.00%');
            expect(sla.availabilityRows.biometrics[1]).toContain('99.00%');
            expect(sla.availabilityRows.documentScanning[1]).toContain('99.00%');

            // Consistent compensation thresholds
            expect(Object.keys(sla.compensationRows)).toEqual([
                'databases',
                'communication',
                'biometrics',
                'documentScanning',
            ]);

            // Canonical billing scheme + Colombia 404 exceptions + includeCost=true
            expect(sla.billingRows.codes[0]).toContain('200');
            expect(sla.billingRows.codes[1]).toContain('404');
            expect(sla.billingRows.codes[1]).toContain('Timeout');
            expect(sla.billingIntro).toContain('includeCost=true');
            expect(sla.colombia404Items.length).toBeGreaterThanOrEqual(4);

            // 7-day maintenance notice
            expect(sla.maintenance).toContain('7');

            // Commercial terms: USD 10 min top-up, 12-month validity, 100% conversion, Zero-Face-Storage
            const commercialText = JSON.stringify(proposal['commercial']);
            expect(commercialText).toContain('USD 10');
            expect(commercialText).toContain('12');
            expect(commercialText).toContain('100');
            expect(commercialText).toContain('Zero-Face-Storage');
        });
    }
});
