import { computed, Injectable, signal } from '@angular/core';
import type { IdCheckAnswer } from '../smart-report.service';
import { AppFeature, BatchConfiguration, SmartBatch, SmartBatchExecutor } from '../smart-batch.service';
import {
    defaultSystemBranding,
    ReportHeaderLogo,
    ReportRenderMode,
    ReportSection,
    ReportSheetImage,
    SmartReportTemplate,
    SystemReportBranding,
} from '../smart-report.service';
import {
    defaultScoreSettings,
    defaultThemeTokens,
    type ReportThemeId,
    type ReportThemeTokens,
    type ScoreSettings,
} from '../report-theme/report-theme.model';
import { chainProfileForFeature } from '../endpoint-chain.util';
import { ReportCustomFont } from '../report-fonts.util';
import { emptyFlowGraph, endpointNodes, flowOptionalSeedFields, flowSeedFields, hydrateFlowGraph, FlowGraph } from '../endpoint-flow-graph.util';
import {
    buildInputRow,
    GuideEntity,
    GuideIntent,
    GuideMode,
    GuideStepId,
    inputFieldsFor,
    intentEntity,
} from './visita-guide.catalog';
import { clearFlowDraft } from './visita-guide-flow-draft';

export interface GuideIncludeItem {
    sequence: number;
    label: string;
    featureCode?: string;
    included: boolean;
}

export type GuideTemplateChoice = 'visita' | 'mine' | 'scratch';

@Injectable({ providedIn: 'root' })
export class VisitaGuideStateService {
    intent = signal<GuideIntent | null>(null);
    entities = signal<GuideEntity[]>([]);
    countryIsos = signal<string[]>([]);
    mode = signal<GuideMode | null>(null);
    /** queue = Async (background). browser = Sync (this tab). New flows start in Sync. */
    executor = signal<SmartBatchExecutor>('browser');
    inputValues = signal<Record<string, string>>({});
    selectedFeatures = signal<AppFeature[]>([]);
    flowGraph = signal<FlowGraph>(emptyFlowGraph());
    endpointSearchQuery = signal('');
    requiredParamFilters = signal<string[]>([]);
    wantsReport = signal(false);

    configId = signal<string | null>(null);
    batchId = signal<string | null>(null);
    configuration = signal<BatchConfiguration | null>(null);
    batch = signal<SmartBatch | null>(null);
    /** Optional scan of the owner's or signer's ID. It goes with the next run. */
    idCheck = signal<IdCheckAnswer | null>(null);
    clonedTemplate = signal<SmartReportTemplate | null>(null);
    selectedTemplate = signal<SmartReportTemplate | null>(null);
    templateChoice = signal<GuideTemplateChoice | null>(null);
    /** `simulated` designs with prepared samples and never calls the Data API. */
    designSource = signal<'live' | 'simulated' | null>(null);
    includeItems = signal<GuideIncludeItem[]>([]);
    layoutSections = signal<ReportSection[]>([]);

