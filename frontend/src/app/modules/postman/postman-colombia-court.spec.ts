import { describe, expect, it } from 'vitest';
import postmanEndpointsIo from './postman-endpoints-io.json';
import { getPostmanXorParamLayout } from './postman-request-validation';
import { POSTMAN_SANDBOX_BY_ENDPOINT_CODE } from './sandbox/postman-sandbox.registry';
import { buildPostmanEffectiveUrl } from './postman-url.util';
import { ApiEndpoint } from './postman.types';

const COURT_CODES = [
    'colombia_api_judicial_process_details',
    'colombia_api_judicial_processes',
    'colombia_api_judicial_radicado',
    'court_monitoring_case_month',
    'court_monitoring_portfolios_list',
    'court_monitoring_portfolio_show',
    'court_monitoring_portfolio_items',
    'court_monitoring_portfolio_changes',
    'court_monitoring_portfolio_sweep',
    'colombia_api_samai_corporaciones',
    'colombia_api_samai_procesos',
    'colombia_api_judicial_publicaciones',
    'colombia_api_judicial_audiencias',
    'colombia_api_judicial_audiencias_agenda',
    'colombia_api_fiscalia_caso',
    'colombia_api_tyba_procesos',
] as const;

const LOCALES = ['en', 'es', 'fr', 'pt', 'ko', 'ja', 'zh'] as const;
const FORBIDDEN = [/\bSAMAI\b/, /\bTYBA\b/, /Fiscal[ií]a/i, /\bcache\b/i, /cach[eé]/i, /scrap/i, /captcha/i];

const endpoints = ((postmanEndpointsIo as { endpoints: any[] }).endpoints || []) as any[];

describe('Colombia court Postman catalog', () => {
    it('includes every court endpoint with seven locale docs and mapped responses', () => {
        for (const code of COURT_CODES) {
            const endpoint = endpoints.find((row) => row.code === code);
            expect(endpoint, code).toBeDefined();
            expect(endpoint.docs, code).toBeTruthy();
            for (const locale of LOCALES) {
                const docs = endpoint.docs[locale];
                expect(docs?.title, `${code} ${locale} title`).toBeTruthy();
                expect(docs?.overview, `${code} ${locale} overview`).toBeTruthy();
                expect(docs?.responses?.length, `${code} ${locale} responses`).toBeGreaterThan(3);
                const statuses = docs.responses.map((row: { status: string }) => String(row.status));
                expect(statuses, `${code} ${locale}`).toEqual(expect.arrayContaining(['200', '409', '402']));
            }
            expect(POSTMAN_SANDBOX_BY_ENDPOINT_CODE[code], `${code} sandbox`).toBeDefined();
        }
    });

    it('keeps alternative court inputs in exclusive groups', () => {
        const processes = endpoints.find((row) => row.code === 'colombia_api_judicial_processes');
        const documentType = processes.dependencies.find((dep: { field: string }) => dep.field === 'documentType');
        const name = processes.dependencies.find((dep: { field: string }) => dep.field === 'name');
        expect(documentType.dependencyGroup).toBe('1');
        expect(name.dependencyGroup).toBe('2');
        expect(processes.docs.en.requestExamples.length).toBeGreaterThan(1);

        const publications = endpoints.find((row) => row.code === 'colombia_api_judicial_publicaciones');
        expect(publications.docs.en.requestExamples.length).toBe(4);
        expect(
            publications.dependencies.find((dep: { field: string }) => dep.field === 'courtCode').dependencyGroup
        ).toBe('1');
        expect(
            publications.dependencies.find((dep: { field: string }) => dep.field === 'radicado').dependencyGroup
        ).toBe('2');
    });

    it('does not name upstream court systems in About prose', () => {
        for (const code of COURT_CODES) {
            const endpoint = endpoints.find((row) => row.code === code);
            for (const locale of LOCALES) {
                const docs = endpoint.docs[locale];
                const prose = [docs.title, docs.description, docs.overview, ...(docs.notes || [])].join('\n');
                for (const pattern of FORBIDDEN) {
                    expect(prose, `${code} ${locale} ${pattern}`).not.toMatch(pattern);
                }
            }
        }
    });

    it('builds path URLs for process details and portfolio sweeps', () => {
        const details = {
            code: 'colombia_api_judicial_process_details',
            url: 'https://api.verifik.co/v2/co/rama/proceso',
            params: [{ key: 'processNumber', value: '10000001000000000000001' }],
        } as ApiEndpoint;
        expect(buildPostmanEffectiveUrl(details)).toBe(
            'https://api.verifik.co/v2/co/rama/proceso/10000001000000000000001'
        );

        const sweep = {
            code: 'court_monitoring_portfolio_sweep',
            url: 'https://api.verifik.co/v2/court-monitoring/portfolios',
            params: [{ key: 'id', value: '65a000000000000000000001' }],
        } as ApiEndpoint;
        expect(buildPostmanEffectiveUrl(sweep)).toBe(
            'https://api.verifik.co/v2/court-monitoring/portfolios/65a000000000000000000001/sweep'
        );
    });

    it('exposes XOR layout for judicial process search', () => {
        const processes = endpoints.find((row) => row.code === 'colombia_api_judicial_processes');
        const endpoint = {
            ...processes,
            params: processes.dependencies.map((dep: { field: string; required?: boolean }) => ({
                key: dep.field,
                value: '',
                required: !!dep.required,
            })),
        } as ApiEndpoint;
        const layout = getPostmanXorParamLayout(endpoint);
        expect(layout.kind).toBe('xor');
    });
});
