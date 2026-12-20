import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import { decisionForScore, formatDeduction, formatScore } from './report-theme.format';
import {
    defaultScoreSettings,
    defaultThemeTokens,
    extractReportThemeConfig,
    isReportThemeLocale,
    normalizeReportThemeLocale,
    parseReportThemeLocale,
    REPORT_THEME_LOCALES,
    toBackendReportThemePayload,
} from './report-theme.model';
import { buildScoreModelFromSampleData, ensureVerificationSample, syntheticVerificationScore } from './report-theme.sample';
import { parseScoreProfiles, parseThemeStarters, resolveScoreProfileId, verificationRequestFields } from './report-score-api.adapter';
import { starterFitsSheet, starterSections } from './report-theme.starters';
import { ungroupThemeSections } from './report-theme-ungroup.util';
import { themeBlockKindFromType, themeBlockToggleSupport } from './report-theme.model';

describe('verification score API adapter', () => {
    it('sends nothing for an unthemed template with the score off', () => {
        expect(
            verificationRequestFields({
                scoreSettings: { ...defaultScoreSettings(), enabled: false },
            })
        ).toEqual({});
    });

    it('sends score, profile and display format when the toggle is on', () => {
        expect(
            verificationRequestFields({
                scoreSettings: { enabled: true, profile: 'cabify_driver', format: 'percent' },
            })
        ).toEqual({
            score: true,
            scoreProfile: 'cabify_driver',
            scoreScale: 'percent',
        });
    });

    it('sends reportTheme and scoreScale, and omits the profile when a themed report hides the score', () => {
        const fields = verificationRequestFields({
            theme: 'premium_dark',
            themeTokens: defaultThemeTokens('premium_dark'),
            scoreSettings: { enabled: true, profile: 'cabify_driver', format: 'unit' },
        });
        expect(fields['scoreScale']).toBe('unit');
        expect(fields['reportTheme']).toBe('premium_dark');

        const hidden = verificationRequestFields({
            theme: 'editorial',
            scoreSettings: { enabled: false, profile: 'cabify_driver', format: 'percent' },
        });
        expect(hidden['score']).toBe(false);
        expect(hidden['scoreProfile']).toBeUndefined();
        expect(hidden['scoreScale']).toBeUndefined();
        expect(hidden['reportTheme']).toBe('editorial');
    });
});

describe('score display', () => {
    const sample = syntheticVerificationScore('cabify_driver', 'es');

    it('keeps the canonical value on a 0–1 scale and formats both displays', () => {
        expect(sample.value).toBeCloseTo(0.89);
        expect(decisionForScore(sample.value)).toBe('review');
        expect(formatScore(sample.value, 'unit')).toBe('0.89');
        expect(formatScore(sample.value, 'percent')).toBe('89%');
        expect(formatScore(0.98, 'percent')).toBe('98%');
        expect(formatDeduction(0.03, 'percent')).toBe('−3%');
        expect(sample.categories.map((category) => category.id)).toEqual([
            'identity',
            'background',
            'driving',
            'vehicle',
            'lists',
            'companies',
        ]);
        expect(JSON.stringify(sample)).not.toMatch(/face|liveness|biometric/i);
    });

    it('does not replace a live score', () => {
        const live = { ...sample, value: 0.98 };
        const next = ensureVerificationSample({ verificationScore: live }, defaultScoreSettings(), 'en');
        expect(next.verificationScore?.value).toBe(0.98);
    });

    it('fills the synthetic sample only when the score is included', () => {
        const empty = ensureVerificationSample({ rowIndex: 0 }, { ...defaultScoreSettings(), enabled: false });
        expect(empty.verificationScore).toBeUndefined();
        const filled = ensureVerificationSample({ rowIndex: 0 }, defaultScoreSettings(), 'en');
        expect(filled.verificationScore?.profile).toBe('cabify_driver');
        expect(filled.verificationScore?.subjectName).toBe('Valentina Prueba Soto');
    });
});

describe('score profiles', () => {
    it('reads an id list or named records and defaults a blank choice to cabify_driver', () => {
        expect(parseScoreProfiles({ data: ['cabify_driver'] }).map((item) => item.id)).toEqual(['cabify_driver']);
        expect(parseScoreProfiles({ data: { profiles: [{ id: 'cabify_driver', name: 'Cabify driver' }] } })[0].label).toBe(
            'Cabify driver'
        );
        expect(resolveScoreProfileId('', [])).toBe('cabify_driver');
        expect(resolveScoreProfileId('other', [{ id: 'cabify_driver' }, { id: 'other' }])).toBe('other');
    });
});