    reportTitle = signal('');
    /** Active cover direction. Freeform templates ignore it until a theme block is on the sheet. */
    reportTheme = signal<ReportThemeId>('premium_dark');
    /** Option A (`system_dossier`, default for new reports) vs Option B (`builder`). */
    renderMode = signal<ReportRenderMode>('system_dossier');
    systemBranding = signal<SystemReportBranding>(defaultSystemBranding());
    themeTokens = signal<ReportThemeTokens>(defaultThemeTokens('premium_dark'));
    scoreSettings = signal<ScoreSettings>({ ...defaultScoreSettings(), enabled: false });
    primaryColor = signal('#0f172a');
    identityColor = signal('#000000');
    pageBackgroundColor = signal('#ffffff');
    logoDataUrl = signal<string | null>(null);
    logoX = signal(32);
    logoY = signal(32);
    logoWidth = signal(160);
    logoHeight = signal(60);
    logoRotation = signal(0);
    sheetImages = signal<ReportSheetImage[]>([]);
    customFonts = signal<ReportCustomFont[]>([]);
    headerLogos = signal<ReportHeaderLogo[]>([]);
    legend = signal('');
    legendPosition = signal<'left' | 'center' | 'right'>('left');
    termsAndConditions = signal('');
    termsPosition = signal<'left' | 'center' | 'right'>('left');
    watermarkEnabled = signal(false);
    watermarkType = signal<'text' | 'logo'>('text');
    /** Image stamped as the watermark. Independent of header and footer logos. */
    watermarkLogo = signal<string | null>(null);
    watermarkText = signal('');
    watermarkOpacity = signal(0.08);
    watermarkPattern = signal<'single' | 'repeated'>('single');
    watermarkX = signal(250);
    watermarkY = signal(420);
    watermarkWidth = signal(280);
    watermarkHeight = signal(160);
    watermarkRotation = signal(-15);
    showPageNumbers = signal(true);
    pageNumberPosition = signal<
        'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'
    >('bottom-center');
    pageNumberDivider = signal(false);
    pageSize = signal<'A4' | 'Letter' | 'Legal'>('A4');
    orientation = signal<'portrait' | 'landscape'>('portrait');
    pdfEngine = signal<'puppeteer' | 'pdfkit'>('puppeteer');
    securityEnabled = signal(false);
    securityPassword = signal('');
    signatureEnabled = signal(false);
    signatureImage = signal<string | null>(null);
    signatureX = signal(48);
    signatureY = signal(720);
    signatureWidth = signal(160);
    signatureHeight = signal(64);
    /** 0-based sheet the signature is drawn on. */
    signaturePage = signal(0);

    consultError = signal<string | null>(null);
    pdfDataUrl = signal<string | null>(null);
    step = signal<GuideStepId>('intent');
    /** Opened a saved template in the layout designer from the workspace. */
    editingSavedLayout = signal(false);
    /** Layout asked for another consult: country, category, then the endpoint flow. */
    addingConsult = signal(false);

    inputFields = computed(() => {
        const features = this.selectedFeatures();
        const graph = this.flowGraph();
        const profiles = Object.fromEntries(
            features.filter((feature) => feature._id).map((feature) => [feature._id, chainProfileForFeature(feature)])
        );
        const hydrated = hydrateFlowGraph(graph, features);
        const seeds = flowSeedFields(hydrated, profiles);
        const seed = endpointNodes(hydrated).length || seeds.length ? seeds : undefined;
        const optional = endpointNodes(hydrated).length ? flowOptionalSeedFields(hydrated, profiles) : undefined;
        return inputFieldsFor(this.entities(), this.countryIsos()[0] ?? 'co', features, seed, optional);
    });

    isMixed = computed(() => this.entities().length > 1);

    visibleSteps = computed((): GuideStepId[] => {
        if (this.addingConsult()) return ['country', 'entity', 'endpoints', 'layout', 'generate'];
        if (this.designSource() === 'simulated') return ['layout', 'generate'];
        if (this.editingSavedLayout()) return ['layout', 'generate'];
        const intent = this.intent();
        const steps: GuideStepId[] = ['intent'];
        if (intent) steps.push('country');
        if ((intent === 'report' || intent === 'template') && this.countryIsos().length) {
            steps.push('entity');
        }
        if (this.entities().length && this.countryIsos().length) steps.push('endpoints', 'mode');
        if (this.mode() === 'single' && this.entities().length) {
            steps.push('input', 'consult', 'results');
            if (intent === 'report' || intent === 'template' || this.wantsReport()) {
                steps.push('template', 'layout', 'generate');
            }
        }
        if (this.mode() === 'batch' && this.entities().length) {
            steps.push('consult');
            if (intent === 'report' || intent === 'template' || this.wantsReport()) {
                steps.push('template');
            }
        }
        return steps;
    });

    applyDeductions(): void {
        if (this.addingConsult()) return;
        const fromIntent = intentEntity(this.intent());
        if (fromIntent && (this.entities().length !== 1 || this.entities()[0] !== fromIntent)) {
            this.entities.set([fromIntent]);
        }
    }