describe('theme starter catalog', () => {
    it('reads the list and the map returned by GET /v2/smart-report-templates/theme-starters', () => {
        const fromList = parseThemeStarters({
            data: [
                { reportTheme: 'premium_dark', name: 'Cabify', sections: [{ id: 'cover', type: 'coverPage' }] },
                { reportTheme: 'nope', sections: [{ id: 'x', type: 'text' }] },
            ],
        });
        expect(fromList.map((item) => item.reportTheme)).toEqual(['premium_dark']);

        const fromMap = parseThemeStarters({
            data: {
                editorial: { sections: [{ id: 'name', type: 'coverPage' }] },
                dashboard: { reportTheme: 'dashboard', sections: [{ type: 'scoreGauge' }] },
            },
        });
        expect(fromMap.map((item) => item.reportTheme).sort()).toEqual(['dashboard', 'editorial']);
    });
});

describe('theme starters', () => {
    it('gives every theme a cover, a score gauge and the rest of the blocks inside the sheet', () => {
        for (const theme of ['premium_dark', 'light_cards', 'editorial', 'dashboard'] as const) {
            expect(starterFitsSheet(theme)).toBe(true);
            const types = starterSections(theme).map((section) => section.type);
            expect(types).toEqual([
                'coverPage',
                'scoreGauge',
                'categoryBreakdown',
                'findings',
                'checkTable',
                'sources',
            ]);
        }
    });
});

describe('backend theme object & Colombia vehicle sample model', () => {
    it('hydrates and serializes rich object reportTheme payloads for Cabify and custom brands', () => {
        const parsed = extractReportThemeConfig({
            id: 'premium_dark',
            locale: 'es',
            density: 'balanced',
            scoreScale: 'percent',
            scoreEnabled: true,
            scoreProfile: 'fleet',
            eyebrow: 'Informe vehicular · Colombia',
            coverTitle: 'Verificación de vehículo',
            headlines: { approve: 'Vehículo aprobado' },
            legalNote: 'Uso interno autorizado',
            showVerifiedBadge: false,
            tokens: {
                logoText: 'cabify',
                accent: '#7145d6',
                colors: { cover: '#0b1730', mark: '#7145d6' },
            },
        });

        expect(parsed.themeId).toBe('premium_dark');
        expect(parsed.tokens.logoText).toBe('cabify');
        expect(parsed.tokens.showVerifiedBadge).toBe(false);
        expect(parsed.tokens.headlineApprove).toBe('Vehículo aprobado');
        expect(parsed.tokens.legalNote).toBe('Uso interno autorizado');
        expect(parsed.scoreSettings.profile).toBe('fleet');

        const serialized = toBackendReportThemePayload('premium_dark', parsed.tokens, parsed.scoreSettings);
        expect(serialized.id).toBe('premium_dark');
        expect(serialized.density).toBe('balanced');
        expect(serialized.scoreProfile).toBe('fleet');
        expect(serialized.showVerifiedBadge).toBe(false);
        expect(serialized.headlines?.approve).toBe('Vehículo aprobado');
        expect(serialized.tokens?.['logoText']).toBe('cabify');
        expect(serialized.locale).toBe('es');
    });

    it('defaults a theme with no locale to Spanish and round-trips en, es, and pt locales', () => {
        expect(REPORT_THEME_LOCALES).toEqual(['en', 'es', 'pt']);
        expect(isReportThemeLocale('en')).toBe(true);
        expect(isReportThemeLocale('es')).toBe(true);
        expect(isReportThemeLocale('pt')).toBe(true);
        expect(isReportThemeLocale('fr')).toBe(false);

        expect(parseReportThemeLocale('pt-BR')).toBe('pt');
        expect(parseReportThemeLocale('ES_CO')).toBe('es');
        expect(parseReportThemeLocale('en-US')).toBe('en');
        expect(parseReportThemeLocale('de')).toBeUndefined();
        expect(normalizeReportThemeLocale(undefined)).toBe('es');
        expect(normalizeReportThemeLocale('fr')).toBe('es');
        expect(normalizeReportThemeLocale('pt-PT')).toBe('pt');

        const { locale: _ignored, ...withoutLocale } = defaultThemeTokens('dashboard');
        const missing = extractReportThemeConfig({ id: 'dashboard', density: 'compact' }, withoutLocale);
        expect(missing.tokens.locale).toBe('es');
        expect(toBackendReportThemePayload('dashboard', missing.tokens, missing.scoreSettings).locale).toBe('es');

        const bare = extractReportThemeConfig({ id: 'light_cards' });
        expect(bare.tokens.locale).toBe('es');
        expect(toBackendReportThemePayload('light_cards', bare.tokens, defaultScoreSettings()).locale).toBe('es');

        const nestedEn = extractReportThemeConfig({ id: 'editorial', tokens: { locale: 'en' } });
        expect(nestedEn.tokens.locale).toBe('en');

        const nestedPt = extractReportThemeConfig({ id: 'editorial', tokens: { locale: 'pt-BR' } });
        expect(nestedPt.tokens.locale).toBe('pt');

        const english = { ...defaultThemeTokens('premium_dark'), locale: 'en' as const };
        const enPayload = toBackendReportThemePayload('premium_dark', english, defaultScoreSettings());
        expect(enPayload.locale).toBe('en');
        expect(extractReportThemeConfig(enPayload).tokens.locale).toBe('en');

        const portuguese = { ...defaultThemeTokens('premium_dark'), locale: 'pt' as const };
        const ptPayload = toBackendReportThemePayload('premium_dark', portuguese, defaultScoreSettings());
        expect(ptPayload.locale).toBe('pt');
        expect(extractReportThemeConfig(ptPayload).tokens.locale).toBe('pt');

        const spanishAgain = toBackendReportThemePayload(
            'premium_dark',
            { ...portuguese, locale: 'es' },
            defaultScoreSettings()
        );
        expect(spanishAgain.locale).toBe('es');
        expect(extractReportThemeConfig(spanishAgain).tokens.locale).toBe('es');
    });

    it('builds Spanish preview copy by default, English for en, and Portuguese for pt', () => {
        const spanish = ensureVerificationSample({ rowIndex: 0 }, defaultScoreSettings());
        const english = ensureVerificationSample({ rowIndex: 0 }, defaultScoreSettings(), 'en');
        const portuguese = ensureVerificationSample({ rowIndex: 0 }, defaultScoreSettings(), 'pt');

        expect(spanish.verificationScore?.categories.find((category) => category.id === 'identity')?.label).toBe('Identidad');
        expect(english.verificationScore?.categories.find((category) => category.id === 'identity')?.label).toBe('Identity');
        expect(portuguese.verificationScore?.categories.find((category) => category.id === 'identity')?.label).toBe('Identidade');

        expect(spanish.verificationScore?.headlineText).toBe('Revisión manual');
        expect(english.verificationScore?.headlineText).toBe('Manual review');
        expect(portuguese.verificationScore?.headlineText).toBe('Revisão manual');

        expect(spanish.verificationScore?.coverTitleText).toBe('Verificación de conductor');
        expect(english.verificationScore?.coverTitleText).toBe('Driver verification');
        expect(portuguese.verificationScore?.coverTitleText).toBe('Verificação de motorista');

        expect(spanish.verificationScore?.issuedLabel).toContain('nov');
        expect(english.verificationScore?.issuedLabel).toContain('Nov');
        expect(portuguese.verificationScore?.issuedLabel).toContain('nov');

        expect(spanish.verificationScore?.sources[0]?.name).toBe('Registro civil');
        expect(english.verificationScore?.sources[0]?.name).toBe('Civil registry');
        expect(portuguese.verificationScore?.sources[1]?.name).toBe('Carteira de habilitação');

        expect(spanish.verificationScore?.checks[0]?.fields[0]?.value).toBe('Vigente');
        expect(english.verificationScore?.checks[0]?.fields[0]?.value).toBe('Valid');
        expect(portuguese.verificationScore?.checks[0]?.fields[0]?.value).toBe('Válido');
        expect(portuguese.verificationScore?.checks[2]?.fields[2]?.value).toBe('Lentes corretivas');
        expect(portuguese.verificationScore?.findings[0]?.title).toBe('Correspondência apenas por nome');
    });

    it('builds Portuguese vehicle & ungrouped sections when locale is pt', () => {
        const vehiclePt = buildScoreModelFromSampleData(
            {
                reportId: 'SR-CO-VEH-0002',
                inputData: { plate: 'DSV067' },
                steps: [{ sequence: 1, featureCode: 'colombia_api_vehicle_complete_by_plate', name: 'Registro do veículo' }],
                results: {
                    1: {
                        informacionGeneral: { noPlaca: 'DSV067', marca: 'MAZDA', linea: 'CX-5', modelo: '2018', estadoDelVehiculo: 'ACTIVO' },
                        soat: [{ estado: 'VIGENTE', fechaVencimiento: '20/06/2027' }],
                        tecnoMecanica: [{ vigente: 'SI', estado: 'APROBADA', fechaVencimiento: '15/05/2027' }],
                    },
                },
            },
            { enabled: true, profile: 'fleet', format: 'percent' },
            'pt'
        );
        expect(vehiclePt.headlineText).toBe('Veículo aprovado');
        expect(vehiclePt.coverTitleText).toBe('Verificação de veículo');
        expect(vehiclePt.categories[0]?.label).toBe('Veículo');

        const tokensPt = { ...defaultThemeTokens('premium_dark'), locale: 'pt' as const };
        const scorePt = syntheticVerificationScore('cabify_driver', 'pt');
        const ungroupedPt = ungroupThemeSections(starterSections('premium_dark'), 'premium_dark', tokensPt, scorePt, 'percent', 'pt');
        expect(ungroupedPt.some((s) => s.label === 'PRINCIPAIS ACHADOS')).toBe(true);
        expect(ungroupedPt.some((s) => s.label === 'FONTES')).toBe(true);
    });

    it('derives live vehicle score models from sampleData instead of falling back to Valentina Prueba Soto', () => {
        const model = buildScoreModelFromSampleData(
            {
                reportId: 'SR-CO-VEH-0001',
                inputData: { plate: 'DSV067', documentType: 'CC', documentNumber: '22468888' },
                steps: [
                    { sequence: 1, featureCode: 'colombia_api_vehicle_complete_by_plate', name: 'Registro integral del vehículo' },
                    { sequence: 2, featureCode: 'colombia_api_simit_plate', name: 'Multas de tránsito por placa' },
                    { sequence: 3, featureCode: 'colombia_api_vehicle_valores_fasecolda_by_plate', name: 'Valoración comercial' },
                ],
                results: {
                    1: {
                        informacionGeneral: { noPlaca: 'DSV067', marca: 'MAZDA', linea: 'CX-5', modelo: '2018', estadoDelVehiculo: 'ACTIVO' },
                        soat: [{ estado: 'VIGENTE', fechaVencimiento: '20/06/2027' }],
                        tecnoMecanica: [{ vigente: 'SI', estado: 'APROBADA', fechaVencimiento: '15/05/2027' }],
                    },
                    2: { multas: [], cantMultasPagar: 0 },
                    3: { marke: 'MAZDA', line1: 'CX5 [FL]', valueModel: [{ modelo: '2018', valor: '83600' }] },
                },
            },
            { enabled: true, profile: 'fleet', format: 'percent' },
            'es'
        );

        expect(model.isVehicle).toBe(true);
        expect(model.plate).toBe('DSV067');
        expect(model.subjectName).toContain('DSV067');
        expect(model.subjectName).not.toContain('Valentina');
        expect(model.headlineText).toBe('Vehículo aprobado');
        expect(model.subjectRows?.some((row) => row.value.includes('COP'))).toBe(true);
    });

    it('populates driver checks, findings, and sources even when steps are omitted from sampleData', () => {
        const model = buildScoreModelFromSampleData(
            {
                batchName: 'Validación de conductor',
                inputData: { fullName: 'CAMILO PRUEBA RIOS', documentType: 'CC', documentNumber: '1000000001' },
                results: {
                    1: { fullName: 'CAMILO PRUEBA RIOS', documentNumber: '1000000001' },
                    2: { hasRecord: true },
                    3: { foundInOFAC: false },
                },
                errors: [{ step: 4, code: 'timeout', message: 'timeout' }],
            },
            { enabled: true, profile: 'background_check', format: 'percent' },
            'es'
        );

        expect(model.subjectName).toBe('CAMILO PRUEBA RIOS');
        expect(model.checkCount).toBe(3);
        expect(model.reviewCount).toBe(1);
        expect(model.sources.length).toBe(3);
        expect(model.findings.length).toBeGreaterThanOrEqual(2);
    });

    it('ungroups composite themed blocks into individually editable native sections preserving dark palette', () => {
        const tokens = defaultThemeTokens('premium_dark');
        const score = syntheticVerificationScore('cabify_driver', 'es');
        const grouped = starterSections('premium_dark');
        const ungrouped = ungroupThemeSections(grouped, 'premium_dark', tokens, score, 'percent', 'es');

        expect(ungrouped.length).toBeGreaterThan(grouped.length);
        expect(ungrouped.some((s) => themeBlockKindFromType(s.type) != null)).toBe(false);
        expect(ungrouped.some((s) => s.type === 'header' && s.staticContent === tokens.logoText)).toBe(true);
        expect(ungrouped.some((s) => s.type === 'field' && s.dataPath === 'verificationScore.scoreDisplay')).toBe(true);
        expect(ungrouped.some((s) => s.type === 'field' && s.dataPath === 'verificationScore.coverageDisplay')).toBe(true);
        expect(ungrouped.some((s) => s.type === 'field' && s.dataPath === 'verificationScore.checkCount')).toBe(true);
        expect(ungrouped.some((s) => s.type === 'dataTable' && s.dataPath === 'verificationScore.findings')).toBe(true);
        expect(ungrouped.some((s) => s.type === 'dataTable' && s.dataPath === 'verificationScore.checks')).toBe(true);
        expect(ungrouped.some((s) => s.type === 'dataTable' && s.dataPath === 'verificationScore.categories')).toBe(true);
        expect(ungrouped.some((s) => s.type === 'dataTable' && s.dataPath === 'verificationScore.sources')).toBe(true);
    });

    it('exposes only relevant per-block toggle overrides per theme block kind', () => {
        expect(themeBlockToggleSupport('categoryBreakdown')).toEqual({
            showWeights: true,
            showFields: false,
            showDeductions: false,
        });
        expect(themeBlockToggleSupport('checkTable')).toEqual({
            showWeights: false,
            showFields: true,
            showDeductions: true,
        });
        for (const kind of ['coverPage', 'scoreGauge', 'findings', 'sources', null] as const) {
            expect(themeBlockToggleSupport(kind)).toEqual({
                showWeights: false,
                showFields: false,
                showDeductions: false,
            });
        }
    });

    it('routes all report-theme-block template copy through tReport() using reportLocale() instead of app UI transloco pipe', () => {
        const html = fs.readFileSync(path.resolve(__dirname, 'report-theme-block.component.html'), 'utf8');
        const ts = fs.readFileSync(path.resolve(__dirname, 'report-theme-block.component.ts'), 'utf8');

        expect(html).not.toContain('| transloco');
        expect(html).toContain('tReport(');
        expect(ts).toContain('readonly reportLocale = computed<ReportThemeLocale>');
        expect(ts).toContain('tReport(key: string');
        expect(ts).toContain('this._transloco');
        expect(ts).toContain('.load(lang)');
    });

    it('emits dedicated localeChange from report-theme-panel instead of patchTokens so language switches preserve the active theme', () => {
        const panelHtml = fs.readFileSync(path.resolve(__dirname, 'report-theme-panel.component.html'), 'utf8');
        const panelTs = fs.readFileSync(path.resolve(__dirname, 'report-theme-panel.component.ts'), 'utf8');
        const visitaTs = fs.readFileSync(
            path.resolve(__dirname, '../visita-guide/visita-guide.component.ts'),
            'utf8'
        );

        expect(panelTs).toContain('localeChange = output<ReportThemeLocale>()');
        expect(panelHtml).toContain('(change)="localeChange.emit(option.value)"');
        expect(panelHtml).not.toContain('patchTokens({ locale:');
        expect(visitaTs).toContain('if (tokens.page && tokens.page !== previous.page)');
        expect(visitaTs).toContain('if (tokens.accent && tokens.accent !== previous.accent)');
    });

    it('mounts report-theme-panel inside the Studio header popover and auto-closes when a theme is picked', () => {
        const visitaHtml = fs.readFileSync(
            path.resolve(__dirname, '../visita-guide/visita-guide.component.html'),
            'utf8'
        );

        expect(visitaHtml).toContain('popovertarget="studio-report-theme-popover"');
        expect(visitaHtml).toContain('id="studio-report-theme-popover"');
        expect(visitaHtml).toContain('(themeSelected)="onThemePickedFromPopover($event, reportThemePopover, false)"');
        expect(visitaHtml).toContain('(starterRequested)="onThemePickedFromPopover($event, reportThemePopover, true)"');
        expect(visitaHtml).toContain('(localeChange)="setReportLanguage($event)"');
        expect(visitaHtml.match(/<report-theme-panel/g)?.length).toBe(1);
    });
});