    toggleEntity(entity: GuideEntity): void {
        const current = this.entities();
        if (current.includes(entity)) {
            this.entities.set(current.filter((item) => item !== entity));
            this.selectedFeatures.set([]);
            this.flowGraph.set(emptyFlowGraph());
            this.requiredParamFilters.set([]);
            return;
        }
        this.entities.set([...current, entity]);
        this.selectedFeatures.set([]);
        this.flowGraph.set(emptyFlowGraph());
        this.requiredParamFilters.set([]);
    }

    setInputValue(key: string, value: string): void {
        this.inputValues.update((current) => ({ ...current, [key]: value }));
    }

    buildRow(): Record<string, string> {
        const features = this.selectedFeatures();
        const graph = this.flowGraph();
        const profiles = Object.fromEntries(
            features.filter((feature) => feature._id).map((feature) => [feature._id, chainProfileForFeature(feature)])
        );
        const hydrated = hydrateFlowGraph(graph, features);
        const seeds = flowSeedFields(hydrated, profiles);
        const seed = endpointNodes(hydrated).length || seeds.length ? seeds : undefined;
        const optional = endpointNodes(hydrated).length ? flowOptionalSeedFields(hydrated, profiles) : undefined;
        return buildInputRow(
            this.entities(),
            this.countryIsos()[0] ?? 'co',
            this.inputValues(),
            features,
            seed,
            optional
        );
    }

    resetAll(): void {
        this.intent.set(null);
        this.entities.set([]);
        this.countryIsos.set([]);
        this.mode.set(null);
        this.executor.set('queue');
        this.inputValues.set({});
        this.selectedFeatures.set([]);
        this.flowGraph.set(emptyFlowGraph());
        this.endpointSearchQuery.set('');
        this.requiredParamFilters.set([]);
        this.wantsReport.set(false);
        this.configId.set(null);
        this.batchId.set(null);
        this.configuration.set(null);
        this.batch.set(null);
        this.idCheck.set(null);
        this.clonedTemplate.set(null);
        this.selectedTemplate.set(null);
        this.templateChoice.set(null);
        this.designSource.set(null);
        this.addingConsult.set(false);
        this.includeItems.set([]);
        this.layoutSections.set([]);
        this.reportTitle.set('');
        this.reportTheme.set('premium_dark');
        this.renderMode.set('system_dossier');
        this.systemBranding.set(defaultSystemBranding());
        this.themeTokens.set(defaultThemeTokens('premium_dark'));
        this.scoreSettings.set({ ...defaultScoreSettings(), enabled: false });
        this.primaryColor.set('#0f172a');
        this.identityColor.set('#000000');
        this.pageBackgroundColor.set('#ffffff');
        this.logoDataUrl.set(null);
        this.logoX.set(32);
        this.logoY.set(32);
        this.logoWidth.set(160);
        this.logoHeight.set(60);
        this.logoRotation.set(0);
        this.sheetImages.set([]);
        this.customFonts.set([]);
        this.headerLogos.set([]);
        this.legend.set('');
        this.legendPosition.set('left');
        this.termsAndConditions.set('');
        this.termsPosition.set('left');
        this.watermarkEnabled.set(false);
        this.watermarkType.set('text');
        this.watermarkLogo.set(null);
        this.watermarkText.set('');
        this.watermarkOpacity.set(0.08);
        this.watermarkPattern.set('single');
        this.watermarkX.set(250);
        this.watermarkY.set(420);
        this.watermarkWidth.set(280);
        this.watermarkHeight.set(160);
        this.watermarkRotation.set(-15);
        this.showPageNumbers.set(true);
        this.pageNumberPosition.set('bottom-center');
        this.pageNumberDivider.set(false);
        this.pageSize.set('A4');
        this.orientation.set('portrait');
        this.pdfEngine.set('puppeteer');
        this.securityEnabled.set(false);
        this.securityPassword.set('');
        this.signatureEnabled.set(false);
        this.signatureImage.set(null);
        this.signatureX.set(48);
        this.signatureY.set(720);
        this.signatureWidth.set(160);
        this.signatureHeight.set(64);
        this.signaturePage.set(0);
        this.consultError.set(null);
        this.pdfDataUrl.set(null);
        this.step.set('intent');
        this.editingSavedLayout.set(false);
        clearFlowDraft();
    }
}
