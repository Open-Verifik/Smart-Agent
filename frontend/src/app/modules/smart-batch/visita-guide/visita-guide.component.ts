import { CdkDragDrop, CdkDragEnd, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, ElementRef, HostListener, NgZone, computed, DestroyRef, effect, inject, OnDestroy, OnInit, QueryList, signal, untracked, ViewChild, ViewChildren } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FuseConfirmationService } from '@fuse/services/confirmation';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ConnectedPosition, OverlayModule } from '@angular/cdk/overlay';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { IdCheckPanelComponent } from '../id-check/id-check-panel.component';
import { idCheckFields, idCheckFill } from '../id-check/id-check.util';
import { requestShortage } from 'app/core/account/account-access';
import { AccountEnvironmentService } from 'app/core/account/account-environment.service';
import { AccountLimitCardComponent } from 'app/core/account/account-limit-card.component';
import { HasStaffPermissionDirective } from 'app/core/permissions';
import { AuthRequiredGateService } from 'app/core/services/auth-required-gate.service';
import {
    buildDuplicateTemplateName,
    canDeleteReportTemplate,
    computeFallbackMenuPosition,
} from './template-actions.util';
import { catchError, firstValueFrom, interval, of, Subscription, take } from 'rxjs';
import { endpointsNotInAccountCodes } from '../account-endpoint-access.util';
import { BatchBrowserRunnerService } from '../batch-browser-runner.service';
import { FailedSourcesAlertComponent } from '../failed-sources/failed-sources-alert.component';
import { failedSourcesOf } from '../failed-sources/failed-sources.util';
import { SourceRetryService } from '../failed-sources/source-retry.service';
import { ReportBuilderPreviewDataService } from '../report-builder-preview-data.service';
import { DesktopRecommendedService } from '../report-builder/desktop-recommended-dialog/desktop-recommended.service';
import { SignaturePadDialogComponent } from '../report-builder/signature-pad-dialog/signature-pad-dialog.component';
import { ReportIconPickerDialogComponent, ReportIconPickerResult } from '../report-icon-picker-dialog.component';
import { ReportEmojiPickerData, ReportEmojiPickerDialogComponent } from '../report-emoji-picker-dialog.component';
import {
    ReportRuleIconChoice,
    ReportRuleScope,
    ReportShapeFieldOption,
    ReportValueRulesDialogComponent,
    ReportValueRulesDialogData,
    ReportValueRulesDialogResult,
} from '../report-value-rules-dialog.component';
import { resolveRuleImageSource, shapeRuleTestSamples } from '../report-shape-rules.util';
import { ReportValueRule, sanitizeValueRules } from '../report-value-rules.util';
import { imageAspectRatio, scalableImageSrc } from '../report-image.util';
import { SendSampleModalComponent } from '../report-builder/send-sample-modal/send-sample-modal.component';
import { LayoutTextDialogComponent, LayoutTextDialogData } from '../report-builder/layout-text-dialog/layout-text-dialog.component';
import { HEADER_LOGO_DEFAULT_HEIGHT, HEADER_LOGO_DEFAULT_WIDTH, HEADER_LOGO_MAX_HEIGHT, HEADER_LOGO_MIN_HEIGHT, fitHeaderLogoSize } from '../header-logos.util';
import {
    isReportPageAnchor,
    ReportCellSizeChange,
    ReportInlineTextChange,
    ReportOverlayId,
    ReportPreviewComponent,
    reportPaperSizePx,
} from '../report-preview/report-preview.component';
import { isInsufficientCreditsError } from 'app/core/utils/insufficient-credits.util';
import { ReportThemePanelComponent } from '../report-theme/report-theme-panel.component';
import { SystemDossierPreviewFrameComponent } from '../system-dossier/system-dossier-preview-frame.component';
import { SystemDossierStudioComponent } from '../system-dossier/system-dossier-studio.component';
import type { ThemeInlineEdit } from '../report-theme/report-theme-block.component';
import { ungroupThemeSections } from '../report-theme/report-theme-ungroup.util';
import { mergeThemeFonts } from '../report-theme/report-theme.fonts';
import {
    defaultScoreSettings,
    defaultThemeTokens,
    extractReportThemeConfig,
    isReportThemeId,
    normalizeReportThemeId,
    normalizeReportThemeLocale,
    type ReportThemeLocale,
    normalizeScoreSettings,
    readThemeBlockConfig,
    themeBlockKindFromType,
    toBackendReportThemePayload,
    type ReportThemeId,
    type ReportThemePayload,
    type ReportThemeTokens,
    type ScoreSettings,
    type ThemeBlockConfig,
    type ThemeBlockKind,
} from '../report-theme/report-theme.model';
import {
    isReadyBlock,
    newReadyBlockSection,
    nextReadyBlockFrame,
    READY_BLOCK_FLAGS,
    READY_BLOCK_TOOLS,
    readyBlockKind,
    type ReadyBlockFlag,
    type ReadyBlockKind,
} from '../report-ready-block.util';
import { FALLBACK_SCORE_PROFILES, resolveScoreProfileId, type ScoreProfileOption } from '../report-theme/report-score-api.adapter';
import { ensureVerificationSample } from '../report-theme/report-theme.sample';
import { frameForAddedBlock, starterSections, themeBlockSection, withStarterFrames } from '../report-theme/report-theme.starters';
import { ReportTemplateThumbComponent } from '../report-template-thumb.component';
import { ColorHexFieldComponent } from '../color-hex-field.component';
import {
    hasPastedTable,
    insertHtmlAtPlainSelection,
    pasteTablesFromClipboard,
    REPORT_TABLE_CHROME,
    withTableChromeDefaults,
} from '../report-paste-table.util';
import { LAYOUT_JUMP_URL_VALUE, sanitizeReportLinkUrl } from '../report-jump.util';
import { EndpointChainBoardComponent } from './endpoint-chain-board.component';
import {
    endpointNodes,
    flattenFlowGraph,
    FLOW_RESULT_ID,
    FlowGraph,
    graphFromLinearChain,
    hydrateFlowGraph,
    removeFlowNode,
    parseFlowGraph,
    usedFeatureIds,
} from '../endpoint-flow-graph.util';
import { getBatchSkippedStepsFromInput, getPresetStepCount, prepareStepsForRun } from '../batch-required-fields.util';
import { compareFeaturesForSelectedCountry, countryFlagImageUrl, filterFeaturesForCountries, filterFeaturesForCountry, getCountryFlag, isWorldCountry } from '../smart-batch-country.util';
import {
    collectRequiredParamFields,
    featureParamChips,
    FeatureParamChip,
    humanizeParamField,
    matchesRequiredParamFilters,
    paramEnumChipClass,
    paramFieldLabelKey,
    requiredParamChipClass,
} from '../endpoint-param-highlight.util';
import { featureGroup, featureGroupIcon, FeatureGroupId, isSmartBatchCatalogFeature } from '../feature-group.util';
import {
    clampReportSheetZ,
    REPORT_DESIGN_BODY_CLASS,
    REPORT_UI_Z_BACKDROP,
    REPORT_UI_Z_CDK_OVERLAY,
    REPORT_UI_Z_MENU,
    REPORT_UI_Z_PANEL,
    REPORT_UI_Z_TOOLBAR,
} from '../report-design-z-index.constants';
import { AppFeature, BatchConfiguration, SmartBatch, SmartBatchService } from '../smart-batch.service';
import { EndpointInfoDialogComponent } from './endpoint-info-dialog.component';
import { defaultSystemBranding, ReportCellPart, ReportHeaderLogo, ReportKeyOverride, ReportRenderMode, ReportRowLineStyle, ReportSection, ReportSectionFrame, ReportShapeKind, ReportSheetImage, ReportTextRole, ReportTextRoleStyle, IdCheckAnswer, SampleReportData, SmartReport, SmartReportService, SmartReportTemplate, SystemReportBranding, cloneReportValue, templateLayerZ } from '../smart-report.service';
import {
    applyVisibleKeyReorder,
    collectLayoutSheetItems,
    collectObjectTables,
    extractedTableColumns,
    isAutoOmittedParamKey,
    formatReportCellValue,
    layoutTableRulesKey,
    tableColumnPath,
    tableDataName,
    isHiddenParamKey,
    layoutParamGroups,
    mergeLayoutKeyOrder,
    LAYOUT_HOST_SECTION_TYPES,
    relativeLayoutItemKey,
    remapLayoutOverrideKey,
    setHiddenParamKey,
    sortByKeyOrder,
    valueAtDataPath,
    joinReportDataPath,
    humanizeParamKey,
    displayParamLabel,
    type LayoutParamGroup,
    type LayoutSheetItem,
} from '../report-param-entries.util';
import {
    cloneLayoutSectionDynamic,
    itemHasNestedLayoutKeys,
    layoutItemSectionFromBlock,
    stripFixedOverrideValue,
} from '../report-layout-copy.util';
import { availableFontWeights, boldFontWeight, customFontStack, discoverGoogleFontWeights, discoverStylesheetWeights, fontNeedsWeightProbe, fontWeightCatalog, fontWeightStep, nearestFontWeight, registerReportFonts, regularFontWeight, REPORT_FONT_STACKS, REPORT_TEXT_ALIGNS, ReportCustomFont, ReportFontWeightStep, ReportTextAlign, sanitizeCustomFonts, storedFontWeight, weightFromFontName } from '../report-fonts.util';
import { ReportFontDialogComponent, ReportFontDialogData, ReportFontDialogResult } from '../report-font-dialog.component';
import { REPORT_LINK_COLOR } from '../report-autolink.util';
import { materializeSectionTypography, resolveTextRole } from '../report-text-role.util';
import { REPORT_TEXT_CASES, ReportTextCase } from '../report-text-case.util';
import {
    clampRowLineMark,
    clampRowLineWidth,
    defaultRowLineMark,
    ROW_LINE_MARK_MAX,
    ROW_LINE_MARK_MIN,
    ROW_LINE_WIDTH_MAX,
    ROW_LINE_WIDTH_MIN,
} from '../report-row-line.util';
import { buildGuideResultFields, type GuideResultField } from './visita-guide-result-fields.util';
import { htmlMatchesPrintMarkers, uniquePrintMarkers } from '../report-print-html.util';
import { REPORT_DATE_STAMP_PATHS, ReportDateStampKind } from '../report-date-stamp.util';
import {
    buildConsultStats,
} from '../report-consult-stats.util';
import { batchStepFeatureId, orderedBatchSteps } from '../batch-config-steps.util';
import {
    buildStepSequenceMap,
    ensureResultSlots,
    isEmptyConsultPayload,
    mergeConsultResults,
    mergeConsultSample,
    pathUsesResultSequence,
    purgeResultSequence,
    removeReportSectionsForSequence,
    remapReportSectionPaths,
    remapResultsPath,
    remapResultsRecord,
    removedStepSequences,
    trimResultsToSteps,
} from '../batch-step-sequence.util';
import { buildRowDataForResolution } from '../template-match.util';
import {
    featureIdsFromConfiguration,
    featuresFromConfiguration,
    serializeVisitaFlow,
    VisitaGuidePipelineService,
} from './visita-guide-pipeline.service';
import { getAppFeatureCatalogCopy } from '../../postman/postman-endpoint-copy.util';
import { visitaEndpointTooltipDetails } from './visita-guide-endpoint-tooltip.util';
import { curatedPackCodes } from './simple-endpoint-packs.util';
import { GuideTemplateChoice, VisitaGuideStateService } from './visita-guide-state.service';
import {
    clearScratchDraft,
    draftIsScratch,
    draftMatchesSession,
    readScratchDraft,
    writeScratchDraft,
} from './visita-guide-scratch-draft';
import {
    bindingFromSample,
    clearSimulatedSession,
    featureForBinding,
    flowForSimulatedFeatures,
    nextSimulatedSequence,
    readSimulatedSession,
    previewHasObjectList,
    previewWithListSize,
    sampleHasObjectList,
    SIMULATED_LIST_SIZES,
    SimulatedAvailability,
    SimulatedEndpointBinding,
    simulatedResults,
    TemplateEndpointDesign,
    writeSimulatedSession,
} from './simulated-design';
import {
    clearFlowDraft,
    readFlowDraft,
    readStoredFlow,
    writeFlowDraft,
    writeStoredFlow,
} from './visita-guide-flow-draft';
import { needsThisTab } from '../current-owner.util';
import { guideStepPath, isGuideStep, parseGuideUrl, serializeGuideUrl } from './visita-guide-url';
import { ScreenDesignService } from 'app/core/screen-design/screen-design.service';
import { ReportsStartComponent } from '../reports-start/reports-start.component';
import { ReportsStartState } from '../reports-start/reports-start.state';
import { nameFromResults, plainDesign, renameSubject, stopReason, type ReportOrder } from '../reports-start/reports-start.util';
import {
    availableCountries,
    countryIsoFromHint,
    countryNameForIso,
    countriesFromEndpointFeatures,
    GUIDE_ENTITIES,
    GUIDE_INTENTS,
    GuideEntity,
    GuideIntent,
    GuideMode,
    GuideStepId,
    pipelineName,
    STEP_TITLE_KEYS,
} from './visita-guide.catalog';

const POLL_MS = 2500;
const LAYOUT_HISTORY_LIMIT = 40;
const LAYOUT_HISTORY_DEBOUNCE_MS = 400;
/** Corner radius past any shape's half side, so it stays fully rounded when resized. Matches the API maximum. */
const SHAPE_PILL_RADIUS = 999;

const LAYOUT_ARROW_STEPS: Record<string, { x: number; y: number }> = {
    ArrowUp: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
};

const LAYOUT_SHAPE_TOOLS: {
    kind: ReportShapeKind;
    icon: string;
    labelKey: string;
    width: number;
    height: number;
}[] = [
    { kind: 'line', icon: 'horizontal_rule', labelKey: 'visitaGuide.layoutAddLine', width: 220, height: 16 },
    { kind: 'rectangle', icon: 'rectangle', labelKey: 'visitaGuide.layoutAddRectangle', width: 180, height: 96 },
    { kind: 'square', icon: 'square', labelKey: 'visitaGuide.layoutAddSquare', width: 96, height: 96 },
    { kind: 'circle', icon: 'circle', labelKey: 'visitaGuide.layoutAddCircle', width: 96, height: 96 },
    { kind: 'star', icon: 'star', labelKey: 'visitaGuide.layoutAddStar', width: 96, height: 96 },
    { kind: 'triangle', icon: 'change_history', labelKey: 'visitaGuide.layoutAddTriangle', width: 96, height: 96 },
    { kind: 'diamond', icon: 'diamond', labelKey: 'visitaGuide.layoutAddDiamond', width: 88, height: 96 },
    { kind: 'bullet', icon: 'fiber_manual_record', labelKey: 'visitaGuide.layoutAddBullet', width: 16, height: 16 },
];

type LayoutDesignSnapshot = {
    sections: ReportSection[];
    reportTitle: string;
    primaryColor: string;
    identityColor: string;
    pageBackgroundColor: string;
    logoDataUrl: string | null;
    logoX: number;
    logoY: number;
    logoWidth: number;
    logoHeight: number;
    logoRotation: number;
    sheetImages: ReportSheetImage[];
    headerLogos: ReportHeaderLogo[];
    legend: string;
    legendPosition: 'left' | 'center' | 'right';
    termsAndConditions: string;
    termsPosition: 'left' | 'center' | 'right';
    watermarkEnabled: boolean;
    watermarkType: 'text' | 'logo';
    watermarkLogo: string | null;
    watermarkText: string;
    watermarkOpacity: number;
    watermarkPattern: 'single' | 'repeated';
    watermarkX: number;
    watermarkY: number;
    watermarkWidth: number;
    watermarkHeight: number;
    watermarkRotation: number;
    showPageNumbers: boolean;
    pageNumberPosition:
        | 'top-left'
        | 'top-center'
        | 'top-right'
        | 'bottom-left'
        | 'bottom-center'
        | 'bottom-right';
    pageNumberDivider?: boolean;
    pageSize: 'A4' | 'Letter' | 'Legal';
    orientation: 'portrait' | 'landscape';
    pdfEngine: 'puppeteer' | 'pdfkit';
    securityEnabled: boolean;
    securityPassword: string;
    signatureEnabled: boolean;
    signatureImage: string | null;
    signatureX: number;
    signatureY: number;
    signatureWidth: number;
    signatureHeight: number;
    signaturePage?: number;
    reportTheme?: ReportThemeId | ReportThemePayload;
    renderMode?: ReportRenderMode;
    systemBranding?: SystemReportBranding;
    language?: ReportThemeLocale;
    scoreScale?: 'percent' | 'unit';
    themeTokens?: ReportThemeTokens;
    scoreSettings?: ScoreSettings;
    layoutOverlayZ?: Record<string, number>;
    layoutLayerFlags?: Record<string, { hidden?: boolean; locked?: boolean; name?: string }>;
};

type LayoutLayerKind = 'section' | 'image' | 'watermark' | 'signature' | 'logo' | 'header';

export type LayoutLayerItem = {
    id: string;
    kind: LayoutLayerKind;
    label: string;
    editValue: string;
    icon: string;
    z: number;
    page: number;
    typeBadge: string;
};

export type LayoutLayerRow = LayoutLayerItem;

const LAYER_NAME_MAX = 80;

const clipLayerLabel = (value: string): string => {
    const text = value.trim();
    if (!text) return '';
    return text.length > 42 ? `${text.slice(0, 42)}…` : text;
};

const stripLayerMarkup = (value: string): string =>
    value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();


type ConsultFlowPhase = 'waiting' | 'running' | 'next' | 'ok' | 'failed' | 'skipped';

interface ConsultFlowItem {
    sequence: number;
    label: string;
    code?: string;
    phase: ConsultFlowPhase;
    error: string | null;
}

type GuideResultCard = {
    sequence: number;
    label: string;
    code?: string;
    hasData: boolean;
    error: string | null;
    skipMessage: string | null;
    status: 'ok' | 'failed' | 'skipped' | 'empty';
    fields: GuideResultField[];
};

const SMART_FIELD_LABELS: Record<string, string> = {
    foundInFbi: 'FBI',
    foundInDea: 'DEA',
    foundInOnu: 'ONU',
    foundInOfac: 'OFAC',
    foundInInterpol: 'Interpol',
    details: 'Detalles',
    legend: 'Leyenda',
    records: 'Registros',
    code: 'Código',
    message: 'Mensaje',
    observations: 'Observaciones',
    notes: 'Notas',
    status: 'Estado',
    score: 'Puntaje',
    valid: 'Válido',
    validity: 'Vigencia',
    department: 'Departamento',
    municipality: 'Municipio',
    city: 'Ciudad',
    address: 'Dirección',
    phone: 'Teléfono',
    email: 'Correo electrónico',
    birthDate: 'Fecha de nacimiento',
    expeditionDate: 'Fecha de expedición',
    expirationDate: 'Fecha de vencimiento',
    issueDate: 'Fecha de emisión',
    createdAt: 'Fecha de creación',
    updatedAt: 'Fecha de actualización',
    queryDate: 'Fecha de consulta',
    consultDate: 'Fecha de consulta',
    documentType: 'Tipo de documento',
    documentNumber: 'Número de documento',
    fullName: 'Nombre completo',
    firstName: 'Primer nombre',
    secondName: 'Segundo nombre',
    lastName: 'Primer apellido',
    firstSurname: 'Primer apellido',
    secondSurname: 'Segundo apellido',
    consultedSubject: 'Sujeto consultado',
    hasSanctions: 'Sanciones',
    hasInabilities: 'Inhabilidades',
    hasCriminalRecord: 'Antecedentes penales',
    hasDisciplinaryRecord: 'Antecedentes disciplinarios',
    hasFiscalRecord: 'Responsabilidad fiscal',
    hasInterpolRedNotice: 'Circular roja Interpol',
    pep: 'Persona expuesta políticamente (PEP)',
    isPep: 'Persona expuesta políticamente (PEP)',
};

const SMART_DEFAULT_VALUE_RULES: ReportValueRule[] = [
    {
        id: 'rule-sin-hallazgos',
        operator: 'contains',
        value: 'Sin hallazgos',
        color: '#16a34a',
        backgroundColor: '#dcfce7',
        badge: 'check',
        text: 'Sin hallazgos',
        bold: true,
    },
    {
        id: 'rule-no-requerido',
        operator: 'contains',
        value: 'NO ES REQUERIDO',
        color: '#16a34a',
        backgroundColor: '#dcfce7',
        badge: 'check',
        text: 'Sin requerimientos',
        bold: true,
    },
    {
        id: 'rule-sin-registros',
        operator: 'contains',
        value: 'No se encontraron registros',
        color: '#475569',
        backgroundColor: '#f1f5f9',
        badge: 'dot',
        text: 'Sin registros',
        bold: true,
    },
    {
        id: 'rule-con-hallazgos',
        operator: 'contains',
        value: 'Con hallazgos',
        color: '#dc2626',
        backgroundColor: '#fee2e2',
        badge: 'warning',
        text: 'Con hallazgos',
        bold: true,
    },
];

@Component({
    selector: 'visita-guide',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        DragDropModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatSnackBarModule,
        MatTooltipModule,
        OverlayModule,
        TranslocoModule,
        HasStaffPermissionDirective,
        AccountLimitCardComponent,
        ReportPreviewComponent,
        ReportThemePanelComponent,
        SystemDossierPreviewFrameComponent,
        SystemDossierStudioComponent,
        ReportTemplateThumbComponent,
        ColorHexFieldComponent,
        EndpointChainBoardComponent,
        IdCheckPanelComponent,
        ReportsStartComponent,
        FailedSourcesAlertComponent,
    ],
    providers: [SourceRetryService],
    templateUrl: './visita-guide.component.html',
    styleUrls: ['./visita-guide.component.scss'],
    styles: [
        `
            .layout-format-more {
                display: grid;
                grid-template-rows: 0fr;
                grid-template-columns: 0fr;
                min-width: 0;
                transition:
                    grid-template-rows 300ms cubic-bezier(0.22, 1, 0.36, 1),
                    grid-template-columns 0s linear 300ms;
            }
            .layout-format-more.is-open {
                grid-template-rows: 1fr;
                grid-template-columns: 1fr;
                transition:
                    grid-template-rows 300ms cubic-bezier(0.22, 1, 0.36, 1),
                    grid-template-columns 0s linear 0s;
            }
            .layout-format-more-clip {
                min-width: 0;
                min-height: 0;
                overflow: hidden;
            }
            @media (prefers-reduced-motion: reduce) {
                .layout-format-more,
                .layout-format-more.is-open {
                    transition: none;
                }
            }
            .layout-tool {
                display: inline-flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 2px;
                min-width: 3.5rem;
                height: 3.25rem;
                min-height: 3.25rem;
                max-height: 3.25rem;
                padding: 0 0.375rem;
                flex-shrink: 0;
                overflow: hidden;
                box-sizing: border-box;
                border-radius: 0.625rem;
                color: rgb(41 37 36);
                transition: background-color 120ms ease;
            }
            .layout-tool:hover,
            .layout-tool.is-active {
                background: rgb(245 245 244);
            }
            .layout-tool > svg {
                width: 1.5rem;
                height: 1.5rem;
                flex: 0 0 1.5rem;
                display: block;
            }
            .layout-tool-label {
                display: inline-flex;
                align-items: center;
                gap: 1px;
                height: 12px;
                max-height: 12px;
                font-size: 10.5px;
                font-weight: 500;
                line-height: 12px;
                white-space: nowrap;
                color: rgb(87 83 78);
            }
            .layout-tool-caret {
                width: 10px;
                height: 10px;
                flex: 0 0 10px;
                display: block;
            }
            :host-context(.dark) .layout-tool {
                color: rgb(245 245 244);
            }
            :host-context(.dark) .layout-tool:hover,
            :host-context(.dark) .layout-tool.is-active {
                background: rgb(31 41 55);
            }
            :host-context(.dark) .layout-tool-label {
                color: rgb(214 211 209);
            }
        `,
    ],
})
export class VisitaGuideComponent implements OnInit, OnDestroy {
    /** z-index tokens for layout chrome (always above sheet content). */
    readonly uiZ = {
        backdrop: REPORT_UI_Z_BACKDROP,
        panel: REPORT_UI_Z_PANEL,
        toolbar: REPORT_UI_Z_TOOLBAR,
        menu: REPORT_UI_Z_MENU,
    };

    private _state = inject(VisitaGuideStateService);
    private _batch = inject(SmartBatchService);
    private _reports = inject(SmartReportService);
    private _pipeline = inject(VisitaGuidePipelineService);
    private _router = inject(Router);
    private _route = inject(ActivatedRoute);
    private _authGate = inject(AuthRequiredGateService);
    private _transloco = inject(TranslocoService);
    private _reportLang = toSignal(this._transloco.langChanges$, { initialValue: this._transloco.getActiveLang() });
    private readonly _activeLang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });
    private _snack = inject(MatSnackBar);
    private _browserRunner = inject(BatchBrowserRunnerService);
    private _previewBridge = inject(ReportBuilderPreviewDataService);
    private _desktopHint = inject(DesktopRecommendedService);
    private _dialog = inject(MatDialog);
    private _confirm = inject(FuseConfirmationService);
    private readonly _screen = inject(ScreenDesignService);
    private readonly _start = inject(ReportsStartState);
    private _destroyRef = inject(DestroyRef);
    private _layoutLeaveConfirmed = false;
    private _layoutLeavePrompt: Promise<boolean> | null = null;
    private _host = inject(ElementRef<HTMLElement>);
    private _cdr = inject(ChangeDetectorRef);
    @ViewChildren(ReportPreviewComponent) private _previews!: QueryList<ReportPreviewComponent>;
    @ViewChild('layoutEditorPreview') private _layoutEditorPreview?: ReportPreviewComponent;
    @ViewChild('layoutInsertImageInput') private _layoutInsertImageInput?: ElementRef<HTMLInputElement>;
    @ViewChild('layoutEditorPanel') private _layoutEditorPanel?: ElementRef<HTMLElement>;
    @ViewChild('layoutDocumentBackdrop') private _layoutDocumentBackdrop?: ElementRef<HTMLElement>;
    @ViewChild('layoutEditorScroll') private _layoutEditorScroll?: ElementRef<HTMLElement>;
    @ViewChild('layoutDocumentViewport') private _layoutDocumentViewport?: ElementRef<HTMLElement>;
    @ViewChild('layoutContextMenuEl') private _layoutContextMenuEl?: ElementRef<HTMLElement>;
    @ViewChild('layoutContextMoreBtn') private _layoutContextMoreBtn?: ElementRef<HTMLElement>;
    @ViewChild('layoutContextMorePanel') private _layoutContextMorePanel?: ElementRef<HTMLElement>;
    @ViewChild('layoutFormatBarEl') private _layoutFormatBarEl?: ElementRef<HTMLElement>;
    @ViewChild('countrySearchInput') private _countrySearchInput?: ElementRef<HTMLInputElement>;

    readonly intents = GUIDE_INTENTS;
    readonly entityOptions = GUIDE_ENTITIES;
    readonly countries = availableCountries();

    step = this._state.step;
    addingConsult = this._state.addingConsult;
    /** Endpoint chain opened from the report designer; continuing returns there. */
    editingEndpointsFromLayout = signal(false);
    /**
     * The new start page is approved and takes the place of this guide's first step. Production keeps
     * the previous one until its release is approved.
     */
    readonly onNewStart = computed(() => this.step() === 'intent' && this._screen.available);
    /** The report asked for on the start page, while it runs. */
    private _order: ReportOrder | null = null;
    /** Screens the user actually left, so Back follows that path. */
    private _stepTrail: GuideStepId[] = [];
    /** Set when País is opened from a later screen and must return there. */
    private _countryReturn: GuideStepId | null = null;
    private _consultFlowSnapshot: {
        features: AppFeature[];
        graph: FlowGraph;
        countries: string[];
        entities: GuideEntity[];
    } | null = null;
    isWorking = signal(false);
    /** Endpoint the browser runner is calling right now. */
    consultActiveSequence = signal<number | null>(null);
    /** `running` only after the cost screen is accepted. */
    consultGate = signal<'idle' | 'running' | 'stopped'>('idle');
    private _consultStop = false;
    /** Batch created by the consult that is on screen. Back and Stop only cancel this one. */
    private _consultRunBatchId: string | null = null;
    private _leavingConsult = false;
    private readonly consultLive = signal<Record<number, { ok: boolean; error: string | null }>>({});
    isGenerating = signal(false);
    private readonly _account = inject(AccountEnvironmentService);
    private readonly _sourceRetry = inject(SourceRetryService);
    retryingSequences = this._sourceRetry.retrying;
    isRetryingAnyResult = computed(() => this.retryingSequences().length > 0);
    templates = this._reports.templates;

    private _pollSub: Subscription | null = null;
    private _alive = true;
    private _guideUrlReady = false;
    private _pendingFeatureIds: string[] = [];
    private _pendingVisitaFlow: FlowGraph | null = null;
    private _flowPersistTail: Promise<void> = Promise.resolve();
    private readonly _guideUrlEffect = effect(() => {
        const step = this.step();
        const intent = this.intent();
        const countries = this.countryIsos();
        const entities = this.entities();
        const mode = this.mode();
        const configId = this._state.configId();
        const batchId = this._state.batchId();
        const templateChoice = this.templateChoice();
        const designSource = this.designSource();
        const templateId = templateChoice === 'scratch' ? null : this.selectedTemplate()?._id ?? null;
        const features = this.selectedFeatures().map((feature) => feature._id).filter(Boolean);
        const fromLayout = this.editingEndpointsFromLayout();
        untracked(() => {
            void designSource;
            this._writeGuideUrl({
            step,
            intent,
            countries,
            entities,
            mode,
            configId,
            batchId,
            templateId,
            templateChoice,
            features,
            fromLayout,
        });
        });
    });
    private readonly _flowDraftEffect = effect(() => {
        const graph = this._state.flowGraph();
        const inputValues = this._state.inputValues();
        const features = this._state.selectedFeatures();
        const executor = this.executor();
        untracked(() => {
            if (!this._guideUrlReady) return;
            if (!endpointNodes(graph).length) {
                if (!features.length && !this._pendingFeatureIds.length) clearFlowDraft();
                return;
            }
            writeFlowDraft({
                graph,
                inputValues,
                configId: this._state.configId(),
                executor: executor === 'browser' ? 'browser' : 'queue',
            });
        });
    });

    intent = this._state.intent;
    entities = this._state.entities;
    countryIsos = this._state.countryIsos;
    mode = this._state.mode;
    onlyThisTab = computed(() => needsThisTab(this._state.flowGraph()));
    executor = computed(() => (this.onlyThisTab() ? 'browser' : this._state.executor()));
    inputValues = this._state.inputValues;
    inputFields = this._state.inputFields;
    requiredInputFields = computed(() => this.inputFields().filter((field) => field.required));
    optionalInputFields = computed(() => this.inputFields().filter((field) => !field.required));
    /** The scan can fill in these fields. Null when the report is not about a person's document. */
    readonly idCheckFields = computed(() =>
        this.mode() === 'single' ? idCheckFields(this.inputFields().map((field) => field.key), this.entities()) : null
    );
    readonly idCheck = this._state.idCheck;
    wantsReport = this._state.wantsReport;
    batch = this._state.batch;
    configuration = this._state.configuration;
    includeItems = this._state.includeItems;
    layoutSections = this._state.layoutSections;
    templateChoice = this._state.templateChoice;
    designSource = this._state.designSource;
    simulatedBindings = signal<SimulatedEndpointBinding[]>([]);
    simulatedBannerOpen = signal(true);
    readonly simulatedAvailabilities: SimulatedAvailability[] = ['data', 'empty', 'missing'];
    readonly simulatedListSizes = SIMULATED_LIST_SIZES;
    readonly sampleProbeSizes = [1, 10] as const;
    readonly sampleProbeSize = signal<number | null>(null);
    private readonly _simulatedDraftEffect = effect(() => {
        const source = this.designSource();
        const endpoints = this.simulatedBindings();
        const flow = this._state.flowGraph();
        untracked(() => {
            if (source !== 'simulated') return;
            writeSimulatedSession({ endpoints, flow });
        });
    });
    selectedTemplate = this._state.selectedTemplate;
    clonedTemplate = this._state.clonedTemplate;
    @ViewChild('deleteTemplateDialog') private _deleteTemplateDialog?: ElementRef<HTMLDialogElement>;
    readonly isDeletingTemplate = signal(false);
    readonly isDuplicatingTemplate = signal(false);
    readonly pendingDeleteTemplate = signal<{ template: SmartReportTemplate; source: 'studio' | 'list' } | null>(null);
    readonly canDeleteSelectedTemplate = computed(() => canDeleteReportTemplate(this.selectedTemplate()));
    private _dialogPressedOutside = false;
    private _pendingKeyboardEnterMenu = new WeakSet<HTMLElement>();
    reportTitle = this._state.reportTitle;
    primaryColor = this._state.primaryColor;
    reportTheme = this._state.reportTheme;
    renderMode = this._state.renderMode;
    systemBranding = this._state.systemBranding;
    readonly estimatedLookupCostUsd = computed(() =>
        Math.round(
            this.selectedFeatures().reduce((sum, feature) => {
                const priced = feature as AppFeature & { price?: number; smartCheckPrice?: number };
                return sum + Math.max(0, Number(priced?.smartCheckPrice ?? priced?.price) || 0);
            }, 0) * 100
        ) / 100
    );
    themeTokens = this._state.themeTokens;
    scoreSettings = this._state.scoreSettings;
    scoreProfiles = signal<ScoreProfileOption[]>(FALLBACK_SCORE_PROFILES);
    identityColor = this._state.identityColor;
    pageBackgroundColor = this._state.pageBackgroundColor;
    logoDataUrl = this._state.logoDataUrl;
    logoX = this._state.logoX;
    logoY = this._state.logoY;
    logoWidth = this._state.logoWidth;
    logoHeight = this._state.logoHeight;
    logoRotation = this._state.logoRotation;
    sheetImages = this._state.sheetImages;
    customFonts = this._state.customFonts;
    readonly customFontOptions = computed(() =>
        this.customFonts().map((font) => ({ value: customFontStack(font.family), label: font.family }))
    );
    headerLogos = this._state.headerLogos;
    readonly headerLogoAligns: ReportHeaderLogo['align'][] = ['left', 'center', 'right'];
    readonly headerLogoMinHeight = HEADER_LOGO_MIN_HEIGHT;
    readonly headerLogoMaxHeight = HEADER_LOGO_MAX_HEIGHT;
    legend = this._state.legend;
    legendPosition = this._state.legendPosition;
    termsAndConditions = this._state.termsAndConditions;
    termsPosition = this._state.termsPosition;
    watermarkEnabled = this._state.watermarkEnabled;
    watermarkType = this._state.watermarkType;
    watermarkLogo = this._state.watermarkLogo;
    watermarkText = this._state.watermarkText;
    watermarkOpacity = this._state.watermarkOpacity;
    watermarkPattern = this._state.watermarkPattern;
    watermarkX = this._state.watermarkX;
    watermarkY = this._state.watermarkY;
    watermarkWidth = this._state.watermarkWidth;
    watermarkHeight = this._state.watermarkHeight;
    watermarkRotation = this._state.watermarkRotation;
    showPageNumbers = this._state.showPageNumbers;
    pageNumberPosition = this._state.pageNumberPosition;
    pageNumberDivider = this._state.pageNumberDivider;
    pageSize = this._state.pageSize;
    orientation = this._state.orientation;
    pdfEngine = this._state.pdfEngine;
    securityEnabled = this._state.securityEnabled;
    securityPassword = this._state.securityPassword;
    signatureEnabled = this._state.signatureEnabled;
    signatureImage = this._state.signatureImage;
    signatureX = this._state.signatureX;
    signatureY = this._state.signatureY;
    signatureWidth = this._state.signatureWidth;
    signatureHeight = this._state.signatureHeight;
    signaturePage = this._state.signaturePage;
    /** A signature still parked at the old default (bottom of page 1) gets centered once. */
    private _signatureAnchored = false;
    private readonly _revealSignatureEffect = effect(() => {
        const image = this.signatureImage();
        const enabled = this.signatureEnabled();
        const x = this.signatureX();
        const y = this.signatureY();
        const pageSize = this.pageSize();
        const orientation = this.orientation();
        if (this._signatureAnchored || !enabled || !image) return;
        const paper = reportPaperSizePx(pageSize, orientation);
        const offSheet = y < 0 || x < 0 || y + 8 >= paper.height || x + 8 >= paper.width;
        const parkedAtDefault = x === 48 && y === 720;
        if (!offSheet && !parkedAtDefault) {
            this._signatureAnchored = true;
            untracked(() => this._scrollSignatureIntoView());
            return;
        }
        untracked(() => {
            this._signatureAnchored = true;
            this._centerSignatureOnSheet(0);
        });
    });
    showPdfPassword = signal(false);
    consultError = this._state.consultError;
    visibleSteps = this._state.visibleSteps;
    isMixed = this._state.isMixed;
    selectedFeatures = this._state.selectedFeatures;
    flowGraph = this._state.flowGraph;
    /** Latest consult payload per endpoint, so an array output can offer its items. */
    flowStepPayloads = computed(() => {
        const row = this.batch()?.rows?.[0];
        const results = (row?.results ?? {}) as Record<string, unknown>;
        const payloads: Record<string, unknown> = {};
        for (const step of this.configuration()?.steps ?? []) {
            const id = batchStepFeatureId(step);
            if (!id) continue;
            payloads[id] = results[step.sequence] ?? results[String(step.sequence)];
        }
        return payloads;
    });
    endpointSearchQuery = this._state.endpointSearchQuery;
    requiredParamFilters = this._state.requiredParamFilters;

    availableFeatures = signal<AppFeature[]>([]);
    isLoadingFeatures = signal(false);
    featuresError = signal<string | null>(null);
    countrySearchQuery = signal('');
    selectedLayoutSectionId = signal<string | null>(null);
    /** Copied block, image, or field. Paste in the menu creates the copy. */
    private readonly _layoutClipboard = signal<{
        sections: ReportSection[];
        images: ReportSheetImage[];
        item: { section: ReportSection; key: string } | null;
    } | null>(null);
    /** Every block in the current group. The primary id is the one the format bar edits. */
    selectedLayoutSectionIds = signal<string[]>([]);
    private readonly _syncLayoutGroup = effect(() => {
        const id = this.selectedLayoutSectionId();
        const ids = this.selectedLayoutSectionIds();
        untracked(() => {
            if (!id) {
                if (ids.length) this.selectedLayoutSectionIds.set([]);
                return;
            }
            if (!ids.includes(id)) this.selectedLayoutSectionIds.set([id]);
        });
    });
    /** Compact format bar, fixed beside the selection. `opensUp` grows Más opciones above it. */
    layoutFormatAnchor = signal<{ x: number; y: number; opensUp: boolean; room: number } | null>(null);
    layoutFormatExpanded = signal(false);
    layoutShapesOpen = signal(false);
    layoutDatesOpen = signal(false);
    layoutReadyBlocksOpen = signal(false);
    /** Marquee tool: drag a rectangle to choose several elements, then move them together. */
    layoutMarqueeActive = signal(false);
    /** Below the button, or above it when the viewport has no room underneath. */
    readonly layoutShapesMenuPositions: ConnectedPosition[] = [
        { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 6 },
        { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -6 },
    ];

    toggleLayoutMarquee(): void {
        this.layoutMarqueeActive.update((active) => !active);
    }

    toggleLayoutShapesMenu(event: Event): void {
        event.stopPropagation();
        this.layoutDatesOpen.set(false);
        this.layoutReadyBlocksOpen.set(false);
        this.layoutShapesOpen.update((open) => !open);
    }

    toggleLayoutDatesMenu(event: Event): void {
        event.stopPropagation();
        this.layoutShapesOpen.set(false);
        this.layoutReadyBlocksOpen.set(false);
        this.layoutDatesOpen.update((open) => !open);
    }

    toggleLayoutReadyBlocksMenu(event: Event): void {
        event.stopPropagation();
        this.layoutShapesOpen.set(false);
        this.layoutDatesOpen.set(false);
        this.layoutReadyBlocksOpen.update((open) => !open);
    }

    readonly layoutFormatAligns: ReportTextAlign[] = ['left', 'center', 'right'];
    selectedLayoutOverlay = signal<ReportOverlayId | null>(null);
    /** Images, stamps and logos chosen together with the blocks. */
    selectedLayoutOverlayIds = signal<ReportOverlayId[]>([]);
    /** Keep the matching layer in sight when a block is chosen on the sheet. */
    private readonly _revealSelectedLayer = effect(() => {
        const overlay = this.selectedLayoutOverlay();
        const sectionId = this.selectedLayoutSectionId();
        const id = overlay || (sectionId ? `sec:${sectionId}` : null);
        if (!id) return;
        untracked(() => this._scrollLayoutLayerIntoView(id));
    });
    /** Paint order for stamps and logos. Blocks and sheet images keep theirs on the model. */
    layoutOverlayZ = signal<Record<string, number>>({});
    /** Hide and lock are stored on the template so preview, PDF and email match the sheet. */
    layoutLayerFlags = signal<Record<string, { hidden?: boolean; locked?: boolean; name?: string }>>({});
    renamingLayoutLayerId = signal<string | null>(null);
    /** Locked layer the pointer is locating on the sheet. A click keeps it after the pointer leaves. */
    peekedLayoutLayerId = signal<string | null>(null);
    private pinnedLockedLayerId = signal<string | null>(null);
    /** Locked layer chosen from the sheet. The row stays selected and the sheet is left alone. */
    private heldLockedLayerId = signal<string | null>(null);
    selectedLayoutCellKey = signal<string | null>(null);
    selectedLayoutCellPart = signal<ReportCellPart>('cell');
    layoutEditorKind = signal<'page' | 'block' | 'overlay' | null>(null);
    readonly layoutShapeTools = LAYOUT_SHAPE_TOOLS;
    readonly readyBlockTools = READY_BLOCK_TOOLS;
    layoutEditorFocused = signal(false);
    layoutEditorDrag = signal({ x: 0, y: 0 });
    /**
     * Old templates drew lines as `divider` blocks, which cannot rotate.
     * Selecting one turns it into a line shape in place, keeping color and frame.
     */
    private readonly _upgradeDividerEffect = effect(() => {
        const section = this.selectedLayoutSection();
        if (section?.type !== 'divider' || !section.frame) return;
        untracked(() =>
            this._patchLayoutSectionById(section.id, (current) => ({
                type: 'shape',
                shape: 'line',
                staticContent: 'line',
                label: current.label || this._transloco.translate('visitaGuide.layoutAddLine'),
                rowLineWidth: current.rowLineWidth || 1,
                rowLineStyle: current.rowLineStyle || 'solid',
                style: { ...(current.style ?? {}), color: current.style?.color || '#E5E7EB' },
            }))
        );
    });
    private readonly _liftEditorEffect = effect(() => {
        const onLayout = this.step() === 'layout';
        const visible = onLayout && this.layoutEditorKind() === 'page' && !this.layoutEditorSuppressed();
        if (!onLayout) {
            untracked(() => {
                if (this.layoutEditorKind()) this.layoutEditorKind.set(null);
                this.layoutEditorFocused.set(false);
                if (this.layoutContextMenu()) this.layoutContextMenu.set(null);
            });
        }
        queueMicrotask(() => this._syncLayoutEditorPortal(visible));
    });
    layoutEditorSuppressed = signal(false);
    private _layoutEditorHideCount = 0;
    documentZoom = signal(1);
    documentHover = signal<'paper' | 'page' | null>(null);
    layoutLayersPanelOpen = signal<boolean>(false);
    reportThemePopoverOpen = signal<boolean>(false);
    private _themeAppliedExplicitly = signal<boolean>(false);
    layoutLayersPageFilter = signal<'current' | 'all'>('current');
    activeLayoutPage = signal<number>(1);
    private _documentViewportAbort: AbortController | null = null;
    private readonly _documentViewportEffect = effect(() => {
        this.step();
        untracked(() => queueMicrotask(() => this._bindDocumentViewports()));
    });
    private _layoutFocusTimer: ReturnType<typeof setTimeout> | null = null;
    private readonly _zone = inject(NgZone);
    private _formatBarFrame: number | null = null;
    private _formatBarLoopOn = false;
    private _formatBarOffset = { x: 0, y: 0 };
    private _formatBarDrag: {
        pointerId: number;
        originX: number;
        originY: number;
        offsetX: number;
        offsetY: number;
    } | null = null;
    private readonly _formatBarWatch = effect(() => {
        const active = this.step() === 'layout' && this.selectedLayoutShowsFormatBar();
        untracked(() => {
            if (active) this._ensureFormatBarLoop();
            else this._stopFormatBarLoop();
        });
    });
    private _formatSelectionToken = '';
    private readonly _collapseFormatMenu = effect(() => {
        // Label and value of the same item share the dragged spot. A different item starts over.
        const titleFocus =
            !this.selectedLayoutCellKey() && this.selectedLayoutCellPart() === 'title' ? 'title' : '';
        const token = [
            this.selectedLayoutSectionId() ?? '',
            this.selectedLayoutCellKey() ?? '',
            titleFocus,
            this.selectedLayoutOverlay() ?? '',
        ].join('|');
        untracked(() => {
            if (token === this._formatSelectionToken) return;
            const hadSelection = this._formatSelectionToken.length > 0;
            this._formatSelectionToken = token;
            if (hadSelection) {
                this.layoutFormatExpanded.set(false);
                this._formatBarOffset = { x: 0, y: 0 };
            }
        });
    });
    private _layoutRevealToken = 0;
    private _followCellPart = false;
    private _followCellPartTimer: ReturnType<typeof setTimeout> | null = null;
    layoutContextMenuMore = signal(false);
    layoutContextMoreX = signal(0);
    layoutContextMoreY = signal(0);
    layoutContextMoreMaxHeight = signal(360);
    private _contextMoreCloseTimer: ReturnType<typeof setTimeout> | null = null;
    layoutContextMenu = signal<{
        x: number;
        y: number;
        originX: number;
        originY: number;
        maxHeight?: number;
        sectionId?: string;
        overlay?: ReportOverlayId;
        cellKey?: string;
    } | null>(null);
    private _pendingSheetImagePoint: { x: number; y: number; page: number } | null = null;
    private _pendingContentPoint: { x: number; y: number; page: number } | null = null;
    isSavingLayout = signal(false);
    templateSearchQuery = signal('');
    canUndoLayout = signal(false);
    canRedoLayout = signal(false);
    private _layoutHistory: string[] = [];
    private _layoutHistoryIndex = -1;
    private _layoutHistoryApplying = false;
    private _layoutHistoryTimer: ReturnType<typeof setTimeout> | null = null;
    private _layoutHistoryPending: string | null = null;
    private _layoutSavedFingerprint = '';
    private readonly _layoutHistoryEffect = effect(() => {
        const inStudio = this.step() === 'layout' || this.step() === 'generate';
        const choice = this.templateChoice();
        const snapshot = inStudio ? this._layoutDesignSnapshot() : null;
        untracked(() => {
            if (!inStudio || !snapshot) {
                if (!inStudio) this._resetLayoutHistory();
                return;
            }
            if (this.step() === 'layout') this._queueLayoutHistory(snapshot);
            if (!this._layoutHistoryApplying && choice === 'scratch') {
                this._persistLayoutDraft(snapshot);
            }
        });
    });
    private readonly _customFontsEffect = effect(() => registerReportFonts(this.customFonts()));
    private readonly _probedFontFamilies = new Set<string>();
    private readonly _discoverFontWeights = effect(() => {
        const fonts = sanitizeCustomFonts(this.customFonts());
        const catalog = fontWeightCatalog();
        const seed: Record<string, ReportFontWeightStep[]> = {};
        const pending: ReportCustomFont[] = [];
        for (const font of fonts) {
            const key = font.family.toLowerCase();
            if (catalog[key]?.length) continue;
            if (font.weights?.length) {
                seed[key] = [...font.weights];
                continue;
            }
            if (fontNeedsWeightProbe(font)) pending.push(font);
            else if (font.source === 'file') seed[key] = [400];
        }
        if (!Object.keys(seed).length && !pending.length) return;
        untracked(() => {
            if (Object.keys(seed).length) fontWeightCatalog.update((current) => ({ ...current, ...seed }));
            void this._probeFontWeights(pending);
        });
    });
    hoveredEndpoint = signal<AppFeature | null>(null);
    activeConsultSequence = signal<number | null>(null);
    private _consultScrollObserver: IntersectionObserver | null = null;
    /** Scroll sync ignores the observer until this time, so a card click is not overridden mid-scroll. */
    private _consultHoldUntil = 0;
    private _consultHoldMaxUntil = 0;
    private _consultHoldListening = false;
    private _consultHoldTimer: ReturnType<typeof setTimeout> | null = null;
    private _consultRefreshTimer: ReturnType<typeof setTimeout> | null = null;
    private _consultCommitTimer: ReturnType<typeof setTimeout> | null = null;
    private _consultLastSelectedId: string | null = null;
    private readonly _onConsultHoldScroll = (): void => {
        const now = performance.now();
        this._consultHoldUntil = Math.min(this._consultHoldMaxUntil, now + 300);
    };
    private readonly _syncActiveConsultEffect = effect(() => {
        const inStudioPrepare = this.step() === 'layout' && this.reportStudioStep() === 'prepare';
        this.layoutSections();
        const selectedId = this.selectedLayoutSectionId();
        untracked(() => {
            if (!inStudioPrepare) {
                this._consultLastSelectedId = null;
                this._disconnectConsultScrollObserver();
                return;
            }
            // Only a new selection moves the highlight. Layout edits re-arm the observer without
            // flipping the active card back to the selected block.
            if (selectedId && selectedId !== this._consultLastSelectedId) {
                const selected = this.layoutSections().find((item) => item.id === selectedId) ?? null;
                const seq = selected ? this._consultSequenceForSection(selected) : null;
                if (seq != null) this.activeConsultSequence.set(seq);
            }
            this._consultLastSelectedId = selectedId;
            this._scheduleConsultObserverRefresh();
        });
    });
    endpointHoverVisible = signal(false);
    endpointHoverLeft = signal(0);
    endpointHoverTop = signal(0);
    endpointHoverFlipX = signal(false);
    endpointHoverFlipY = signal(false);
    private _endpointHoverHide: ReturnType<typeof setTimeout> | null = null;
    private _endpointHoverShow: ReturnType<typeof setTimeout> | null = null;
    private _endpointHoverArmed = false;
    readonly layoutTextAligns = REPORT_TEXT_ALIGNS;
    readonly reportFonts = REPORT_FONT_STACKS;
    readonly layoutRowLineStyles: ReportRowLineStyle[] = ['solid', 'dotted', 'dashed'];
    readonly footerAligns = ['left', 'center', 'right'] as const;

    footerAlignKey(align: 'left' | 'center' | 'right'): string {
        if (align === 'center') return 'visitaGuide.layoutAlignCenter';
        if (align === 'right') return 'visitaGuide.layoutAlignRight';
        return 'visitaGuide.layoutAlignLeft';
    }
    readonly layoutRowLineWidthMin = ROW_LINE_WIDTH_MIN;
    readonly layoutRowLineWidthMax = ROW_LINE_WIDTH_MAX;
    readonly layoutRowLineMarkMin = ROW_LINE_MARK_MIN;
    readonly layoutRowLineMarkMax = ROW_LINE_MARK_MAX;

    allowsMultiEntity = computed(() => this.intent() === 'report' || this.intent() === 'template');

    currentTitleKey = computed(() => STEP_TITLE_KEYS[this.step()]);
    canGoBack = computed(() => this._state.editingSavedLayout() || this.step() !== 'intent');
    hasCountries = computed(() => this.countryIsos().length > 0);
    countryNames = computed(() =>
        this.countryIsos().map((iso) => countryNameForIso(iso)).filter(Boolean)
    );
    countryLabel = computed(() => {
        const names = this.countryNames();
        if (!names.length) return '';
        if (names.length === 1) return names[0];
        if (names.length === 2) return `${names[0]}, ${names[1]}`;
        return `${names[0]} +${names.length - 1}`;
    });
    countryFlag = computed(() =>
        this.countryIsos()
            .slice(0, 3)
            .map((iso) => getCountryFlag(countryNameForIso(iso) || iso))
            .join(' ')
    );
    countryFlagBadges = computed(() =>
        this.countryIsos()
            .slice(0, 3)
            .map((iso) => {
                const name = countryNameForIso(iso) || iso;
                return {
                    iso,
                    name,
                    src: countryFlagImageUrl(name) || countryFlagImageUrl(iso),
                    emoji: getCountryFlag(name),
                };
            })
    );

    countryFilteredFeatures = computed(() => {
        const catalog = this.availableFeatures().filter(isSmartBatchCatalogFeature);
        const selected = this.countryNames();
        if (this.designSource() === 'simulated' && !selected.length) return catalog;
        const countries = selected.length
            ? selected
            : [countryNameForIso(this.layoutConsultCountry()) || 'Colombia'];
        return filterFeaturesForCountries(catalog, countries);
    });

    countryTiles = computed(() => {
        const query = this.countrySearchQuery().trim().toLowerCase();
        const catalog = this.availableFeatures().filter(isSmartBatchCatalogFeature);
        return countriesFromEndpointFeatures(catalog)
            .map((country) => ({
                ...country,
                count: this._sourceCountForCountry(country.iso),
            }))
            .filter((country) => country.count > 0)
            .filter((country) => !query || country.name.toLowerCase().includes(query))
            .sort((left, right) => left.name.localeCompare(right.name, undefined, { sensitivity: 'base' }));
    });

    private readonly _prepareCountryStep = effect(() => {
        if (this.step() !== 'country') return;
        untracked(() => {
            this.ensureFeaturesLoaded();
            setTimeout(() => this._countrySearchInput?.nativeElement.focus(), 0);
        });
    });

    visibleEndpointFeatures = computed(() => {
        const entities = this.entities();
        const query = this.endpointSearchQuery().trim().toLowerCase();
        const paramFilters = this.requiredParamFilters();
        const packCodes = curatedPackCodes(this.countryNames(), entities);
        return this.countryFilteredFeatures().filter((feature) => {
            const group = featureGroup(feature);
            const inEntity = !entities.length || group === 'other' || entities.includes(group as GuideEntity);
            if (!inEntity && !packCodes.has(feature.code)) return false;
            if (!matchesRequiredParamFilters(feature, paramFilters)) return false;
            if (!query) return true;
            const blob = `${this.featureDisplayName(feature)} ${feature.name ?? ''} ${feature.code ?? ''} ${feature.url ?? ''} ${feature.description ?? ''}`.toLowerCase();
            return blob.includes(query);
        });
    });

    availableRequiredParamFilters = computed(() => collectRequiredParamFields(this.countryFilteredFeatures()));

    groupedEndpointFeatures = computed(() => {
        const buckets: { id: FeatureGroupId; items: AppFeature[] }[] = [
            { id: 'citizen', items: [] },
            { id: 'vehicle', items: [] },
            { id: 'company', items: [] },
            { id: 'other', items: [] },
        ];
        for (const feature of this.visibleEndpointFeatures()) {
            const group = buckets.find((item) => item.id === featureGroup(feature));
            group?.items.push(feature);
        }
        for (const bucket of buckets) {
            bucket.items.sort(compareFeaturesForSelectedCountry);
        }
        return buckets.filter((bucket) => bucket.items.length > 0);
    });

    visitaTemplates = computed(() => this.systemTemplates());

    systemTemplates = computed(() => {
        const selected = new Set(this.entities());
        return this._sortedTemplates(
            this.templates().filter((template) => template.type === 'System'),
            selected
        );
    });

    myTemplates = computed(() => {
        const selected = new Set(this.entities());
        return this._sortedTemplates(
            this.templates().filter((template) => template.type !== 'System'),
            selected
        );
    });

    visibleSystemTemplates = computed(() =>
        this.systemTemplates().filter((template) => this._templateMatchesSearch(template))
    );

    visibleMyTemplates = computed(() =>
        this.myTemplates().filter((template) => this._templateMatchesSearch(template))
    );

    templateMatchesConsult(template: SmartReportTemplate): boolean {
        const category = template.category;
        return Boolean(category && this.entities().includes(category));
    }

    isExplainerStep = computed(() =>
        ['intent', 'entity', 'country', 'mode', 'input', 'include', 'template', 'customize'].includes(this.step())
    );

    templateCardTitle(template: SmartReportTemplate): string {
        if (template.type !== 'System' && template.name?.trim()) return template.name.trim();
        if (template.nameKey) return this._transloco.translate(template.nameKey);
        return template.name;
    }

    templateCardDescription(template: SmartReportTemplate): string {
        if (template.descriptionKey) return this._transloco.translate(template.descriptionKey);
        return template.description || this._transloco.translate('smartBatchLanding.noDescription');
    }

    templateStepCount(template: SmartReportTemplate): number {
        return getPresetStepCount(template);
    }

    templateCategoryIcon(category?: string): string {
        const map: Record<string, string> = {
            citizen: 'person',
            company: 'business',
            vehicle: 'directions_car',
        };
        return map[category ?? ''] ?? 'description';
    }

    templateTierLabel(tier?: string): string {
        if (tier === 'comprehensive') return this._transloco.translate('smartBatchSystemPresets.comprehensive');
        return this._transloco.translate('smartBatchSystemPresets.essential');
    }

    templateCategoryLabel(category?: string): string {
        const map: Record<string, string> = {
            citizen: this._transloco.translate('smartBatchSystemPresets.citizen'),
            company: this._transloco.translate('smartBatchSystemPresets.company'),
            vehicle: this._transloco.translate('smartBatchSystemPresets.vehicle'),
        };
        return map[category ?? ''] ?? category ?? '';
    }

    templateCountryFlag(country?: string): string {
        return getCountryFlag(country);
    }

    templateConfigLabel(template: SmartReportTemplate): string {
        const ref = template.batchConfiguration;
        if (ref && typeof ref === 'object' && ref.name) return ref.name;
        return this._transloco.translate('smartBatchLanding.standalone');
    }

    isWideStep = computed(
        () =>
            this.isExplainerStep() ||
            this.step() === 'layout' ||
            this.step() === 'template' ||
            this.step() === 'generate' ||
            this.step() === 'endpoints'
    );
    isLayoutStep = computed(() => this.step() === 'layout');
    isReportStudio = computed(() => this.step() === 'layout' || this.step() === 'generate');
    isEndpointsStep = computed(() => this.step() === 'endpoints');

    explainerEyebrowKey = computed(() => `visitaGuide.explainer.eyebrow_${this.step()}`);
    explainerSubtitleKey = computed(() => `visitaGuide.explainer.subtitle_${this.step()}`);
    explainerLeftTitleKey = computed(() => `visitaGuide.explainer.leftTitle_${this.step()}`);
    explainerLeftHelpKey = computed(() => `visitaGuide.explainer.leftHelp_${this.step()}`);

    explainerIntentTitleKey = computed(() => {
        const current = this.intent();
        const found = GUIDE_INTENTS.find((item) => item.id === current);
        if (found) return found.titleKey;
        return 'visitaGuide.explainer.intentPending';
    });

    explainerIntentBodyKey = computed(() => {
        const current = this.intent();
        const found = GUIDE_INTENTS.find((item) => item.id === current);
        if (found) return found.descKey;
        return 'visitaGuide.explainer.intentPendingBody';
    });
    readonly reportStudioSteps = [
        { key: 'prepare' as const, labelKey: 'smartReport.stepPrepare' },
        { key: 'preview' as const, labelKey: 'smartReport.stepPreview' },
        { key: 'deliver' as const, labelKey: 'smartReport.stepDeliver' },
    ];
    reportStudioStep = signal<'prepare' | 'preview' | 'deliver'>('prepare');
    isSendingSample = signal(false);
    isLoadingDeliveries = signal(false);
    deliveries = signal<SmartReport[]>([]);
    reportStudioTemplateId = computed(() => this.selectedTemplate()?._id ?? null);
    reportStudioConfigId = computed(() => this._state.configId());

    copyStudioId(label: string, value: string | null | undefined): void {
        if (!value || typeof navigator === 'undefined' || !navigator.clipboard) return;
        void navigator.clipboard.writeText(value);
        this._snack.open(`${label}: ${value}`, undefined, { duration: 2500 });
    }
    deliveryHistory = computed(() => {
        const fromReports = this.deliveries().flatMap((report) =>
            (report.emailHistory ?? []).map((entry) => ({
                ...entry,
                recipients: entry.recipients ?? [],
                reportName: report.name || '',
                reportStatus: report.status,
            }))
        );
        const fromTemplate = (this.selectedTemplate()?.emailHistory ?? []).map((entry) => ({
            ...entry,
            recipients: entry.recipients ?? [],
            reportName: this.selectedTemplate()?.name || '',
            reportStatus: entry.status,
        }));
        return [...fromReports, ...fromTemplate].sort(
            (a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime()
        );
    });
    isFillViewportStep = computed(() => this.step() === 'endpoints');

    selectedLayoutSection = computed(() => {
        const id = this.selectedLayoutSectionId();
        if (!id) return null;
        return this.layoutSections().find((section) => section.id === id) ?? null;
    });

    selectedThemeConfig = computed((): ThemeBlockConfig | null => {
        const section = this.selectedLayoutSection();
        if (!section || !themeBlockKindFromType(section.type)) return null;
        return readThemeBlockConfig(section.config);
    });

    previewTemplate = computed((): SmartReportTemplate | null => {
        const template =
            this.templateChoice() === 'scratch' && !this.selectedTemplate()
                ? null
                : this.selectedTemplate();
        const layout = this.layoutSections();
        const useLayout = this.step() === 'layout' || this.step() === 'generate' || layout.length > 0;
        if (!template && !useLayout) return null;
        const base = template ?? {
            name: this.reportTitle() || pipelineName(this.entities()),
            type: 'client' as const,
            country: this.countryNames()[0] || 'Colombia',
            sections: [],
            primaryColor: this.primaryColor(),
            identityColor: this.identityColor() || '#000000',
            logo: this.logoDataUrl(),
            pageSize: this.pageSize(),
            orientation: this.orientation(),
            layoutVersion: 2,
        };
        return {
            ...base,
            name: this.reportTitle() || base.name,
            primaryColor: this.primaryColor() || base.primaryColor,
            identityColor: this.identityColor() || base.identityColor || '#000000',
            pageBackgroundColor: this._themedLayout()
                ? this.themeTokens().page || this.pageBackgroundColor() || '#ffffff'
                : this.pageBackgroundColor() || '#ffffff',
            pageSize: this.pageSize(),
            orientation: this.orientation(),
            pdfEngine: this.pdfEngine(),
            security: this._securityPayload(),
            signature: this._signaturePayload(),
            logo: this.headerLogos().length ? '' : this.logoDataUrl() || base.logo,
            legend: this.legend(),
            legendPosition: this.legendPosition(),
            termsAndConditions: this.termsAndConditions(),
            termsPosition: this.termsPosition(),
            showPageNumbers: this.showPageNumbers(),
            pageNumberPosition: this.pageNumberPosition(),
            pageNumberDivider: this.pageNumberDivider(),
            watermark: this._watermarkPayload(),
            logoSettings: {
                enabled: this.headerLogos().length ? false : Boolean(this.logoDataUrl() || base.logo),
                x: this.logoX(),
                y: this.logoY(),
                width: this.logoWidth(),
                height: this.logoHeight(),
                rotation: this.logoRotation(),
                autoFitContent: true,
            },
            sheetImages: this.sheetImages(),
            customFonts: this.customFonts(),
            headerLogos: this.headerLogos(),
            layoutLayerFlags: cloneReportValue(this.layoutLayerFlags()),
            layoutOverlayZ: { ...this.layoutOverlayZ() },
            bodyTopPadding: base.bodyTopPadding ?? 0,
            sampleData: this.previewData(),
            reportTheme: this._themedLayout()
                ? toBackendReportThemePayload(this.reportTheme(), this.themeTokens(), this.scoreSettings())
                : null,
            renderMode: this.renderMode(),
            systemBranding: this.systemBranding(),
            language: this.reportLanguage(),
            scoreScale: this.scoreSettings().format,
            themeTokens: this._themedLayout() ? this.themeTokens() : undefined,
            scoreSettings: this.scoreSettings(),
            ...(this._themedLayout() ? { layoutVersion: 2 as const } : {}),
            sections: useLayout ? layout : this._sectionsForPreview(base),
        };
    });

    overlayLogoUrl = computed(() => (this.headerLogos().length ? null : this.logoDataUrl()));
    overlayLogoEnabled = computed(() => !this.headerLogos().length && Boolean(this.logoDataUrl()));

    previewRecordIndex = signal(0);
    /** Generation date shown on the sheet; saved and reused so email/PDF do not jump to "now". */
    reportGeneratedAt = signal(new Date().toISOString());
    /** Vehicle (or other) sample handed in when opening the designer from outside Smart Batch. */
    externalPreview = signal<SampleReportData | null>(null);
    /** Last non-empty consult payloads, kept across empty re-fetches until the user drops a step. */
    retainedConsult = signal<SampleReportData | null>(null);
    private _retainedTemplateId: string | null = null;

    previewRecords = computed((): SampleReportData[] => {
        const fallbackSteps = () => {
            const cfgSteps = this.configuration()?.steps ?? [];
            if (cfgSteps.length) {
                return cfgSteps
                    .filter((s) => s.enabled !== false)
                    .map((s) => {
                        const feat = typeof s.appFeature === 'object' ? s.appFeature : null;
                        return {
                            sequence: s.sequence,
                            enabled: s.enabled !== false,
                            featureCode: feat?.code,
                            appFeature: feat?.code ? { code: feat.code } : undefined,
                            name:
                                this.reportLanguage() === 'en'
                                    ? feat?.name || feat?.nameES || feat?.code
                                    : feat?.nameES || feat?.name || feat?.code,
                        };
                    });
            }
            const preset = this.selectedTemplate()?.presetSteps ?? [];
            if (preset.length) {
                return preset.map((s) => ({
                    sequence: s.sequence,
                    enabled: true,
                    featureCode: s.appFeatureCode,
                    appFeature: { code: s.appFeatureCode },
                }));
            }
            return undefined;
        };

        if (this.designSource() === 'simulated') {
            const batch = this.batch();
            const row = batch?.rows?.[0];
            const keptSample = this.selectedTemplate()?.sampleData as SampleReportData | undefined;
            return [
                this._withConsultStats({
                    batchName: this.reportTitle() || '',
                    rowIndex: 0,
                    inputData: (row?.inputData ?? {}) as Record<string, unknown>,
                    results: (row?.results ?? {}) as Record<string, unknown>,
                    errors: row?.errors,
                    steps: keptSample?.steps?.length ? keptSample.steps : fallbackSteps(),
                    scoreProfile: (keptSample as Record<string, any> | undefined)?.['scoreProfile'],
                    reportId: (keptSample as Record<string, any> | undefined)?.['reportId'],
                    generatedAt: this.reportGeneratedAt(),
                } as SampleReportData),
            ];
        }
        const batch = this.batch();
        const rows = batch?.rows ?? [];
        const steps = this._consultStatsSteps();
        const batchName = batch?.name || this.reportTitle() || '';
        const kept = mergeConsultSample(
            this.selectedTemplate()?.sampleData as SampleReportData | undefined,
            this.retainedConsult()
        ) as SampleReportData & { scoreProfile?: string; reportId?: string };
        const effectiveSteps = kept.steps?.length ? kept.steps : fallbackSteps();
        if (rows.length) {
            return rows.map((row) => {
                const live = {
                    batchName,
                    rowIndex: row.rowIndex,
                    ...buildRowDataForResolution(row, {
                        steps: this.configuration()?.steps,
                        batchName,
                        errors: row.errors,
                    }),
                    steps: effectiveSteps,
                    consultStats: buildConsultStats(row, { steps }),
                    consultedAt: row.processedAt || batch?.startedAt || batch?.createdAt,
                    generatedAt: this.reportGeneratedAt(),
                    idCheck: batch?.idCheck,
                } as SampleReportData;
                const merged = mergeConsultSample(kept, live);
                return this._withConsultStats({
                    ...merged,
                    steps: merged.steps?.length ? merged.steps : effectiveSteps,
                    batchName: String(merged.batchName || batchName),
                    generatedAt: this.reportGeneratedAt(),
                });
            });
        }
        const external = this.externalPreview();
        if (external) {
            const merged = mergeConsultSample(kept, external);
            return [
                this._withConsultStats({
                    ...merged,
                    steps: merged.steps?.length ? merged.steps : effectiveSteps,
                    consultedAt: merged.consultedAt || merged.processedAt || batch?.startedAt || batch?.createdAt,
                    generatedAt: merged.generatedAt || this.reportGeneratedAt(),
                }),
            ];
        }

        if (kept.inputData || kept.results) {
            return [
                this._withConsultStats({
                    batchName: kept.batchName || this.reportTitle() || '',
                    rowIndex: kept.rowIndex ?? 0,
                    inputData: kept.inputData ?? {},
                    results: kept.results ?? {},
                    errors: kept.errors,
                    report: kept.report,
                    steps: effectiveSteps,
                    scoreProfile: kept.scoreProfile,
                    reportId: kept.reportId,
                    consultedAt: kept.consultedAt || kept.processedAt || batch?.startedAt || batch?.createdAt,
                    generatedAt: kept.generatedAt || this.reportGeneratedAt(),
                } as SampleReportData),
            ];
        }
        return [
            this._withConsultStats({
                inputData: {},
                results: {},
                rowIndex: 0,
                consultedAt: batch?.startedAt || batch?.createdAt,
                generatedAt: this.reportGeneratedAt(),
            }),
        ];
    });

    private readonly _syncGeneratedAtFromTemplate = effect(() => {
        const saved = this.selectedTemplate()?.sampleData?.generatedAt;
        const external = this.externalPreview()?.generatedAt;
        const next = saved || external;
        if (!next) return;
        untracked(() => {
            if (this.reportGeneratedAt() !== next) this.reportGeneratedAt.set(String(next));
        });
    });

    private readonly _retainLiveConsult = effect(() => {
        const batch = this.batch();
        const row = batch?.rows?.[0];
        const external = this.externalPreview();
        untracked(() => {
            if (row) {
                this.retainedConsult.set(
                    mergeConsultSample(this.retainedConsult(), {
                        batchName: batch?.name,
                        rowIndex: row.rowIndex,
                        inputData: (row.inputData ?? {}) as Record<string, unknown>,
                        results: (row.results ?? {}) as Record<string, unknown>,
                        errors: row.errors,
                        consultedAt: row.processedAt || batch?.startedAt || batch?.createdAt,
                        generatedAt: this.reportGeneratedAt(),
                    })
                );
                return;
            }
            if (external) {
                this.retainedConsult.set(mergeConsultSample(this.retainedConsult(), external));
            }
        });
    });

    private readonly _seedRetainedFromTemplate = effect(() => {
        const template = this.selectedTemplate();
        const id = template?._id ?? null;
        untracked(() => {
            if (!id || id === this._retainedTemplateId) return;
            const previousId = this._retainedTemplateId;
            this._retainedTemplateId = id;
            const sample = template.sampleData;
            if (previousId && previousId !== id) {
                this.retainedConsult.set(sample ? cloneReportValue(sample) : null);
                return;
            }
            this.retainedConsult.set(mergeConsultSample(sample, this.retainedConsult()));
        });
    });

    previewData = computed((): SampleReportData => {
        const all = this.previewRecords();
        const idx = Math.min(Math.max(0, this.previewRecordIndex()), Math.max(0, all.length - 1));
        const base = all[idx] ?? { inputData: {}, results: {}, rowIndex: 0 };
        const language = this._activeReportLang();
        return ensureVerificationSample(base, this.scoreSettings(), language);
    });

    sampleHasTables = computed(() => previewHasObjectList(this.previewData()));

    printPreviewData = computed((): SampleReportData => {
        const data = this.previewData();
        const size = this.sampleProbeSize();
        return size ? previewWithListSize(data, size) : data;
    });

    goToPreviewRecord(index: number): void {
        const max = this.previewRecords().length - 1;
        this.previewRecordIndex.set(Math.min(Math.max(0, index), Math.max(0, max)));
    }

    private _resultRow = computed(() => {
        const rows = this.batch()?.rows ?? [];
        return rows.find((item) => item.rowIndex === this.previewData().rowIndex) ?? rows[0];
    });
    resultRowIndex = computed(() => this._resultRow()?.rowIndex ?? 0);
    failedSources = computed(() =>
        this.designSource() === 'simulated' ? [] : failedSourcesOf(this._resultRow(), this.resultCards())
    );

    resultCards = computed((): GuideResultCard[] => {
        const config = this.configuration();
        const row = this._resultRow();
        if (!config || !row) return [];
        const results =
            this.designSource() === 'simulated'
                ? ((row.results ?? {}) as Record<string | number, unknown>)
                : mergeConsultResults(
                      this.retainedConsult()?.results as Record<string | number, unknown> | undefined,
                      (row.results ?? {}) as Record<string | number, unknown>
                  );
        const skipped = getBatchSkippedStepsFromInput(row.inputData as Record<string, unknown>);
        return [...(config.steps ?? [])]
            .filter((step) => step.enabled !== false)
            .sort((a, b) => a.sequence - b.sequence)
            .map((step) => {
                const feature = step.appFeature as AppFeature | string;
                const selected =
                    typeof feature === 'string'
                        ? this.selectedFeatures().find((item) => item._id === feature)
                        : null;
                const code =
                    typeof feature === 'object' ? feature.code : selected?.code;
                const name =
                    typeof feature === 'object'
                        ? this.featureDisplayName(feature)
                        : selected
                          ? this.featureDisplayName(selected)
                          : `Paso ${step.sequence}`;
                const payload = results[step.sequence] ?? results[String(step.sequence)];
                const error = row.errors?.find((item) => Number(item.step) === Number(step.sequence));
                const skip = skipped.find((item) => Number(item.sequence) === Number(step.sequence));
                const hasData = !isEmptyConsultPayload(payload);
                const fields = hasData
                    ? buildGuideResultFields(
                          { featureCode: code },
                          payload,
                          this._transloco.getActiveLang(),
                          12
                      )
                    : [];
                let status: 'ok' | 'failed' | 'skipped' | 'empty' = 'empty';
                if (skip) status = 'skipped';
                else if (error) status = 'failed';
                else if (hasData) status = 'ok';
                const simulated = this.simulatedBindings().find((item) => item.sequence === step.sequence);
                if (this.designSource() === 'simulated' && simulated && simulated.availability !== 'data') {
                    status = 'empty';
                }
                return {
                    sequence: step.sequence,
                    label: name,
                    code,
                    hasData,
                    error: error?.message ?? null,
                    skipMessage: skip
                        ? `${skip.value} (${skip.field})`
                        : null,
                    status,
                    fields,
                };
            });
    });

    consultFlow = computed((): ConsultFlowItem[] => {
        const plan = this._consultPlan();
        const row = (this.batch()?.rows ?? [])[0];
        const results = (row?.results ?? {}) as Record<string, unknown>;
        const errors = row?.errors ?? [];
        const skipped = row ? getBatchSkippedStepsFromInput(row.inputData as Record<string, unknown>) : [];
        const live = this.consultLive();
        const active = this.consultActiveSequence();
        const started = Boolean(row) || active != null;

        const items: ConsultFlowItem[] = plan.map((item) => {
            const payload = results[item.sequence] ?? results[String(item.sequence)];
            const error = errors.find((entry) => Number(entry.step) === item.sequence);
            const skip = skipped.find((entry) => Number(entry.sequence) === item.sequence);
            const local = live[item.sequence];
            let phase: ConsultFlowPhase = 'waiting';
            let message: string | null = null;
            if (skip) {
                phase = 'skipped';
                message = `${skip.value} (${skip.field})`;
            } else if (error) {
                phase = 'failed';
                message = error.message;
            } else if (local && !local.ok) {
                phase = 'failed';
                message = local.error;
            } else if (payload != null || local?.ok) {
                phase = 'ok';
            } else if (active === item.sequence) {
                phase = 'running';
            }
            return { ...item, phase, error: message };
        });

        if (started && this.consultGate() === 'running' && this.isWorking() && !items.some((item) => item.phase === 'running')) {
            const waiting = items.find((item) => item.phase === 'waiting');
            if (waiting) waiting.phase = 'running';
        }
        const runningAt = items.findIndex((item) => item.phase === 'running');
        const upcoming =
            runningAt >= 0
                ? items.slice(runningAt + 1).find((item) => item.phase === 'waiting')
                : items.find((item) => item.phase === 'waiting');
        if (upcoming) upcoming.phase = runningAt >= 0 || !started ? 'next' : upcoming.phase;
        return items;
    });

    consultProgress = computed(() => {
        const items = this.consultFlow();
        const done = items.filter((item) => item.phase === 'ok' || item.phase === 'failed' || item.phase === 'skipped').length;
        const total = items.length;
        return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
    });

    /** What this run will charge, one line per endpoint, before any lookup starts. */
    /** A list is checked when it starts, once its number of records is known. */
    consultShortage = computed(() =>
        this.mode() === 'batch' ? null : requestShortage(this._account.access(), this.consultCost().items.length)
    );
    consultCost = computed(() => {
        this._activeLang();
        const ordered = flattenFlowGraph(this.flowGraph());
        const features = (ordered.length ? ordered : this.selectedFeatures()).map((feature) => this._featureWithPrice(feature));
        const items = features.map((feature, index) => ({
            sequence: index + 1,
            label: this.featureDisplayName(feature),
            code: feature.code,
            credits: this._featureCredits(feature),
        }));
        const priced = items.filter((item) => item.credits != null);
        const total = priced.reduce((sum, item) => sum + (item.credits ?? 0), 0);
        return {
            items,
            total: Number(total.toFixed(5)),
            complete: items.length > 0 && priced.length === items.length,
        };
    });

    consultPhaseKey(phase: ConsultFlowPhase): string {
        switch (phase) {
            case 'running':
                return 'visitaGuide.consultNow';
            case 'next':
                return 'visitaGuide.consultNext';
            case 'ok':
                return 'visitaGuide.consultDone';
            case 'failed':
                return 'visitaGuide.consultStatusFailed';
            case 'skipped':
                return 'visitaGuide.consultSkipped';
            default:
                return 'visitaGuide.consultWaiting';
        }
    }

    consultDotClass(phase: ConsultFlowPhase): string {
        switch (phase) {
            case 'running':
                return 'bg-sky-600 text-white shadow-[0_0_0_4px_rgba(2,132,199,0.18)]';
            case 'next':
                return 'border border-sky-400 bg-white text-sky-700';
            case 'ok':
                return 'bg-emerald-500 text-white';
            case 'failed':
                return 'bg-red-500 text-white';
            case 'skipped':
                return 'bg-indigo-500 text-white';
            default:
                return 'border border-stone-200 bg-stone-50 text-stone-400';
        }
    }

    consultCardClass(phase: ConsultFlowPhase): string {
        switch (phase) {
            case 'running':
                return 'border-sky-300 bg-sky-50 dark:border-sky-800 dark:bg-sky-950/40';
            case 'next':
                return 'border-sky-200 bg-white dark:border-sky-900 dark:bg-gray-900';
            case 'ok':
                return 'border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30';
            case 'failed':
                return 'border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30';
            case 'skipped':
                return 'border-indigo-200 bg-indigo-50 dark:border-indigo-900 dark:bg-indigo-950/30';
            default:
                return 'border-stone-200 bg-white dark:border-gray-800 dark:bg-gray-900/50';
        }
    }

    private _consultPlan(): { sequence: number; label: string; code?: string }[] {
        const steps = [...(this.configuration()?.steps ?? [])]
            .filter((step) => step.enabled !== false)
            .sort((a, b) => a.sequence - b.sequence);
        if (steps.length) {
            return steps.map((step) => {
                const feature = step.appFeature as AppFeature | string;
                const selected =
                    typeof feature === 'string'
                        ? this.selectedFeatures().find((item) => item._id === feature)
                        : null;
                const code = typeof feature === 'object' ? feature.code : selected?.code;
                const label =
                    typeof feature === 'object'
                        ? this.featureDisplayName(feature)
                        : selected
                          ? this.featureDisplayName(selected)
                          : `Paso ${step.sequence}`;
                return { sequence: step.sequence, label, code };
            });
        }
        const ordered = flattenFlowGraph(this.flowGraph());
        const features = ordered.length ? ordered : this.selectedFeatures();
        return features.map((feature, index) => ({
            sequence: index + 1,
            label: this.featureDisplayName(feature),
            code: feature.code,
        }));
    }

    layoutSourceCards = computed((): GuideResultCard[] => {
        const fromResults = this.resultCards();
        if (fromResults.length) return fromResults;

        const steps = [...(this.configuration()?.steps ?? [])]
            .filter((step) => step.enabled !== false)
            .sort((a, b) => a.sequence - b.sequence);
        if (steps.length) {
            return steps.map((step) => {
                const feature = step.appFeature as AppFeature | string;
                const selected =
                    typeof feature === 'string'
                        ? this.selectedFeatures().find((item) => item._id === feature)
                        : null;
                const name =
                    typeof feature === 'object'
                        ? this.featureDisplayName(feature)
                        : selected
                          ? this.featureDisplayName(selected)
                          : `Paso ${step.sequence}`;
                const code = typeof feature === 'object' ? feature.code : selected?.code;
                return {
                    sequence: step.sequence,
                    label: name,
                    code,
                    hasData: false,
                    error: null,
                    skipMessage: null,
                    status: 'empty' as const,
                    fields: [],
                };
            });
        }

        return this.selectedFeatures().map((feature, index) => ({
            sequence: index + 1,
            label: this.featureDisplayName(feature),
            code: feature.code,
            hasData: false,
            error: null,
            skipMessage: null,
            status: 'empty' as const,
            fields: [],
        }));
    });

    resultSummary = computed(() => {
        const cards = this.resultCards();
        return {
            total: cards.length,
            ok: cards.filter((card) => card.status === 'ok').length,
            failed: cards.filter((card) => card.status === 'failed').length,
            skipped: cards.filter((card) => card.status === 'skipped').length,
            empty: cards.filter((card) => card.status === 'empty').length,
        };
    });

    ngOnInit(): void {
        this._authGate.runWithAuthOrDialog({
            onAuthenticated: () => {
                this._alive = true;
                this._state.applyDeductions();
                this.ensureFeaturesLoaded();
                this._reports.getTemplates().subscribe();
                this._reports
                    .getScoreProfiles()
                    .pipe(take(1))
                    .subscribe((profiles) => {
                        this.scoreProfiles.set(profiles);
                        const current = this.scoreSettings();
                        const profile = resolveScoreProfileId(current.profile, profiles);
                        if (profile !== current.profile) {
                            this._state.scoreSettings.set({ ...current, profile });
                        }
                    });
                this._resumeFromUrl();
            },
            panelClass: 'auth-required-dialog',
        });
    }

    constructor() {
        this._applyStepFromUrl();
        effect(() => {
            const onLayout = this.step() === 'layout';
            untracked(() => document.body.classList.toggle(REPORT_DESIGN_BODY_CLASS, onLayout));
        });

        // The template designer is too cramped on small screens: keep a fixed notice over it
        // until the window is large enough (or the user leaves).
        effect(() => {
            const onLayout = this.step() === 'layout';
            untracked(() => this._desktopHint.sync(onLayout, () => this._leaveDesignerOnSmallScreen()));
        });
    }

    /** Paint the screen the URL names before auth finishes, so a reload cannot show a leftover step. */
    private _applyStepFromUrl(): void {
        const path = this._router.url.split('?')[0].replace(/\/$/, '');
        const onGuide =
            path === '/smart-batch' ||
            path.startsWith('/smart-batch/guide/') ||
            path === '/smart-reports' ||
            path === '/smart-reports/builder' ||
            path.startsWith('/smart-reports/builder/');
        if (!onGuide) return;

        const pathStep = this._route.snapshot.paramMap.get('step');
        const queryStep =
            this._route.snapshot.queryParamMap.get('step') ?? this._route.snapshot.queryParamMap.get('resume');
        const raw = pathStep || queryStep;
        const mapped = raw === 'preview' || raw === 'customize' || raw === 'include' ? 'layout' : raw;
        if (isGuideStep(mapped)) {
            if (mapped !== 'layout' && mapped !== 'generate') this._state.editingSavedLayout.set(false);
            this._state.step.set(mapped);
            return;
        }
        this._state.editingSavedLayout.set(false);
        this._state.step.set('intent');
    }

    /** "Go back" from the small-screen notice: leave the designer instead of stepping inside it. */
    private _leaveDesignerOnSmallScreen(): void {
        const target = this._router.url.startsWith('/smart-reports') ? '/smart-reports/templates' : '/smart-batch/workspace';
        void this.canLeaveGuide(target).then((allowed) => {
            if (!allowed) return;
            this._state.editingSavedLayout.set(false);
            if (target === '/smart-reports/templates') {
                void this._router.navigate(['/smart-reports', 'templates']);
                return;
            }
            void this._router.navigate(['/smart-batch', 'workspace'], { queryParams: { tab: 'templates' } });
        });
    }

    ngOnDestroy(): void {
        this._desktopHint.release();
        this._alive = false;
        document.body.classList.remove(REPORT_DESIGN_BODY_CLASS);
        if (this._endpointHoverHide) clearTimeout(this._endpointHoverHide);
        if (this._endpointHoverShow) clearTimeout(this._endpointHoverShow);
        if (this._layoutHistoryTimer) clearTimeout(this._layoutHistoryTimer);
        if (this._layoutFocusTimer) clearTimeout(this._layoutFocusTimer);
        if (this._contextMoreCloseTimer) clearTimeout(this._contextMoreCloseTimer);
        this._documentViewportAbort?.abort();
        this._disconnectConsultScrollObserver();
        this._stopConsultHoldListening();
        this._stopFormatBarLoop();
        this._stopPoll();
        this._browserRunner.stop();
        this._syncLayoutEditorPortal(false);
        const deleteDialog = this._deleteTemplateDialog?.nativeElement;
        if (deleteDialog?.open) {
            deleteDialog.returnValue = '';
            deleteDialog.close();
        }
    }

    selectIntent(intent: GuideIntent): void {
        if (intent === 'blank') {
            this.startBlankTemplate();
            return;
        }
        if (intent === 'template') {
            this._state.intent.set('template');
            this._state.wantsReport.set(true);
            this._state.applyDeductions();
            this.goNext();
            return;
        }
        if (intent === 'other') {
            this._clearStepTrail();
            this._state.resetAll();
            const target = this._router.url.startsWith('/smart-reports')
                ? ['/smart-reports', 'batch']
                : ['/smart-batch', 'workspace'];
            void this._router.navigate(target);
            return;
        }
        this._state.intent.set(intent);
        this._state.wantsReport.set(intent === 'report');
        this._state.applyDeductions();
        this.goNext();
    }

    /** The start page has everything the run needs, so the steps in between are skipped. */
    runFromStart(order: ReportOrder): void {
        this._takeOrder(order);
        this._start.order.set(order);
        this.step.set('consult');
    }

    chooseSourcesFromStart(order: ReportOrder): void {
        this._takeOrder(order);
        // One or many records is asked after the sources, as always.
        this._state.mode.set(null);
        this.step.set('endpoints');
    }

    private _takeOrder(order: ReportOrder): void {
        this._clearStepTrail();
        this._stopPoll();
        this._state.resetAll();
        const intents: Record<GuideEntity, GuideIntent> = { citizen: 'person', vehicle: 'vehicle', company: 'company' };
        this._state.intent.set(intents[order.entity]);
        this._state.entities.set([order.entity]);
        this._state.countryIsos.set([order.iso]);
        this._state.mode.set(order.mode);
        this._state.executor.set(order.mode === 'batch' ? 'queue' : 'browser');
        this._state.reportTitle.set(order.lookupName);
        this._state.inputValues.set(order.values);
        this._state.selectedFeatures.set(order.features);
        if (order.graph) this._state.flowGraph.set(order.graph);
        this._start.handedOver.set(true);
    }

    /** Each step of the guide is a new page: this one goes on with what the start page asked for. */
    private _continueFromStart(): void {
        if (!this._start.handedOver()) return;
        const order = this._start.order();
        this._start.handedOver.set(false);
        this._start.order.set(null);
        this._stepTrail = ['intent'];
        if (!order || this.step() !== 'consult') return;
        this._order = order;
        this._pendingFeatureIds = [];
        this._state.configId.set(order.configId);
        void this.runConsult();
        void this.confirmAndRunConsult();
    }

    private async _finishOrder(order: ReportOrder, batch: SmartBatch): Promise<void> {
        this._order = null;
        const configId = this._state.configId();
        const batchId = batch._id;
        const stopped = this._whyItStopped(order, batch);
        if (stopped) {
            this.isWorking.set(false);
            // Back on the form, the warning about the limit says it with the numbers.
            const short =
                stopped === 'limit' && (await this._account.checkRequestsLeft(this.consultCost().items.length));
            this._state.consultError.set(
                short ? null : this._transloco.translate(`reportsStart.stopped.${stopped}`)
            );
            await this.goBack();
            return;
        }
        if (!configId || !batchId) {
            this.step.set('results');
            return;
        }
        const [templateId] = await Promise.all([
            this._designFor(order, configId),
            this._nameRunAfterSubject(order, batch, batchId),
        ]);
        if (!this._alive || this.step() !== 'consult') return;
        this.isWorking.set(false);
        const row = batch.rows?.[0];
        // With a source missing, the results come first: they can be asked again there.
        if (batch.status === 'failed' || row?.status !== 'completed' || row.errors?.length) {
            this.step.set('results');
            return;
        }
        this._start.clearValues(order.entity);
        const section = this._router.url.startsWith('/smart-reports') ? '/smart-reports' : '/smart-batch';
        void this._router.navigate([section, configId, 'batch', batchId, 'report'], {
            queryParams: templateId ? { templateId } : {},
            replaceUrl: true,
        });
    }

    /** The first source gave nothing, so nothing else was asked: back to the form, which keeps what was typed. */
    private _whyItStopped(order: ReportOrder, batch: SmartBatch): string | null {
        const config = this.configuration();
        const first = prepareStepsForRun(config?.steps ?? [], config).find((step) => step.primary);
        const error = first && batch.rows?.[0]?.errors?.find((item) => Number(item.step) === first.sequence);
        return error ? stopReason(order.entity, error) : null;
    }

    /** Every kind of report has one plain design in the account, made the first time. The report opens without it too. */
    private async _designFor(order: ReportOrder, configId: string): Promise<string | null> {
        try {
            const own = this.templates().length
                ? this.templates()
                : await firstValueFrom(this._reports.getTemplates());
            const design =
                plainDesign(own, order.designName, order.entity, order.language) ??
                (await firstValueFrom(
                    this._reports.createTemplate({
                        name: order.designName,
                        type: 'client',
                        category: order.entity,
                        renderMode: 'system_dossier',
                        language: order.language,
                        sections: [],
                    })
                ));
            if (!design?._id) return null;
            await firstValueFrom(this._batch.updateConfiguration(configId, { preferredReportTemplate: design._id }));
            return design._id;
        } catch {
            return null;
        }
    }

    /** "Andrea Ruiz" says more in the list than the document number the run started with. */
    private async _nameRunAfterSubject(order: ReportOrder, batch: SmartBatch, batchId: string): Promise<void> {
        const name = nameFromResults(order.entity, batch.rows?.[0]?.results);
        if (!name) return;
        try {
            await firstValueFrom(this._batch.updateSmartBatch(batchId, { name: renameSubject(order.runName, name) }));
        } catch {
            // It keeps the document number.
        }
    }

    toggleEntity(entity: GuideEntity): void {
        if (this._state.addingConsult()) {
            const current = this.entities();
            this._state.entities.set(
                current.includes(entity) ? current.filter((item) => item !== entity) : [...current, entity]
            );
            return;
        }
        if (!this.allowsMultiEntity()) {
            this._state.entities.set([entity]);
            this._state.selectedFeatures.set([]);
            this._state.requiredParamFilters.set([]);
            this._state.applyDeductions();
            this.goNext();
            return;
        }
        this._state.toggleEntity(entity);
    }

    isEntitySelected(entity: GuideEntity): boolean {
        return this.entities().includes(entity);
    }

    confirmEntities(): void {
        if (!this.entities().length) {
            this._snack.open(this._transloco.translate('visitaGuide.pickEntity'), undefined, {
                duration: 2500,
            });
            return;
        }
        this._state.applyDeductions();
        this.goNext();
    }

    isCountrySelected(iso: string): boolean {
        return this.countryIsos().includes(iso);
    }

    toggleCountry(iso: string): void {
        const current = this.countryIsos();
        const next = current.includes(iso) ? current.filter((item) => item !== iso) : [...current, iso];
        if (next.join(',') !== current.join(',') && !this._state.addingConsult()) {
            this._state.selectedFeatures.set([]);
            this._state.requiredParamFilters.set([]);
            this._state.endpointSearchQuery.set('');
        }
        this._state.countryIsos.set(next);
    }

    selectAllVisibleCountries(): void {
        const next = this.countryTiles().map((country) => country.iso);
        this._state.countryIsos.set(next);
        if (!this._state.addingConsult()) {
            this._state.selectedFeatures.set([]);
            this._state.requiredParamFilters.set([]);
            this._state.endpointSearchQuery.set('');
        }
    }

    clearCountrySelection(): void {
        this._state.countryIsos.set([]);
        if (!this._state.addingConsult()) {
            this._state.selectedFeatures.set([]);
            this._state.requiredParamFilters.set([]);
        }
    }

    confirmCountries(): void {
        if (!this.countryIsos().length) {
            this._snack.open(this._transloco.translate('visitaGuide.pickCountry'), undefined, {
                duration: 2500,
            });
            return;
        }
        this.countrySearchQuery.set('');
        if (this._returnToCountryOrigin()) return;
        this.goNext();
    }

    openCountryStep(): void {
        const from = this.step();
        if (from === 'country') return;
        this._countryReturn = from;
        this.countrySearchQuery.set('');
        this._goTo('country', from);
    }

    onCountrySearchKeydown(event: KeyboardEvent): void {
        if (event.key !== 'Enter') return;
        const first = this.countryTiles()[0];
        if (!first) return;
        event.preventDefault();
        this.toggleCountry(first.iso);
    }

    lookupKey(): string {
        const entity = this.entities()[0];
        if (entity === 'vehicle') return 'visitaGuide.lookupVehicle';
        if (entity === 'company') return 'visitaGuide.lookupCompany';
        return 'visitaGuide.lookupPerson';
    }

    countryTileClass(iso: string, count: number | null): string {
        if (this.isCountrySelected(iso)) {
            return 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400 dark:border-emerald-400 dark:bg-emerald-950 dark:ring-emerald-500';
        }
        if (count === 0) {
            return 'border-stone-200 bg-white opacity-60 hover:border-stone-400 hover:opacity-100 dark:border-gray-800 dark:bg-gray-900/70';
        }
        return 'border-stone-200 bg-white hover:border-stone-950 dark:border-gray-800 dark:bg-gray-900/70 dark:hover:border-white';
    }

    selectMode(mode: GuideMode): void {
        this._state.mode.set(mode);
        this.goNext();
    }

    selectGuideExecutor(executor: 'queue' | 'browser'): void {
        const next = executor === 'browser' ? 'browser' : 'queue';
        if (this.executor() === next || (this.onlyThisTab() && next === 'queue')) return;
        this._state.executor.set(next);
        const graph = this._state.flowGraph();
        const configId = this._state.configId();
        if (endpointNodes(graph).length) {
            writeFlowDraft({
                graph,
                inputValues: this._state.inputValues(),
                configId,
                executor: next,
            });
        }
        if (!configId) return;
        this._state.configuration.update((config) => (config ? { ...config, executor: next } : config));
        this._batch.updateConfiguration(configId, { executor: next }).subscribe({
            next: (res) => {
                const saved = res?.data?.executor;
                if (saved !== 'queue' && saved !== 'browser') return;
                this._state.configuration.update((config) =>
                    config ? { ...config, ...res.data, executor: saved } : config
                );
            },
            error: () => {
                /* The choice stays on the flow and is sent again with the next save. */
            },
        });
    }

    goNext(): void {
        if (this.isRetryingAnyResult() && (this.step() === 'results' || this.step() === 'include')) {
            return;
        }
        this._state.applyDeductions();
        const from = this.step();
        const steps = this.visibleSteps();
        const current = steps.indexOf(from);
        if (current < 0) {
            this._returnToCountryOrigin();
            return;
        }
        const next = steps[current + 1];
        if (!next) return;

        if (this.step() === 'input' && !this._hasRequiredInputs()) {
            this._snack.open(this._transloco.translate('visitaGuide.inputRequired'), undefined, {
                duration: 2500,
            });
            return;
        }

        if (next === 'country' || next === 'endpoints') void this.ensureFeaturesLoaded();

        if (this.step() === 'endpoints' && !this.selectedFeatures().length) {
            this._snack.open(this._transloco.translate('visitaGuide.pickEndpoints'), undefined, {
                duration: 2500,
            });
            return;
        }

        if (this.step() === 'endpoints') {
            void this._continueAfterEndpoints(next);
            return;
        }

        if (next === 'consult') {
            this._goTo('consult', from);
            void this.runConsult();
            return;
        }

        if (this.step() === 'results' && (this.intent() === 'report' || this.intent() === 'template')) {
            this.continueToReport();
            return;
        }

        if (this.step() === 'results' && !this.wantsReport()) {
            this._state.wantsReport.set(true);
            this._state.applyDeductions();
            this._refreshTemplates();
            this._goTo('template', from);
            return;
        }

        if (this.step() === 'template' && !this.templateChoice()) {
            this._snack.open(this._transloco.translate('visitaGuide.pickTemplate'), undefined, {
                duration: 2500,
            });
            return;
        }

        if (this.step() === 'template' && this.mode() === 'batch') {
            void this._finishBatchTemplatePick();
            return;
        }

        if (next === 'template') this._refreshTemplates();
        if (next === 'layout') this.enterLayout();
        if (next === 'include') this.ensureIncludeItems();
        this._goTo(next, from);
        if (next === 'layout') this.reportStudioStep.set('prepare');
        if (next === 'generate') this.reportStudioStep.set('preview');
    }

    goToReportStudioStep(step: 'prepare' | 'preview' | 'deliver'): void {
        this.reportStudioStep.set(step);
        if (step === 'prepare') {
            this.enterLayout();
            this.step.set('layout');
            return;
        }
        this.step.set('generate');
        if (step === 'deliver') this._loadReportDeliveries();
    }

    private _loadReportDeliveries(): void {
        const id = this.reportStudioTemplateId();
        if (!id) {
            this.deliveries.set([]);
            return;
        }
        this.isLoadingDeliveries.set(true);
        this._reports
            .getReportsByTemplate(id)
            .pipe(
                catchError(() => of([] as SmartReport[])),
                takeUntilDestroyed(this._destroyRef)
            )
            .subscribe((reports) => {
                this.deliveries.set(reports);
                this.isLoadingDeliveries.set(false);
            });
        this._reports
            .getTemplate(id)
            .pipe(catchError(() => of(null)), takeUntilDestroyed(this._destroyRef))
            .subscribe((template) => {
                if (!template?._id) return;
                this.selectedTemplate.update((current) =>
                    current && current._id === template._id
                        ? { ...current, emailHistory: template.emailHistory ?? [] }
                        : current
                );
            });
    }

    private _prependTemplateDelivery(delivery: {
        sentAt: Date | string;
        recipients: string[];
        subject?: string;
        status: 'sent' | 'failed' | 'delivered' | 'opened' | 'bounced';
        messageId?: string;
        errorMessage?: string;
    }): void {
        this.selectedTemplate.update((current) => {
            if (!current) return current;
            const next = [delivery, ...(current.emailHistory ?? [])].slice(0, 200);
            return { ...current, emailHistory: next, lastEmailedAt: String(delivery.sentAt) };
        });
    }

    deliveryStatusClasses(status: string): string {
        const palette: Record<string, string> = {
            sent: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
            delivered: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
            generated: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300',
            generating: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
            pending: 'bg-stone-100 text-stone-600 dark:bg-gray-800 dark:text-stone-300',
            failed: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300',
            bounced: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300',
        };
        return palette[status] || palette.pending;
    }

    sendReportSample(): void {
        if (!this.reportStudioTemplateId()) {
            this._snack.open(this._transloco.translate('smartReport.saveTemplateFirst'), undefined, {
                duration: 3500,
            });
            return;
        }
        const lang = this.reportLanguage() === 'en' ? 'en' : 'es';
        const defaultSubject = `Sample Report: ${this.reportTitle() || 'Template Preview'}`;
        const dialogRef = this._dialog.open(SendSampleModalComponent, {
            panelClass: 'send-sample-dialog',
            maxWidth: '560px',
            width: '95vw',
            disableClose: false,
            autoFocus: true,
            data: { defaultSubject, isSample: true },
        });
        dialogRef.afterClosed().subscribe((result) => {
            if (!result?.recipients?.length) return;
            const performSend = () => {
                this.isSendingSample.set(true);
                const id = this.reportStudioTemplateId();
                if (!id) {
                    this.isSendingSample.set(false);
                    return;
                }
                void (async () => {
                    const saved = await this._persistWorkingTemplate();
                    const templateId = saved?._id || id;
                    if (!templateId) {
                        this.isSendingSample.set(false);
                        return;
                    }
                    const printHtml =
                        this._themedLayout() || this.renderMode() === 'system_dossier'
                            ? undefined
                            : await this._printHtmlForCurrentRecord();
                    this._reports
                        .sendTemplateSample(templateId, {
                            recipients: result.recipients,
                            subject: result.subject,
                            language: lang,
                            sampleData: this.previewData(),
                            ...(printHtml ? { printHtml } : {}),
                            ...this._verificationRequest(),
                        })
                    .subscribe({
                        next: (res) => {
                            this._snack.open(
                                this._transloco.translate(
                                    res.success
                                        ? 'smartReport.samplePdfSentSuccess'
                                        : 'smartReport.failedToSendSamplePdf'
                                ),
                                undefined,
                                { duration: 3500 }
                            );
                            this.isSendingSample.set(false);
                            if (res.delivery) this._prependTemplateDelivery(res.delivery);
                            this._loadReportDeliveries();
                        },
                        error: () => {
                            this._snack.open(
                                this._transloco.translate('smartReport.failedToSendSamplePdf'),
                                undefined,
                                { duration: 4000 }
                            );
                            this.isSendingSample.set(false);
                        },
                    });
                })();
            };
            if (this.reportStudioTemplateId()) {
                performSend();
                return;
            }
            void this.saveLayoutTemplate().then((saved) => {
                if (saved) performSend();
            });
        });
    }

    private _pushTrail(from: GuideStepId): void {
        if (!from || this._stepTrail[this._stepTrail.length - 1] === from) return;
        this._stepTrail.push(from);
        if (this._stepTrail.length > 40) this._stepTrail.shift();
    }

    private _goTo(target: GuideStepId, from: GuideStepId = this.step()): void {
        if (target === from) return;
        this._pushTrail(from);
        this.step.set(target);
    }

    private _clearStepTrail(): void {
        this._stepTrail = [];
        this._countryReturn = null;
    }

    /** Drop the detour that started by leaving `step`, including that screen. */
    private _dropTrailFrom(step: GuideStepId): void {
        const index = this._stepTrail.lastIndexOf(step);
        if (index >= 0) this._stepTrail.splice(index);
    }

    /** País was opened from another screen: continue and back both return there. */
    private _returnToCountryOrigin(): boolean {
        const back = this._countryReturn;
        if (!back || back === 'country') return false;
        this._countryReturn = null;
        if (this._stepTrail[this._stepTrail.length - 1] === back) this._stepTrail.pop();
        this.step.set(back);
        return true;
    }

    private _landFromTrail(target: GuideStepId): GuideStepId {
        return target === 'consult' ? (this.mode() === 'batch' ? 'mode' : 'input') : target;
    }

    async goBack(): Promise<void> {
        if (!this.canGoBack()) return;
        if (this.step() === 'consult') {
            if (this._leavingConsult) return;
            this._leavingConsult = true;
            try {
                await this._abandonConsult();
            } finally {
                this._leavingConsult = false;
            }
        }
        if (
            this.step() === 'generate' &&
            this.reportStudioStep() === 'preview' &&
            this._reportBackToTemplate
        ) {
            this._reportBackToTemplate = false;
            if (!(await this.canLeaveGuide(guideStepPath('template')))) return;
            while (this._stepTrail.length && this._stepTrail[this._stepTrail.length - 1] !== 'template') {
                this._stepTrail.pop();
            }
            if (this._stepTrail[this._stepTrail.length - 1] === 'template') this._stepTrail.pop();
            this.step.set('template');
            return;
        }
        if (this.isReportStudio() && this.reportStudioStep() !== 'prepare') {
            const studio = this.reportStudioStep() === 'deliver' ? 'preview' : 'prepare';
            this.goToReportStudioStep(studio);
            if (studio === 'prepare' && this._stepTrail[this._stepTrail.length - 1] === 'layout') {
                this._stepTrail.pop();
            }
            return;
        }

        while (this._stepTrail[this._stepTrail.length - 1] === this.step()) this._stepTrail.pop();
        const remembered = this._stepTrail.pop();
        if (remembered) {
            if (this.step() === 'country') this._countryReturn = null;
            if (this.step() === 'input' && remembered !== 'endpoints') this.consultThenReturnToLayout.set(false);
            if (this._state.addingConsult() && (remembered === 'layout' || remembered === 'generate')) {
                this._cancelConsultFlow();
                return;
            }
            const landing = this._landFromTrail(remembered);
            if (this.step() === 'layout' || this.step() === 'generate') {
                if (!(await this.canLeaveGuide(guideStepPath(landing)))) {
                    this._stepTrail.push(remembered);
                    return;
                }
            }
            this.step.set(landing);
            return;
        }

        if (this._state.addingConsult() && this.step() === 'country') {
            this._cancelConsultFlow();
            return;
        }
        if (this.consultThenReturnToLayout() && this.step() === 'input') {
            this.consultThenReturnToLayout.set(false);
            this.enterLayout();
            this.step.set('layout');
            return;
        }
        if (
            (this._state.editingSavedLayout() || this.designSource() === 'simulated') &&
            !this._state.addingConsult() &&
            this.step() === 'layout'
        ) {
            const configId = this._state.configId();
            const batchId = this._state.batchId();
            const nextUrl =
                configId && batchId
                    ? `/smart-batch/${configId}/batch/${batchId}/report`
                    : '/smart-batch/workspace';
            if (!(await this.canLeaveGuide(nextUrl))) return;
            this._state.editingSavedLayout.set(false);
            if (configId && batchId) {
                void this._router.navigate(['/smart-batch', configId, 'batch', batchId, 'report']);
                return;
            }
            const leaveTarget = this._router.url.startsWith('/smart-reports')
                ? ['/smart-reports', 'templates']
                : ['/smart-batch', 'workspace'];
            if (leaveTarget[0] === '/smart-reports') {
                void this._router.navigate(leaveTarget);
                return;
            }
            void this._router.navigate(leaveTarget, {
                queryParams: { tab: 'templates' },
            });
            return;
        }
        const steps = this.visibleSteps();
        const current = steps.indexOf(this.step());
        if (current <= 0) return;
        const previous = steps[current - 1];
        const nextStep = previous === 'consult' ? (this.mode() === 'batch' ? 'mode' : 'input') : previous;
        if (!nextStep || nextStep === this.step()) return;
        if (this.step() === 'layout' || this.step() === 'generate') {
            if (!(await this.canLeaveGuide(guideStepPath(nextStep)))) return;
        }
        this.step.set(nextStep);
    }

    startOver(): void {
        void this.canLeaveGuide('/smart-batch').then((allowed) => {
            if (allowed) void this._startOver();
        });
    }

    private async _startOver(): Promise<void> {
        this._clearStepTrail();
        this._stopPoll();
        this._browserRunner.stop();
        this._pendingFeatureIds = [];
        this._pendingVisitaFlow = null;
        this._state.resetAll();
        clearScratchDraft();
        clearFlowDraft();
        void this._router.navigate(['/smart-batch'], { queryParams: {}, replaceUrl: true });
    }

    continueToReport(): void {
        if (this.isRetryingAnyResult()) return;
        const from = this.step();
        this._state.wantsReport.set(true);
        this._state.applyDeductions();
        if (this.intent() === 'report' || this.intent() === 'template') {
            this._pushTrail(from);
            this._openConsultedEndpointsInDesigner();
            return;
        }
        this._refreshTemplates();
        this._goTo('template', from);
    }

    /** A new report design opens with the template title and the first consulta already on the sheet. */
    private _openConsultedEndpointsInDesigner(): void {
        this._state.templateChoice.set('scratch');
        this._state.selectedTemplate.set(null);
        this._resetLayoutBranding();
        this.ensureIncludeItems();
        this.layoutSections.set([]);
        this._seedOpeningSheet();
        this._preferCompactFormatBar();
        writeScratchDraft(this._layoutDesignSnapshot());
        this.enterLayout();
        this._markLayoutClean();
        this.step.set('layout');
    }

    private async _finishEndpointsAndReturnToLayout(): Promise<void> {
        const ordered = flattenFlowGraph(this.flowGraph());
        if (ordered.length) this._state.selectedFeatures.set(ordered);
        if (this.designSource() === 'simulated') {
            if (!this.selectedFeatures().length) {
                this._snack.open(this._transloco.translate('visitaGuide.pickEndpoints'), undefined, { duration: 2500 });
                return;
            }
            try {
                await this._syncSimulatedBindingsFromSelection();
                this._commitConsultFlow();
                this._dropTrailFrom('layout');
                this._seedOpeningSheet();
                this.enterLayout();
                if (!this._layoutSavedFingerprint) this._markLayoutClean();
                this.step.set('layout');
                this._snack.open(this._transloco.translate('visitaGuide.layoutFlowApplied'), undefined, {
                    duration: 2500,
                });
            } catch {
                this.editingEndpointsFromLayout.set(true);
                this._state.addingConsult.set(true);
                this._snack.open(this._transloco.translate('visitaGuide.simulatedSampleFailed'), undefined, {
                    duration: 4000,
                });
            }
            return;
        }
        if (!this.selectedFeatures().length) {
            this._snack.open(this._transloco.translate('visitaGuide.pickEndpoints'), undefined, { duration: 2500 });
            return;
        }
        const consultChanged = this._layoutFlowNeedsConsult();
        try {
            await this._ensureLinkedConfiguration();
            this.ensureIncludeItems();
            if (consultChanged && this.mode() !== 'batch') {
                this._beginLayoutReturnConsult();
                return;
            }
            this._commitConsultFlow();
            this._dropTrailFrom('layout');
            this._seedOpeningSheet();
            writeScratchDraft(this._layoutDesignSnapshot());
            this.enterLayout();
            if (!this._layoutSavedFingerprint) this._markLayoutClean();
            this.step.set('layout');
            this._snack.open(this._transloco.translate('visitaGuide.layoutFlowApplied'), undefined, { duration: 2500 });
        } catch (error) {
            console.error('[VisitaGuide] could not return endpoint flow to the layout', error);
            this.editingEndpointsFromLayout.set(true);
            this._state.addingConsult.set(true);
            this._snack.open(this._transloco.translate('visitaGuide.layoutConsultAddFailed'), undefined, {
                duration: 5000,
            });
        }
    }

    /** Inputs for a lookup that was added on the designer and has not been consulted yet. */
    loadLayoutConsultData(): void {
        if (this.mode() !== 'single') return;
        this._openLayoutConsultInput();
    }

    submitLayoutConsult(): void {
        if (!this._hasRequiredInputs()) {
            this._snack.open(this._transloco.translate('visitaGuide.inputRequired'), undefined, { duration: 2500 });
            return;
        }
        this._goTo('consult');
        void this.runConsult();
    }

    /** Consult the endpoints added from the design, then come back to the sheet. */
    private _beginLayoutReturnConsult(): void {
        this.consultThenReturnToLayout.set(true);
        this._state.consultError.set(null);
        if (!this._hasRequiredInputs()) {
            if (this.step() !== 'input') this._goTo('input');
            return;
        }
        if (this.step() !== 'consult') this._goTo('consult');
        void this.runConsult();
    }

    private _openLayoutConsultInput(): void {
        this.consultThenReturnToLayout.set(true);
        this._state.consultError.set(null);
        this._goTo('input');
    }

    /**
     * True when the canvas is no longer the flow that was on the design:
     * a new endpoint, a removed one, another wire, or another query mode.
     * Moving a card does not count.
     */
    private _layoutFlowNeedsConsult(): boolean {
        this.flowGraph();
        const current = this._flowConsultSignature(this.flowGraph());
        const baseline = this._consultFlowSnapshot?.graph ?? this._savedFlowBaseline();
        const changed = baseline
            ? current !== this._flowConsultSignature(baseline)
            : this._endpointIdsDifferFromConfiguration();
        return changed || this._flowHasUnconsultedEndpoint();
    }

    private _endpointIdsDifferFromConfiguration(): boolean {
        const previous = this._configurationFeatureIds();
        const ids = endpointNodes(this.flowGraph())
            .map((node) => node.feature?._id)
            .filter((id): id is string => Boolean(id));
        return ids.some((id) => !previous.has(id)) || ids.length !== previous.size;
    }

    /** An endpoint is on the canvas and this batch never ran it. */
    private _flowHasUnconsultedEndpoint(): boolean {
        const row = this.batch()?.rows?.[0];
        if (!row) return false;
        const results = (row.results ?? {}) as Record<string | number, unknown>;
        const steps = orderedBatchSteps(this.configuration()?.steps);
        const attempted = new Set<string>();
        for (const step of steps) {
            const id = batchStepFeatureId(step);
            if (!id) continue;
            const hasResult = results[step.sequence] != null || results[String(step.sequence)] != null;
            if (hasResult) attempted.add(id);
        }
        for (const error of row.errors ?? []) {
            const step = steps.find((item) => item.sequence === Number(error.step));
            const id = batchStepFeatureId(step);
            if (id) attempted.add(id);
        }
        return endpointNodes(this.flowGraph()).some((node) => {
            const id = node.feature?._id;
            return Boolean(id) && !attempted.has(id);
        });
    }

    /** Last flow stored on the configuration, before this editing session. */
    private _savedFlowBaseline(): FlowGraph | null {
        const saved = parseFlowGraph(this.configuration()?.visitaFlow);
        return saved && endpointNodes(saved).length ? saved : null;
    }

    private _flowConsultSignature(graph: FlowGraph): string {
        const nodes = endpointNodes(graph)
            .map((node) => node.id)
            .sort();
        const edges = graph.edges
            .filter((edge) => edge.to !== FLOW_RESULT_ID && edge.from !== FLOW_RESULT_ID)
            .map((edge) =>
                [edge.from, edge.fromPort, edge.to, edge.toPort, edge.fromIndex ?? '', edge.fromPath ?? ''].join('\u001f')
            )
            .sort();
        const ports = Object.keys(graph.ports ?? {})
            .sort()
            .map((id) => {
                const port = graph.ports?.[id];
                return [
                    id,
                    port?.queryMode ?? '',
                    [...(port?.inputs ?? [])].sort().join(','),
                    [...(port?.outputs ?? [])].sort().join(','),
                    [...(port?.hiddenInputs ?? [])].sort().join(','),
                    [...(port?.hiddenOutputs ?? [])].sort().join(','),
                ].join('\u001f');
            });
        const fixed = Object.keys(graph.fixed ?? {})
            .sort()
            .map((id) => `${id}\u001f${JSON.stringify(graph.fixed?.[id] ?? {})}`);
        return JSON.stringify({ nodes, edges, ports, fixed });
    }

    private _cloneFlowGraph(graph: FlowGraph): FlowGraph {
        return {
            nodes: graph.nodes.map((node) => ({
                ...node,
                feature: node.feature ? { ...node.feature } : undefined,
            })),
            edges: graph.edges.map((edge) => ({ ...edge })),
            fixed: Object.fromEntries(Object.entries(graph.fixed ?? {}).map(([id, values]) => [id, { ...values }])),
            ports: Object.fromEntries(
                Object.entries(graph.ports ?? {}).map(([id, port]) => [
                    id,
                    {
                        ...port,
                        inputs: port.inputs ? [...port.inputs] : undefined,
                        outputs: port.outputs ? [...port.outputs] : undefined,
                        hiddenInputs: port.hiddenInputs ? [...port.hiddenInputs] : undefined,
                        hiddenOutputs: port.hiddenOutputs ? [...port.hiddenOutputs] : undefined,
                    },
                ])
            ),
        };
    }

    private _takeConsultSnapshot(): void {
        const graph = this.flowGraph();
        const features = flattenFlowGraph(graph);
        this._consultFlowSnapshot = {
            features: features.length ? features : [...this.selectedFeatures()],
            graph: this._cloneFlowGraph(graph),
            countries: [...this.countryIsos()],
            entities: [...this.entities()],
        };
    }

    private _configurationFeatureIds(): Set<string> {
        const ids = (this.configuration()?.steps ?? [])
            .filter((step) => step.enabled !== false)
            .map((step) => batchStepFeatureId(step))
            .filter((id): id is string => Boolean(id));
        return new Set(ids);
    }

    private _returnToLayoutAfterConsult(): void {
        this.consultThenReturnToLayout.set(false);
        this._commitConsultFlow();
        this.ensureIncludeItems();
        this._dropTrailFrom('layout');
        this._seedOpeningSheet();
        writeScratchDraft(this._layoutDesignSnapshot());
        this.enterLayout();
        if (!this._layoutSavedFingerprint) this._markLayoutClean();
        this.step.set('layout');
    }

    enterLayout(): void {
        this._layoutLeaveConfirmed = false;
        this.ensureIncludeItems();
        this.reportStudioStep.set('prepare');
        if (!this.reportTitle()) {
            this._state.reportTitle.set(pipelineName(this.entities()));
        }
    }

    undoLayout(): void {
        this._flushLayoutHistory();
        if (this._layoutHistoryIndex <= 0) return;
        this._layoutHistoryIndex -= 1;
        this._applyLayoutSnapshot(this._layoutHistory[this._layoutHistoryIndex]);
        this._syncLayoutHistoryFlags();
    }

    redoLayout(): void {
        this._flushLayoutHistory();
        if (this._layoutHistoryIndex >= this._layoutHistory.length - 1) return;
        this._layoutHistoryIndex += 1;
        this._applyLayoutSnapshot(this._layoutHistory[this._layoutHistoryIndex]);
        this._syncLayoutHistoryFlags();
    }

    @HostListener('document:keydown', ['$event'])
    onLayoutHistoryKey(event: KeyboardEvent): void {
        if (this.step() !== 'layout') return;
        const target = event.target as HTMLElement | null;
        if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
        if (this.layoutEditorSuppressed()) return;
        if (this._typeIntoSelectedText(event)) return;
        if (event.key === 'Delete') {
            event.preventDefault();
            this.deleteSelectedLayoutTarget();
            return;
        }
        const arrow = LAYOUT_ARROW_STEPS[event.key];
        if (arrow && !event.ctrlKey && !event.metaKey && !event.altKey) {
            if (target?.closest('[role="slider"], [role="listbox"], [role="option"], [role="menu"], mat-select')) return;
            const step = event.shiftKey ? 10 : 1;
            if (this._nudgeSelectedLayout(arrow.x * step, arrow.y * step)) event.preventDefault();
            return;
        }
        if (!(event.ctrlKey || event.metaKey)) return;
        const key = event.key.toLowerCase();
        if (key === 'z' && !event.shiftKey) {
            event.preventDefault();
            this.undoLayout();
            return;
        }
        if (key === 'y' || (key === 'z' && event.shiftKey)) {
            event.preventDefault();
            this.redoLayout();
            return;
        }
        if (key === 'c' || key === 'd') {
            if (this._selectedTitleIsHeadingOnly()) return;
            if (this.selectedLayoutCellKey()) {
                event.preventDefault();
                this.copySelectedLayoutItem();
                return;
            }
            if (!this.canCopySelectedLayout() && this.selectedLayoutCount() < 2 && !this.selectedLayoutOverlay()) return;
            event.preventDefault();
            if (this.selectedLayoutCount() > 1 || this.selectedLayoutOverlay()) this.copySelectedLayoutItems();
            else this.copySelectedLayoutSection();
            return;
        }
        if (key === 'v') {
            if (!this.canPasteLayout()) return;
            event.preventDefault();
            this.pasteLayoutClipboard();
        }
    }

    /** Enter or a letter opens the selected title or text and writes on the sheet. */
    private _typeIntoSelectedText(event: KeyboardEvent): boolean {
        if (event.ctrlKey || event.metaKey || event.altKey) return false;
        const target = event.target as HTMLElement | null;
        if (target?.closest('button, a, [role="button"]')) return false;
        if (this.selectedLayoutSectionIds().length > 1) return false;
        const section = this.selectedLayoutSection();
        if (!section || (section.type !== 'header' && section.type !== 'text') || this.selectedLayoutCellKey()) return false;
        const character = event.key.length === 1 ? event.key : undefined;
        if (event.key !== 'Enter' && !character) return false;
        event.preventDefault();
        setTimeout(() => this._layoutEditorPreview?.beginInlineEdit(section.id, character));
        return true;
    }

    /**
     * Arrow keys move the selected block or overlay by sheet px.
     * Same edge as a drag: 48px stay on the sheet, and the box stops at the left and top.
     * A selected cell stays put: it lives inside its block's grid.
     */
    private _nudgeSelectedLayout(dx: number, dy: number): boolean {
        if (this._selectionIsLocked()) return false;
        const page = this._layoutPaperPx();
        const keep = 48;
        const clamp = (value: number, size: number, max: number) =>
            Math.min(Math.max(0, Math.round(value)), Math.max(0, max - Math.min(Math.max(0, size), keep)));
        const sectionIds = [...this.selectedLayoutSectionIds()];
        const overlayIds = [...this.selectedLayoutOverlayIds()];
        const primaryOverlay = this.selectedLayoutOverlay();
        if (primaryOverlay && !overlayIds.includes(primaryOverlay)) overlayIds.push(primaryOverlay);
        if (sectionIds.length + overlayIds.length > 1) {
            let moved = false;
            if (sectionIds.length) {
                this.layoutSections.update((list) =>
                    list.map((section) => {
                        if (!sectionIds.includes(section.id) || this.isLayoutLayerLocked(`sec:${section.id}`) || !section.frame) {
                            return section;
                        }
                        moved = true;
                        const frame = section.frame;
                        return {
                            ...section,
                            frame: {
                                ...frame,
                                x: clamp(frame.x + dx, Number(frame.width) || 0, page.width),
                                y: clamp(frame.y + dy, Number(frame.height) || 0, page.height),
                            },
                        };
                    })
                );
            }
            for (const id of overlayIds) {
                if (this.isLayoutLayerLocked(id) || id.startsWith('hdr:')) continue;
                if (id === 'logo') {
                    this.onLayoutLogoPositionChange({
                        x: clamp(this.logoX() + dx, this.logoWidth(), page.width),
                        y: clamp(this.logoY() + dy, this.logoHeight(), page.height),
                    });
                    moved = true;
                } else if (id === 'watermark') {
                    this.onLayoutWatermarkPositionChange({ x: this.watermarkX() + dx, y: this.watermarkY() + dy });
                    moved = true;
                } else if (id === 'signature') {
                    this.onLayoutSignaturePositionChange({
                        x: clamp(this.signatureX() + dx, this.signatureWidth(), page.width),
                        y: clamp(this.signatureY() + dy, this.signatureHeight(), page.height),
                    });
                    moved = true;
                } else if (id.startsWith('img:')) {
                    const image = this.sheetImages().find((item) => item.id === id.slice(4));
                    if (!image) continue;
                    this.onLayoutSheetImageChange({
                        ...image,
                        x: clamp(image.x + dx, image.width, page.width),
                        y: clamp(image.y + dy, image.height, page.height),
                    });
                    moved = true;
                }
            }
            return moved;
        }
        const overlay = this.selectedLayoutOverlay();
        if (overlay === 'logo') {
            this.onLayoutLogoPositionChange({
                x: clamp(this.logoX() + dx, this.logoWidth(), page.width),
                y: clamp(this.logoY() + dy, this.logoHeight(), page.height),
            });
            return true;
        }
        if (overlay === 'watermark') {
            this.onLayoutWatermarkPositionChange({ x: this.watermarkX() + dx, y: this.watermarkY() + dy });
            return true;
        }
        if (overlay === 'signature') {
            this.onLayoutSignaturePositionChange({
                x: clamp(this.signatureX() + dx, this.signatureWidth(), page.width),
                y: clamp(this.signatureY() + dy, this.signatureHeight(), page.height),
            });
            return true;
        }
        if (overlay?.startsWith('img:')) {
            const image = this.sheetImages().find((item) => item.id === overlay.slice(4));
            if (!image) return false;
            this.onLayoutSheetImageChange({
                ...image,
                x: clamp(image.x + dx, image.width, page.width),
                y: clamp(image.y + dy, image.height, page.height),
            });
            return true;
        }
        if (overlay) return false;
        if (this.selectedLayoutCellKey()) return false;
        const ids = this.selectedLayoutSectionIds();
        const moving = ids.length ? ids : this.selectedLayoutSectionId() ? [this.selectedLayoutSectionId()!] : [];
        if (!moving.length) return false;
        let moved = false;
        this.layoutSections.update((list) =>
            list.map((section) => {
                if (!moving.includes(section.id) || this.isLayoutLayerLocked(`sec:${section.id}`) || !section.frame) {
                    return section;
                }
                moved = true;
                const frame = section.frame;
                return {
                    ...section,
                    frame: {
                        ...frame,
                        x: clamp(frame.x + dx, Number(frame.width) || 0, page.width),
                        y: clamp(frame.y + dy, Number(frame.height) || 0, page.height),
                    },
                };
            })
        );
        return moved;
    }

    isLayoutPageAnchor(section: ReportSection): boolean {
        return isReportPageAnchor(section);
    }

    onLayoutSectionClick = (section: ReportSection, source?: { additive?: boolean }): void => {
        if (isReportPageAnchor(section) || this.isLayoutLayerLocked(`sec:${section.id}`)) return;
        if (section.frame?.page != null) {
            this.activeLayoutPage.set((section.frame.page ?? 0) + 1);
        }
        this._clearLockedLayerPeek();
        const grouped =
            !source?.additive &&
            this.selectedLayoutSectionIds().includes(section.id) &&
            this.selectedLayoutSectionIds().length + this.selectedLayoutOverlayIds().length > 1;
        if (grouped) {
            this.selectedLayoutSectionId.set(section.id);
            this.selectedLayoutOverlay.set(null);
            return;
        }
        this.selectedLayoutOverlay.set(null);
        this.selectedLayoutOverlayIds.set([]);
        if (source?.additive) {
            const primary = this.selectedLayoutSectionId();
            const current = this.selectedLayoutSectionIds();
            const base = current.length ? current : primary ? [primary] : [];
            const without = base.filter((id) => id !== section.id);
            const ids = base.includes(section.id) ? (without.length ? without : [section.id]) : [...base, section.id];
            this.selectedLayoutSectionIds.set(ids);
            this.selectedLayoutSectionId.set(ids.includes(section.id) ? section.id : ids[ids.length - 1]);
            this.selectedLayoutCellKey.set(null);
            this.selectedLayoutCellPart.set('cell');
            this._focusLayoutEditor(section, 'block');
            return;
        }
        this.selectedLayoutSectionIds.set([section.id]);
        this.selectedLayoutSectionId.set(section.id);
        const part = this.selectedLayoutCellPart();
        const control =
            this._followCellPart && this.selectedLayoutCellKey() && (part === 'label' || part === 'value')
                ? part
                : 'block';
        this._focusLayoutEditor(section, control);
    };

    onLayoutInlineText = (event: ReportInlineTextChange): void => {
        if (this.isLayoutLayerLocked(`sec:${event.sectionId}`)) return;
        const section = this.layoutSections().find((item) => item.id === event.sectionId);
        if (!section) return;
        this.selectedLayoutSectionId.set(event.sectionId);
        this.selectedLayoutOverlay.set(null);
        if ((event.kind === 'cellLabel' || event.kind === 'cellValue') && event.key) {
            this.selectedLayoutCellKey.set(event.key.split('#')[0]);
            this.selectedLayoutCellPart.set(event.kind === 'cellLabel' ? 'label' : 'value');
            if (event.kind === 'cellLabel') {
                this._writeLayoutKeyOverride(event.key, { label: event.value });
            }
            this._focusLayoutEditor(section, event.kind === 'cellLabel' ? 'label' : 'value');
            return;
        }
        if (event.kind === 'itemTitle') {
            this._patchSelectedLayout({ itemTitle: event.value });
            this._focusLayoutEditor(section, 'block');
            return;
        }
        if (event.kind === 'itemTemplate') {
            this._patchSelectedLayout({ itemTemplate: event.value });
            this._focusLayoutEditor(section, 'block');
            return;
        }
        this.selectedLayoutCellKey.set(null);
        this.selectedLayoutCellPart.set(event.kind === 'title' ? 'title' : 'cell');
        if (event.kind === 'body') {
            this.setSelectedLayoutBody(event.value);
        } else {
            this.setSelectedLayoutLabel(event.value);
        }
        this._focusLayoutEditor(section, 'block');
    };

    onLayoutCellSelect = (event: {
        section: ReportSection;
        key: string | null;
        part: ReportCellPart;
    }): void => {
        this.selectedLayoutOverlay.set(null);
        this.selectedLayoutSectionId.set(event.section.id);
        this.selectedLayoutCellKey.set(event.key ? layoutTableRulesKey(event.key) : null);
        this.selectedLayoutCellPart.set(event.part);
        this._followCellPart = event.part === 'label' || event.part === 'value';
        if (this._followCellPartTimer) clearTimeout(this._followCellPartTimer);
        this._followCellPartTimer = setTimeout(() => {
            this._followCellPart = false;
        }, 0);
        this._focusLayoutEditor(
            event.section,
            event.part === 'label' || event.part === 'value' ? event.part : event.key ? 'cell' : 'block'
        );
    };

    onLayoutSectionRotation(event: { id: string; rotation: number }): void {
        this.layoutSections.update((list) =>
            list.map((section) =>
                section.id === event.id
                    ? { ...section, style: { ...(section.style ?? {}), rotation: event.rotation } }
                    : section
            )
        );
    }

    /** Resizing a title or text block stores the new letter size. */
    onLayoutSectionFontSize(event: { id: string; fontSize: number }): void {
        if (this.isLayoutLayerLocked(`sec:${event.id}`)) return;
        const fontSize = Math.max(8, Math.min(72, Math.round(event.fontSize)));
        this.layoutSections.update((list) =>
            list.map((section) => {
                if (section.id !== event.id) return section;
                const style = section.style ?? {};
                return {
                    ...section,
                    style: {
                        ...style,
                        fontSize,
                        titleStyle: { ...(style.titleStyle ?? {}), fontSize },
                    },
                };
            })
        );
    }

    setSelectedLayoutRotation(value: string | number): void {
        const rotation = Number(value);
        if (!Number.isFinite(rotation)) return;
        this._patchSelectedLayoutStyle({ rotation: Math.max(-180, Math.min(180, Math.round(rotation))) });
    }

    onLayoutSectionFrames(updates: { id: string; frame: ReportSectionFrame }[]): void {
        const next = new Map(updates.map((item) => [item.id, item.frame]));
        this.layoutSections.update((list) =>
            list.map((section) => (next.has(section.id) ? { ...section, frame: next.get(section.id) } : section))
        );
    }

    onLayoutSectionFrame(event: { id: string; frame: ReportSectionFrame }): void {
        if (this.isLayoutLayerLocked(`sec:${event.id}`)) return;
        this.layoutSections.update((list) =>
            list.map((section) => (section.id === event.id ? { ...section, frame: event.frame } : section))
        );
    }

    /** A dragged cell edge: column span, height or table column width. One column or 0 px clears it. */
    onLayoutCellSize(event: ReportCellSizeChange): void {
        if (this.isLayoutLayerLocked(`sec:${event.sectionId}`)) return;
        this._patchLayoutSectionById(event.sectionId, (section) => {
            const override = { ...(section.keyOverrides?.[event.key] ?? {}) };
            if (event.colSpan !== undefined) {
                if (event.colSpan > 1) override.colSpan = event.colSpan;
                else delete override.colSpan;
            }
            if (event.minHeight !== undefined) {
                if (event.minHeight > 0) override.minHeight = event.minHeight;
                else delete override.minHeight;
            }
            if (event.width !== undefined) {
                if (event.width > 0) override.width = event.width;
                else delete override.width;
            }
            return { keyOverrides: { ...(section.keyOverrides ?? {}), [event.key]: override } };
        });
    }

    /** Dragging a row in the layer list changes who paints in front. Coordinates stay put. */
    onLayoutLayerDrop(event: CdkDragDrop<LayoutLayerItem[]>): void {
        if (event.previousIndex === event.currentIndex) return;
        const layers = [...this.layoutLayers()];
        moveItemInArray(layers, event.previousIndex, event.currentIndex);
        this._writeLayoutLayerOrder(layers);
    }

    private _stackZ(section: ReportSection): number {
        const stored = Number(section.style?.zIndex);
        if (Number.isFinite(stored) && stored > 0) return clampReportSheetZ(stored);
        return 40;
    }

    private readonly _layoutLayersComputed = computed<LayoutLayerItem[]>(() => {
        const layers: LayoutLayerItem[] = [];
        for (const section of this.layoutSections()) {
            if (isReportPageAnchor(section)) continue;
            const badge =
                section.type === 'table' || section.type === 'dataTable'
                    ? 'Table'
                    : section.type === 'keyValueGrid'
                      ? 'Fields'
                      : section.type === 'header'
                        ? 'Title'
                        : section.type === 'text'
                          ? 'Text'
                          : section.type === 'divider'
                            ? 'Line'
                            : section.type === 'shape'
                              ? section.shape === 'icon'
                                  ? 'Icon'
                                  : 'Shape'
                              : section.type === 'image'
                                ? 'Image'
                                : 'Block';
            layers.push({
                id: `sec:${section.id}`,
                kind: 'section',
                label: this._layoutSectionLayerLabel(section),
                editValue: this._layoutSectionLayerEditValue(section),
                icon: this._layoutSectionLayerIcon(section),
                z: this._stackZ(section),
                page: (section.frame?.page ?? 0) + 1,
                typeBadge: badge,
            });
        }
        this.sheetImages().forEach((image, index) => {
            const fallback = `${this._transloco.translate('visitaGuide.layoutLayerImage')} ${index + 1}`;
            const named = (image.layerName || '').trim();
            layers.push({
                id: `img:${image.id}`,
                kind: 'image',
                label: clipLayerLabel(named || fallback),
                editValue: named || fallback,
                icon: 'image',
                z: Number(image.zIndex) > 0 ? Number(image.zIndex) : 48 + index,
                page: (image.page ?? 0) + 1,
                typeBadge: 'Image',
            });
        });
        if (this.watermarkEnabled()) {
            const fallback = this._transloco.translate('visitaGuide.layoutLayerWatermark');
            layers.push({
                id: 'watermark',
                kind: 'watermark',
                ...this._overlayLayerNames('watermark', fallback),
                icon: 'branding_watermark',
                z: this._overlayLayerZ('watermark', 700),
                page: 1,
                typeBadge: 'Watermark',
            });
        }
        if (this.signatureEnabled() && this.signatureImage()) {
            const fallback = this._transloco.translate('visitaGuide.layoutLayerSignature');
            layers.push({
                id: 'signature',
                kind: 'signature',
                ...this._overlayLayerNames('signature', fallback),
                icon: 'draw',
                z: this._overlayLayerZ('signature', 180),
                page: this.signaturePage() ?? 1,
                typeBadge: 'Signature',
            });
        }
        if (this.logoDataUrl() && !this.headerLogos().length) {
            const fallback = this._transloco.translate('visitaGuide.layoutLayerLogo');
            layers.push({
                id: 'logo',
                kind: 'logo',
                ...this._overlayLayerNames('logo', fallback),
                icon: 'business',
                z: this._overlayLayerZ('logo', 90),
                page: 1,
                typeBadge: 'Logo',
            });
        }
        this.headerLogos().forEach((logo, index) => {
            const fallback = this._transloco.translate(
                logo.band === 'footer' ? 'visitaGuide.layoutLayerFooterLogo' : 'visitaGuide.layoutLayerHeaderLogo'
            );
            const id = `hdr:${logo.id}`;
            layers.push({
                id,
                kind: 'header',
                ...this._overlayLayerNames(id, fallback),
                icon: 'business',
                z: this._overlayLayerZ(id, 220 + index),
                page: 1,
                typeBadge: 'Logo',
            });
        });
        return layers.sort((left, right) => right.z - left.z || left.label.localeCompare(right.label));
    });

    private readonly _layoutLayerZMapComputed = computed<Record<string, number>>(() =>
        Object.fromEntries(this._layoutLayersComputed().map((layer) => [layer.id, layer.z]))
    );

    private readonly _layoutHiddenLayerIdsComputed = computed<string[]>(() =>
        Object.entries(this.layoutLayerFlags())
            .filter(([, flags]) => flags.hidden)
            .map(([id]) => id)
    );

    private readonly _layoutLockedLayerIdsComputed = computed<string[]>(() =>
        Object.entries(this.layoutLayerFlags())
            .filter(([, flags]) => flags.locked)
            .map(([id]) => id)
    );

    readonly filteredLayoutLayers = computed<LayoutLayerItem[]>(() => {
        const layers = this._layoutLayersComputed();
        if (this.layoutLayersPageFilter() === 'all') return layers;
        const page = this.activeLayoutPage();
        const onPage = layers.filter((layer) => layer.page === page);
        return onPage.length ? onPage : layers;
    });

    /** Front of the sheet first: the top row covers the ones below it. */
    layoutLayers(): LayoutLayerItem[] {
        return this._layoutLayersComputed();
    }

    layoutLayerZMap(): Record<string, number> {
        return this._layoutLayerZMapComputed();
    }

    layoutHiddenLayerIds(): string[] {
        return this._layoutHiddenLayerIdsComputed();
    }

    layoutLockedLayerIds(): string[] {
        return this._layoutLockedLayerIdsComputed();
    }

    toggleLayoutLayersPanel(): void {
        this.layoutLayersPanelOpen.update((v) => !v);
    }

    isLayoutLayerHidden(id: string): boolean {
        return Boolean(this.layoutLayerFlags()[id]?.hidden);
    }

    isLayoutLayerLocked(id: string): boolean {
        return Boolean(this.layoutLayerFlags()[id]?.locked);
    }

    selectedLayoutLayerId(): string | null {
        return this._layoutLayerIdOfSelection();
    }

    isLayoutLayerSelected(layer: LayoutLayerItem): boolean {
        if (this.heldLockedLayerId() === layer.id || this.peekedLayoutLayerId() === layer.id) return true;
        if (layer.kind === 'section') {
            const id = layer.id.slice(4);
            return this.selectedLayoutSectionId() === id || this.selectedLayoutSectionIds().includes(id);
        }
        return this.selectedLayoutOverlay() === layer.id || this.selectedLayoutOverlayIds().includes(layer.id as ReportOverlayId);
    }

    onLockedLayerHover(layer: LayoutLayerItem, inside: boolean): void {
        if (!this.isLayoutLayerLocked(layer.id)) return;
        if (inside) {
            this.peekedLayoutLayerId.set(layer.id);
            this._revealLockedLayer(layer.id);
            return;
        }
        if (this.peekedLayoutLayerId() === layer.id) {
            this.peekedLayoutLayerId.set(this.pinnedLockedLayerId());
        }
    }

    private _pinLockedLayer(layer: LayoutLayerItem): void {
        this.heldLockedLayerId.set(null);
        this.pinnedLockedLayerId.set(layer.id);
        this.peekedLayoutLayerId.set(layer.id);
        this._revealLockedLayer(layer.id);
    }

    private _clearLockedLayerPeek(): void {
        this.pinnedLockedLayerId.set(null);
        this.peekedLayoutLayerId.set(null);
        this.heldLockedLayerId.set(null);
    }

    private _revealLockedLayer(id: string): void {
        requestAnimationFrame(() => this._layoutEditorPreview?.revealLayer(id));
    }

    private _scrollLayoutLayerIntoView(id: string): void {
        requestAnimationFrame(() => {
            const row = this._host.nativeElement.querySelector(
                `[data-layout-layer="${CSS.escape(id)}"]`
            ) as HTMLElement | null;
            row?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        });
    }

    onLockedLayerLocate(id: string): void {
        const layer = this.layoutLayers().find((item) => item.id === id);
        if (!layer || !this.isLayoutLayerLocked(layer.id)) return;
        this.selectedLayoutSectionId.set(null);
        this.selectedLayoutSectionIds.set([]);
        this.selectedLayoutOverlay.set(null);
        this.selectedLayoutOverlayIds.set([]);
        this.selectedLayoutCellKey.set(null);
        this.selectedLayoutCellPart.set('cell');
        this._followCellPart = false;
        if (this.layoutFormatExpanded()) this.layoutFormatExpanded.set(false);
        if (this.layoutEditorKind() && this.layoutEditorKind() !== 'page') this.closeLayoutEditor();
        this.pinnedLockedLayerId.set(null);
        this.peekedLayoutLayerId.set(null);
        this.heldLockedLayerId.set(layer.id);
        this._scrollLayoutLayerIntoView(layer.id);
    }

    selectLayoutLayer(layer: LayoutLayerItem, event?: Event): void {
        if (layer.page) {
            this.activeLayoutPage.set(layer.page);
        }
        if (this.isLayoutLayerLocked(layer.id)) {
            this._pinLockedLayer(layer);
            return;
        }
        this._clearLockedLayerPeek();
        const additive = event instanceof MouseEvent && (event.shiftKey || event.ctrlKey || event.metaKey);
        if (layer.kind === 'section') {
            const section = this.layoutSections().find((item) => item.id === layer.id.slice(4));
            if (!section) return;
            this.onLayoutSectionClick(section, additive ? { additive: true } : undefined);
            return;
        }
        this.onLayoutOverlaySelect(layer.id as ReportOverlayId);
    }

    toggleLayoutLayerHidden(id: string, event?: Event): void {
        event?.stopPropagation();
        this.layoutLayerFlags.update((flags) => {
            const current = flags[id] ?? {};
            return { ...flags, [id]: { ...current, hidden: !current.hidden } };
        });
    }

    selectedLayoutCount(): number {
        const sections = this.selectedLayoutSectionIds();
        const overlays = this.selectedLayoutOverlayIds();
        const primary = this.selectedLayoutLayerId();
        const ids = new Set<string>([
            ...sections.map((id) => `sec:${id}`),
            ...overlays,
            ...(primary ? [primary] : []),
        ]);
        return ids.size;
    }

    private selectedLayoutLayerIds(): string[] {
        const ids = [
            ...this.selectedLayoutSectionIds().map((id) => `sec:${id}`),
            ...this.selectedLayoutOverlayIds(),
        ];
        const primary = this.selectedLayoutLayerId();
        if (primary && !ids.includes(primary)) ids.push(primary);
        return ids;
    }

    selectedLayoutAllLocked(): boolean {
        const ids = this.selectedLayoutLayerIds();
        return ids.length > 0 && ids.every((id) => this.isLayoutLayerLocked(id));
    }

    selectedLayoutHasLocked(): boolean {
        return this.selectedLayoutLayerIds().some((id) => this.isLayoutLayerLocked(id));
    }

    /** Lock every block, image, stamp and logo in the current selection. */
    lockSelectedLayoutItems(event?: Event): void {
        event?.stopPropagation();
        const ids = this.selectedLayoutLayerIds();
        if (!ids.length) return;
        this.layoutLayerFlags.update((flags) => {
            const next = { ...flags };
            for (const id of ids) {
                next[id] = { ...(next[id] ?? {}), locked: true };
            }
            return next;
        });
        this.clearLayoutSelection();
    }

    /** Unlock every locked block, image, stamp and logo in the current selection. */
    unlockSelectedLayoutItems(event?: Event): void {
        event?.stopPropagation();
        const ids = this.selectedLayoutLayerIds().filter((id) => this.isLayoutLayerLocked(id));
        if (!ids.length) return;
        this.layoutLayerFlags.update((flags) => {
            const next = { ...flags };
            for (const id of ids) {
                const current = { ...(next[id] ?? {}), locked: false };
                if (!current.hidden && !current.locked && !current.name) delete next[id];
                else next[id] = current;
            }
            return next;
        });
        this._clearLockedLayerPeek();
    }

    /** Remove every unlocked block, image, stamp and logo in the current selection. */
    deleteSelectedLayoutItems(event?: Event): void {
        event?.stopPropagation();
        const sectionIds = new Set(this.selectedLayoutSectionIds());
        const primarySection = this.selectedLayoutSectionId();
        if (primarySection) sectionIds.add(primarySection);
        const drop = new Set([...sectionIds].filter((id) => !this.isLayoutLayerLocked(`sec:${id}`)));
        if (drop.size) {
            this.layoutSections.update((list) =>
                this._compactLayoutPages(
                    list
                        .filter((section) => !drop.has(section.id))
                        .map((section, index) => ({ ...section, order: index }))
                )
            );
        }
        const overlays = new Set(this.selectedLayoutOverlayIds());
        const primaryOverlay = this.selectedLayoutOverlay();
        if (primaryOverlay) overlays.add(primaryOverlay);
        for (const id of overlays) {
            if (this.isLayoutLayerLocked(id)) continue;
            if (id === 'logo') this.clearLogo();
            else if (id === 'watermark') this.setWatermarkEnabled(false);
            else if (id === 'signature') this.clearSignature();
            else if (id.startsWith('img:')) this.clearSheetImage(id.slice(4));
            else if (id.startsWith('hdr:')) this.removeHeaderLogo(id.slice(4));
        }
        this.clearLayoutSelection();
    }

    isRenamingLayoutLayer(id: string): boolean {
        return this.renamingLayoutLayerId() === id;
    }

    startRenameLayoutLayer(layer: LayoutLayerItem, event?: Event): void {
        event?.preventDefault();
        event?.stopPropagation();
        if (this.isLayoutLayerLocked(layer.id)) return;
        this.renamingLayoutLayerId.set(layer.id);
        requestAnimationFrame(() => {
            const field = this._host.nativeElement.querySelector(
                `[data-layer-rename="${CSS.escape(layer.id)}"]`
            ) as HTMLInputElement | null;
            field?.focus();
            field?.select();
        });
    }

    commitRenameLayoutLayer(layer: LayoutLayerItem, event: Event): void {
        if (this.renamingLayoutLayerId() !== layer.id) return;
        event.preventDefault();
        const value = (event.target as HTMLInputElement).value;
        this.renamingLayoutLayerId.set(null);
        this._setLayoutLayerName(layer, value);
    }

    cancelRenameLayoutLayer(event?: Event): void {
        event?.preventDefault();
        event?.stopPropagation();
        this.renamingLayoutLayerId.set(null);
    }

    private _setLayoutLayerName(layer: LayoutLayerItem, raw: string): void {
        const value = raw.replace(/\s+/g, ' ').trim().slice(0, LAYER_NAME_MAX);
        if (layer.kind === 'section') {
            const id = layer.id.slice(4);
            this.layoutSections.update((list) =>
                list.map((section) =>
                    section.id === id ? { ...section, layerName: value || undefined } : section
                )
            );
            return;
        }
        if (layer.kind === 'image') {
            this._patchSheetImage(layer.id.slice(4), { layerName: value || undefined });
            return;
        }
        this.layoutLayerFlags.update((flags) => {
            const current = flags[layer.id] ?? {};
            const next = { ...current, name: value || undefined };
            if (!next.hidden && !next.locked && !next.name) {
                const rest = { ...flags };
                delete rest[layer.id];
                return rest;
            }
            return { ...flags, [layer.id]: next };
        });
    }

    private _overlayLayerNames(id: string, fallback: string): { label: string; editValue: string } {
        const named = (this.layoutLayerFlags()[id]?.name || '').trim();
        return {
            label: clipLayerLabel(named || fallback),
            editValue: named || fallback,
        };
    }

    copyLayoutLayer(layer: LayoutLayerItem, event?: Event): void {
        event?.stopPropagation();
        if (layer.kind !== 'section' || this.isLayoutLayerLocked(layer.id)) return;
        const source = this.layoutSections().find((section) => `sec:${section.id}` === layer.id);
        if (!source) return;
        this._rememberLayoutCopy({ sections: [cloneLayoutSectionDynamic(source)], images: [], item: null });
    }

    toggleLayoutLayerLocked(id: string, event?: Event): void {
        event?.stopPropagation();
        const locking = !this.isLayoutLayerLocked(id);
        this.layoutLayerFlags.update((flags) => {
            const current = flags[id] ?? {};
            return { ...flags, [id]: { ...current, locked: !current.locked } };
        });
        if (locking && this._layoutLayerIdOfSelection() === id) this.clearLayoutSelection();
        if (locking) {
            this.peekedLayoutLayerId.set(id);
            this._revealLockedLayer(id);
        }
        if (!locking && (this.pinnedLockedLayerId() === id || this.peekedLayoutLayerId() === id || this.heldLockedLayerId() === id)) {
            this._clearLockedLayerPeek();
        }
    }

    private _layoutLayerIdOfSelection(): string | null {
        const overlay = this.selectedLayoutOverlay();
        if (overlay) return overlay;
        const sectionId = this.selectedLayoutSectionId();
        return sectionId ? `sec:${sectionId}` : null;
    }

    private _selectionIsLocked(): boolean {
        const id = this._layoutLayerIdOfSelection();
        return Boolean(id && this.isLayoutLayerLocked(id));
    }

    private _overlayLayerZ(id: string, fallback: number): number {
        const stored = Number(this.layoutOverlayZ()[id]);
        return Number.isFinite(stored) && stored > 0 ? stored : fallback;
    }

    private _topLayoutZ(): number {
        const top = this.layoutLayers().reduce((highest, layer) => Math.max(highest, layer.z), 40);
        return clampReportSheetZ(top);
    }

    private _writeLayoutLayerOrder(layers: LayoutLayerItem[]): void {
        const zAt = (index: number) => 40 + (layers.length - 1 - index) * 10;
        const sectionZ = new Map<string, number>();
        const imageZ = new Map<string, number>();
        const overlayZ: Record<string, number> = { ...this.layoutOverlayZ() };
        layers.forEach((layer, index) => {
            const z = zAt(index);
            if (layer.kind === 'section') sectionZ.set(layer.id.slice(4), z);
            else if (layer.kind === 'image') imageZ.set(layer.id.slice(4), z);
            else overlayZ[layer.id] = z;
        });
        this.layoutOverlayZ.set(overlayZ);
        this.layoutSections.update((list) =>
            list.map((section) => {
                const zIndex = sectionZ.get(section.id);
                return zIndex == null ? section : { ...section, style: { ...(section.style ?? {}), zIndex } };
            })
        );
        this._state.sheetImages.update((list) =>
            list.map((image) => {
                const zIndex = imageZ.get(image.id);
                return zIndex == null ? image : { ...image, zIndex };
            })
        );
    }

    private _layoutSectionLayerLabel(section: ReportSection): string {
        return clipLayerLabel(this._layoutSectionLayerEditValue(section));
    }

    private _layoutSectionLayerEditValue(section: ReportSection): string {
        const named = (section.layerName || '').trim();
        if (named) return named;
        const fromCopy = stripLayerMarkup(section.label || '');
        if (fromCopy) return fromCopy;
        const fromBody = stripLayerMarkup(section.staticContent || '');
        if (fromBody) return fromBody;
        if (section.type === 'header') return this._transloco.translate('visitaGuide.layoutAddTitle');
        if (section.type === 'text') return this._transloco.translate('visitaGuide.layoutAddText');
        if (section.type === 'divider') return this._transloco.translate('visitaGuide.layoutAddDivider');
        if (section.type === 'shape') return this._transloco.translate('visitaGuide.layoutShapes');
        if (section.type === 'image') return this._transloco.translate('visitaGuide.layoutLayerImage');
        if (themeBlockKindFromType(section.type)) {
            return this._transloco.translate('reportTheme.block.' + section.type);
        }
        const readyKind = readyBlockKind(section);
        if (readyKind) return this._transloco.translate('readyBlocks.kind.' + readyKind);
        return section.type;
    }

    private _copiedLayerName(name?: string): string | undefined {
        const current = (name || '').trim();
        if (!current) return undefined;
        const suffix = ` ${this._transloco.translate('visitaGuide.layoutLayerCopySuffix')}`;
        const next = current.endsWith(suffix) ? current : `${current}${suffix}`;
        return next.slice(0, LAYER_NAME_MAX);
    }

    private _layoutSectionLayerIcon(section: ReportSection): string {
        if (section.type === 'header') return 'title';
        if (section.type === 'text') return 'notes';
        if (section.type === 'divider') return 'horizontal_rule';
        if (section.type === 'shape') return section.shape === 'icon' ? 'emoji_symbols' : 'category';
        if (section.type === 'image') return 'image';
        if (section.type === 'table' || section.type === 'dataTable') return 'table_chart';
        const readyKind = readyBlockKind(section);
        if (readyKind) return READY_BLOCK_TOOLS.find((tool) => tool.kind === readyKind)?.icon ?? 'dashboard';
        return 'dashboard';
    }

    /** Append a block in front of the pile. Coordinates stay on the frame. */
    private _placeLayoutSection(section: ReportSection): void {
        this.layoutSections.update((list) =>
            this._bringSectionsToFront(
                [...list.filter((item) => item.id !== section.id), { ...section, order: list.length }],
                [section.id]
            )
        );
    }

    private _bringSectionsToFront(list: ReportSection[], ids: string[]): ReportSection[] {
        if (!ids.length) return list;
        const moved = new Set(ids);
        const maxZ = clampReportSheetZ(
            Math.max(
                this._topLayoutZ(),
                list.reduce((highest, section) => Math.max(highest, this._stackZ(section)), 0)
            )
        );
        return list.map((section) =>
            moved.has(section.id)
                ? {
                      ...section,
                      style: {
                          ...(section.style ?? {}),
                          zIndex: clampReportSheetZ(maxZ + 1 + ids.indexOf(section.id)),
                      },
                  }
                : section
        );
    }

    /** Keep reserved blank sheets; only drop trailing pages that have no blocks. */
    private _compactLayoutPages(list: ReportSection[]): ReportSection[] {
        return list;
    }

    /** New consulta blocks land in the middle of the current sheet. */
    private _centerFrame(width: number, height: number, page = 0): ReportSectionFrame {
        const preview = this._layoutEditorPreview;
        const pageWidth = preview?.pageWidthPx() ?? (this.orientation() === 'landscape' ? 297 : 210) * 3.7795275591;
        const pageHeight = preview?.pageHeightPx() ?? (this.orientation() === 'landscape' ? 210 : 297) * 3.7795275591;
        return {
            page,
            x: Math.max(0, Math.round((pageWidth - width) / 2)),
            y: Math.max(0, Math.round((pageHeight - height) / 2)),
            width,
            height,
        };
    }

    private _showFrameOnSheet(frame: ReportSectionFrame): void {
        const page = frame.page ?? 0;
        queueMicrotask(() => {
            requestAnimationFrame(() => {
                this._layoutEditorPreview?.pageHost(page)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            });
        });
    }

    /** Keep a new block on the sheet it was placed on, above the footer. */
    private _fitFrameOnSheet(frame: ReportSectionFrame): ReportSectionFrame {
        if (this._layoutEditorPreview) {
            return this._layoutEditorPreview.fitFrameOnSheet(frame);
        }
        const pageHeight =
            (this.orientation() === 'landscape' ? 210 : 297) * 3.7795275591;
        const limit = pageHeight - 32 - 80;
        const height = Number(frame.height) || 0;
        const y = Number(frame.y) || 0;
        if (height > 0 && y + height > limit) {
            return { ...frame, y: Math.max(0, limit - height) };
        }
        return frame;
    }

    /** New blocks open in the middle of the sheet, not under the previous one. */
    private _nextNearbyFrame(height: number, width = 700): ReportSectionFrame {
        const page = this.selectedLayoutSection()?.frame?.page ?? 0;
        return this._centerFrame(width, height, page);
    }

    private _consumePendingContentFrame(height: number, width = 700): ReportSectionFrame {
        const pending = this._pendingContentPoint;
        this._pendingContentPoint = null;
        if (!pending) return this._nextNearbyFrame(height, width);
        return this._fitFrameOnSheet({
            page: pending.page,
            x: pending.x,
            y: pending.y,
            width,
            height,
        });
    }

    onLayoutBoxSelection(event: { sectionIds: string[]; overlayIds: ReportOverlayId[] }): void {
        this._clearLockedLayerPeek();
        const sections = event.sectionIds.filter((id) => !this.isLayoutLayerHidden(`sec:${id}`));
        const overlays = event.overlayIds.filter((id) => !this.isLayoutLayerHidden(id));
        this.selectedLayoutCellKey.set(null);
        this.selectedLayoutCellPart.set('cell');
        if (!sections.length && !overlays.length) {
            this.clearLayoutSelection();
            return;
        }
        if (sections.length) {
            this.selectedLayoutSectionIds.set(sections);
            this.selectedLayoutSectionId.set(sections[0]);
            this.selectedLayoutOverlay.set(null);
        } else {
            this.selectedLayoutSectionId.set(null);
            this.selectedLayoutSectionIds.set([]);
            this.selectedLayoutOverlay.set(overlays[0] ?? null);
        }
        this.selectedLayoutOverlayIds.set(overlays);
    }

    onLayoutGroupOverlayMove(updates: { id: ReportOverlayId; x: number; y: number; page?: number }[]): void {
        const page = this._layoutPaperPx();
        const clamp = (value: number, size: number, max: number) =>
            Math.min(Math.max(0, Math.round(value)), Math.max(0, max - size));
        for (const update of updates) {
            if (update.id === 'logo') {
                this.onLayoutLogoPositionChange({
                    x: clamp(update.x, this.logoWidth(), page.width),
                    y: clamp(update.y, this.logoHeight(), page.height),
                });
            } else if (update.id === 'watermark') {
                this.onLayoutWatermarkPositionChange(update);
            } else if (update.id === 'signature') {
                this.onLayoutSignaturePositionChange({
                    x: clamp(update.x, this.signatureWidth(), page.width),
                    y: clamp(update.y, this.signatureHeight(), page.height),
                    page: update.page,
                });
            } else if (update.id.startsWith('img:')) {
                const image = this.sheetImages().find((item) => item.id === update.id.slice(4));
                if (!image) continue;
                this.onLayoutSheetImageChange({
                    ...image,
                    x: clamp(update.x, image.width, page.width),
                    y: clamp(update.y, image.height, page.height),
                    page: update.page ?? image.page ?? 0,
                });
            }
        }
    }

    onLayoutOverlaySelect(id: ReportOverlayId): void {
        if (this.isLayoutLayerLocked(id)) return;
        this._clearLockedLayerPeek();
        const chosen = this.selectedLayoutOverlay() === id || this.selectedLayoutOverlayIds().includes(id);
        const groupSize = this.selectedLayoutSectionIds().length + Math.max(this.selectedLayoutOverlayIds().length, chosen ? 1 : 0);
        if (chosen && groupSize > 1) {
            this.selectedLayoutOverlay.set(id);
            if (!this.selectedLayoutOverlayIds().includes(id)) {
                this.selectedLayoutOverlayIds.update((list) => [...list, id]);
            }
            return;
        }
        this.selectedLayoutOverlayIds.set([id]);
        this.selectedLayoutSectionId.set(null);
        this.selectedLayoutCellKey.set(null);
        this.selectedLayoutOverlay.set(id);
        if (this.selectedLayoutUsesCompactOverlayBar()) {
            if (this.layoutEditorKind() === 'page') this.layoutEditorKind.set(null);
            return;
        }
        this.layoutEditorDrag.set({ x: 0, y: 0 });
        this.layoutEditorKind.set('page');
        const control = id === 'watermark' ? 'watermark' : 'overlay';
        this._revealLayoutControls(control);
    }

    clearLayoutSelection(): void {
        this._clearLockedLayerPeek();
        this.selectedLayoutSectionId.set(null);
        this.selectedLayoutSectionIds.set([]);
        this.selectedLayoutOverlay.set(null);
        this.selectedLayoutOverlayIds.set([]);
        this.selectedLayoutCellKey.set(null);
        this.selectedLayoutCellPart.set('cell');
        this._followCellPart = false;
        if (this.layoutFormatExpanded()) this.layoutFormatExpanded.set(false);
    }

    openLayoutPageEditor(event?: Event): void {
        event?.stopPropagation();
        const open = () => {
            this.clearLayoutSelection();
            this.layoutEditorDrag.set({ x: 0, y: 0 });
            this.layoutEditorKind.set('page');
            this._revealLayoutControls('page');
        };
        if (this.step() !== 'layout') {
            this.goToReportStudioStep('prepare');
            setTimeout(open);
            return;
        }
        open();
    }

    closeLayoutEditor(): void {
        this.layoutEditorKind.set(null);
        this.layoutEditorFocused.set(false);
    }

    /** Keep the color and text panel above the sheet, the sidebar, and the header. */
    private _liftLayoutEditorPanel(): void {
        if (this.step() !== 'layout') {
            this._syncLayoutEditorPortal(false);
            return;
        }
        const backdrop = this._layoutDocumentBackdrop?.nativeElement;
        if (this.layoutEditorKind() === 'page') {
            if (backdrop && backdrop.parentElement !== document.body) document.body.appendChild(backdrop);
        } else {
            backdrop?.remove();
            document.querySelectorAll('body > .visita-document-backdrop').forEach((node) => node.remove());
        }
        const el = this._layoutEditorPanel?.nativeElement;
        if (el && el.parentElement !== document.body) {
            document.body.appendChild(el);
        }
        this._raiseAppOverlay();
    }

    /**
     * The panel is moved onto document.body. Leaving the layout step destroys
     * its view from the original parent, so the node would stay on screen.
     */
    private _syncLayoutEditorPortal(visible: boolean): void {
        if (visible) {
            this._liftLayoutEditorPanel();
            return;
        }
        this._layoutDocumentBackdrop?.nativeElement.remove();
        this._layoutEditorPanel?.nativeElement.remove();
        document.querySelectorAll('body > .visita-document-backdrop, body > .visita-layout-editor').forEach((node) => node.remove());
        if (this.step() === 'layout') return;
        this._layoutContextMenuEl?.nativeElement.remove();
        this._layoutFormatBarEl?.nativeElement.remove();
        document.querySelectorAll('body > .visita-layout-context-menu, body > .visita-layout-format-bar').forEach((node) => node.remove());
    }

    private _raiseAppOverlay(): void {
        const overlay = document.querySelector('.cdk-overlay-container') as HTMLElement | null;
        if (overlay) overlay.style.zIndex = String(REPORT_UI_Z_CDK_OVERLAY);
    }

    onLayoutEditorDragEnded(event: CdkDragEnd): void {
        const { x, y } = event.source.getFreeDragPosition();
        this.layoutEditorDrag.set({ x, y });
    }

    onSheetDragChange(active: boolean): void {
        this._setLayoutEditorSuppressed(active);
    }

    onLayoutPaletteDragStart(): void {
        this._setLayoutEditorSuppressed(true);
    }

    onLayoutPaletteDragEnd(): void {
        this._setLayoutEditorSuppressed(false);
    }

    private _setLayoutEditorSuppressed(hidden: boolean): void {
        if (hidden) {
            this._layoutEditorHideCount += 1;
            this.layoutEditorSuppressed.set(true);
            this.closeLayoutContextMenu();
            return;
        }
        this._layoutEditorHideCount = Math.max(0, this._layoutEditorHideCount - 1);
        if (!this._layoutEditorHideCount) this.layoutEditorSuppressed.set(false);
    }

    /** Text and drawing blocks use the compact bar. The old floating card stays closed. */
    private _focusLayoutEditor(_section: ReportSection, _control: 'block' | 'cell' | 'label' | 'value'): void {
        if (this.layoutEditorKind() === 'block' || this.layoutEditorKind() === 'overlay') {
            this.layoutEditorKind.set(null);
        }
    }

    /** Entering the sheet selects a block without opening the full color panel. */
    private _preferCompactFormatBar(): void {
        const id = this.selectedLayoutSectionId();
        const section = this.layoutSections().find((item) => item.id === id) ?? null;
        if (!section) {
            if (this.selectedLayoutUsesCompactOverlayBar()) {
                if (this.layoutEditorKind() === 'page') this.layoutEditorKind.set(null);
                return;
            }
            this.layoutEditorKind.set(this.layoutSections().some((item) => !isReportPageAnchor(item)) ? null : 'page');
            return;
        }
        if (this.layoutEditorKind() !== 'page') this.layoutEditorKind.set(null);
    }

    private _formatRoles(): ReportTextRole[] {
        const roles = this.selectedLayoutTextRoles();
        if (!roles.length) return ['title'];
        const part = this.selectedLayoutCellPart();
        const wholeBlock = !this.selectedLayoutCellKey() && part === 'cell' && roles.length > 1;
        if (wholeBlock) return roles;
        if (part === 'label' || part === 'value' || part === 'title') {
            const match = roles.filter((role) => role === part);
            if (match.length) return match;
        }
        return [roles[0]];
    }

    /** A whole block writes the same text style onto its labels and its values. */
    private _rolesSharingEdit(role: ReportTextRole): ReportTextRole[] {
        const roles = this.selectedLayoutTextRoles();
        const wholeBlock = !this.selectedLayoutCellKey() && this.selectedLayoutCellPart() === 'cell' && roles.length > 1;
        if (wholeBlock && roles.includes(role)) return roles;
        return [role];
    }

    layoutFormatAlign(): ReportTextAlign {
        return this.layoutRoleAlign(this._formatRoles()[0]);
    }

    setLayoutFormatAlign(align: ReportTextAlign): void {
        for (const role of this._formatRoles()) this.setLayoutRoleAlign(role, align);
    }

    layoutFormatBold(): boolean {
        return this._formatRoles().every((role) => this.layoutRoleIsBold(role));
    }

    toggleLayoutFormatBold(): void {
        const next = !this.layoutFormatBold();
        for (const role of this._formatRoles()) this.setLayoutRoleBold(role, next);
    }

    layoutFormatItalic(): boolean {
        return this._formatRoles().every((role) => this.layoutRoleIsItalic(role));
    }

    toggleLayoutFormatItalic(): void {
        const next = !this.layoutFormatItalic();
        for (const role of this._formatRoles()) this.setLayoutRoleItalic(role, next);
    }

    layoutFormatUnderline(): boolean {
        return this._formatRoles().every((role) => this.layoutRoleIsUnderline(role));
    }

    toggleLayoutFormatUnderline(): void {
        const next = !this.layoutFormatUnderline();
        for (const role of this._formatRoles()) this.setLayoutRoleUnderline(role, next);
    }

    layoutFormatLinkPickerHex(): string {
        const color = this.layoutRoleLinkColor(this._formatRoles()[0]);
        const hex = color.startsWith('#') ? color : `#${color}`;
        return hex.length >= 7 ? hex.slice(0, 7) : REPORT_LINK_COLOR;
    }

    onLayoutFormatLinkPicker(event: Event): void {
        this.setLayoutFormatLinkColor((event.target as HTMLInputElement).value);
    }

    layoutFormatFontFamily(): string {
        return this.layoutRoleFontFamily(this._formatRoles()[0]);
    }

    setLayoutFormatFontFamily(value: string): void {
        for (const role of this._formatRoles()) this.setLayoutRoleFontFamily(role, value);
    }

    layoutFormatColorHex(): string {
        const color = this.layoutRoleColor(this._formatRoles()[0]) || '#111827';
        const hex = color.startsWith('#') ? color : `#${color}`;
        return hex.length >= 7 ? hex.slice(0, 7) : '#111827';
    }

    onLayoutFormatColorPicker(event: Event): void {
        const value = (event.target as HTMLInputElement).value;
        for (const role of this._formatRoles()) this.setLayoutRoleColor(role, value);
    }

    setLayoutFormatLinkColor(value: string): void {
        for (const role of this._formatRoles()) this.setLayoutRoleLinkColor(role, value);
    }

    readonly textCases = REPORT_TEXT_CASES;
    layoutTextCaseOpen = signal(false);

    layoutFormatTextCase(): ReportTextCase {
        return this._layoutRole(this._formatRoles()[0]).textCase;
    }

    setLayoutFormatTextCase(mode: ReportTextCase): void {
        for (const role of this._formatRoles()) this._patchSelectedLayoutRole(role, { textCase: mode });
        this.layoutTextCaseOpen.set(false);
    }

    layoutFormatSize(): number {
        return this.layoutRoleFontSize(this._formatRoles()[0]);
    }

    nudgeLayoutFormatSize(delta: number): void {
        for (const role of this._formatRoles()) {
            this.setLayoutRoleFontSize(role, this.layoutRoleFontSize(role) + delta);
        }
    }

    toggleLayoutFormatMore(): void {
        this.layoutFormatExpanded.update((open) => !open);
        if (!this.layoutFormatExpanded()) this._formatBarOffset = { x: 0, y: 0 };
    }

    onFormatBarDragStart(event: PointerEvent): void {
        if (!this.layoutFormatExpanded()) return;
        event.preventDefault();
        event.stopPropagation();
        this._formatBarDrag = {
            pointerId: event.pointerId,
            originX: event.clientX,
            originY: event.clientY,
            offsetX: this._formatBarOffset.x,
            offsetY: this._formatBarOffset.y,
        };
        (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    }

    onFormatBarDragMove(event: PointerEvent): void {
        const drag = this._formatBarDrag;
        if (!drag || event.pointerId !== drag.pointerId) return;
        this._formatBarOffset = {
            x: drag.offsetX + event.clientX - drag.originX,
            y: drag.offsetY + event.clientY - drag.originY,
        };
    }

    onFormatBarDragEnd(event: PointerEvent): void {
        if (!this._formatBarDrag || event.pointerId !== this._formatBarDrag.pointerId) return;
        this._formatBarDrag = null;
    }

    onLayoutFormatPointerDown(event: PointerEvent): void {
        event.stopPropagation();
        this.closeLayoutContextMenu();
    }

    /**
     * Buttons must not take focus: blurring the text being edited commits it and
     * re-renders the sheet, so the bar can move before the click lands.
     */
    onLayoutFormatMouseDown(event: MouseEvent): void {
        event.stopPropagation();
        const target = event.target as HTMLElement | null;
        if (target?.closest('input, select, textarea, label, [contenteditable="true"], color-hex-field')) return;
        event.preventDefault();
    }

    private _ensureFormatBarLoop(): void {
        if (this._formatBarLoopOn) return;
        this._formatBarLoopOn = true;
        this._zone.runOutsideAngular(() => {
            const tick = (): void => {
                if (!this._formatBarLoopOn) return;
                this._formatBarFrame = requestAnimationFrame(tick);
                const next = this._measureFormatAnchor();
                const prev = this.layoutFormatAnchor();
                const same =
                    (!next && !prev) ||
                    Boolean(
                        next &&
                            prev &&
                            next.opensUp === prev.opensUp &&
                            Math.abs(next.room - prev.room) < 1 &&
                            Math.abs(next.x - prev.x) < 0.5 &&
                            Math.abs(next.y - prev.y) < 0.5
                    );
                if (same) return;
                this._zone.run(() => {
                    if (!next) this._detachFormatBar();
                    this.layoutFormatAnchor.set(next);
                });
            };
            this._formatBarFrame = requestAnimationFrame(tick);
        });
    }

    private _stopFormatBarLoop(): void {
        this._formatBarLoopOn = false;
        if (this._formatBarFrame != null) cancelAnimationFrame(this._formatBarFrame);
        this._formatBarFrame = null;
        this._detachFormatBar();
        if (this.layoutFormatExpanded()) this.layoutFormatExpanded.set(false);
        this._formatBarOffset = { x: 0, y: 0 };
        this._formatBarDrag = null;
        if (this.layoutFormatAnchor() !== null) this.layoutFormatAnchor.set(null);
    }

    private _detachFormatBar(): void {
        this._layoutFormatBarEl?.nativeElement.remove();
        document.querySelectorAll('body > .visita-layout-format-bar').forEach((node) => node.remove());
    }

    /** True when the selection box overlaps the layout canvas scrollport (sheet in view). */
    private _selectionRectVisibleInLayoutViewport(rect: DOMRect): boolean {
        const viewport = this._layoutDocumentViewport?.nativeElement;
        if (!viewport) return true;
        const bounds = viewport.getBoundingClientRect();
        return (
            rect.right > bounds.left &&
            rect.left < bounds.right &&
            rect.bottom > bounds.top &&
            rect.top < bounds.bottom
        );
    }

    private _measureFormatAnchor(): { x: number; y: number; opensUp: boolean; room: number } | null {
        const preview = this._layoutEditorPreview;
        if (!preview || this.step() !== 'layout' || !this.selectedLayoutShowsFormatBar()) return null;
        if (preview.draggingSectionId()) return null;
        const overlay = this.selectedLayoutOverlay();
        const rect = this.selectedLayoutUsesCompactOverlayBar()
            ? preview.overlayAnchorRect(overlay)
            : (() => {
                  const section = this.selectedLayoutSection();
                  return section
                      ? preview.anchorRect(section.id, this.selectedLayoutCellKey(), this.selectedLayoutCellPart())
                      : null;
              })();
        if (!rect || rect.width < 2 || rect.height < 2) return null;
        if (!this._selectionRectVisibleInLayoutViewport(rect)) return null;
        const el = this._layoutFormatBarEl?.nativeElement;
        if (el && el.parentElement !== document.body) document.body.appendChild(el);
        const row = el?.querySelector('[data-format-toolbar]') as HTMLElement | null;
        const toolbarWidth = row?.offsetWidth || el?.offsetWidth || 300;
        const toolbarHeight = row?.offsetHeight || 40;
        const barWidth = Math.max(toolbarWidth, el?.offsetWidth || 0);
        let x = rect.left + rect.width / 2 - toolbarWidth / 2;
        x = Math.min(Math.max(8, x), Math.max(8, window.innerWidth - barWidth - 8));
        const margin = 8;
        const gap = 28;
        let toolbarY = rect.bottom + gap;
        if (toolbarY + toolbarHeight > window.innerHeight - margin) {
            toolbarY = Math.max(margin, rect.top - toolbarHeight - gap);
        }
        const roomBelow = Math.max(0, window.innerHeight - margin - (toolbarY + toolbarHeight));
        const roomAbove = Math.max(0, toolbarY - margin);
        const panel = el?.querySelector('[data-format-more-body]') as HTMLElement | null;
        const panelHeight = panel?.scrollHeight || panel?.offsetHeight || 0;
        const opensUp = panelHeight > roomBelow + 12 && roomAbove > roomBelow;
        const room = Math.min(352, Math.max(96, Math.floor((opensUp ? roomAbove : roomBelow) - 12)));
        const fullHeight = el?.offsetHeight || toolbarHeight;
        const fullWidth = el?.offsetWidth || barWidth;
        let y = opensUp ? Math.max(margin, toolbarY - Math.max(0, fullHeight - toolbarHeight)) : toolbarY;
        x += this._formatBarOffset.x;
        y += this._formatBarOffset.y;
        x = Math.min(Math.max(margin, x), Math.max(margin, window.innerWidth - fullWidth - margin));
        y = Math.min(Math.max(margin, y), Math.max(margin, window.innerHeight - fullHeight - margin));
        return { x, y, opensUp, room };
    }

    private _revealLayoutControls(control: string): void {
        this.layoutEditorFocused.set(true);
        if (this._layoutFocusTimer) clearTimeout(this._layoutFocusTimer);
        this._layoutFocusTimer = setTimeout(() => this.layoutEditorFocused.set(false), 1200);
        const token = ++this._layoutRevealToken;
        const place = (attempt: number) => {
            if (token !== this._layoutRevealToken) return;
            const root = this._layoutEditorPanel?.nativeElement;
            const scroller = this._layoutEditorScroll?.nativeElement;
            if (!root || !scroller) return;
            const target = root.querySelector(`[data-layout-control="${control}"]`) as HTMLElement | null;
            if (!target || !scroller.contains(target)) {
                if (attempt < 4) requestAnimationFrame(() => place(attempt + 1));
                return;
            }
            const next =
                scroller.scrollTop + target.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 8;
            scroller.scrollTop = Math.max(0, next);
            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        };
        queueMicrotask(() => requestAnimationFrame(() => place(0)));
    }

    onLayoutSectionContextMenu(event: { section: ReportSection; x: number; y: number }): void {
        this.onLayoutSectionClick(event.section);
        this._openLayoutContextMenu(event.x, event.y, { sectionId: event.section.id });
    }

    onLayoutCellContextMenu(event: { section: ReportSection; key: string; x: number; y: number }): void {
        this.selectedLayoutSectionId.set(event.section.id);
        this.selectedLayoutCellKey.set(event.key);
        this.selectedLayoutCellPart.set('cell');
        this._focusLayoutEditor(event.section, 'cell');
        this._openLayoutContextMenu(event.x, event.y, { sectionId: event.section.id, cellKey: event.key });
    }

    onLayoutCellPlace(event: {
        section: ReportSection;
        key: string;
        clientX: number;
        clientY: number;
        extract: boolean;
    }): void {
        const point = this._layoutEditorPreview?.canonicalPointAt(event.clientX, event.clientY) ?? null;
        this._placeLayoutItem(event.section, event.key, {
            extract: event.extract,
            point,
            clientX: event.clientX,
            clientY: event.clientY,
        });
    }

    onLayoutOverlayContextMenu(event: { overlay: ReportOverlayId; x: number; y: number }): void {
        this.onLayoutOverlaySelect(event.overlay);
        this._openLayoutContextMenu(event.x, event.y, { overlay: event.overlay });
    }

    onLayoutPaperContextMenu(event: { x: number; y: number }): void {
        this._openLayoutContextMenu(event.x, event.y, this._layoutContextFromSelection());
    }

    onLayoutCanvasContextMenu(event: MouseEvent): void {
        const target = event.target as HTMLElement | null;
        if (target?.closest('report-preview') || target?.closest('.visita-layout-context-menu')) return;
        event.preventDefault();
        this._openLayoutContextMenu(event.clientX, event.clientY, this._layoutContextFromSelection());
    }

    canInsertLayoutImage(): boolean {
        return this.sheetImages().length < 12;
    }

    insertLayoutImageFromMenu(): void {
        if (!this.canInsertLayoutImage()) {
            this.closeLayoutContextMenu();
            return;
        }
        this._pendingSheetImagePoint = this._pointFromContextMenu();
        this.closeLayoutContextMenu();
        this._layoutInsertImageInput?.nativeElement.click();
    }

    insertLayoutTitleFromMenu(): void {
        this._pendingContentPoint = this._pointFromContextMenu();
        this.closeLayoutContextMenu();
        this.addTitleBlock();
    }

    insertLayoutTextFromMenu(): void {
        this._pendingContentPoint = this._pointFromContextMenu();
        this.closeLayoutContextMenu();
        this.addTextBlock();
    }

    insertLayoutDateFromMenu(kind: ReportDateStampKind): void {
        this._pendingContentPoint = this._pointFromContextMenu();
        this.closeLayoutContextMenu();
        this.addDateStampBlock(kind);
    }

    insertLayoutTocFromMenu(): void {
        this._pendingContentPoint = this._pointFromContextMenu();
        this.closeLayoutContextMenu();
        this.addTableOfContents();
    }

    insertLayoutDividerFromMenu(): void {
        this._pendingContentPoint = this._pointFromContextMenu();
        this.closeLayoutContextMenu();
        this.addDividerBlock();
    }

    insertLayoutShapeFromMenu(kind: ReportShapeKind): void {
        this._pendingContentPoint = this._pointFromContextMenu();
        this.closeLayoutContextMenu();
        this.addShapeBlock(kind);
    }

    insertReadyBlockFromMenu(kind: ReadyBlockKind): void {
        this._pendingContentPoint = this._pointFromContextMenu();
        this.closeLayoutContextMenu();
        this.addReadyBlock(kind);
    }

    insertLayoutIconFromMenu(): void {
        this._pendingContentPoint = this._pointFromContextMenu();
        this.closeLayoutContextMenu();
        this.addIconBlock();
    }

    insertLayoutEmojiFromMenu(): void {
        this._pendingContentPoint = this._pointFromContextMenu();
        this.closeLayoutContextMenu();
        this.addEmojiBlock();
    }

    private _pointFromContextMenu(): { x: number; y: number; page: number } | null {
        const menu = this.layoutContextMenu();
        if (!menu) return null;
        return (
            this._layoutEditorPreview?.canonicalPointAt(menu.originX, menu.originY) ?? {
                x: 48,
                y: 48,
                page: 0,
            }
        );
    }

    canCopyLayoutContextTarget(): boolean {
        const menu = this.layoutContextMenu();
        if (menu?.cellKey) return true;
        const section = this._layoutContextSection() ?? this.selectedLayoutSection();
        if (section && !this.isLayoutLayerLocked(`sec:${section.id}`)) return true;
        return Boolean(this.layoutContextSheetImage() || this.selectedSheetImage());
    }

    canCopySelectedLayout(): boolean {
        return Boolean(this.selectedLayoutSection()) && !this._selectionIsLocked();
    }

    copyLayoutContextTarget(): void {
        const menu = this.layoutContextMenu();
        const source = this._layoutContextSection() ?? this.selectedLayoutSection();
        const image = this.layoutContextSheetImage() ?? this.selectedSheetImage();
        if (source && menu?.cellKey) {
            this._rememberLayoutCopy({
                sections: [],
                images: [],
                item: { section: cloneLayoutSectionDynamic(source), key: menu.cellKey },
            });
        } else if (source && !this.isLayoutLayerLocked(`sec:${source.id}`)) {
            this._rememberLayoutCopy({ sections: [cloneLayoutSectionDynamic(source)], images: [], item: null });
        } else if (image) {
            this._rememberLayoutCopy({
                sections: [],
                images: [JSON.parse(JSON.stringify(image)) as ReportSheetImage],
                item: null,
            });
        }
        this.closeLayoutContextMenu();
    }

    canPasteLayout(): boolean {
        const clip = this._layoutClipboard();
        if (!clip) return false;
        return clip.sections.length > 0 || clip.images.length > 0 || clip.item != null;
    }

    /** Puts the copied block on the sheet, at the menu point when there is one. */
    pasteLayoutClipboard(): void {
        const clip = this._layoutClipboard();
        if (!clip) return;
        const point = this._pointFromContextMenu();
        this.closeLayoutContextMenu();
        if (clip.item) {
            this._placeLayoutItem(clip.item.section, clip.item.key, { extract: false, point });
            return;
        }
        const origin = clip.sections[0]?.frame ?? null;
        const imageOrigin = clip.images[0];
        const baseX = origin?.x ?? imageOrigin?.x ?? 0;
        const baseY = origin?.y ?? imageOrigin?.y ?? 0;
        const basePage = origin?.page ?? imageOrigin?.page ?? 0;
        for (const source of clip.sections) {
            const frame = source.frame;
            this._duplicateLayoutSection(
                source,
                point
                    ? {
                          x: point.x + ((frame?.x ?? 0) - baseX),
                          y: point.y + ((frame?.y ?? 0) - baseY),
                          page: point.page + ((frame?.page ?? 0) - basePage),
                      }
                    : null
            );
        }
        for (const image of clip.images) {
            this._duplicateSheetImage(
                image,
                point
                    ? {
                          x: point.x + ((image.x ?? 0) - baseX),
                          y: point.y + ((image.y ?? 0) - baseY),
                          page: point.page + ((image.page ?? 0) - basePage),
                      }
                    : null
            );
        }
    }

    private _rememberLayoutCopy(clip: {
        sections: ReportSection[];
        images: ReportSheetImage[];
        item: { section: ReportSection; key: string } | null;
    }): void {
        this._layoutClipboard.set(clip);
    }

    extractLayoutContextItem(): void {
        const menu = this.layoutContextMenu();
        const source = this._layoutContextSection();
        if (!source || !menu?.cellKey) {
            this.closeLayoutContextMenu();
            return;
        }
        this._placeLayoutItem(source, menu.cellKey, { extract: true });
        this.closeLayoutContextMenu();
    }

    copySelectedLayoutItem(): void {
        const source = this.selectedLayoutSection();
        const key = this.selectedLayoutCellKey();
        if (!source || !key) return;
        this._rememberLayoutCopy({
            sections: [],
            images: [],
            item: { section: cloneLayoutSectionDynamic(source), key },
        });
    }

    extractSelectedLayoutItem(): void {
        const source = this.selectedLayoutSection();
        const key = this.selectedLayoutCellKey();
        if (!source || !key) return;
        this._placeLayoutItem(source, key, { extract: true });
    }

    private _placeLayoutItem(
        source: ReportSection,
        key: string,
        options: {
            extract: boolean;
            point?: { x: number; y: number; page: number } | null;
            clientX?: number;
            clientY?: number;
        }
    ): void {
        if (
            options.clientX != null &&
            options.clientY != null &&
            this._reparentLayoutItem(source, key, options)
        ) {
            return;
        }
        const dataPath = joinReportDataPath(source.dataPath, key);
        if (!dataPath) return;
        const override = source.keyOverrides?.[key];
        const label = override?.label || this._layoutItemLabel(source, key);
        const isTable =
            collectLayoutSheetItems(valueAtDataPath(this.previewData(), source.dataPath), { hiddenKeys: [] }).find(
                (item) => item.key === key
            )?.kind === 'table' || itemHasNestedLayoutKeys(source.keyOverrides, key);
        const origin = source.frame;
        const point = options.point;
        const lastField = [...this.layoutSections()]
            .reverse()
            .find((section) => section.type === 'field' && section.frame)?.frame;
        const itemWidth = isTable ? Math.max(360, origin?.width ?? 420) : 220;
        const itemHeight = isTable ? 180 : 56;
        const stacked = lastField
            ? {
                  page: lastField.page ?? origin?.page ?? 0,
                  x: lastField.x ?? (origin?.x ?? 32) + Math.min(240, (origin?.width ?? 200) * 0.45),
                  y: (lastField.y ?? 0) + (lastField.height ?? 56) + 12,
                  width: itemWidth,
                  height: itemHeight,
              }
            : {
                  page: origin?.page ?? 0,
                  x: (origin?.x ?? 32) + Math.min(240, (origin?.width ?? 200) * 0.45),
                  y: (origin?.y ?? 32) + 28,
                  width: itemWidth,
                  height: itemHeight,
              };
        const frame: ReportSectionFrame = this._fitFrameOnSheet(
            point
                ? { page: point.page, x: point.x, y: point.y, width: itemWidth, height: itemHeight }
                : stacked
        );
        const topZ = this._topLayoutZ();
        const field = layoutItemSectionFromBlock(source, key, {
            id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            dataPath,
            isTable,
            label,
            zIndex: clampReportSheetZ(topZ + 1),
        });
        field.order = this.layoutSections().length;
        field.frame = frame;
        if (isTable) {
            const extracted = extractedTableColumns(valueAtDataPath(this.previewData(), source.dataPath), key, {
                keyOrder: source.keyOrder,
                hiddenKeys: source.hiddenKeys,
                keyOverrides: source.keyOverrides,
            });
            if (extracted.columns.length) field.columns = extracted.columns;
            if (extracted.hiddenKeys.length) field.hiddenKeys = extracted.hiddenKeys;
        }
        this.layoutSections.update((list) => {
            const next = list.map((section) => {
                if (!options.extract || section.id !== source.id) return section;
                return { ...section, hiddenKeys: setHiddenParamKey(section.hiddenKeys, key, false) };
            });
            return [...next, field].map((section, order) => ({ ...section, order }));
        });
        this.selectedLayoutSectionId.set(field.id);
        this.selectedLayoutCellKey.set(null);
        this.selectedLayoutCellPart.set('cell');
        this._focusLayoutEditor(field, 'block');
    }

    private _reparentLayoutItem(
        source: ReportSection,
        key: string,
        options: { extract: boolean; clientX?: number; clientY?: number }
    ): boolean {
        if (options.clientX == null || options.clientY == null) return false;
        const targetId = this._layoutEditorPreview?.sectionIdAt(options.clientX, options.clientY);
        if (!targetId) return false;
        if (targetId === source.id) return true;
        const target = this.layoutSections().find((section) => section.id === targetId);
        if (!target || !LAYOUT_HOST_SECTION_TYPES.has(target.type)) return false;
        const destKey = relativeLayoutItemKey(source.dataPath, target.dataPath, key);
        if (!destKey) return false;
        const override = source.keyOverrides?.[key];
        this.layoutSections.update((list) =>
            list.map((section) => {
                if (section.id === source.id) {
                    if (!options.extract) return section;
                    return { ...section, hiddenKeys: setHiddenParamKey(section.hiddenKeys, key, false) };
                }
                if (section.id !== target.id) return section;
                const keyOverrides = { ...(section.keyOverrides ?? {}) };
                if (override) {
                    const rest = stripFixedOverrideValue(override);
                    if (Object.keys(rest).length) keyOverrides[destKey] = rest;
                }
                for (const [storedKey, value] of Object.entries(source.keyOverrides ?? {})) {
                    const nextKey = remapLayoutOverrideKey(storedKey, key, destKey);
                    if (nextKey !== storedKey) keyOverrides[nextKey] = stripFixedOverrideValue(value);
                }
                const visible = collectLayoutSheetItems(valueAtDataPath(this.previewData(), section.dataPath), {
                    hiddenKeys: setHiddenParamKey(section.hiddenKeys, destKey, true),
                    keyOrder: section.keyOrder,
                }).map((item) => item.key);
                if (!visible.includes(destKey)) visible.push(destKey);
                else {
                    const from = visible.indexOf(destKey);
                    visible.splice(from, 1);
                    visible.push(destKey);
                }
                const allKeys = collectLayoutSheetItems(valueAtDataPath(this.previewData(), section.dataPath), {
                    hiddenKeys: [],
                }).map((item) => item.key);
                const seed = sortByKeyOrder(allKeys, section.keyOrder, (itemKey) => itemKey);
                return {
                    ...section,
                    hiddenKeys: setHiddenParamKey(section.hiddenKeys, destKey, true),
                    keyOrder: applyVisibleKeyReorder(seed, visible),
                    keyOverrides,
                };
            })
        );
        this.selectedLayoutSectionId.set(target.id);
        this.selectedLayoutCellKey.set(destKey);
        this.selectedLayoutCellPart.set('cell');
        this._focusLayoutEditor(target, 'cell');
        return true;
    }

    private _layoutItemLabel(source: ReportSection, key: string): string {
        const items = collectLayoutSheetItems(valueAtDataPath(this.previewData(), source.dataPath), {
            hiddenKeys: [],
        });
        const found = items.find((item) => item.key === key);
        return displayParamLabel(key, found?.label);
    }

    copySelectedLayoutSection(): void {
        const source = this.selectedLayoutSection();
        if (!source || this.isLayoutLayerLocked(`sec:${source.id}`)) return;
        this._rememberLayoutCopy({ sections: [cloneLayoutSectionDynamic(source)], images: [], item: null });
    }

    copySelectedLayoutItems(event?: Event): void {
        event?.stopPropagation();
        const sectionIds = new Set(this.selectedLayoutSectionIds());
        const primarySection = this.selectedLayoutSectionId();
        if (primarySection) sectionIds.add(primarySection);
        const sections = this.layoutSections().filter(
            (section) => sectionIds.has(section.id) && !this.isLayoutLayerLocked(`sec:${section.id}`)
        );
        const overlayIds = new Set(this.selectedLayoutOverlayIds());
        const primaryOverlay = this.selectedLayoutOverlay();
        if (primaryOverlay) overlayIds.add(primaryOverlay);
        const images: ReportSheetImage[] = [];
        for (const id of overlayIds) {
            if (!id.startsWith('img:') || this.isLayoutLayerLocked(id)) continue;
            const image = this.sheetImages().find((item) => item.id === id.slice(4));
            if (image) images.push(JSON.parse(JSON.stringify(image)) as ReportSheetImage);
        }
        if (!sections.length && !images.length) return;
        this._rememberLayoutCopy({
            sections: sections.map((section) => cloneLayoutSectionDynamic(section)),
            images,
            item: null,
        });
    }

    private _duplicateSheetImage(
        source: ReportSheetImage,
        at?: { x: number; y: number; page: number } | null
    ): void {
        if (!this.canInsertLayoutImage()) return;
        const copy = JSON.parse(JSON.stringify(source)) as ReportSheetImage;
        copy.id = `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        copy.layerName = this._copiedLayerName(copy.layerName);
        copy.x = at ? at.x : (copy.x ?? 0) + 16;
        copy.y = at ? at.y : (copy.y ?? 0) + 16;
        if (at) copy.page = at.page;
        copy.zIndex = clampReportSheetZ(this._topLayoutZ() + 1);
        this._state.sheetImages.update((list) => [...list, copy]);
        this.selectedLayoutOverlay.set(`img:${copy.id}`);
        this.selectedLayoutOverlayIds.set([`img:${copy.id}`]);
    }

    private _duplicateLayoutSection(
        source: ReportSection,
        at?: { x: number; y: number; page: number } | null
    ): void {
        const copy = cloneLayoutSectionDynamic(source);
        const prefix =
            source.type === 'header'
                ? 'titulo'
                : source.type === 'text'
                  ? 'texto'
                  : source.type === 'divider'
                    ? 'linea'
                    : source.type === 'shape'
                      ? 'forma'
                      : 'bloque';
        copy.id = `${prefix}-copia-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        copy.layerName = this._copiedLayerName(copy.layerName);
        if (copy.frame) {
            copy.frame = this._fitFrameOnSheet(
                at
                    ? { ...copy.frame, x: at.x, y: at.y, page: at.page }
                    : { ...copy.frame, x: (copy.frame.x ?? 0) + 16, y: (copy.frame.y ?? 0) + 16 }
            );
        }
        const topZ = this._topLayoutZ();
        copy.style = { ...(copy.style ?? {}), zIndex: clampReportSheetZ(topZ + 1) };
        this.layoutSections.update((list) => {
            const index = list.findIndex((section) => section.id === source.id);
            const next = [...list];
            next.splice(index < 0 ? next.length : index + 1, 0, copy);
            return next.map((section, order) => ({ ...section, order }));
        });
        this.selectedLayoutSectionId.set(copy.id);
        this._focusLayoutEditor(copy, 'block');
    }

    layoutContextSection(): ReportSection | null {
        const id = this.layoutContextMenu()?.sectionId;
        if (!id) return null;
        return this.layoutSections().find((section) => section.id === id) ?? null;
    }

    layoutContextSheetImage(): ReportSheetImage | null {
        const overlay = this.layoutContextMenu()?.overlay;
        if (!overlay?.startsWith('img:')) return null;
        const id = overlay.slice(4);
        return this.sheetImages().find((item) => item.id === id) ?? null;
    }

    layoutContextAllowsImageRules(): boolean {
        const menu = this.layoutContextMenu();
        if (menu?.cellKey) return false;
        const section = this.layoutContextSection();
        if (section?.type === 'image') return true;
        return Boolean(this.layoutContextSheetImage());
    }

    selectedSheetImageRuleCount(): number {
        return this.selectedSheetImage()?.valueRules?.length ?? 0;
    }

    private _layoutContextSection(): ReportSection | null {
        return this.layoutContextSection();
    }

    openImageRulesFromContextMenu(): void {
        const section = this.layoutContextSection();
        const sheet = this.layoutContextSheetImage();
        if (section?.type === 'image') {
            this.onLayoutSectionClick(section);
            this.closeLayoutContextMenu();
            queueMicrotask(() => this.openSelectedImageRules());
            return;
        }
        if (sheet) {
            this.onLayoutOverlaySelect(this.imageOverlayId(sheet.id));
            this.closeLayoutContextMenu();
            queueMicrotask(() => this._openSheetImageRules(sheet));
            return;
        }
        this.closeLayoutContextMenu();
    }

    openShapeRulesFromContextMenu(): void {
        const section = this.layoutContextSection();
        if (section?.type !== 'shape') {
            this.closeLayoutContextMenu();
            return;
        }
        this.onLayoutSectionClick(section);
        this.closeLayoutContextMenu();
        queueMicrotask(() => this.openSelectedShapeRules());
    }

    onLayoutLayerContextMenu(section: ReportSection, event: MouseEvent): void {
        if (this.isLayoutLayerLocked(`sec:${section.id}`)) return;
        event.preventDefault();
        event.stopPropagation();
        this.onLayoutSectionClick(section);
        this._openLayoutContextMenu(event.clientX, event.clientY, { sectionId: section.id });
    }

    closeLayoutContextMenu(): void {
        if (this._contextMoreCloseTimer) clearTimeout(this._contextMoreCloseTimer);
        this._contextMoreCloseTimer = null;
        this.layoutContextMenu.set(null);
        this.layoutContextMenuMore.set(false);
    }

    openLayoutContextMenuMore(event?: Event): void {
        event?.stopPropagation();
        if (this._contextMoreCloseTimer) clearTimeout(this._contextMoreCloseTimer);
        this._contextMoreCloseTimer = null;
        const trigger = this._layoutContextMoreBtn?.nativeElement.getBoundingClientRect();
        if (trigger) {
            this.layoutContextMoreX.set(trigger.right + 4);
            this.layoutContextMoreY.set(trigger.top);
        }
        this.layoutContextMenuMore.set(true);
        queueMicrotask(() =>
            requestAnimationFrame(() => {
                this._placeLayoutContextMore();
                requestAnimationFrame(() => this._placeLayoutContextMore());
            })
        );
    }

    scheduleCloseLayoutContextMenuMore(): void {
        if (this._contextMoreCloseTimer) clearTimeout(this._contextMoreCloseTimer);
        this._contextMoreCloseTimer = setTimeout(() => {
            this._contextMoreCloseTimer = null;
            const panel = this._layoutContextMorePanel?.nativeElement;
            const active = document.activeElement;
            if (panel && active instanceof Node && panel.contains(active)) return;
            this.layoutContextMenuMore.set(false);
        }, 180);
    }

    deleteSelectedLayoutTarget(): void {
        if (this._selectionIsLocked()) return;
        const overlay = this.selectedLayoutOverlay();
        if (overlay === 'logo') {
            this.clearLogo();
            this.selectedLayoutOverlay.set(null);
            this.layoutEditorKind.set(null);
            return;
        }
        if (overlay === 'watermark') {
            this.setWatermarkEnabled(false);
            this.selectedLayoutOverlay.set(null);
            this.layoutEditorKind.set(null);
            return;
        }
        if (overlay === 'signature') {
            this.clearSignature();
            this.selectedLayoutOverlay.set(null);
            this.layoutEditorKind.set(null);
            return;
        }
        if (overlay?.startsWith('img:')) {
            this.clearSheetImage(overlay.slice(4));
            this.layoutEditorKind.set(null);
            return;
        }
        if (this.selectedLayoutSection()) {
            if (this._selectedTitleIsHeadingOnly()) return;
            this.removeSelectedLayoutSection();
        }
    }

    deleteLayoutContextTarget(): void {
        const menu = this.layoutContextMenu();
        if (!menu) return;
        if (menu.cellKey && menu.sectionId) {
            this.selectedLayoutSectionId.set(menu.sectionId);
            this.selectedLayoutCellKey.set(menu.cellKey);
            this.setLayoutParamVisible(menu.cellKey, false);
        } else if (menu.sectionId) {
            this.selectedLayoutSectionId.set(menu.sectionId);
            this.removeSelectedLayoutSection();
        } else if (menu.overlay === 'logo') {
            this.clearLogo();
            this.selectedLayoutOverlay.set(null);
            this.layoutEditorKind.set(null);
        } else if (menu.overlay === 'watermark') {
            this.setWatermarkEnabled(false);
            this.selectedLayoutOverlay.set(null);
            this.layoutEditorKind.set(null);
        } else if (menu.overlay === 'signature') {
            this.clearSignature();
            this.selectedLayoutOverlay.set(null);
            this.layoutEditorKind.set(null);
        } else if (menu.overlay?.startsWith('hdr:')) {
            this.removeHeaderLogo(menu.overlay.slice(4));
            this.selectedLayoutOverlay.set(null);
            this.layoutEditorKind.set(null);
        } else if (menu.overlay?.startsWith('img:')) {
            this.clearSheetImage(menu.overlay.slice(4));
            this.layoutEditorKind.set(null);
        }
        this.closeLayoutContextMenu();
    }

    @HostListener('document:pointerdown', ['$event'])
    onDocumentPointerDown(event: PointerEvent): void {
        if (!this.layoutContextMenu()) return;
        if (event.button === 2) return;
        const target = event.target as HTMLElement | null;
        if (target?.closest('.visita-layout-context-menu')) return;
        this.closeLayoutContextMenu();
    }

    @HostListener('document:pointermove', ['$event'])
    onDocumentPointerMove(event: PointerEvent): void {
        if (!this._endpointHoverArmed) return;
        this._armEndpointHover(event);
    }

    @HostListener('document:keydown.escape')
    onDocumentEscape(): void {
        if (this.templateBrowse()) {
            this.closeTemplateBrowse();
            return;
        }
        this.closeLayoutContextMenu();
    }

    @HostListener('window:beforeunload', ['$event'])
    onBeforeUnload(event: BeforeUnloadEvent): void {
        if (!this.isReportStudio()) return;
        if (this.templateChoice() === 'scratch') {
            this._persistLayoutDraft(this._layoutDesignSnapshot());
        }
        if (!this._layoutLooksUnsaved()) return;
        event.preventDefault();
        event.returnValue = this._transloco.translate('visitaGuide.layoutUnsavedLeave');
    }

    private _layoutDesignSnapshot(): LayoutDesignSnapshot {
        return {
            sections: cloneReportValue(this.layoutSections()),
            reportTitle: this.reportTitle(),
            primaryColor: this.primaryColor(),
            identityColor: this.identityColor(),
            pageBackgroundColor: this.pageBackgroundColor(),
            logoDataUrl: this.logoDataUrl(),
            logoX: this.logoX(),
            logoY: this.logoY(),
            logoWidth: this.logoWidth(),
            logoHeight: this.logoHeight(),
            logoRotation: this.logoRotation(),
            sheetImages: cloneReportValue(this.sheetImages()),
            headerLogos: cloneReportValue(this.headerLogos()),
            legend: this.legend(),
            legendPosition: this.legendPosition(),
            termsAndConditions: this.termsAndConditions(),
            termsPosition: this.termsPosition(),
            watermarkEnabled: this.watermarkEnabled(),
            watermarkType: this.watermarkType(),
            watermarkLogo: this.watermarkLogo(),
            watermarkText: this.watermarkText(),
            watermarkOpacity: this.watermarkOpacity(),
            watermarkPattern: this.watermarkPattern(),
            watermarkX: this.watermarkX(),
            watermarkY: this.watermarkY(),
            watermarkWidth: this.watermarkWidth(),
            watermarkHeight: this.watermarkHeight(),
            watermarkRotation: this.watermarkRotation(),
            showPageNumbers: this.showPageNumbers(),
            pageNumberPosition: this.pageNumberPosition(),
            pageNumberDivider: this.pageNumberDivider(),
            pageSize: this.pageSize(),
            orientation: this.orientation(),
            pdfEngine: this.pdfEngine(),
            securityEnabled: this.securityEnabled(),
            securityPassword: this.securityPassword(),
            signatureEnabled: this.signatureEnabled(),
            signatureImage: this.signatureImage(),
            signatureX: this.signatureX(),
            signatureY: this.signatureY(),
            signatureWidth: this.signatureWidth(),
            signatureHeight: this.signatureHeight(),
            signaturePage: this.signaturePage(),
            reportTheme: this.reportTheme(),
            renderMode: this.renderMode(),
            systemBranding: cloneReportValue(this.systemBranding()),
            language: this.reportLanguage(),
            scoreScale: this.scoreSettings().format,
            themeTokens: this.themeTokens(),
            scoreSettings: this.scoreSettings(),
            layoutOverlayZ: { ...this.layoutOverlayZ() },
            layoutLayerFlags: cloneReportValue(this.layoutLayerFlags()),
        };
    }

    private _queueLayoutHistory(snapshot: LayoutDesignSnapshot): void {
        if (this._layoutHistoryApplying) return;
        const json = JSON.stringify(snapshot);
        if (this._layoutHistory.length === 0) {
            this._layoutHistory = [json];
            this._layoutHistoryIndex = 0;
            this._syncLayoutHistoryFlags();
            return;
        }
        if (json === this._layoutHistory[this._layoutHistoryIndex]) return;
        this._layoutHistoryPending = json;
        if (this._layoutHistoryTimer) clearTimeout(this._layoutHistoryTimer);
        this._layoutHistoryTimer = setTimeout(() => {
            this._layoutHistoryTimer = null;
            this._flushLayoutHistory();
        }, LAYOUT_HISTORY_DEBOUNCE_MS);
    }

    private _flushLayoutHistory(): void {
        if (this._layoutHistoryTimer) {
            clearTimeout(this._layoutHistoryTimer);
            this._layoutHistoryTimer = null;
        }
        const json = this._layoutHistoryPending;
        this._layoutHistoryPending = null;
        if (!json || json === this._layoutHistory[this._layoutHistoryIndex]) return;
        this._layoutHistory = this._layoutHistory.slice(0, this._layoutHistoryIndex + 1);
        this._layoutHistory.push(json);
        if (this._layoutHistory.length > LAYOUT_HISTORY_LIMIT) {
            this._layoutHistory.shift();
        }
        this._layoutHistoryIndex = this._layoutHistory.length - 1;
        this._syncLayoutHistoryFlags();
    }

    private _resetLayoutHistory(): void {
        if (this._layoutHistoryTimer) {
            clearTimeout(this._layoutHistoryTimer);
            this._layoutHistoryTimer = null;
        }
        this._layoutHistoryPending = null;
        this._layoutHistory = [];
        this._layoutHistoryIndex = -1;
        this.canUndoLayout.set(false);
        this.canRedoLayout.set(false);
    }

    private _syncLayoutHistoryFlags(): void {
        this.canUndoLayout.set(this._layoutHistoryIndex > 0);
        this.canRedoLayout.set(this._layoutHistoryIndex >= 0 && this._layoutHistoryIndex < this._layoutHistory.length - 1);
    }

    private _applyLayoutSnapshot(json: string): void {
        const snapshot = JSON.parse(json) as LayoutDesignSnapshot;
        this._layoutHistoryApplying = true;
        this.layoutSections.set(
            cloneReportValue(snapshot.sections ?? []).map((section, index) => ({ ...section, order: index }))
        );
        this._state.reportTitle.set(snapshot.reportTitle);
        this._state.primaryColor.set(snapshot.primaryColor);
        this._state.identityColor.set(snapshot.identityColor || '#000000');
        this._state.pageBackgroundColor.set(snapshot.pageBackgroundColor);
        this._state.logoDataUrl.set(snapshot.logoDataUrl);
        this._state.logoX.set(snapshot.logoX);
        this._state.logoY.set(snapshot.logoY);
        this._state.logoWidth.set(snapshot.logoWidth);
        this._state.logoHeight.set(snapshot.logoHeight);
        this._state.logoRotation.set(snapshot.logoRotation);
        this._state.sheetImages.set(cloneReportValue(snapshot.sheetImages ?? []));
        const draftFonts = (snapshot as { customFonts?: ReportCustomFont[] }).customFonts;
        if (Array.isArray(draftFonts)) this._state.customFonts.set(sanitizeCustomFonts(draftFonts));
        this._state.headerLogos.set(cloneReportValue(snapshot.headerLogos ?? []));
        this._state.legend.set(snapshot.legend);
        this._state.legendPosition.set(snapshot.legendPosition ?? 'left');
        this._state.termsAndConditions.set(snapshot.termsAndConditions ?? '');
        this._state.termsPosition.set(snapshot.termsPosition ?? 'left');
        this._state.watermarkEnabled.set(snapshot.watermarkEnabled);
        this._state.watermarkType.set(snapshot.watermarkType);
        this._state.watermarkLogo.set(snapshot.watermarkLogo ?? null);
        this._state.watermarkText.set(snapshot.watermarkText);
        this._state.watermarkOpacity.set(snapshot.watermarkOpacity);
        this._state.watermarkPattern.set(snapshot.watermarkPattern);
        this._state.watermarkX.set(snapshot.watermarkX);
        this._state.watermarkY.set(snapshot.watermarkY);
        this._state.watermarkWidth.set(snapshot.watermarkWidth);
        this._state.watermarkHeight.set(snapshot.watermarkHeight);
        this._state.watermarkRotation.set(snapshot.watermarkRotation);
        this._state.showPageNumbers.set(snapshot.showPageNumbers);
        this._state.pageNumberPosition.set(snapshot.pageNumberPosition ?? 'bottom-center');
        this._state.pageNumberDivider.set(snapshot.pageNumberDivider === true);
        this._state.pageSize.set(snapshot.pageSize ?? 'A4');
        this._state.orientation.set(snapshot.orientation ?? 'portrait');
        this._state.pdfEngine.set(snapshot.pdfEngine ?? 'puppeteer');
        this._state.securityEnabled.set(Boolean(snapshot.securityEnabled));
        this._state.securityPassword.set(snapshot.securityPassword ?? '');
        this._state.signatureEnabled.set(Boolean(snapshot.signatureEnabled));
        this._state.signatureImage.set(snapshot.signatureImage ?? null);
        this._state.signatureX.set(snapshot.signatureX ?? 48);
        this._state.signatureY.set(snapshot.signatureY ?? 720);
        this._state.signatureWidth.set(snapshot.signatureWidth ?? 160);
        this._state.signatureHeight.set(snapshot.signatureHeight ?? 64);
        this._state.signaturePage.set(snapshot.signaturePage ?? 0);
        if (snapshot.renderMode === 'system_dossier' || snapshot.renderMode === 'builder') {
            this._state.renderMode.set(snapshot.renderMode);
        }
        if (snapshot.systemBranding) {
            this._state.systemBranding.set({
                ...defaultSystemBranding(),
                ...cloneReportValue(snapshot.systemBranding),
            });
        }
        const parsedTheme = extractReportThemeConfig(
            snapshot.reportTheme,
            snapshot.themeTokens,
            snapshot.scoreSettings,
            snapshot.scoreScale
        );
        if (parsedTheme.themeId) {
            this._state.reportTheme.set(parsedTheme.themeId);
            this._state.themeTokens.set(parsedTheme.tokens);
            this._themeAppliedExplicitly.set(true);
        } else {
            this._themeAppliedExplicitly.set(false);
            if (snapshot.themeTokens) {
                this._state.themeTokens.set({ ...defaultThemeTokens(this.reportTheme()), ...snapshot.themeTokens });
            } else if (snapshot.language) {
                this._state.themeTokens.update((tokens) => ({ ...tokens, locale: snapshot.language! }));
            }
        }
        if (snapshot.scoreSettings) this._state.scoreSettings.set(parsedTheme.scoreSettings);
        else if (snapshot.scoreScale === 'unit' || snapshot.scoreScale === 'percent') {
            this._state.scoreSettings.update((current) => ({ ...current, format: snapshot.scoreScale! }));
        }
        this.layoutOverlayZ.set({ ...(snapshot.layoutOverlayZ ?? {}) });
        this.layoutLayerFlags.set(cloneReportValue(snapshot.layoutLayerFlags ?? {}));
        this._signatureAnchored = true;
        queueMicrotask(() => {
            this._layoutHistoryApplying = false;
        });
    }

    private _persistLayoutDraft(snapshot: LayoutDesignSnapshot): void {
        const choice = this.templateChoice();
        const templateId = choice === 'scratch' ? null : this.selectedTemplate()?._id ?? null;
        writeScratchDraft({ ...snapshot, customFonts: this._draftFonts(), templateId, templateChoice: choice });
    }

    /** sessionStorage holds ~5 MB; large uploaded fonts stay out of the draft and live only on the saved template. */
    private _draftFonts(): ReportCustomFont[] {
        const fonts = this.customFonts();
        const size = fonts.reduce((total, font) => total + font.url.length, 0);
        return size < 1_500_000 ? fonts : fonts.filter((font) => font.source !== 'file');
    }

    private _customFontsFingerprint(): string {
        return this.customFonts()
            .map((font) => `${font.family}|${font.source}|${font.url.length}|${font.url.slice(-32)}`)
            .join(';');
    }

    private _markLayoutClean(): void {
        this._layoutSavedFingerprint = JSON.stringify(this._layoutDesignSnapshot()) + this._customFontsFingerprint();
    }

    private _layoutLooksUnsaved(): boolean {
        if (!this.layoutSections().length && !this.reportTitle()) return false;
        const current = JSON.stringify(this._layoutDesignSnapshot()) + this._customFontsFingerprint();
        return current !== this._layoutSavedFingerprint;
    }

    canLeaveGuide(nextUrl = ''): Promise<boolean> {
        if (this._layoutLeaveConfirmed) return Promise.resolve(true);
        if (!this._shouldPromptLayoutLeave()) return Promise.resolve(true);
        if (this._nextUrlKeepsLayoutSession(nextUrl)) return Promise.resolve(true);
        if (this._layoutLeavePrompt) return this._layoutLeavePrompt;
        this._layoutLeavePrompt = this._confirmDiscardLayout().finally(() => {
            this._layoutLeavePrompt = null;
        });
        return this._layoutLeavePrompt;
    }

    private _shouldPromptLayoutLeave(): boolean {
        return this.isReportStudio() && this._layoutLooksUnsaved();
    }

    private _nextUrlKeepsLayoutSession(nextUrl: string): boolean {
        if (!nextUrl) return false;
        const path = nextUrl.split('?')[0].replace(/\/$/, '');
        if (
            path.endsWith('/guide/layout') ||
            path.endsWith('/guide/generate') ||
            path.endsWith('/guide/preview') ||
            path.endsWith('/guide/customize') ||
            path.endsWith('/guide/include')
        ) {
            return true;
        }
        if (
            this.editingEndpointsFromLayout() &&
            (path.endsWith('/guide/country') || path.endsWith('/guide/entity') || path.endsWith('/guide/endpoints'))
        ) {
            return true;
        }
        if (
            this.consultThenReturnToLayout() &&
            (path.endsWith('/guide/input') || path.endsWith('/guide/consult') || path.endsWith('/guide/results'))
        ) {
            return true;
        }
        return false;
    }

    private async _confirmDiscardLayout(): Promise<boolean> {
        const result = await firstValueFrom(
            this._confirm
                .open({
                    title: this._transloco.translate('visitaGuide.layoutUnsavedTitle'),
                    message: this._transloco.translate('visitaGuide.layoutUnsavedMessage'),
                    icon: { show: true, name: 'heroicons_outline:exclamation-triangle', color: 'warn' },
                    dismissible: true,
                    actions: {
                        confirm: {
                            show: true,
                            label: this._transloco.translate('visitaGuide.layoutUnsavedDiscard'),
                            color: 'warn',
                        },
                        cancel: {
                            show: true,
                            label: this._transloco.translate('visitaGuide.layoutUnsavedStay'),
                        },
                    },
                })
                .afterClosed()
        );
        const leave = result === 'confirmed';
        if (leave) this._layoutLeaveConfirmed = true;
        return leave;
    }

    private _restoreLayoutDraftIfAny(): boolean {
        const choice = this.templateChoice();
        if (choice !== 'scratch') return false;
        const draft = readScratchDraft();
        const templateId = this.selectedTemplate()?._id ?? null;
        if (!draftMatchesSession(draft, templateId, choice)) return false;
        this._applyLayoutSnapshot(JSON.stringify(draft));
        return true;
    }

    private _layoutContextFromSelection(): {
        sectionId?: string;
        overlay?: ReportOverlayId;
        cellKey?: string;
    } {
        const overlay = this.selectedLayoutOverlay();
        if (overlay) return { overlay };
        const sectionId = this.selectedLayoutSectionId() ?? undefined;
        const cellKey = this.selectedLayoutCellKey() ?? undefined;
        return { sectionId, cellKey: cellKey || undefined };
    }

    private _openLayoutContextMenu(
        x: number,
        y: number,
        target: { sectionId?: string; overlay?: ReportOverlayId; cellKey?: string }
    ): void {
        this.layoutContextMenuMore.set(false);
        this.layoutContextMenu.set({
            x,
            y,
            originX: x,
            originY: y,
            ...target,
        });
        queueMicrotask(() => requestAnimationFrame(() => this._fitLayoutContextMenu()));
    }

    private _fitLayoutContextMenu(): void {
        const menu = this.layoutContextMenu();
        const el = this._layoutContextMenuEl?.nativeElement;
        if (!menu || !el) return;
        if (el.parentElement !== document.body) {
            document.body.appendChild(el);
        }
        const pad = 8;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const maxHeight = Math.max(120, vh - pad * 2);
        el.style.maxHeight = `${maxHeight}px`;
        const rect = el.getBoundingClientRect();
        const width = rect.width;
        const height = Math.min(rect.height, maxHeight);
        let nextX = menu.originX;
        let nextY = menu.originY;
        if (nextX + width > vw - pad) nextX = menu.originX - width;
        if (nextY + height > vh - pad) nextY = menu.originY - height;
        nextX = Math.min(Math.max(pad, nextX), Math.max(pad, vw - width - pad));
        nextY = Math.min(Math.max(pad, nextY), Math.max(pad, vh - height - pad));
        if (menu.x === nextX && menu.y === nextY && menu.maxHeight === maxHeight) return;
        this.layoutContextMenu.set({ ...menu, x: nextX, y: nextY, maxHeight });
    }

    private _placeLayoutContextMore(): void {
        const trigger = this._layoutContextMoreBtn?.nativeElement;
        const panel = this._layoutContextMorePanel?.nativeElement;
        if (!trigger || !panel) return;
        if (panel.parentElement !== document.body) document.body.appendChild(panel);
        const pad = 8;
        const gap = 4;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const maxHeight = Math.max(160, vh - pad * 2);
        panel.style.maxHeight = `${maxHeight}px`;
        const triggerRect = trigger.getBoundingClientRect();
        const rect = panel.getBoundingClientRect();
        const width = rect.width || 216;
        const height = Math.min(rect.height || maxHeight, maxHeight);
        let x = triggerRect.right + gap;
        if (x + width > vw - pad) x = triggerRect.left - gap - width;
        let y = triggerRect.top;
        if (y + height > vh - pad) y = vh - pad - height;
        x = Math.min(Math.max(pad, x), Math.max(pad, vw - width - pad));
        y = Math.min(Math.max(pad, y), Math.max(pad, vh - height - pad));
        this.layoutContextMoreMaxHeight.set(maxHeight);
        this.layoutContextMoreX.set(x);
        this.layoutContextMoreY.set(y);
    }

    layoutEditorTitleKey(): string {
        const kind = this.layoutEditorKind();
        if (kind === 'block') return 'visitaGuide.layoutPanelBlock';
        if (kind === 'overlay') return 'visitaGuide.layoutBrand';
        return 'smartReport.documentSettings';
    }

    onLayoutBlankClick(event: MouseEvent): void {
        const target = event.target as HTMLElement | null;
        if (target?.closest('report-preview')) return;
        if (target?.closest('.visita-layout-editor')) return;
        this.dismissLayoutSurfaceEditor();
    }

    /** The document menu opens only from Hoja y marca. A blank click just leaves the block. */
    dismissLayoutSurfaceEditor(): void {
        if (this.layoutEditorKind() === 'page') return;
        this.clearLayoutSelection();
        this.closeLayoutEditor();
    }

    onLayoutCanvasDrop(event: CdkDragDrop<unknown>): void {
        const payload = event.item.data as GuideResultCard | ReportSection | { kind?: string } | undefined;
        if (!payload) return;
        if ('sequence' in payload && typeof payload.sequence === 'number' && 'status' in payload) {
            this.addCardToLayout(payload as GuideResultCard, this._dropClientPoint(event));
        }
    }

    private _dropClientPoint(event: CdkDragDrop<unknown>): { x: number; y: number } | null {
        const native = event.event;
        if (native && 'changedTouches' in native) {
            const touch = native.changedTouches[0] ?? native.touches[0];
            if (touch) return { x: touch.clientX, y: touch.clientY };
        }
        if (native && 'clientX' in native && Number.isFinite(native.clientX)) {
            return { x: native.clientX, y: native.clientY };
        }
        if (Number.isFinite(event.dropPoint?.x) && Number.isFinite(event.dropPoint?.y)) {
            return { x: event.dropPoint.x, y: event.dropPoint.y };
        }
        return null;
    }

    openLayoutConsultInfo(card: GuideResultCard): void {
        const feature =
            this.availableFeatures().find((item) => item.code === card.code) ||
            this.selectedFeatures().find((item) => item.code === card.code) ||
            ({
                _id: card.code || card.label,
                code: card.code || '',
                name: card.label,
            } as AppFeature);
        this._dialog.open(EndpointInfoDialogComponent, {
            data: { feature, allowAdd: false },
            width: '720px',
            maxWidth: '92vw',
            maxHeight: '70vh',
            panelClass: 'endpoint-info-panel',
            autoFocus: false,
        });
    }

    private _nextConsultCardFrame(height = 420): ReportSectionFrame {
        const box = this._layoutContentBox();
        const gap = 24;
        const previewSlot = this._layoutEditorPreview?.nextAvailableBlockSlot(height, gap);
        if (previewSlot) {
            return {
                page: previewSlot.page,
                x: box.x,
                y: previewSlot.y,
                width: box.width,
                height,
            };
        }
        const paper = reportPaperSizePx(this.pageSize(), this.orientation());
        const limit = Math.max(160, Math.round(paper.height - 80));
        const blocks = this.layoutSections().filter((section) => !isReportPageAnchor(section));
        if (!blocks.length) {
            return { page: 0, x: box.x, y: 32, width: box.width, height };
        }
        let maxPage = 0;
        let maxBottom = 32 - gap;
        for (const section of blocks) {
            const page = Math.max(0, section.frame?.page ?? 0);
            const y = Number(section.frame?.y) || 0;
            const h = Math.max(24, Number(section.frame?.height) || 24);
            const bottom = y + h;
            if (page > maxPage) {
                maxPage = page;
                maxBottom = bottom;
            } else if (page === maxPage && bottom > maxBottom) {
                maxBottom = bottom;
            }
        }
        const nextY = Math.round(maxBottom + gap);
        if (nextY + Math.min(height, 220) <= limit) {
            return { page: maxPage, x: box.x, y: nextY, width: box.width, height };
        }
        return { page: maxPage + 1, x: box.x, y: 32, width: box.width, height };
    }

    addCardToLayout(card: GuideResultCard, at?: { x: number; y: number } | null): void {
        if (this.isCardOnLayout(card.sequence)) {
            this._snack.open(this._transloco.translate('visitaGuide.layoutAlreadyAdded'), undefined, { duration: 2500 });
            return;
        }
        const width = 620;
        const height = 420;
        const frame = at
            ? (this._layoutEditorPreview?.frameAtPointer(at.x, at.y, width, height) ?? this._centerFrame(width, height))
            : this._nextConsultCardFrame(height);
        const section: ReportSection = {
            ...this._sectionFromCard(card),
            order: this.layoutSections().length,
            frame,
        };
        this.layoutSections.update((list) => this._bringSectionsToFront([...list, section], [section.id]));
        this.selectedLayoutSectionId.set(section.id);
        this._focusLayoutEditor(section, 'block');
        if (section.frame && !at) this._showFrameOnSheet(section.frame);
    }

    /** After a new endpoint is added from the designer, collect inputs, consult, then return to the sheet. */
    consultThenReturnToLayout = signal(false);
    isRemovingLayoutConsult = signal(false);

    canRemoveLayoutConsult(): boolean {
        if (this.designSource() === 'simulated') return this.selectedFeatures().length > 0;
        const steps = orderedBatchSteps(this.configuration()?.steps);
        if (steps.length) return steps.length > 1;
        return this.selectedFeatures().length > 1;
    }

    /** Country string for the endpoint catalog while designing a template layout. */
    layoutConsultCountry(): string {
        return this.configuration()?.country ?? this.countryIsos()[0] ?? 'co';
    }

    dismissSimulatedBanner(): void {
        this.simulatedBannerOpen.set(false);
    }

    simulatedAvailability(sequence: number): SimulatedAvailability {
        return this.simulatedBindings().find((item) => item.sequence === sequence)?.availability ?? 'data';
    }

    simulatedListSize(sequence: number): number | null {
        return this.simulatedBindings().find((item) => item.sequence === sequence)?.listSize ?? null;
    }

    simulatedSampleHasList(sequence: number): boolean {
        const binding = this.simulatedBindings().find((item) => item.sequence === sequence);
        if (!binding) return false;
        return Boolean(binding.listSize) || sampleHasObjectList(binding.simulatedResponse);
    }

    /** Open the designer with prepared samples. No Data API call and no credits. */
    startBlankTemplate(options?: { restore?: boolean }): void {
        const origin = this.step();
        if (!options?.restore) clearSimulatedSession();
        this._state.resetAll();
        clearFlowDraft();
        this._state.designSource.set('simulated');
        this._state.intent.set('blank');
        this._state.wantsReport.set(true);
        this._state.mode.set('single');
        this._state.templateChoice.set('scratch');
        this._state.reportTitle.set(this._transloco.translate('visitaGuide.blankTemplateName'));
        this._resetLayoutBranding();
        this._state.reportTitle.set(this._transloco.translate('visitaGuide.blankTemplateName'));
        this.layoutSections.set([]);
        this.simulatedBindings.set([]);
        if (options?.restore) {
            const draft = readSimulatedSession();
            if (draft?.endpoints?.length) {
                this.simulatedBindings.set(draft.endpoints);
                if (draft.flow) this._state.flowGraph.set(draft.flow);
                this._applySimulatedSession(Boolean(draft.flow && endpointNodes(draft.flow).length));
            }
        }
        this._seedOpeningSheet();
        this.selectedLayoutSectionId.set(this.layoutSections()[0]?.id ?? null);
        this._preferCompactFormatBar();
        this.enterLayout();
        if (!options?.restore || !this._layoutSavedFingerprint) this._markLayoutClean();
        if (!options?.restore && origin !== 'layout') this._pushTrail(origin);
        this.step.set('layout');
        void this.ensureFeaturesLoaded();
    }

    private _applySimulatedSession(keepFlow = false): void {
        const bindings = this.simulatedBindings();
        const features = bindings.map((binding) => featureForBinding(binding, this.availableFeatures()));
        this._state.selectedFeatures.set(features);
        this._state.flowGraph.set(flowForSimulatedFeatures(features, this._state.flowGraph(), keepFlow));
        this._state.configuration.set({
            name: this.reportTitle() || 'Diseño simulado',
            country: this.countryIsos()[0] || 'world',
            steps: bindings.map((binding) => ({
                appFeature: featureForBinding(binding, this.availableFeatures()),
                sequence: binding.sequence,
                enabled: true,
                parameterDefaults: binding.parameterDefaults ?? {},
                inputFieldMapping: binding.inputFieldMapping ?? {},
            })),
            inputFormat: 'jsonl',
            outputFormat: 'jsonl',
            mergeStrategy: 'sequential',
            executor: 'browser',
        });
        const results = simulatedResults(bindings);
        this._state.batch.set({
            batchConfiguration: '',
            client: '',
            name: this.reportTitle() || 'Plantilla de ejemplo',
            status: 'completed',
            executor: 'browser',
            rows: [{ rowIndex: 0, inputData: {}, status: 'completed', results, errors: [] }],
            totalRows: 1,
            completedRows: 1,
            failedRows: 0,
        });
        this.ensureIncludeItems();
    }

    private async _syncSimulatedBindingsFromSelection(): Promise<void> {
        const features = this.selectedFeatures();
        const previous = this.simulatedBindings();
        const stillThere = (binding: SimulatedEndpointBinding) =>
            features.some(
                (feature) =>
                    (feature._id && feature._id === binding.appFeatureId) ||
                    (feature.code && binding.appFeatureCode && feature.code === binding.appFeatureCode)
            );
        for (const removed of previous.filter((binding) => !stillThere(binding))) {
            this.layoutSections.update((list) => removeReportSectionsForSequence(list, removed.sequence));
        }
        const next = previous.filter(stillThere);
        for (const feature of features) {
            if (next.some((binding) => binding.appFeatureCode === feature.code || binding.appFeatureId === feature._id)) {
                continue;
            }
            const detail = await firstValueFrom(this._reports.getSimulatedResponse(feature.code, 'data'));
            next.push(bindingFromSample(feature, nextSimulatedSequence(next), detail, 'data'));
        }
        this.simulatedBindings.set(next);
        this._applySimulatedSession(true);
    }

    async setSimulatedAvailability(sequence: number, availability: SimulatedAvailability): Promise<void> {
        const current = this.simulatedBindings().find((item) => item.sequence === sequence);
        if (!current || current.availability === availability || !current.appFeatureCode) return;
        try {
            const detail = await firstValueFrom(
                this._reports.getSimulatedResponse(
                    current.appFeatureCode,
                    availability,
                    availability === 'data' ? current.listSize : undefined
                )
            );
            this.simulatedBindings.update((list) =>
                list.map((item) =>
                    item.sequence === sequence
                        ? {
                              ...item,
                              availability,
                              simulatedResponse: detail.sample,
                              responseOutline: detail.outline ?? item.responseOutline,
                          }
                        : item
                )
            );
            this._applySimulatedSession(true);
        } catch {
            this._snack.open(this._transloco.translate('visitaGuide.simulatedSampleFailed'), undefined, {
                duration: 4000,
            });
        }
    }

    /** Repeat the prepared lists so a PDF can be tested with 5, 10, or 20 rows. Does not call the Data API. */
    async setSimulatedListSize(sequence: number, listSize: number | null): Promise<void> {
        const current = this.simulatedBindings().find((item) => item.sequence === sequence);
        if (!current?.appFeatureCode) return;
        const nextSize = listSize ?? undefined;
        if ((current.listSize ?? undefined) === nextSize && current.availability === 'data') return;
        try {
            const detail = await firstValueFrom(
                this._reports.getSimulatedResponse(current.appFeatureCode, 'data', nextSize)
            );
            this.simulatedBindings.update((list) =>
                list.map((item) =>
                    item.sequence === sequence
                        ? {
                              ...item,
                              availability: 'data' as const,
                              listSize: nextSize,
                              simulatedResponse: detail.sample,
                              responseOutline: detail.outline ?? item.responseOutline,
                          }
                        : item
                )
            );
            this._applySimulatedSession(true);
        } catch {
            this._snack.open(this._transloco.translate('visitaGuide.simulatedSampleFailed'), undefined, {
                duration: 4000,
            });
        }
    }

    private _endpointDesignForSave(): TemplateEndpointDesign | undefined {
        const rawGraph = this._state.flowGraph();
        const catalog = this.availableFeatures();
        const graph = catalog.length && endpointNodes(rawGraph).length ? hydrateFlowGraph(rawGraph, catalog) : rawGraph;
        const slimFlow = endpointNodes(graph).length ? serializeVisitaFlow(graph) : null;
        if (this.designSource() === 'simulated') {
            return {
                source: 'simulated',
                flow: slimFlow,
                endpoints: this.simulatedBindings(),
            };
        }
        const steps = orderedBatchSteps(this.configuration()?.steps);
        const flowFeatures = endpointNodes(graph).length ? flattenFlowGraph(graph) : [];
        const stepFeatureIds = steps
            .map((step) => (typeof step.appFeature === 'object' ? step.appFeature?._id : step.appFeature) ?? '')
            .filter(Boolean);
        const flowFeatureIds = flowFeatures.map((feature) => feature._id).filter(Boolean);
        const stepsMatchFlow =
            !flowFeatureIds.length ||
            (stepFeatureIds.length === flowFeatureIds.length &&
                stepFeatureIds.every((id, index) => id === flowFeatureIds[index]));

        const endpoints =
            stepsMatchFlow && steps.length
                ? steps
                      .map((step) => {
                          const rawFeature =
                              typeof step.appFeature === 'object'
                                  ? step.appFeature
                                  : this.selectedFeatures().find((item) => item._id === step.appFeature);
                          const feature =
                              (rawFeature?._id && catalog.find((item) => item._id === rawFeature._id)) || rawFeature;
                          if (!feature?.code) return null;
                          const mapping = step.inputFieldMapping;
                          const inputFieldMapping =
                              mapping instanceof Map
                                  ? Object.fromEntries(mapping.entries())
                                  : mapping && typeof mapping === 'object'
                                    ? { ...mapping }
                                    : {};
                          return {
                              sequence: step.sequence,
                              appFeatureCode: feature.code,
                              appFeatureId: feature._id,
                              name: feature.name,
                              method: feature.method,
                              url: feature.url || feature.endpoint,
                              parameterDefaults: { ...(step.parameterDefaults ?? {}) },
                              inputFieldMapping,
                              dependencies: feature.dependencies ?? [],
                              availability: 'data' as const,
                          };
                      })
                      .filter((item): item is NonNullable<typeof item> => Boolean(item))
                : flowFeatures
                      .filter((feature) => Boolean(feature?.code))
                      .map((feature, index) => ({
                          sequence: index + 1,
                          appFeatureCode: feature.code,
                          appFeatureId: feature._id,
                          name: feature.name,
                          method: feature.method,
                          url: feature.url || feature.endpoint,
                          parameterDefaults: { ...(graph.fixed[feature._id] ?? {}) },
                          inputFieldMapping: {},
                          dependencies: feature.dependencies ?? [],
                          availability: 'data' as const,
                      }));
        const existing = this.selectedTemplate()?.endpointDesign as TemplateEndpointDesign | undefined;
        if (!endpoints.length && existing?.endpoints?.length) return existing;
        if (!endpoints.length && !slimFlow) return existing;
        return {
            source: 'live',
            flow: slimFlow,
            endpoints,
        };
    }

    private _restoreSimulatedDesign(design: SmartReportTemplate['endpointDesign']): void {
        const endpoints = (design?.endpoints ?? []).map((item) => ({
            ...item,
            availability: item.availability ?? 'data',
        })) as SimulatedEndpointBinding[];
        this.simulatedBindings.set(endpoints);
        const flow = design?.flow as FlowGraph | undefined;
        if (flow) this._state.flowGraph.set(flow);
        this._state.designSource.set('simulated');
        this._applySimulatedSession(Boolean(flow && endpointNodes(flow).length));
    }

    /** Country, then category, then the endpoint flow. One path writes the graph. */
    openLayoutAddConsultDialog(): void {
        this._takeConsultSnapshot();
        this.editingEndpointsFromLayout.set(true);
        this._state.addingConsult.set(true);
        this._persistLayoutDraft(this._layoutDesignSnapshot());
        void this.ensureFeaturesLoaded();
        this._state.countryIsos.set([]);
        this._state.entities.set([]);
        this.countrySearchQuery.set('');
        this._countryReturn = null;
        this._goTo('country');
    }

    private _commitConsultFlow(): void {
        this._consultFlowSnapshot = null;
        this.consultThenReturnToLayout.set(false);
        this.editingEndpointsFromLayout.set(false);
        this._state.addingConsult.set(false);
    }

    private _cancelConsultFlow(): void {
        const snapshot = this._consultFlowSnapshot;
        this._consultFlowSnapshot = null;
        if (snapshot) {
            this._state.selectedFeatures.set(snapshot.features);
            this._state.flowGraph.set(snapshot.graph);
            this._state.countryIsos.set(snapshot.countries);
            this._state.entities.set(snapshot.entities);
        }
        this.consultThenReturnToLayout.set(false);
        this.editingEndpointsFromLayout.set(false);
        this._state.addingConsult.set(false);
        this.enterLayout();
        this.step.set('layout');
    }

    /** Country + entity the catalog needs. Adding a consult from the sheet can skip those screens. */
    private _ensureEndpointCatalogContext(): void {
        if (!this.countryIsos().length) {
            const iso =
                countryIsoFromHint(this.configuration()?.country) ||
                countryIsoFromHint(this.selectedFeatures()[0]?.country) ||
                countryIsoFromHint(this.layoutConsultCountry()) ||
                'co';
            this._state.countryIsos.set([iso]);
        }
        if (!this.entities().length) {
            const fromFeatures = this.selectedFeatures()
                .map((feature) => featureGroup(feature))
                .filter((group): group is GuideEntity => group === 'citizen' || group === 'vehicle' || group === 'company');
            this._state.entities.set(fromFeatures.length ? [...new Set(fromFeatures)] : ['citizen']);
        }
        const config = this.configuration();
        if (!this.selectedFeatures().length && config) {
            const populated = featuresFromConfiguration(config);
            if (populated.length) this._state.selectedFeatures.set(populated);
        }
        if (!endpointNodes(this._state.flowGraph()).length && this.selectedFeatures().length) {
            this._state.flowGraph.set(graphFromLinearChain(this.selectedFeatures()));
        }
    }

    removeLayoutConsult(card: GuideResultCard): void {
        void this._removeConsultFromLayout(card);
    }

    private async _removeConsultFromLayout(card: GuideResultCard): Promise<void> {
        if (!this.canRemoveLayoutConsult()) {
            this._snack.open(this._transloco.translate('visitaGuide.layoutConsultRemoveLast'), undefined, {
                duration: 4500,
            });
            return;
        }

        const sequence = Number(card.sequence);
        const feature = this._featureForLayoutCard(card);
        const featureId = feature?._id || this._featureIdForStepSequence(sequence);
        const removedName = feature ? this.featureDisplayName(feature) : card.label;
        const previousFeatures = this.selectedFeatures();
        const previousGraph = this._state.flowGraph();
        const previousConfig = this.configuration();
        const previousBindings = this.simulatedBindings();
        const previousSections = this.layoutSections();
        const previousBatch = this.batch();
        const previousRetained = this.retainedConsult();
        const previousExternal = this.externalPreview();
        const previousTemplate = this.selectedTemplate();

        this.isRemovingLayoutConsult.set(true);

        try {
            this.layoutSections.update((list) => removeReportSectionsForSequence(list, sequence));
            this._clearSheetImageRulesForSequence(sequence);
            this._state.selectedFeatures.set(
                previousFeatures.filter((item) => {
                    if (featureId && item._id === featureId) return false;
                    return !(card.code && item.code === card.code && !featureId);
                })
            );
            this._state.flowGraph.set(this._graphWithoutConsult(previousGraph, featureId, card.code));
            if (previousConfig) {
                this._state.configuration.set({
                    ...previousConfig,
                    steps: (previousConfig.steps ?? []).filter((item) => Number(item.sequence) !== sequence),
                });
            }
            this.simulatedBindings.set(
                previousBindings.filter((item) => {
                    if (Number(item.sequence) === sequence) return false;
                    if (featureId && item.appFeatureId === featureId) return false;
                    return !(card.code && item.appFeatureCode === card.code && !featureId);
                })
            );
            this._forgetConsultResults(sequence);

            if (this.designSource() === 'simulated') {
                this._applySimulatedSession(true);
            } else {
                await this._persistConsultRemoval();
            }
            this.ensureIncludeItems();

            this._snack.open(
                this._transloco.translate('visitaGuide.layoutConsultRemoved', { name: removedName }),
                undefined,
                { duration: 4000 }
            );
        } catch (error) {
            console.error('[VisitaGuide] could not remove consult from layout', error);
            this._state.selectedFeatures.set(previousFeatures);
            this._state.flowGraph.set(previousGraph);
            this._state.configuration.set(previousConfig);
            this.simulatedBindings.set(previousBindings);
            this.layoutSections.set(previousSections);
            this._state.batch.set(previousBatch);
            this.retainedConsult.set(previousRetained);
            this.externalPreview.set(previousExternal);
            this._state.selectedTemplate.set(previousTemplate);
            this._snack.open(this._transloco.translate('visitaGuide.layoutConsultRemoveFailed'), undefined, {
                duration: 5000,
            });
        } finally {
            this.isRemovingLayoutConsult.set(false);
        }
    }

    /** The endpoint behind a sidebar card, even when the saved selection no longer lists it. */
    private _featureForLayoutCard(card: GuideResultCard): AppFeature | undefined {
        const step = (this.configuration()?.steps ?? []).find((item) => Number(item.sequence) === Number(card.sequence));
        const featureId = batchStepFeatureId(step);
        const selected = this.selectedFeatures();
        const fromSelection =
            (featureId ? selected.find((item) => item._id === featureId) : undefined) ||
            (card.code ? selected.find((item) => item.code === card.code) : undefined);
        if (fromSelection) return fromSelection;
        if (step && typeof step.appFeature === 'object' && step.appFeature) return step.appFeature;
        const binding = this.simulatedBindings().find((item) => Number(item.sequence) === Number(card.sequence));
        return binding ? featureForBinding(binding, this.availableFeatures()) : undefined;
    }

    private _graphWithoutConsult(graph: FlowGraph, featureId: string | undefined, code: string | undefined): FlowGraph {
        let next = featureId ? removeFlowNode(graph, featureId) : graph;
        const stray = endpointNodes(next).find(
            (node) => (featureId && (node.id === featureId || node.feature?._id === featureId)) || (code && node.feature?.code === code)
        );
        return stray ? removeFlowNode(next, stray.id) : next;
    }

    private _forgetConsultResults(sequence: number): void {
        const drop = (results: Record<string | number, unknown> | undefined) => purgeResultSequence(results, sequence);
        const batch = this._state.batch();
        if (batch?.rows?.length) {
            this._state.batch.set({
                ...batch,
                rows: batch.rows.map((row) => ({
                    ...row,
                    results: drop(row.results as Record<string | number, unknown>) as typeof row.results,
                })),
            });
        }
        const external = this.externalPreview();
        if (external?.results) {
            this.externalPreview.set({
                ...external,
                results: drop(external.results as Record<string | number, unknown>),
            });
        }
        const retained = this.retainedConsult();
        if (retained?.results) {
            this.retainedConsult.set({
                ...retained,
                results: drop(retained.results as Record<string | number, unknown>),
            });
        }
        const template = this.selectedTemplate();
        const sample = template?.sampleData;
        if (sample?.results) {
            this._state.selectedTemplate.set({
                ...template!,
                sampleData: {
                    ...sample,
                    results: drop(sample.results as Record<string | number, unknown>),
                },
            });
        }
    }

    /** Save the shorter step list. A later reload must not put the consult back. */
    private async _persistConsultRemoval(): Promise<void> {
        const steps = orderedBatchSteps(this.configuration()?.steps);
        const features = steps.flatMap((step) => {
            if (typeof step.appFeature === 'object' && step.appFeature?._id) return [step.appFeature];
            const id = batchStepFeatureId(step);
            const found = id ? this.selectedFeatures().find((item) => item._id === id) : undefined;
            return found ? [found] : [];
        });
        if (features.length) {
            this._state.selectedFeatures.set(features);
            await this._ensureLinkedConfiguration();
            return;
        }

        const configId = this._state.configId();
        if (!configId) return;
        const graph = this._state.flowGraph();
        const patch: Partial<BatchConfiguration> = {
            steps,
            executor: this.executor() === 'browser' ? 'browser' : 'queue',
        };
        if (endpointNodes(graph).length) patch.visitaFlow = serializeVisitaFlow(graph);
        let updated;
        try {
            updated = await firstValueFrom(this._batch.updateConfiguration(configId, patch));
        } catch {
            const { visitaFlow: _ignored, ...rest } = patch;
            updated = await firstValueFrom(this._batch.updateConfiguration(configId, rest));
        }
        this._state.configuration.set(updated.data);
        if (endpointNodes(graph).length) writeStoredFlow(configId, graph);
    }

    private _featureIdForStepSequence(sequence: number): string | undefined {
        const step = (this.configuration()?.steps ?? []).find((item) => item.sequence === sequence);
        return batchStepFeatureId(step);
    }

    private _clearSheetImageRulesForSequence(sequence: number): void {
        this._state.sheetImages.update((list) =>
            list.map((image) => {
                if (!pathUsesResultSequence(image.ruleField, sequence)) return image;
                return {
                    ...image,
                    valueRules: undefined,
                    ruleField: undefined,
                    ruleColumnKey: undefined,
                    ruleRulesSectionId: undefined,
                    ruleTableMode: undefined,
                };
            })
        );
    }

    addAllCardsToLayout(): void {
        const fresh: ReportSection[] = [];
        const cardHeight = 420;
        const gap = 24;
        const paper = reportPaperSizePx(this.pageSize(), this.orientation());
        const limit = Math.max(160, Math.round(paper.height - 80));
        let cursor = this._nextConsultCardFrame(cardHeight);
        for (const card of this.layoutSourceCards()) {
            if (this.isCardOnLayout(card.sequence)) continue;
            const frame: ReportSectionFrame = { ...cursor };
            fresh.push({
                ...this._sectionFromCard(card),
                order: this.layoutSections().length + fresh.length,
                frame,
            });
            const nextY = frame.y + cardHeight + gap;
            if (nextY + Math.min(cardHeight, 220) <= limit) {
                cursor = { ...frame, y: nextY };
            } else {
                cursor = { ...frame, page: (frame.page ?? 0) + 1, y: 32 };
            }
        }
        if (!fresh.length) return;
        this.layoutSections.update((list) =>
            this._bringSectionsToFront(
                [...list, ...fresh],
                fresh.map((section) => section.id)
            )
        );
        const top = fresh[fresh.length - 1];
        this.selectedLayoutSectionId.set(top.id);
        this._focusLayoutEditor(top, 'block');
        if (top.frame) this._showFrameOnSheet(top.frame);
    }

    /** A blank sheet starts with the template title centered at the top and the first consulta under it. */
    seedDefaultLayout(): void {
        if (this.layoutSections().some((section) => !isReportPageAnchor(section))) return;
        const sections = this._openingLayoutSections();
        if (!sections.length) return;
        this.layoutSections.set(sections);
        this.selectedLayoutSectionIds.set([sections[0].id]);
        this.selectedLayoutSectionId.set(sections[0].id);
    }

    /** Fill an empty sheet, or place the first consulta under a title-only sheet. */
    private _seedOpeningSheet(): void {
        if (!this.layoutSections().some((section) => !isReportPageAnchor(section))) {
            this.seedDefaultLayout();
            return;
        }
        this._ensureFirstConsultaBelowTitle();
    }

    private _defaultLayoutTitle(): string {
        const title = (this.reportTitle() || pipelineName(this.entities())).trim();
        return title || this._transloco.translate('visitaGuide.blankTemplateName');
    }

    private _layoutContentBox(): { x: number; width: number } {
        const paper = reportPaperSizePx(this.pageSize(), this.orientation());
        const margin = 32;
        return {
            x: margin,
            width: Math.max(280, Math.round(paper.width - margin * 2)),
        };
    }

    private _openingLayoutSections(): ReportSection[] {
        const title = this._defaultLayoutTitle();
        const box = this._layoutContentBox();
        const titleHeight = 48;
        const gap = 16;
        const stamp = Date.now();
        const sections: ReportSection[] = [
            {
                id: `titulo-${stamp}`,
                type: 'header',
                order: 0,
                label: title,
                staticContent: title,
                style: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', color: this.primaryColor() },
                frame: { page: 0, x: box.x, y: box.x, width: box.width, height: titleHeight },
            },
        ];
        const card = this.layoutSourceCards()[0];
        if (!card) return sections;
        sections.push({
            ...this._sectionFromCard(card),
            order: 1,
            frame: {
                page: 0,
                x: box.x,
                y: box.x + titleHeight + gap,
                width: box.width,
                height: 420,
            },
        });
        return sections;
    }

    /** The first consulta sits under the title when the sheet has no other blocks yet. */
    private _ensureFirstConsultaBelowTitle(): void {
        const card = this.layoutSourceCards()[0];
        if (!card || this.isCardOnLayout(card.sequence)) return;
        const blocks = this.layoutSections().filter((section) => !isReportPageAnchor(section));
        if (blocks.some((section) => section.type !== 'header')) return;
        const box = this._layoutContentBox();
        const lowest = blocks.reduce((bottom, section) => {
            const y = (section.frame?.y ?? box.x) + (section.frame?.height ?? 48);
            return Math.max(bottom, y);
        }, box.x);
        const section: ReportSection = {
            ...this._sectionFromCard(card),
            order: this.layoutSections().length,
            frame: {
                page: blocks[0]?.frame?.page ?? 0,
                x: box.x,
                y: lowest + 16,
                width: box.width,
                height: 420,
            },
        };
        this.layoutSections.update((list) =>
            this._bringSectionsToFront([...list, section], [section.id])
        );
    }

    /** True when the sheet contains a themed block, so preview/generate send the theme. */
    private _themedLayout(): boolean {
        if (this.renderMode() === 'system_dossier') return false;
        if (this.layoutSections().some((section) => themeBlockKindFromType(section.type) != null || (section.type as string) === 'themeBlock')) {
            return true;
        }
        return normalizeReportThemeId(this.selectedTemplate()?.reportTheme) != null && this.layoutSections().length === 0;
    }

    readonly reportLanguage = computed<ReportThemeLocale>(() =>
        normalizeReportThemeLocale(this.themeTokens().locale)
    );

    private static readonly STARTER_SECTION_LABELS: ReadonlyArray<{ es: string; en: string; pt: string }> = [
        { es: 'Portada y resumen', en: 'Cover & summary', pt: 'Capa e resumo' },
        { es: 'Puntaje por categoría', en: 'Score by category', pt: 'Pontuação por categoria' },
        { es: 'Detalle de chequeos', en: 'Check details', pt: 'Detalhes das verificações' },
        { es: 'Hallazgos clave', en: 'Key findings', pt: 'Principais achados' },
        { es: 'Fuentes y trazabilidad', en: 'Sources & traceability', pt: 'Fontes e rastreabilidade' },
        { es: 'Perfil del sujeto', en: 'Subject profile', pt: 'Perfil do titular' },
        { es: 'Perfil del ciudadano', en: 'Citizen profile', pt: 'Perfil do cidadão' },
        { es: 'Datos de entrada', en: 'Input data', pt: 'Dados de entrada' },
    ];

    /** Report copy language (independent of app UI language; works for themed & freeform). */
    private _activeReportLang(): ReportThemeLocale {
        const locale = this.themeTokens().locale;
        if (locale === 'en' || locale === 'es' || locale === 'pt') return locale;
        return this._editorLang();
    }

    setRenderMode(mode: ReportRenderMode): void {
        this._state.renderMode.set(mode);
        if (this.selectedTemplate()) {
            this._state.selectedTemplate.set({
                ...this.selectedTemplate()!,
                renderMode: mode,
            });
        }
    }

    onSystemBrandingChange(next: SystemReportBranding): void {
        this._state.systemBranding.set(next);
        if (this.selectedTemplate()) {
            this._state.selectedTemplate.set({
                ...this.selectedTemplate()!,
                systemBranding: next,
            });
        }
    }

    setReportLanguage(lang: ReportThemeLocale): void {
        const target = normalizeReportThemeLocale(lang);
        const currentTokens = this.themeTokens();
        if (currentTokens.locale !== target) {
            this._state.themeTokens.set({ ...currentTokens, locale: target });
        }
        const tpl = this.selectedTemplate();
        if (tpl?.reportTheme && typeof tpl.reportTheme === 'object' && tpl.reportTheme.locale !== target) {
            this._state.selectedTemplate.set({
                ...tpl,
                reportTheme: { ...tpl.reportTheme, locale: target },
                ...(tpl.themeTokens ? { themeTokens: { ...tpl.themeTokens, locale: target } } : {}),
            });
        }
        this._transloco
            .load(target)
            .pipe(take(1))
            .subscribe({
                next: () => this._cdr.markForCheck(),
                error: () => {
                    /* ignore missing bundle */
                },
            });
        this._swapSectionLabelsForLanguage(target);
    }

    private _swapSectionLabelsForLanguage(lang: ReportThemeLocale): void {
        const steps = orderedBatchSteps(this.configuration()?.steps);
        const catalog = this.availableFeatures();
        const selected = this.selectedFeatures();
        const normalize = (value: string | undefined): string => (value ?? '').trim().toLowerCase();

        const featureForSequence = (sequence: number): AppFeature | undefined => {
            const step = steps.find((item) => item.sequence === sequence);
            const raw = step?.appFeature;
            const id = typeof raw === 'object' ? raw?._id : raw;
            if (id) {
                return (
                    catalog.find((item) => item._id === id) ??
                    selected.find((item) => item._id === id) ??
                    (typeof raw === 'object' ? (raw as AppFeature) : undefined)
                );
            }
            return selected[sequence - 1];
        };

        this.layoutSections.update((sections) =>
            sections.map((section) => {
                let nextLabel = section.label;
                let nextStatic = section.staticContent;
                const localized = section.labels?.[lang]?.trim();
                if (localized) {
                    if (
                        (section.type === 'header' || section.type === 'text') &&
                        section.staticContent === section.label
                    ) {
                        nextStatic = localized;
                    }
                    nextLabel = localized;
                } else {
                    const currentNorm = normalize(section.label);
                    const starter = VisitaGuideComponent.STARTER_SECTION_LABELS.find(
                        (pair) =>
                            normalize(pair.es) === currentNorm ||
                            normalize(pair.en) === currentNorm ||
                            normalize(pair.pt) === currentNorm
                    );
                    if (starter) {
                        const swapped = starter[lang] || starter.en;
                        if (
                            (section.type === 'header' || section.type === 'text') &&
                            section.staticContent === section.label
                        ) {
                            nextStatic = swapped;
                        }
                        nextLabel = swapped;
                    } else {
                        const match = section.dataPath?.match(/^results\.(\d+)/);
                        if (match) {
                            const feature = featureForSequence(Number(match[1]));
                            if (feature) {
                                const esName = (feature.nameES || feature.name || '').trim();
                                const enName = (feature.name || feature.nameES || '').trim();
                                if (
                                    !currentNorm ||
                                    currentNorm === normalize(esName) ||
                                    currentNorm === normalize(enName)
                                ) {
                                    nextLabel = lang === 'en' ? enName : esName;
                                }
                            }
                        }
                    }
                }

                let nextKeyOverrides = section.keyOverrides;
                if (section.keyOverrides) {
                    let overrideChanged = false;
                    const updatedOverrides: Record<string, ReportKeyOverride> = { ...section.keyOverrides };
                    for (const [key, override] of Object.entries(section.keyOverrides)) {
                        const perLang = override?.labels?.[lang]?.trim();
                        if (perLang && perLang !== override.label) {
                            updatedOverrides[key] = { ...override, label: perLang };
                            overrideChanged = true;
                        }
                    }
                    if (overrideChanged) nextKeyOverrides = updatedOverrides;
                }

                if (
                    nextLabel === section.label &&
                    nextStatic === section.staticContent &&
                    nextKeyOverrides === section.keyOverrides
                ) {
                    return section;
                }
                return {
                    ...section,
                    label: nextLabel,
                    staticContent: nextStatic,
                    keyOverrides: nextKeyOverrides,
                };
            })
        );
    }

    /** Editor chrome, such as the ungroup confirmation. */
    private _editorLang(): 'en' | 'es' {
        return this._reportLang() === 'es' ? 'es' : 'en';
    }

    private _verificationRequest(): {
        theme: ReportThemeId | ReportThemePayload | null;
        themeTokens: ReportThemeTokens | null;
        scoreSettings: ScoreSettings;
        structuredTheme?: boolean;
    } {
        const themed = this._themedLayout();
        return {
            theme: themed ? toBackendReportThemePayload(this.reportTheme(), this.themeTokens(), this.scoreSettings()) : null,
            themeTokens: themed ? this.themeTokens() : null,
            scoreSettings: this.scoreSettings(),
            structuredTheme: themed,
        };
    }

    hasActiveReportTheme = computed(() => this._themeAppliedExplicitly() || this._themedLayout());

    onReportThemeTriggerClick(event: Event, popoverEl: HTMLElement): void {
        event.stopPropagation();
        if (typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover')) {
            return;
        }
        this.reportThemePopoverOpen.update((open) => !open);
        if (typeof popoverEl.togglePopover === 'function') {
            popoverEl.togglePopover();
        }
    }

    onReportThemePopoverToggle(event: Event): void {
        const nextState = (event as Event & { newState?: string }).newState;
        this.reportThemePopoverOpen.set(nextState === 'open');
    }

    closeReportThemePopover(popoverEl: HTMLElement): void {
        this.reportThemePopoverOpen.set(false);
        if (typeof popoverEl.hidePopover === 'function') {
            try {
                if (popoverEl.matches(':popover-open')) {
                    popoverEl.hidePopover();
                }
            } catch {
                // Ignore if already closed or unsupported
            }
        }
    }

    onThemePickedFromPopover(theme: ReportThemeId, popoverEl: HTMLElement, replaceLayout = false): void {
        this.applyReportTheme(theme, replaceLayout);
        this.closeReportThemePopover(popoverEl);
    }

    /**
     * Apply a theme's colors and fonts. `replaceLayout` drops the current sheet
     * in for that theme's starter (cover, score, categories, findings, checks, sources).
     */
    applyReportTheme(theme: ReportThemeId, replaceLayout = false): void {
        const locale: ReportThemeLocale = normalizeReportThemeLocale(this.themeTokens().locale);
        const tokens = { ...defaultThemeTokens(theme), locale };
        this._themeAppliedExplicitly.set(true);
        this._state.reportTheme.set(theme);
        this._state.themeTokens.set(tokens);
        this._state.pageBackgroundColor.set(tokens.page);
        this._state.primaryColor.set(tokens.accent);
        this._state.customFonts.set(mergeThemeFonts(this.customFonts(), tokens));
        if (!this.reportTitle()) {
            this._state.reportTitle.set(this._transloco.translate('reportTheme.sample.titleDriver'));
        }
        if (!replaceLayout) return;
        this._state.scoreSettings.set(defaultScoreSettings());
        const local = starterSections(theme);
        this._installStarter(local);
        const epoch = ++this._starterEpoch;
        this._reports
            .getThemeStarters()
            .pipe(take(1))
            .subscribe((starters) => {
                if (epoch !== this._starterEpoch || this.reportTheme() !== theme) return;
                const remote = starters.find((item) => item.reportTheme === theme);
                if (!remote?.sections.length || !this._layoutStillStarter(local)) return;
                this._installStarter(this._sectionsFromRemoteStarter(remote.sections, theme));
            });
    }

    private _starterEpoch = 0;

    private _installStarter(sections: ReportSection[]): void {
        this.layoutSections.set(sections);
        this._state.showPageNumbers.set(false);
        this.selectedLayoutSectionId.set(sections[0]?.id ?? null);
        this.selectedLayoutSectionIds.set(sections[0] ? [sections[0].id] : []);
        this._preferCompactFormatBar();
    }

    private _layoutStillStarter(local: ReportSection[]): boolean {
        const current = this.layoutSections();
        if (current.length !== local.length) return false;
        return current.every((section, index) => section.id === local[index]?.id && section.type === local[index]?.type);
    }

    private _sectionsFromRemoteStarter(sections: { id?: string; type?: string; order?: number }[], theme: ReportThemeId): ReportSection[] {
        const mapped = sections.map((section, index) => ({
            ...(section as ReportSection),
            id: section.id || `theme-remote-${index}`,
            type: (section.type || 'text') as ReportSection['type'],
            order: section.order ?? index,
        }));
        return withStarterFrames(mapped, theme);
    }

    onThemeTokens(tokens: ReportThemeTokens): void {
        const previous = this.themeTokens();
        const previousLocale = normalizeReportThemeLocale(previous.locale);
        const nextLocale = normalizeReportThemeLocale(tokens.locale);
        this._state.themeTokens.set({ ...tokens, locale: nextLocale });
        if (tokens.accent && tokens.accent !== previous.accent) {
            this._state.primaryColor.set(tokens.accent);
        }
        if (tokens.page && tokens.page !== previous.page) {
            this._state.pageBackgroundColor.set(tokens.page);
        }
        if (tokens.displayFont !== previous.displayFont || tokens.bodyFont !== previous.bodyFont) {
            this._state.customFonts.set(mergeThemeFonts(this.customFonts(), tokens));
        }
        if (nextLocale !== previousLocale) {
            this.setReportLanguage(nextLocale);
        }
    }

    onScoreSettings(settings: ScoreSettings): void {
        this._state.scoreSettings.set(normalizeScoreSettings(settings));
    }

    onThemeLogoRejected(): void {
        this._snack.open(this._transloco.translate('reportTheme.logoTooLarge'), undefined, { duration: 3000 });
    }

    addThemeBlock(kind: ThemeBlockKind): void {
        const frame = frameForAddedBlock(
            kind,
            this.layoutSections().map((section) => section.frame ?? {})
        );
        const section = {
            ...themeBlockSection(kind, frame),
            id: `theme-${kind}-${Date.now()}`,
            order: this.layoutSections().length,
        };
        this._placeLayoutSection(section);
        this.selectedLayoutSectionId.set(section.id);
        this.selectedLayoutSectionIds.set([section.id]);
        this._focusLayoutEditor(section, 'block');
    }

    onThemeBlockConfig(config: ThemeBlockConfig): void {
        const id = this.selectedLayoutSectionId();
        if (!id) return;
        this.layoutSections.update((list) =>
            list.map((section) =>
                section.id === id
                    ? {
                          ...section,
                          config: {
                              showWeights: config.showWeights !== false,
                              showDeductions: config.showDeductions !== false,
                              showFields: config.showFields !== false,
                              ...(config.eyebrow?.trim() ? { eyebrow: config.eyebrow.trim() } : {}),
                          },
                      }
                    : section
            )
        );
    }

    hasThemeBlocks = computed(() =>
        this.layoutSections().some((section) => themeBlockKindFromType(section.type) != null)
    );

    /**
     * Ready-made blocks go on a free sheet of the current editor: a themed report draws only its own
     * blocks, and an older sheet does not continue a long block on the next page.
     */
    canAddReadyBlocks = computed(
        () => !this._themedLayout() && !this.hasThemeBlocks() && Number(this.previewTemplate()?.layoutVersion) >= 2
    );

    /** A sheet of the older editor says why it has no blocks instead of only leaving the menu out. */
    needsNewSheetForReadyBlocks = computed(
        () => !this._themedLayout() && !this.hasThemeBlocks() && !this.canAddReadyBlocks()
    );

    selectedReadyBlockKind = computed((): ReadyBlockKind | null => readyBlockKind(this.selectedLayoutSection()));

    selectedReadyBlockFlags = computed((): ReadyBlockFlag[] => {
        const kind = this.selectedReadyBlockKind();
        return kind ? READY_BLOCK_FLAGS[kind] : [];
    });

    addReadyBlock(kind: ReadyBlockKind): void {
        const tool = READY_BLOCK_TOOLS.find((item) => item.kind === kind);
        if (!tool || !this.canAddReadyBlocks()) return;
        this._pushLayoutUndo();
        const section = newReadyBlockSection(
            kind,
            this._readyBlockFrame({ width: tool.width, height: tool.height }),
            this.layoutSections().length
        );
        this._placeLayoutSection(section);
        this.selectedLayoutSectionId.set(section.id);
        this.selectedLayoutSectionIds.set([section.id]);
        this._focusLayoutEditor(section, 'block');
    }

    /** The point the designer right-clicked, or under the blocks already on the sheet. */
    private _readyBlockFrame(size: { width: number; height: number }): ReportSectionFrame {
        if (this._pendingContentPoint) return this._consumePendingContentFrame(size.height, size.width);
        const paper = this._layoutPaperPx();
        const hasLogo = Boolean(this.logoDataUrl()) || this.headerLogos().length > 0;
        const logoBottom = hasLogo && this.logoY() < paper.height / 3 ? this.logoY() + this.logoHeight() : 0;
        return nextReadyBlockFrame(
            this.layoutSections().map(({ frame }) => frame),
            size,
            paper,
            logoBottom
        );
    }

    readyBlockOption(name: string): unknown {
        return this.selectedLayoutSection()?.config?.[name];
    }

    /** A switch that was never stored is on. */
    readyBlockFlagOn(flag: ReadyBlockFlag): boolean {
        return this.readyBlockOption(flag) !== false;
    }

    setReadyBlockOptions(patch: Record<string, unknown>): void {
        const id = this.selectedLayoutSectionId();
        if (!id || !this.selectedReadyBlockKind() || this._selectionIsLocked()) return;
        this._pushLayoutUndo();
        this.layoutSections.update((list) =>
            list.map((section) =>
                section.id === id && isReadyBlock(section) ? { ...section, config: { ...section.config, ...patch } } : section
            )
        );
    }

    toggleReadyBlockFlag(flag: ReadyBlockFlag): void {
        this.setReadyBlockOptions({ [flag]: !this.readyBlockFlagOn(flag) });
    }

    toggleReadyBlockGauge(): void {
        this.setReadyBlockOptions({ scoreDisplay: this.readyBlockOption('scoreDisplay') === 'number' ? 'gauge' : 'number' });
    }

    readyBlockColumns(): number {
        const columns = Number(this.readyBlockOption('columns'));
        return columns >= 1 && columns <= 3 ? columns : 2;
    }

    nudgeReadyBlockColumns(delta: number): void {
        this.setReadyBlockOptions({ columns: Math.min(3, Math.max(1, this.readyBlockColumns() + delta)) });
    }

    onReadyBlockTitle(event: Event): void {
        const title = ((event.target as HTMLInputElement | null)?.value ?? '').trim().slice(0, 120);
        if (title === (this.readyBlockOption('title') ?? '')) return;
        this.setReadyBlockOptions({ title });
    }

    readyBlockColorHex(name: 'backgroundColor' | 'color', fallback: string): string {
        const value = this.selectedLayoutSection()?.style?.[name];
        return value && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
    }

    readyBlockAccentHex(): string {
        const accent = this.readyBlockOption('accentColor');
        if (typeof accent === 'string' && /^#[0-9a-f]{6}$/i.test(accent)) return accent;
        const primary = this.primaryColor();
        return /^#[0-9a-f]{6}$/i.test(primary) ? primary : '#4f46e5';
    }

    onReadyBlockColor(name: 'backgroundColor' | 'color', event: Event): void {
        const value = (event.target as HTMLInputElement | null)?.value;
        if (!value || !this.selectedReadyBlockKind()) return;
        this._pushLayoutUndo();
        this._patchSelectedLayoutStyle({ [name]: value });
    }

    onReadyBlockAccent(event: Event): void {
        const value = (event.target as HTMLInputElement | null)?.value;
        if (value) this.setReadyBlockOptions({ accentColor: value });
    }

    readyBlockFontFamily(): string {
        return this.selectedLayoutSection()?.style?.fontFamily || this.reportFonts[0]?.value || '';
    }

    setReadyBlockFontFamily(fontFamily: string): void {
        if (!this.selectedReadyBlockKind()) return;
        this._pushLayoutUndo();
        this._patchSelectedLayoutStyle({ fontFamily });
    }

    readyBlockFontSize(): number {
        const size = Number(this.selectedLayoutSection()?.style?.fontSize);
        return size >= 8 && size <= 18 ? size : 11;
    }

    nudgeReadyBlockFontSize(delta: number): void {
        if (!this.selectedReadyBlockKind()) return;
        this._pushLayoutUndo();
        this._patchSelectedLayoutStyle({ fontSize: Math.min(18, Math.max(8, this.readyBlockFontSize() + delta)) });
    }

    selectedLayoutIsThemeBlock = computed(() => {
        const section = this.selectedLayoutSection();
        return section ? themeBlockKindFromType(section.type) != null : false;
    });

    selectedThemeBlockKind = computed((): ThemeBlockKind | null => {
        const section = this.selectedLayoutSection();
        return section ? themeBlockKindFromType(section.type) : null;
    });

    selectedThemeCardBgHex = computed((): string => {
        const bg = this.selectedLayoutSection()?.style?.backgroundColor;
        if (bg && /^#[0-9a-f]{3,8}$/i.test(bg)) return bg;
        return this.themeTokens().surface || '#101b2d';
    });

    onThemeCardBgPicker(event: Event): void {
        const value = (event.target as HTMLInputElement | null)?.value;
        const id = this.selectedLayoutSectionId();
        if (!value || !id) return;
        this._pushLayoutUndo();
        this.layoutSections.update((list) =>
            list.map((section) =>
                section.id === id
                    ? { ...section, style: { ...(section.style ?? {}), backgroundColor: value } }
                    : section
            )
        );
    }

    toggleSelectedThemeConfigFlag(flag: 'showWeights' | 'showDeductions' | 'showFields'): void {
        const cfg = this.selectedThemeConfig();
        if (!cfg) return;
        this._pushLayoutUndo();
        this.onThemeBlockConfig({ ...cfg, [flag]: cfg[flag] === false });
    }

    toggleSelectedThemeVerifiedBadge(): void {
        const tokens = this.themeTokens();
        this.onThemeTokens({ ...tokens, showVerifiedBadge: tokens.showVerifiedBadge === false });
    }

    onThemeInlineEdit(edit: ThemeInlineEdit): void {
        if (edit.field === 'blockEyebrow') {
            this._pushLayoutUndo();
            this.layoutSections.update((list) =>
                list.map((section) => {
                    if (section.id !== edit.sectionId) return section;
                    const cfg = readThemeBlockConfig(section.config);
                    return {
                        ...section,
                        config: {
                            showWeights: cfg.showWeights !== false,
                            showDeductions: cfg.showDeductions !== false,
                            showFields: cfg.showFields !== false,
                            ...(edit.value ? { eyebrow: edit.value } : {}),
                        },
                    };
                })
            );
            return;
        }
        const tokens = this.themeTokens();
        if (edit.field === 'logoText') {
            this.onThemeTokens({ ...tokens, logoText: edit.value || 'verifik' });
        } else if (edit.field === 'eyebrow') {
            this.onThemeTokens({ ...tokens, eyebrow: edit.value });
        } else if (edit.field === 'coverTitle') {
            this.onThemeTokens({ ...tokens, coverTitle: edit.value });
        } else if (edit.field === 'legalNote') {
            this.onThemeTokens({ ...tokens, legalNote: edit.value });
        } else if (edit.field === 'headline') {
            const decision = this.previewData().verificationScore?.decision ?? 'approve';
            if (decision === 'reject') {
                this.onThemeTokens({ ...tokens, headlineReject: edit.value });
            } else if (decision === 'review') {
                this.onThemeTokens({ ...tokens, headlineReview: edit.value });
            } else {
                this.onThemeTokens({ ...tokens, headlineApprove: edit.value });
            }
        }
    }

    ungroupThemedLayout(): void {
        if (!this.hasThemeBlocks()) return;
        this._pushLayoutUndo();
        const tokens = this.themeTokens();
        const score = this.previewData().verificationScore;
        const nextSections = ungroupThemeSections(
            this.layoutSections(),
            this.reportTheme(),
            tokens,
            score,
            this.scoreSettings().format,
            this._activeReportLang()
        );
        this._themeAppliedExplicitly.set(false);
        this._state.pageBackgroundColor.set(tokens.page || '#07111f');
        this.layoutSections.set(nextSections);
        this.selectedLayoutSectionId.set(nextSections[0]?.id ?? null);
        this.selectedLayoutSectionIds.set(nextSections[0] ? [nextSections[0].id] : []);
        this._preferCompactFormatBar();
        const msg = this._transloco.translate('visitaGuide.layoutUngrouped');
        this._snack.open(msg, undefined, { duration: 4500 });
    }


    useVisitaLayout(): void {
        const sections = this.clonedTemplate()?.sections ?? [];
        if (!sections.length) {
            this.layoutSections.set([]);
            this._state.templateChoice.set('visita');
            this.seedDefaultLayout();
            this.selectedLayoutSectionId.set(this.layoutSections()[0]?.id ?? null);
            this._preferCompactFormatBar();
            this._markLayoutClean();
            return;
        }
        this.layoutSections.set(cloneReportValue(sections).map((section, index) => ({ ...section, order: index })));
        this._state.templateChoice.set('visita');
        this.selectedLayoutSectionId.set(this.layoutSections()[0]?.id ?? null);
        this._preferCompactFormatBar();
        this._markLayoutClean();
    }

    isCardOnLayout(sequence: number): boolean {
        const root = `results.${sequence}`;
        return this.layoutSections().some((section) => {
            const path = (section.dataPath ?? '').trim();
            return path === root || path.startsWith(`${root}.`) || path.startsWith(`${root}[`);
        });
    }

    private _consultSequenceForSection(section: ReportSection): number | null {
        const path = (section.dataPath ?? '').trim();
        const match = /^results\.(\d+)(?:$|\.|\[)/.exec(path);
        if (!match) return null;
        const parsed = Number(match[1]);
        return Number.isFinite(parsed) ? parsed : null;
    }

    /** Returns the first section representing `sequence` on the sheet, ordered by earliest page & vertical position. */
    sectionForCard(sequence: number): ReportSection | null {
        const root = `results.${sequence}`;
        const matches = this.layoutSections().filter((section) => {
            const path = (section.dataPath ?? '').trim();
            return path === root || path.startsWith(`${root}.`) || path.startsWith(`${root}[`);
        });
        if (!matches.length) return null;
        return [...matches].sort((a, b) => {
            const pageA = this._layoutEditorPreview?.firstPageForSection(a.id) ?? a.frame?.page ?? 0;
            const pageB = this._layoutEditorPreview?.firstPageForSection(b.id) ?? b.frame?.page ?? 0;
            if (pageA !== pageB) return pageA - pageB;
            const yA = a.frame?.y ?? 0;
            const yB = b.frame?.y ?? 0;
            if (yA !== yB) return yA - yB;
            return (a.order ?? 0) - (b.order ?? 0);
        })[0];
    }

    cardFirstPage(sequence: number): number | null {
        const section = this.sectionForCard(sequence);
        if (!section) return null;
        const pageIndex = this._layoutEditorPreview?.firstPageForSection(section.id) ?? section.frame?.page ?? 0;
        return pageIndex + 1;
    }

    isConsultCardActive(sequence: number): boolean {
        return this.activeConsultSequence() === sequence;
    }

    navigateToConsultCard(card: GuideResultCard): void {
        const section = this.sectionForCard(card.sequence);
        if (!section) {
            this.addCardToLayout(card);
            this.activeConsultSequence.set(card.sequence);
            return;
        }
        const firstPage = this._layoutEditorPreview?.firstPageForSection(section.id) ?? section.frame?.page ?? 0;
        this._holdConsultScrollSync();
        this.activeConsultSequence.set(card.sequence);
        this.activeLayoutPage.set(firstPage + 1);
        this.selectedLayoutSectionId.set(section.id);
        this.selectedLayoutSectionIds.set([section.id]);
        const target =
            this._layoutEditorPreview?.sectionHost(section.id, firstPage) ??
            this._layoutEditorPreview?.pageHost(firstPage);
        if (!target) return;
        const reducedMotion =
            typeof window !== 'undefined' &&
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
    }

    private _disconnectConsultScrollObserver(): void {
        if (this._consultRefreshTimer) clearTimeout(this._consultRefreshTimer);
        if (this._consultCommitTimer) clearTimeout(this._consultCommitTimer);
        this._consultRefreshTimer = null;
        this._consultCommitTimer = null;
        this._consultScrollObserver?.disconnect();
        this._consultScrollObserver = null;
    }

    /**
     * After a card click the page scrolls smoothly past every other block. Without a hold the
     * observer would highlight each of them in turn and finally drop the card that was clicked.
     */
    private _holdConsultScrollSync(): void {
        const now = performance.now();
        this._consultHoldUntil = now + 900;
        this._consultHoldMaxUntil = now + 3000;
        if (this._consultCommitTimer) clearTimeout(this._consultCommitTimer);
        this._consultCommitTimer = null;
        if (!this._consultHoldListening) {
            this._consultHoldListening = true;
            document.addEventListener('scroll', this._onConsultHoldScroll, { capture: true, passive: true });
        }
        const release = (): void => {
            this._consultHoldTimer = null;
            if (performance.now() < this._consultHoldUntil) {
                this._consultHoldTimer = setTimeout(release, Math.max(30, this._consultHoldUntil - performance.now()));
                return;
            }
            this._consultHoldUntil = 0;
            this._stopConsultHoldListening();
        };
        if (this._consultHoldTimer) clearTimeout(this._consultHoldTimer);
        this._consultHoldTimer = setTimeout(release, 920);
    }

    private _stopConsultHoldListening(): void {
        if (this._consultHoldTimer) clearTimeout(this._consultHoldTimer);
        this._consultHoldTimer = null;
        if (!this._consultHoldListening) return;
        this._consultHoldListening = false;
        document.removeEventListener('scroll', this._onConsultHoldScroll, true);
    }

    private _scheduleConsultObserverRefresh(): void {
        if (this._consultRefreshTimer) clearTimeout(this._consultRefreshTimer);
        this._consultRefreshTimer = setTimeout(() => {
            this._consultRefreshTimer = null;
            requestAnimationFrame(() => this._refreshConsultScrollObserver());
        }, 150);
    }

    private _commitConsultSequence(seq: number): void {
        if (this._consultCommitTimer) clearTimeout(this._consultCommitTimer);
        this._consultCommitTimer = setTimeout(() => {
            this._consultCommitTimer = null;
            if (performance.now() < this._consultHoldUntil) return;
            if (this.activeConsultSequence() !== seq) this.activeConsultSequence.set(seq);
        }, 120);
    }

    private _refreshConsultScrollObserver(): void {
        this._consultScrollObserver?.disconnect();
        this._consultScrollObserver = null;
        if (!this._alive || typeof IntersectionObserver === 'undefined') return;
        if (this.step() !== 'layout' || this.reportStudioStep() !== 'prepare') return;
        const sections = this.layoutSections();
        if (!sections.length) return;
        const seqBySectionId = new Map<string, number>();
        for (const section of sections) {
            const seq = this._consultSequenceForSection(section);
            if (seq != null) seqBySectionId.set(section.id, seq);
        }
        if (!seqBySectionId.size) return;

        const targets: HTMLElement[] = [];
        for (const sectionId of seqBySectionId.keys()) {
            const firstPage = this._layoutEditorPreview?.firstPageForSection(sectionId) ?? 0;
            const host = this._layoutEditorPreview?.sectionHost(sectionId, firstPage);
            if (host) targets.push(host);
        }
        if (!targets.length) return;

        const visible = new Set<Element>();
        // A new observer reports every target once. That first report is the current scroll
        // position, not a user scroll, so it must not replace the card the user just picked.
        let primed = false;
        this._consultScrollObserver = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) visible.add(entry.target);
                    else visible.delete(entry.target);
                }
                const initial = !primed;
                primed = true;
                if (performance.now() < this._consultHoldUntil) return;
                if (initial && this.activeConsultSequence() != null) return;
                if (!visible.size) return;
                let topEl: Element | null = null;
                let bestTop = Infinity;
                for (const el of visible) {
                    const dist = Math.abs(el.getBoundingClientRect().top - 96);
                    if (dist < bestTop) {
                        bestTop = dist;
                        topEl = el;
                    }
                }
                const sectionId = topEl?.getAttribute('data-section-id') ?? '';
                const seq = seqBySectionId.get(sectionId);
                if (seq != null && this.activeConsultSequence() !== seq) this._commitConsultSequence(seq);
            },
            { rootMargin: '-15% 0px -65% 0px', threshold: [0, 0.25] }
        );
        for (const el of targets) this._consultScrollObserver.observe(el);
    }

    setLayoutTitle(value: string): void {
        const previous = this.reportTitle();
        const next = value.slice(0, 150);
        if (next === previous) return;
        this._state.reportTitle.set(next);
        this._applyTemplateNameToTitle(next, previous);
    }

    setLayoutPrimaryColor(value: string): void {
        this._state.primaryColor.set(value);
    }

    setLayoutIdentityColor(value: string): void {
        this._state.identityColor.set(value || '#000000');
    }

    setLayoutPageBackground(value: string): void {
        this._state.pageBackgroundColor.set(value);
    }

    setLegend(value: string): void {
        this._state.legend.set(value);
    }

    setLegendPosition(value: 'left' | 'center' | 'right'): void {
        this._state.legendPosition.set(value);
    }

    setTermsAndConditions(value: string): void {
        this._state.termsAndConditions.set(value);
    }

    setTermsPosition(value: 'left' | 'center' | 'right'): void {
        this._state.termsPosition.set(value);
    }

    openFooterTextDialog(): void {
        this._openLayoutTextDialog(
            {
                titleKey: 'visitaGuide.layoutEditFooter',
                placeholderKey: 'visitaGuide.layoutCompanyPlaceholder',
                value: this.legend(),
                maxLength: 2000,
            },
            (value) => this.setLegend(value)
        );
    }

    openTermsTextDialog(): void {
        this._openLayoutTextDialog(
            {
                titleKey: 'visitaGuide.layoutEditTerms',
                placeholderKey: 'visitaGuide.layoutTermsPlaceholder',
                value: this.termsAndConditions(),
                maxLength: 4000,
            },
            (value) => this.setTermsAndConditions(value)
        );
    }

    private _openLayoutTextDialog(
        data: LayoutTextDialogData,
        apply: (value: string) => void
    ): void {
        this._raiseAppOverlay();
        const dialogRef = this._dialog.open(LayoutTextDialogComponent, {
            width: '640px',
            maxWidth: '95vw',
            disableClose: true,
            autoFocus: true,
            data,
        });
        this._raiseAppOverlay();
        dialogRef.afterClosed().subscribe((result) => {
            if (typeof result === 'string') apply(result);
        });
    }

    setWatermarkEnabled(enabled: boolean): void {
        this._state.watermarkEnabled.set(enabled);
        if (enabled && !this.watermarkText()) {
            this._state.watermarkText.set(this.reportTitle() || 'CONFIDENTIAL');
        }
    }

    setWatermarkText(value: string): void {
        this._state.watermarkText.set(value);
    }

    setWatermarkType(type: 'text' | 'logo'): void {
        this._state.watermarkType.set(type);
        if (type === 'logo') {
            this._state.watermarkPattern.set('single');
        }
    }

    onWatermarkLogoSelected(event: Event): void {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];
        input.value = '';
        if (!file || !this._acceptLayoutImageFile(file)) return;
        const reader = new FileReader();
        reader.onload = () => {
            const src = String(reader.result ?? '');
            if (src) this._state.watermarkLogo.set(scalableImageSrc(src));
        };
        reader.readAsDataURL(file);
    }

    clearWatermarkLogo(): void {
        this._state.watermarkLogo.set(null);
    }

    private _acceptLayoutImageFile(file: File): boolean {
        if (file.size <= 512_000) return true;
        this._snack.open(this._transloco.translate('visitaGuide.layoutImageTooLarge'), undefined, {
            duration: 3500,
        });
        return false;
    }

    setWatermarkPattern(pattern: 'single' | 'repeated'): void {
        this._state.watermarkPattern.set(pattern);
    }

    setWatermarkOpacity(value: string | number): void {
        const opacity = Number(value);
        if (!Number.isFinite(opacity)) return;
        this._state.watermarkOpacity.set(Math.min(0.4, Math.max(0.04, opacity)));
    }

    setShowPageNumbers(enabled: boolean): void {
        this._state.showPageNumbers.set(enabled);
    }

    setPageNumberDivider(enabled: boolean): void {
        this._state.pageNumberDivider.set(enabled);
    }

    pageNumberAlign(): 'left' | 'center' | 'right' {
        if (this.pageNumberPosition().includes('left')) return 'left';
        if (this.pageNumberPosition().includes('right')) return 'right';
        return 'center';
    }

    pageNumberBand(): 'top' | 'bottom' {
        return this.pageNumberPosition().startsWith('top') ? 'top' : 'bottom';
    }

    setPageNumberAlign(align: 'left' | 'center' | 'right'): void {
        this._state.pageNumberPosition.set(
            `${this.pageNumberBand()}-${align}` as NonNullable<SmartReportTemplate['pageNumberPosition']>
        );
    }

    setPageNumberBand(band: 'top' | 'bottom'): void {
        this._state.pageNumberPosition.set(
            `${band}-${this.pageNumberAlign()}` as NonNullable<SmartReportTemplate['pageNumberPosition']>
        );
    }

    onLayoutLogoPositionChange(pos: { x: number; y: number }): void {
        this._state.logoX.set(Math.max(0, Math.round(pos.x)));
        this._state.logoY.set(Math.max(0, Math.round(pos.y)));
    }

    onLayoutLogoSizeChange(size: { width: number; height: number }): void {
        this._state.logoWidth.set(Math.max(24, Math.round(size.width)));
        this._state.logoHeight.set(Math.max(16, Math.round(size.height)));
    }

    onLayoutLogoRotationChange(rotation: number): void {
        this._state.logoRotation.set(Math.round(rotation));
    }

    setLogoRotation(value: string | number): void {
        const rotation = Number(value);
        if (!Number.isFinite(rotation)) return;
        this._state.logoRotation.set(Math.round(rotation));
    }

    onLayoutWatermarkPositionChange(pos: { x: number; y: number }): void {
        this._placeWatermarkBox(pos.x, pos.y, this.watermarkWidth(), this.watermarkHeight());
    }

    onLayoutWatermarkSizeChange(size: { width: number; height: number }): void {
        this._resizeWatermarkAroundCenter(size.width, size.height);
    }

    onLayoutWatermarkRotationChange(rotation: number): void {
        this._state.watermarkRotation.set(Math.round(rotation));
    }

    setPageSize(value: string): void {
        if (value !== 'A4' && value !== 'Letter' && value !== 'Legal') return;
        const previous = { pageSize: this.pageSize(), orientation: this.orientation() };
        this._state.pageSize.set(value);
        this._scaleLayoutToPaper(previous, { pageSize: value, orientation: this.orientation() });
    }

    setOrientation(value: 'portrait' | 'landscape'): void {
        const previous = { pageSize: this.pageSize(), orientation: this.orientation() };
        this._state.orientation.set(value);
        this._scaleLayoutToPaper(previous, { pageSize: this.pageSize(), orientation: value });
    }

    /** Keep blocks and overlays in the same relative place when paper changes. */
    private _scaleLayoutToPaper(
        from: { pageSize: string; orientation: 'portrait' | 'landscape' },
        to: { pageSize: string; orientation: 'portrait' | 'landscape' }
    ): void {
        const previous = reportPaperSizePx(from.pageSize, from.orientation);
        const next = reportPaperSizePx(to.pageSize, to.orientation);
        if (!previous.width || !previous.height || !next.width || !next.height) return;
        const scaleX = next.width / previous.width;
        const scaleY = next.height / previous.height;
        if (Math.abs(scaleX - 1) < 0.0001 && Math.abs(scaleY - 1) < 0.0001) return;

        const scale = (value: number, factor: number) => Math.round(value * factor);
        this.layoutSections.update((list) =>
            list.map((section) =>
                section.frame
                    ? {
                          ...section,
                          frame: {
                              ...section.frame,
                              x: scale(section.frame.x ?? 0, scaleX),
                              y: scale(section.frame.y ?? 0, scaleY),
                              width: scale(section.frame.width ?? 0, scaleX),
                              height: scale(section.frame.height ?? 0, scaleY),
                          },
                      }
                    : section
            )
        );
        this._state.logoX.set(scale(this.logoX(), scaleX));
        this._state.logoY.set(scale(this.logoY(), scaleY));
        this._state.logoWidth.set(scale(this.logoWidth(), scaleX));
        this._state.logoHeight.set(scale(this.logoHeight(), scaleY));
        this._state.watermarkX.set(scale(this.watermarkX(), scaleX));
        this._state.watermarkY.set(scale(this.watermarkY(), scaleY));
        this._state.watermarkWidth.set(scale(this.watermarkWidth(), scaleX));
        this._state.watermarkHeight.set(scale(this.watermarkHeight(), scaleY));
        this._state.signatureX.set(scale(this.signatureX(), scaleX));
        this._state.signatureY.set(scale(this.signatureY(), scaleY));
        this._state.signatureWidth.set(scale(this.signatureWidth(), scaleX));
        this._state.signatureHeight.set(scale(this.signatureHeight(), scaleY));
        this._state.sheetImages.set(
            this.sheetImages().map((image) => ({
                ...image,
                x: scale(image.x ?? 0, scaleX),
                y: scale(image.y ?? 0, scaleY),
                width: scale(image.width ?? 0, scaleX),
                height: scale(image.height ?? 0, scaleY),
            }))
        );
    }

    setPdfEngine(value: string): void {
        if (value === 'puppeteer' || value === 'pdfkit') this._state.pdfEngine.set(value);
    }

    setSecurityEnabled(enabled: boolean): void {
        this._state.securityEnabled.set(enabled);
        if (!enabled) this._state.securityPassword.set('');
    }

    setSecurityPassword(value: string): void {
        this._state.securityPassword.set(value);
    }

    setSignatureEnabled(enabled: boolean): void {
        this._state.signatureEnabled.set(enabled);
        if (enabled && !this.signatureImage()) {
            this.openSignatureDialog();
        }
        if (!enabled) this.selectedLayoutOverlay.set(null);
    }

    setSignatureWidth(value: string | number): void {
        const width = Number(value);
        if (!Number.isFinite(width)) return;
        this._state.signatureWidth.set(Math.max(24, Math.round(width)));
    }

    setSignatureHeight(value: string | number): void {
        const height = Number(value);
        if (!Number.isFinite(height)) return;
        this._state.signatureHeight.set(Math.max(16, Math.round(height)));
    }

    onLayoutSignaturePositionChange(pos: { x: number; y: number; page?: number }): void {
        this._signatureAnchored = true;
        this._state.signatureX.set(Math.max(0, Math.round(pos.x)));
        this._state.signatureY.set(Math.max(0, Math.round(pos.y)));
        if (pos.page != null && Number.isFinite(pos.page)) {
            this._state.signaturePage.set(Math.max(0, Math.round(pos.page)));
        }
    }

    onLayoutSignatureSizeChange(size: { width: number; height: number }): void {
        this._state.signatureWidth.set(Math.max(24, Math.round(size.width)));
        this._state.signatureHeight.set(Math.max(16, Math.round(size.height)));
    }

    clearSignature(): void {
        this._signatureAnchored = false;
        this._state.signatureImage.set(null);
        this._state.signatureEnabled.set(false);
        this._state.signaturePage.set(0);
        this.selectedLayoutOverlay.set(null);
    }

    /** Puts a new signature in the middle of the sheet so it is visible immediately. */
    private _centerSignatureOnSheet(page = 0): void {
        const paper = reportPaperSizePx(this.pageSize(), this.orientation());
        const width = this.signatureWidth();
        const height = this.signatureHeight();
        this._signatureAnchored = true;
        this._state.signaturePage.set(Math.max(0, page));
        this._state.signatureX.set(Math.max(24, Math.round((paper.width - width) / 2)));
        this._state.signatureY.set(Math.max(24, Math.round((paper.height - height) / 2)));
        this._scrollSignatureIntoView();
    }

    private _scrollSignatureIntoView(): void {
        requestAnimationFrame(() =>
            requestAnimationFrame(() => {
                const host = this._layoutEditorPreview?.pageHost(this.signaturePage());
                const box = host?.querySelector('[data-overlay-id="signature"]') as HTMLElement | null;
                box?.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' });
            })
        );
    }

    openSignatureDialog(): void {
        this._raiseAppOverlay();
        const dialogRef = this._dialog.open(SignaturePadDialogComponent, {
            width: '520px',
            disableClose: true,
            autoFocus: false,
        });
        this._raiseAppOverlay();
        dialogRef
            .afterClosed()
            .subscribe((result) => {
                if (!result) {
                    if (!this.signatureImage()) this._state.signatureEnabled.set(false);
                    return;
                }
                this._state.signatureImage.set(String(result));
                this._state.signatureEnabled.set(true);
                this._centerSignatureOnSheet(0);
            });
    }

    setWatermarkRotation(value: string | number): void {
        const rotation = Number(value);
        if (!Number.isFinite(rotation)) return;
        this._state.watermarkRotation.set(Math.round(rotation));
    }

    clearLogo(): void {
        this._setHeaderLogos([]);
    }

    documentExploreHintKey(): string {
        if (this.documentHover() === 'paper') return 'visitaGuide.layoutExplorePaper';
        if (this.documentHover() === 'page') return 'visitaGuide.layoutExplorePage';
        return 'visitaGuide.layoutExploreHint';
    }

    documentZoomLabel(): string {
        return `${Math.round(this.documentZoom() * 100)}%`;
    }

    nudgeDocumentZoom(delta: number): void {
        this.documentZoom.set(Math.min(2, Math.max(0.5, Math.round((this.documentZoom() + delta) * 10) / 10)));
    }

    resetDocumentZoom(): void {
        this.documentZoom.set(1);
    }

    onDocumentViewportMove(event: MouseEvent): void {
        const next: 'paper' | 'page' = this._eventOverPaper(event) ? 'paper' : 'page';
        if (this.documentHover() !== next) {
            this.documentHover.set(next);
        }
    }

    onDocumentViewportLeave(): void {
        this.documentHover.set(null);
    }

    onDocumentViewportWheel(event: WheelEvent, viewport: HTMLElement): void {
        if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            event.stopPropagation();
            this.documentHover.set(this._eventOverPaper(event) ? 'paper' : 'page');
            this._zoomDocumentAt(viewport, event, event.deltaY > 0 ? -0.1 : 0.1);
            return;
        }
        if (!this._eventOverPaper(event)) {
            this.documentHover.set('page');
            return;
        }
        event.preventDefault();
        event.stopPropagation();
        this.documentHover.set('paper');
        viewport.scrollTop += event.deltaY;
        viewport.scrollLeft += event.deltaX;
    }

    /** Ctrl + wheel grows or shrinks the sheet and keeps the point under the pointer. */
    private _zoomDocumentAt(viewport: HTMLElement, event: WheelEvent, delta: number): void {
        const current = this.documentZoom();
        const next = Math.min(2, Math.max(0.5, Math.round((current + delta) * 10) / 10));
        if (next === current) return;
        const stack = viewport.querySelector('[data-report-zoom-stack]') as HTMLElement | null;
        const before = stack?.getBoundingClientRect();
        const localX = before && current ? (event.clientX - before.left) / current : 0;
        const localY = before && current ? (event.clientY - before.top) / current : 0;
        const pointerX = event.clientX;
        const pointerY = event.clientY;
        this.documentZoom.set(next);
        if (!stack) return;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                const after = stack.getBoundingClientRect();
                viewport.scrollLeft += after.left - (pointerX - localX * next);
                viewport.scrollTop += after.top - (pointerY - localY * next);
            });
        });
    }

    private _eventOverPaper(event: Event): boolean {
        const target = event.target;
        return target instanceof Element && Boolean(target.closest('[data-report-page]'));
    }

    private _bindDocumentViewports(): void {
        this._documentViewportAbort?.abort();
        const abort = new AbortController();
        this._documentViewportAbort = abort;
        document.addEventListener(
            'wheel',
            (event) => {
                if (this.step() !== 'layout') return;
                const target = event.target;
                if (!(target instanceof Element)) return;
                const viewport = target.closest('[data-document-viewport]');
                if (!(viewport instanceof HTMLElement)) return;
                this.onDocumentViewportWheel(event, viewport);
            },
            { passive: false, capture: true, signal: abort.signal }
        );

        this._zone.runOutsideAngular(() => {
            document.addEventListener(
                'pointermove',
                (event) => {
                    if (this.step() !== 'layout') return;
                    const target = event.target;
                    if (!(target instanceof Element)) return;
                    const viewport = target.closest('[data-document-viewport]');
                    if (!viewport) return;
                    const next: 'paper' | 'page' = target.closest('[data-report-page]') ? 'paper' : 'page';
                    if (this.documentHover() !== next) {
                        this._zone.run(() => this.documentHover.set(next));
                    }
                },
                { passive: true, capture: true, signal: abort.signal }
            );
        });
    }

    addPageSheet(afterPage?: number): void {
        const lastPage = this._layoutPageCount() - 1;
        const insertAt = afterPage == null ? lastPage + 1 : afterPage + 1;
        const marker: ReportSection = {
            id: `hoja-${Date.now()}`,
            type: 'spacer',
            order: this.layoutSections().length,
            label: '',
            frame: { page: insertAt, x: 0, y: 0, width: 1, height: 1 },
            style: { padding: '0' },
        };
        this.layoutSections.update((list) => [
            ...list.map((section) =>
                section.frame && (section.frame.page ?? 0) >= insertAt
                    ? { ...section, frame: { ...section.frame, page: (section.frame.page ?? 0) + 1 } }
                    : section
            ),
            marker,
        ]);
        this._pendingContentPoint = { page: insertAt, x: 32, y: 32 };
        this.clearLayoutSelection();
        this.layoutEditorKind.set('page');
        queueMicrotask(() => {
            requestAnimationFrame(() => {
                this._layoutEditorPreview?.pageHost(insertAt)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
            });
        });
    }

    insertLayoutPageFromMenu(): void {
        const page = this._pointFromContextMenu()?.page;
        this.closeLayoutContextMenu();
        this.addPageSheet(page);
    }

    canRemoveLayoutContextPage(): boolean {
        return this._canRemoveLayoutPage(this._pointFromContextMenu()?.page);
    }

    removeLayoutPageFromMenu(): void {
        const page = this._pointFromContextMenu()?.page;
        this.closeLayoutContextMenu();
        if (page == null) return;
        this._removeLayoutPage(page);
    }

    canRemoveLastPageSheet(): boolean {
        const last = this._layoutPageCount() - 1;
        return this._canRemoveLayoutPage(last) && !this._pageHasLayoutContent(last);
    }

    removeLastPageSheet(): void {
        if (!this.canRemoveLastPageSheet()) return;
        this.closeLayoutContextMenu();
        this._removeLayoutPage(this._layoutPageCount() - 1);
    }

    private _canRemoveLayoutPage(pageIndex: number | null | undefined): boolean {
        const count = this._layoutPageCount();
        return count > 1 && pageIndex != null && pageIndex >= 0 && pageIndex < count;
    }

    private _removeLayoutPage(pageIndex: number): void {
        if (!this._canRemoveLayoutPage(pageIndex)) return;
        this.layoutSections.update((list) =>
            list
                .filter((section) => (section.frame?.page ?? 0) !== pageIndex)
                .map((section) => {
                    const page = section.frame?.page ?? 0;
                    if (!section.frame || page < pageIndex) return section;
                    return { ...section, frame: { ...section.frame, page: page - 1 } };
                })
                .map((section, order) => ({ ...section, order }))
        );
        this._state.sheetImages.update((list) =>
            list
                .filter((image) => (image.page ?? 0) !== pageIndex)
                .map((image) => {
                    const page = image.page ?? 0;
                    return page > pageIndex ? { ...image, page: page - 1 } : image;
                })
        );
        const shiftPending = (point: { x: number; y: number; page: number } | null) => {
            if (!point) return null;
            if (point.page === pageIndex) return null;
            if (point.page > pageIndex) return { ...point, page: point.page - 1 };
            return point;
        };
        this._pendingContentPoint = shiftPending(this._pendingContentPoint);
        this._pendingSheetImagePoint = shiftPending(this._pendingSheetImagePoint);
        this.clearLayoutSelection();
        this.layoutEditorKind.set('page');
    }

    private _pageHasLayoutContent(pageIndex: number): boolean {
        const hasBlock = this.layoutSections().some(
            (section) => !isReportPageAnchor(section) && (section.frame?.page ?? 0) === pageIndex
        );
        if (hasBlock) return true;
        return this.sheetImages().some((image) => (image.page ?? 0) === pageIndex);
    }

    private _layoutPageCount(): number {
        const fromFrames = this.layoutSections().reduce(
            (highest, section) => Math.max(highest, (section.frame?.page ?? 0) + 1),
            1
        );
        return Math.max(fromFrames, this._layoutEditorPreview?.visiblePages().length ?? 1);
    }

    addTitleBlock(): void {
        const title = this._transloco.translate('visitaGuide.layoutTitlePlaceholder');
        const section: ReportSection = {
            id: `titulo-${Date.now()}`,
            type: 'header',
            order: 0,
            label: title,
            staticContent: title,
            style: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', color: this.primaryColor() },
            frame: this._consumePendingContentFrame(48),
        };
        this._placeLayoutSection(section);
        this.selectedLayoutSectionId.set(section.id);
        this.selectedLayoutSectionIds.set([section.id]);
        this._focusLayoutEditor(section, 'block');
        setTimeout(() => this._layoutEditorPreview?.beginInlineEdit(section.id));
    }

    addTextBlock(): void {
        const section: ReportSection = {
            id: `texto-${Date.now()}`,
            type: 'text',
            order: this.layoutSections().length,
            label: this._transloco.translate('visitaGuide.layoutTextBlock'),
            staticContent: this._transloco.translate('visitaGuide.layoutTextPlaceholder'),
            style: { fontSize: 12, textAlign: 'left' },
            frame: this._consumePendingContentFrame(72),
        };
        this._placeLayoutSection(section);
        this.selectedLayoutSectionId.set(section.id);
        this.selectedLayoutSectionIds.set([section.id]);
        this._focusLayoutEditor(section, 'block');
        setTimeout(() => this._layoutEditorPreview?.beginInlineEdit(section.id));
    }

    addDateStampBlock(kind: ReportDateStampKind): void {
        const labelKey =
            kind === 'consultedAt' ? 'visitaGuide.layoutDateConsultedLabel' : 'visitaGuide.layoutDateGeneratedLabel';
        const section: ReportSection = {
            id: `fecha-${kind}-${Date.now()}`,
            type: 'field',
            order: this.layoutSections().length,
            label: this._transloco.translate(labelKey),
            dataPath: REPORT_DATE_STAMP_PATHS[kind],
            pairLayout: 'inline',
            style: { fontSize: 12, textAlign: 'left' },
            frame: this._consumePendingContentFrame(48, 300),
        };
        this._placeLayoutSection(section);
        this.selectedLayoutSectionId.set(section.id);
        this.selectedLayoutSectionIds.set([section.id]);
        this._focusLayoutEditor(section, 'block');
    }

    addTableOfContents(): void {
        const targets = this.layoutJumpTargets(null).filter((item) => this._isTocJumpTarget(item.section));
        const rows = Math.max(1, targets.length);
        const origin = this._consumePendingContentFrame(26 * (rows + 1), 280);
        const stamp = Date.now();
        const heading: ReportSection = {
            id: `indice-titulo-${stamp}`,
            type: 'text',
            order: this.layoutSections().length,
            label: this._transloco.translate('visitaGuide.layoutAddToc'),
            staticContent: this._transloco.translate('visitaGuide.layoutTocTitle'),
            style: { fontSize: 16, fontWeight: 'bold', textAlign: 'left' },
            frame: { ...origin, height: 28 },
        };
        const items: ReportSection[] = targets.map((target, index) => ({
            id: `indice-${target.id}-${stamp}-${index}`,
            type: 'text',
            order: this.layoutSections().length + index + 1,
            label: target.label,
            staticContent: target.label,
            linkToSectionId: target.id,
            style: { fontSize: 12, textAlign: 'left', color: '#2563eb' },
            frame: {
                ...origin,
                y: origin.y + 28 + index * 26,
                height: 24,
            },
        }));
        const created = items.length ? [heading, ...items] : [heading];
        this.layoutSections.update((list) => this._bringSectionsToFront([...list, ...created], created.map((item) => item.id)));
        const first = created[1] ?? created[0];
        this.selectedLayoutSectionId.set(first.id);
        this.selectedLayoutSectionIds.set(created.map((item) => item.id));
        this._focusLayoutEditor(first, 'block');
    }

    addDividerBlock(): void {
        const section: ReportSection = {
            id: `linea-${Date.now()}`,
            type: 'divider',
            order: this.layoutSections().length,
            style: { color: this.primaryColor() },
            frame: this._consumePendingContentFrame(16),
        };
        this._placeLayoutSection(section);
        this.selectedLayoutSectionId.set(section.id);
        this._focusLayoutEditor(section, 'block');
    }

    addShapeBlock(kind: ReportShapeKind): void {
        const tool = LAYOUT_SHAPE_TOOLS.find((item) => item.kind === kind) ?? LAYOUT_SHAPE_TOOLS[0];
        const section: ReportSection = {
            id: `forma-${kind}-${Date.now()}`,
            type: 'shape',
            order: this.layoutSections().length,
            label: this._transloco.translate(tool.labelKey),
            shape: kind,
            staticContent: kind,
            style:
                kind === 'line'
                    ? { color: '#000000' }
                    : { color: 'none', borderWidth: 1, borderColor: '#000000' },
            frame: this._consumePendingContentFrame(tool.height, tool.width),
            ...(kind === 'line' ? { rowLineWidth: 1, rowLineStyle: 'solid' as const } : {}),
        };
        this._placeLayoutSection(section);
        this.selectedLayoutSectionId.set(section.id);
        this._focusLayoutEditor(section, 'block');
    }

    /** Opens the icon picker and drops the chosen icon on the sheet. */
    addIconBlock(): void {
        const pendingPoint = this._pendingContentPoint;

        this._openIconPicker(false, (choice) => {
            this._pendingContentPoint = pendingPoint;
            const section: ReportSection = {
                id: `icono-${Date.now()}`,
                type: 'shape',
                order: this.layoutSections().length,
                label: this._iconLabel(choice.name),
                shape: 'icon',
                staticContent: 'icon',
                iconSvg: choice.svg,
                iconName: choice.name,
                iconKeepColors: choice.keepColors,
                style: { color: this.primaryColor() },
                frame: this._consumePendingContentFrame(64, 64),
            };
            this._placeLayoutSection(section);
            this.selectedLayoutSectionId.set(section.id);
            this._focusLayoutEditor(section, 'block');
        });
    }

    /** Opens the emoji panel; every pick lands on the sheet as a color icon. */
    addEmojiBlock(): void {
        let pendingPoint = this._pendingContentPoint;

        this._dialog.open<ReportEmojiPickerDialogComponent, ReportEmojiPickerData>(ReportEmojiPickerDialogComponent, {
            data: {
                onPick: (choice) => {
                    this._pendingContentPoint = pendingPoint;
                    pendingPoint = null;
                    const section: ReportSection = {
                        id: `emoji-${Date.now()}`,
                        type: 'shape',
                        order: this.layoutSections().length,
                        label: this._emojiLabel(choice.name),
                        shape: 'icon',
                        staticContent: 'icon',
                        iconSvg: choice.svg,
                        iconName: choice.name,
                        iconKeepColors: true,
                        style: { color: this.primaryColor() },
                        frame: this._consumePendingContentFrame(56, 56),
                    };
                    this._placeLayoutSection(section);
                    this.selectedLayoutSectionId.set(section.id);
                },
            },
            autoFocus: false,
            maxWidth: '96vw',
            hasBackdrop: true,
        });
    }

    private _emojiLabel(name: string): string {
        const prefix = this._transloco.translate('reportEmojis.layerLabel');
        if (name.startsWith('emoji:')) return `${prefix} ${name.slice(6)}`;
        const words = (name.split(':').pop() || '').replace(/[_-]+/g, ' ').trim();
        return words ? `${prefix}: ${words}` : prefix;
    }

    replaceSelectedIcon(): void {
        const selected = this.selectedLayoutSection();
        if (!selected || selected.shape !== 'icon') return;

        this._openIconPicker(Boolean(selected.iconKeepColors), (choice) => {
            this.layoutSections.update((list) =>
                list.map((section) =>
                    section.id === selected.id
                        ? {
                              ...section,
                              iconSvg: choice.svg,
                              iconName: choice.name,
                              iconKeepColors: choice.keepColors,
                              label: this._iconLabel(choice.name),
                          }
                        : section
                )
            );
        });
    }

    setSelectedIconKeepColors(value: boolean): void {
        const id = this.selectedLayoutSectionId();
        if (!id) return;
        this.layoutSections.update((list) =>
            list.map((section) => (section.id === id ? { ...section, iconKeepColors: value } : section))
        );
    }

    private _openIconPicker(keepColors: boolean, onPick: (choice: ReportIconPickerResult) => void): void {
        this._dialog
            .open<ReportIconPickerDialogComponent, { keepColors: boolean }, ReportIconPickerResult>(
                ReportIconPickerDialogComponent,
                { data: { keepColors }, autoFocus: false, maxWidth: '96vw' }
            )
            .afterClosed()
            .subscribe((choice) => {
                if (choice?.svg) onPick(choice);
            });
    }

    private _iconLabel(name: string): string {
        const base = name.split(':').pop() || name;
        const words = base.replace(/\.svg$/i, '').replace(/[_-]+/g, ' ').trim();
        const prefix = this._transloco.translate('visitaGuide.layoutIcon');

        return words ? `${prefix}: ${words}` : prefix;
    }

    setSelectedLayoutShape(kind: ReportShapeKind): void {
        const id = this.selectedLayoutSectionId();
        if (!id) return;
        const tool = LAYOUT_SHAPE_TOOLS.find((item) => item.kind === kind);
        this.layoutSections.update((list) =>
            list.map((section) =>
                section.id === id
                    ? {
                          ...section,
                          shape: kind,
                          staticContent: kind,
                          label: tool ? this._transloco.translate(tool.labelKey) : section.label,
                          style: this._styleForShapeKind(kind, section),
                          ...(kind === 'line' && section.rowLineWidth == null ? { rowLineWidth: 1 } : {}),
                          ...(kind === 'line' && !section.rowLineStyle ? { rowLineStyle: 'solid' as const } : {}),
                      }
                    : section
            )
        );
    }

    /** A real paint color. `none` and `transparent` are an empty silhouette. */
    private _shapePaintColor(color: string | null | undefined): string | null {
        if (!color || color === 'none' || color === 'transparent') return null;
        return color;
    }

    /**
     * Closed shapes stay an outline when they had no fill. A line keeps a visible
     * stroke, taken from the border when the shape was only a silhouette.
     */
    private _styleForShapeKind(kind: ReportShapeKind, section: ReportSection): ReportSection['style'] {
        const previous = section.shape || section.staticContent;
        const style = { ...(section.style ?? {}) };
        if (kind === 'line' && previous !== 'line' && !this._shapePaintColor(style.color)) {
            style.color = style.borderColor || '#000000';
        } else if (kind !== 'line' && kind !== 'icon' && previous === 'line') {
            const lineColor = this._shapePaintColor(style.color) || '#000000';
            style.color = 'none';
            style.borderWidth =
                style.borderWidth && style.borderWidth > 0
                    ? style.borderWidth
                    : Math.max(1, Math.round(Number(section.rowLineWidth) || 1));
            style.borderColor = style.borderColor || lineColor;
        }
        return style;
    }

    selectedLayoutHasShapeFill(): boolean {
        const section = this.selectedLayoutSection();
        if (!section || section.type !== 'shape') return false;
        const kind = section.shape || section.staticContent;
        if (kind === 'line' || kind === 'icon') return false;
        return Boolean(this._shapePaintColor(section.style?.color));
    }

    selectedLayoutShapeSwatch(): string {
        return this._shapePaintColor(this.selectedLayoutSection()?.style?.color) || 'transparent';
    }

    setSelectedLayoutShapeFillEnabled(enabled: boolean): void {
        if (!enabled) {
            this._patchSelectedLayoutStyle({ color: 'none' });
            return;
        }
        const current = this._shapePaintColor(this.selectedLayoutSection()?.style?.color);
        this._patchSelectedLayoutStyle({ color: current || this.primaryColor() });
    }

    setSelectedLayoutLabel(value: string): void {
        const id = this.selectedLayoutSectionId();
        if (!id) return;
        const lang = this.reportLanguage();
        const current = this.layoutSections().find((section) => section.id === id);
        this.layoutSections.update((list) =>
            list.map((section) => {
                if (section.id !== id) return section;
                const writesBody = section.type === 'header' || section.type === 'text';
                const next = {
                    ...section,
                    label: value,
                    labels: {
                        ...(section.labels ?? {}),
                        [lang]: value,
                    },
                    staticContent: writesBody ? value : section.staticContent,
                };
                if (writesBody && hasPastedTable(value)) next.style = withTableChromeDefaults(section.style);
                return next;
            })
        );
        if (current) this._rememberTitleFromSection(current, value);
    }

    setSelectedLayoutBody(value: string): void {
        const id = this.selectedLayoutSectionId();
        if (!id) return;
        const current = this.layoutSections().find((section) => section.id === id);
        this.layoutSections.update((list) =>
            list.map((section) => {
                if (section.id !== id) return section;
                const next = { ...section, staticContent: value };
                if (hasPastedTable(value)) next.style = withTableChromeDefaults(section.style);
                return next;
            })
        );
        if (current) this._rememberTitleFromSection(current, value);
    }

    selectedLayoutHasPastedTable(): boolean {
        return hasPastedTable(this.selectedLayoutSection()?.staticContent);
    }

    selectedTableBorderColor(): string {
        return this.selectedLayoutSection()?.style?.tableBorderColor || REPORT_TABLE_CHROME.borderColor;
    }

    selectedTableBorderWidth(): number {
        const width = Number(this.selectedLayoutSection()?.style?.tableBorderWidth);
        return Number.isFinite(width) ? Math.max(0, Math.min(8, Math.round(width))) : REPORT_TABLE_CHROME.borderWidth;
    }

    selectedTableHeaderBackground(): string {
        return this.selectedLayoutSection()?.style?.tableHeaderBackground || REPORT_TABLE_CHROME.headerBackground;
    }

    selectedTableHeaderColor(): string {
        return this.selectedLayoutSection()?.style?.tableHeaderColor || REPORT_TABLE_CHROME.headerColor;
    }

    selectedTableCellBackground(): string {
        return this.selectedLayoutSection()?.style?.tableCellBackground || REPORT_TABLE_CHROME.cellBackground;
    }

    selectedTableCellColor(): string {
        return this.selectedLayoutSection()?.style?.tableCellColor || REPORT_TABLE_CHROME.cellColor;
    }

    setSelectedTableBorderColor(value: string): void {
        this._patchSelectedLayoutStyle({ tableBorderColor: value });
    }

    setSelectedTableBorderWidth(value: number): void {
        this._patchSelectedLayoutStyle({ tableBorderWidth: Math.max(0, Math.min(8, Math.round(value))) });
    }

    setSelectedTableHeaderBackground(value: string): void {
        this._patchSelectedLayoutStyle({ tableHeaderBackground: value });
    }

    setSelectedTableHeaderColor(value: string): void {
        this._patchSelectedLayoutStyle({ tableHeaderColor: value });
    }

    setSelectedTableCellBackground(value: string): void {
        this._patchSelectedLayoutStyle({ tableCellBackground: value });
    }

    setSelectedTableCellColor(value: string): void {
        this._patchSelectedLayoutStyle({ tableCellColor: value });
    }

    onSelectedLayoutBodyPaste(event: ClipboardEvent): void {
        const html = event.clipboardData?.getData('text/html') || '';
        const plain = event.clipboardData?.getData('text/plain') || '';
        const fragment = pasteTablesFromClipboard(html, plain);
        if (!fragment) return;
        event.preventDefault();
        const field = event.target as HTMLTextAreaElement;
        const current = field.value || '';
        const start = field.selectionStart ?? current.length;
        const end = field.selectionEnd ?? start;
        this.setSelectedLayoutBody(insertHtmlAtPlainSelection(current, start, end, fragment));
    }

    setSelectedLayoutColor(value: string): void {
        this._patchSelectedLayoutStyle({ color: value });
    }

    selectedLayoutShowsTypography(): boolean {
        const type = this.selectedLayoutSection()?.type;
        return Boolean(type) && type !== 'spacer' && type !== 'image' && type !== 'divider' && type !== 'shape';
    }

    selectedLayoutShowsFormatBar(): boolean {
        if (this.selectedLayoutHasLocked()) return true;
        if (this._selectionIsLocked()) return false;
        if (this.selectedLayoutUsesCompactOverlayBar()) return true;
        const section = this.selectedLayoutSection();
        return Boolean(section) && !isReportPageAnchor(section);
    }

    selectedLayoutUsesCompactOverlayBar(): boolean {
        const id = this.selectedLayoutOverlay();
        return Boolean(
            id &&
                (id === 'signature' ||
                    id === 'logo' ||
                    id === 'watermark' ||
                    id.startsWith('hdr:') ||
                    id.startsWith('img:'))
        );
    }

    layoutPaperWidth(): number {
        return this._layoutPaperPx().width;
    }

    layoutPaperHeight(): number {
        return this._layoutPaperPx().height;
    }

    nudgeWatermarkSize(delta: number): void {
        this._resizeWatermarkAroundCenter(
            this.watermarkWidth() + delta,
            this.watermarkHeight() + Math.round(delta * 0.45)
        );
    }

    setWatermarkBoxWidth(value: string | number): void {
        const width = Number(value);
        if (!Number.isFinite(width)) return;
        this._resizeWatermarkAroundCenter(width, this.watermarkHeight());
    }

    setWatermarkBoxHeight(value: string | number): void {
        const height = Number(value);
        if (!Number.isFinite(height)) return;
        this._resizeWatermarkAroundCenter(this.watermarkWidth(), height);
    }

    /** Cover the whole sheet. */
    fitWatermarkToSheet(): void {
        const page = this._layoutPaperPx();
        this._state.watermarkX.set(0);
        this._state.watermarkY.set(0);
        this._state.watermarkWidth.set(page.width);
        this._state.watermarkHeight.set(page.height);
    }

    private _layoutPaperPx(): { width: number; height: number } {
        const preview = this._layoutEditorPreview;
        const landscape = this.orientation() === 'landscape';
        return {
            width: Math.round(preview?.pageWidthPx() ?? (landscape ? 297 : 210) * 3.7795275591),
            height: Math.round(preview?.pageHeightPx() ?? (landscape ? 210 : 297) * 3.7795275591),
        };
    }

    /** Grow or shrink the single stamp without sliding it to the page edge. */
    private _resizeWatermarkAroundCenter(width: number, height: number): void {
        const centerX = this.watermarkX() + this.watermarkWidth() / 2;
        const centerY = this.watermarkY() + this.watermarkHeight() / 2;
        this._placeWatermarkBox(centerX - width / 2, centerY - height / 2, width, height);
    }

    /** Keep the stamp on the sheet. Growing past an edge slides it until it can cover the page. */
    private _placeWatermarkBox(x: number, y: number, width: number, height: number): void {
        const page = this._layoutPaperPx();
        const nextWidth = Math.min(page.width, Math.max(40, Math.round(width)));
        const nextHeight = Math.min(page.height, Math.max(24, Math.round(height)));
        const nextX = Math.min(Math.max(0, Math.round(x)), Math.max(0, page.width - nextWidth));
        const nextY = Math.min(Math.max(0, Math.round(y)), Math.max(0, page.height - nextHeight));
        this._state.watermarkX.set(nextX);
        this._state.watermarkY.set(nextY);
        this._state.watermarkWidth.set(nextWidth);
        this._state.watermarkHeight.set(nextHeight);
    }

    selectedLayoutHeaderLogo(): ReportHeaderLogo | null {
        const overlay = this.selectedLayoutOverlay();
        if (!overlay?.startsWith('hdr:')) return null;
        return this.headerLogos().find((logo) => logo.id === overlay.slice(4)) ?? null;
    }

    nudgeSelectedHeaderLogoSize(delta: number): void {
        const logo = this.selectedLayoutHeaderLogo();
        if (!logo) return;
        this.setHeaderLogoHeight(logo.id, logo.height + delta);
    }

    nudgeSignatureSize(delta: number): void {
        this.setSignatureWidth(this.signatureWidth() + delta);
        this.setSignatureHeight(this.signatureHeight() + Math.round(delta * 0.4));
    }

    nudgeSelectedSheetImageRotation(delta: number): void {
        const image = this.selectedSheetImage();
        if (!image) return;
        this.setSelectedSheetImageRotation((image.rotation || 0) + delta);
    }

    /** Stretch the selected picture across the sheet width and keep its shape. */
    fitSelectedSheetImageToPageWidth(): void {
        const image = this.selectedSheetImage();
        if (!image) return;
        const page = this._layoutPaperPx();
        const scale = image.width > 0 ? page.width / image.width : 1;
        const height = Math.min(page.height, Math.max(24, Math.round(image.height * scale)));
        const y = Math.min(Math.max(0, image.y), Math.max(0, page.height - height));
        this.onLayoutSheetImageChange({
            ...image,
            x: 0,
            y,
            width: page.width,
            height,
        });
    }

    /** Cover the whole sheet with the selected picture. */
    fitSelectedSheetImageToSheet(): void {
        const image = this.selectedSheetImage();
        if (!image) return;
        const page = this._layoutPaperPx();
        this.onLayoutSheetImageChange({
            ...image,
            x: 0,
            y: 0,
            width: page.width,
            height: page.height,
        });
    }

    layoutShapePickerHex(): string {
        const color = this._shapePaintColor(this.selectedLayoutSection()?.style?.color) || '#000000';
        const hex = color.startsWith('#') ? color : `#${color}`;
        return hex.length >= 7 ? hex.slice(0, 7) : '#000000';
    }

    onLayoutShapeFillPicker(event: Event): void {
        this.setSelectedLayoutColor((event.target as HTMLInputElement).value);
    }

    readonly lineStyles: ReportRowLineStyle[] = ['solid', 'dashed', 'dotted'];

    selectedLayoutIsLine(): boolean {
        const section = this.selectedLayoutSection();
        return section?.type === 'shape' && (section.shape || section.staticContent) === 'line';
    }

    selectedLineWidth(): number {
        return Math.max(1, Math.min(12, Math.round(Number(this.selectedLayoutSection()?.rowLineWidth) || 1)));
    }

    selectedLineStyle(): ReportRowLineStyle {
        const style = this.selectedLayoutSection()?.rowLineStyle;
        return style === 'dashed' || style === 'dotted' ? style : 'solid';
    }

    setSelectedLineWidth(value: string | number): void {
        const width = Number(value);
        if (!Number.isFinite(width)) return;
        this._patchSelectedLayout({ rowLineWidth: Math.max(1, Math.min(12, Math.round(width))) });
    }

    setSelectedLineStyle(style: ReportRowLineStyle): void {
        this._patchSelectedLayout({ rowLineStyle: style });
    }

    /** Horizontal, vertical and both diagonals; any other angle goes through the rotation slider or handle. */
    readonly lineAngles = [
        { angle: 0, labelKey: 'visitaGuide.lineAngle.horizontal' },
        { angle: 90, labelKey: 'visitaGuide.lineAngle.vertical' },
        { angle: -45, labelKey: 'visitaGuide.lineAngle.diagonalUp' },
        { angle: 45, labelKey: 'visitaGuide.lineAngle.diagonalDown' },
    ];

    /** A line looks the same turned 180°, so 90 and -90 are both "vertical". */
    selectedLineAngleIs(angle: number): boolean {
        const current = Number(this.selectedLayoutSection()?.style?.rotation) || 0;
        return (((current - angle) % 180) + 180) % 180 === 0;
    }

    setSelectedLineAngle(angle: number): void {
        this.setSelectedLayoutRotation(angle);
    }

    /** Largest corner that still changes the shape: half its short side. */
    selectedShapeMaxRadius(): number {
        const frame = this.selectedLayoutSection()?.frame;
        const side = Math.min(Number(frame?.width) || 96, Number(frame?.height) || 96);
        return Math.max(1, Math.floor(side / 2));
    }

    selectedShapeRadius(): number {
        const radius = Number(this.selectedLayoutSection()?.style?.borderRadius) || 0;
        return Math.min(Math.max(0, Math.round(radius)), this.selectedShapeMaxRadius());
    }

    readonly shapeRadiusPresets = [
        { id: 'none', radius: 0, labelKey: 'visitaGuide.shapeRadius.none' },
        { id: 'soft', radius: 6, labelKey: 'visitaGuide.shapeRadius.soft' },
        { id: 'medium', radius: 16, labelKey: 'visitaGuide.shapeRadius.medium' },
        { id: 'pill', radius: SHAPE_PILL_RADIUS, labelKey: 'visitaGuide.shapeRadius.pill' },
    ] as const;

    selectedShapeRadiusIs(radius: number): boolean {
        const stored = Number(this.selectedLayoutSection()?.style?.borderRadius) || 0;
        if (radius === SHAPE_PILL_RADIUS) return stored >= this.selectedShapeMaxRadius();
        return stored === radius;
    }

    /** At the slider maximum the shape stays a pill after later resizes. */
    setSelectedShapeRadius(value: string | number): void {
        const radius = Number(value);
        if (!Number.isFinite(radius)) return;
        const pill = radius >= this.selectedShapeMaxRadius();
        this.setSelectedLayoutBorderRadius(pill ? SHAPE_PILL_RADIUS : radius);
    }

    nudgeSelectedLayoutRotation(delta: number): void {
        const current = Number(this.selectedLayoutSection()?.style?.rotation) || 0;
        this.setSelectedLayoutRotation(current + delta);
    }

    selectedLayoutTextRoles(): ReportTextRole[] {
        if (!this.selectedLayoutShowsTypography()) return [];
        const cellKey = this.selectedLayoutCellKey();
        const part = this.selectedLayoutCellPart();
        if (!cellKey && part === 'title') return ['title'];
        if (!cellKey && part === 'label') return ['label'];
        if (!cellKey && part === 'value') return ['value'];
        if (cellKey) {
            if (part === 'label') return ['label'];
            if (part === 'value') return ['value'];
            return ['label', 'value'];
        }
        // The whole block formats its labels and its values together.
        if (this.selectedLayoutShowsParams()) return ['label', 'value'];
        return ['title'];
    }

    layoutFormatPart(): 'label' | 'value' | null {
        const part = this.selectedLayoutCellPart();
        return part === 'label' || part === 'value' ? part : null;
    }

    layoutRoleTitleKey(role: ReportTextRole): string {
        if (this._selectionIsTableText() && role === 'label') return 'visitaGuide.layoutTableHeaders';
        if (role === 'label') return 'visitaGuide.layoutTextLabels';
        if (role === 'value') return 'visitaGuide.layoutTextValues';
        const type = this.selectedLayoutSection()?.type;
        return type === 'text' ? 'visitaGuide.layoutTextBody' : 'visitaGuide.layoutTextTitle';
    }

    private _selectionIsTableText(): boolean {
        const key = this.selectedLayoutCellKey();
        if (!key) return false;
        return collectObjectTables(this.layoutSourceValue(), { hideColumns: false }).some(
            (table) =>
                table.key === key ||
                table.columns.some((column) => tableColumnPath(table.key, column.key) === key)
        );
    }

    layoutRolePanelClass(role: ReportTextRole): string {
        if (role === 'label') {
            return 'mt-3 rounded-xl border border-emerald-400 bg-emerald-50/70 p-3 dark:border-emerald-500 dark:bg-emerald-950/40';
        }
        if (role === 'value') {
            return 'mt-3 rounded-xl border border-blue-400 bg-blue-50/70 p-3 dark:border-blue-400 dark:bg-blue-950/40';
        }
        return 'mt-3 rounded-xl border border-indigo-300 bg-indigo-50/70 p-3 dark:border-indigo-800 dark:bg-indigo-950/40';
    }

    layoutRoleHeadingClass(role: ReportTextRole): string {
        if (role === 'label') return 'text-[11px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300';
        if (role === 'value') return 'text-[11px] font-semibold uppercase tracking-wider text-blue-800 dark:text-blue-300';
        return 'text-[11px] font-semibold uppercase tracking-wider text-indigo-800 dark:text-indigo-300';
    }

    private _layoutRole(role: ReportTextRole) {
        const section = this.selectedLayoutSection();
        const key = role === 'title' ? undefined : this.selectedLayoutCellKey() ?? undefined;
        if (!section) {
            return resolveTextRole(
                { id: '', type: 'text', order: 0 },
                role,
                this.primaryColor(),
                key
            );
        }
        return resolveTextRole(section, role, this.primaryColor(), key);
    }

    layoutRoleFontFamily(role: ReportTextRole): string {
        return this._layoutRole(role).fontFamily;
    }

    layoutRoleFontSize(role: ReportTextRole): number {
        return this._layoutRole(role).fontSize;
    }

    layoutRoleAlign(role: ReportTextRole): ReportTextAlign {
        return this._layoutRole(role).textAlign;
    }

    layoutRoleIsBold(role: ReportTextRole): boolean {
        return this.layoutRoleWeight(role) >= 600;
    }

    layoutRoleWeight(role: ReportTextRole): number {
        const stored = fontWeightStep(this._layoutRole(role).fontWeight);
        return nearestFontWeight(this.layoutRoleFontWeights(role), stored);
    }

    layoutRoleFontWeights(role: ReportTextRole): ReportFontWeightStep[] {
        fontWeightCatalog();
        return availableFontWeights(this.layoutRoleFontFamily(role), this.customFonts());
    }

    layoutFormatWeight(): number {
        return this.layoutRoleWeight(this._formatRoles()[0]);
    }

    layoutFormatWeights(): ReportFontWeightStep[] {
        return this.layoutRoleFontWeights(this._formatRoles()[0]);
    }

    setLayoutFormatWeight(weight: number): void {
        for (const role of this._formatRoles()) this.setLayoutRoleFontWeight(role, weight);
    }

    layoutRoleIsItalic(role: ReportTextRole): boolean {
        return this._layoutRole(role).fontStyle === 'italic';
    }

    layoutRoleIsUnderline(role: ReportTextRole): boolean {
        return this._layoutRole(role).textDecoration === 'underline';
    }

    layoutRoleColor(role: ReportTextRole): string {
        return this._layoutRole(role).color;
    }

    layoutRoleLinkColor(role: ReportTextRole): string {
        return this._layoutRole(role).linkColor;
    }

    setLayoutRoleLinkColor(role: ReportTextRole, value: string): void {
        for (const item of this._rolesSharingEdit(role)) this._patchSelectedLayoutRole(item, { linkColor: value });
    }

    setLayoutRoleFontFamily(role: ReportTextRole, value: string): void {
        for (const item of this._rolesSharingEdit(role)) {
            const current = fontWeightStep(this._layoutRole(item).fontWeight);
            const snapped = nearestFontWeight(availableFontWeights(value, this.customFonts()), current);
            this._patchSelectedLayoutRole(item, {
                fontFamily: value,
                ...(snapped === current ? {} : { fontWeight: storedFontWeight(snapped) }),
            });
        }
    }

    /** Add, remove or pick template fonts; `role` gets the picked font when given. */
    openFontManager(role?: ReportTextRole): void {
        const dialogRef = this._dialog.open<ReportFontDialogComponent, ReportFontDialogData & { canApply?: boolean }, ReportFontDialogResult>(
            ReportFontDialogComponent,
            {
                data: { fonts: cloneReportValue(this.customFonts()), canApply: Boolean(role) },
                panelClass: 'report-font-dialog-panel',
                maxWidth: '96vw',
            }
        );
        dialogRef.afterClosed().subscribe((result) => {
            if (!result) return;
            this._state.customFonts.set(sanitizeCustomFonts(result.fonts));
            if (role && result.apply) this.setLayoutRoleFontFamily(role, result.apply);
            this._persistLayoutDraft(this._layoutDesignSnapshot());
        });
    }

    /** Custom font stack that is no longer in the template, so the select still shows it. */
    isMissingFont(value: string | null | undefined): boolean {
        if (!value) return false;
        return (
            !this.reportFonts.some((font) => font.value === value) &&
            !this.customFontOptions().some((font) => font.value === value)
        );
    }

    setLayoutRoleFontSize(role: ReportTextRole, value: string | number): void {
        const size = Number(value);
        if (!Number.isFinite(size)) return;
        for (const item of this._rolesSharingEdit(role)) {
            this._patchSelectedLayoutRole(item, { fontSize: Math.max(8, Math.min(72, Math.round(size))) });
        }
    }

    setLayoutRoleAlign(role: ReportTextRole, align: ReportTextAlign): void {
        for (const item of this._rolesSharingEdit(role)) this._patchSelectedLayoutRole(item, { textAlign: align });
    }

    setLayoutRoleBold(role: ReportTextRole, enabled: boolean): void {
        const weights = availableFontWeights(this.layoutRoleFontFamily(role), this.customFonts());
        this.setLayoutRoleFontWeight(role, enabled ? boldFontWeight(weights) : regularFontWeight(weights));
    }

    setLayoutRoleFontWeight(role: ReportTextRole, weight: number): void {
        const snapped = nearestFontWeight(
            availableFontWeights(this.layoutRoleFontFamily(role), this.customFonts()),
            Number(weight)
        );
        for (const item of this._rolesSharingEdit(role)) {
            this._patchSelectedLayoutRole(item, { fontWeight: storedFontWeight(snapped) });
        }
    }

    private async _probeFontWeights(fonts: ReportCustomFont[]): Promise<void> {
        const todo = fonts.filter((font) => {
            const key = font.family.toLowerCase();
            if (this._probedFontFamilies.has(key)) return false;
            this._probedFontFamilies.add(key);
            return true;
        });
        if (!todo.length) return;
        const entries = await Promise.all(
            todo.map(async (font) => {
                const weights =
                    font.source === 'google'
                        ? await discoverGoogleFontWeights(font.family)
                        : await discoverStylesheetWeights(font.url);
                return [font.family.toLowerCase(), weights] as const;
            })
        );
        fontWeightCatalog.update((current) => {
            const next = { ...current };
            for (const [key, weights] of entries) next[key] = weights;
            return next;
        });
        this._state.customFonts.update((list) =>
            list.map((font) => {
                const weights = entries.find(([key]) => key === font.family.toLowerCase())?.[1];
                if (!weights?.length || font.weights?.length) return font;
                return { ...font, weights };
            })
        );
    }

    setLayoutRoleItalic(role: ReportTextRole, enabled: boolean): void {
        for (const item of this._rolesSharingEdit(role)) {
            this._patchSelectedLayoutRole(item, { fontStyle: enabled ? 'italic' : 'normal' });
        }
    }

    setLayoutRoleUnderline(role: ReportTextRole, enabled: boolean): void {
        for (const item of this._rolesSharingEdit(role)) {
            this._patchSelectedLayoutRole(item, { textDecoration: enabled ? 'underline' : 'none' });
        }
    }

    setLayoutRoleColor(role: ReportTextRole, value: string): void {
        for (const item of this._rolesSharingEdit(role)) this._patchSelectedLayoutRole(item, { color: value });
    }

    private _patchSelectedLayoutRole(role: ReportTextRole, patch: ReportTextRoleStyle): void {
        const section = this.selectedLayoutSection();
        if (!section) return;
        const cellKey = this.selectedLayoutCellKey();
        if (cellKey) {
            if (role === 'title') return;
            const styleKey = role === 'label' ? 'labelStyle' : 'valueStyle';
            const keyOverrides = this._withoutInnerRoleStyle(section.keyOverrides, styleKey, patch, cellKey);
            const current = keyOverrides?.[cellKey]?.[styleKey] ?? {};
            this._patchSelectedLayout({
                keyOverrides: {
                    ...(keyOverrides ?? {}),
                    [cellKey]: { ...(keyOverrides?.[cellKey] ?? {}), [styleKey]: { ...current, ...patch } },
                },
            });
            return;
        }
        const key = role === 'title' ? 'titleStyle' : role === 'label' ? 'labelStyle' : 'valueStyle';
        const current = section.style?.[key] ?? {};
        const next = { ...current, ...patch };
        const { textCase: _roleOnly, ...titleMirror } = patch;
        const mirrored =
            role === 'title'
                ? titleMirror
                : patch.color
                  ? role === 'label'
                      ? { labelColor: patch.color }
                      : { valueColor: patch.color }
                  : {};
        this._patchSelectedLayoutStyle({ [key]: next, ...mirrored });
        if (role !== 'title' && section.keyOverrides) {
            const styleKey = role === 'label' ? 'labelStyle' : 'valueStyle';
            this._patchSelectedLayout({ keyOverrides: this._withoutInnerRoleStyle(section.keyOverrides, styleKey, patch, null) });
        }
    }

    /**
     * Styling a block or a table wins over the same property on the cells inside it,
     * like formatting a range in Excel. `scope` null means every key of the block.
     */
    private _withoutInnerRoleStyle(
        overrides: Record<string, ReportKeyOverride> | undefined,
        styleKey: 'labelStyle' | 'valueStyle',
        patch: ReportTextRoleStyle,
        scope: string | null
    ): Record<string, ReportKeyOverride> | undefined {
        if (!overrides) return overrides;
        const props = Object.keys(patch) as (keyof ReportTextRoleStyle)[];
        let changed = false;
        const next: Record<string, ReportKeyOverride> = {};
        for (const [key, override] of Object.entries(overrides)) {
            const inside = scope === null || key.startsWith(`${scope}.`) || key.startsWith(`${scope}#`);
            const style = override?.[styleKey];
            if (!inside || !style || !props.some((prop) => prop in style)) {
                next[key] = override;
                continue;
            }
            const trimmed = { ...style };
            for (const prop of props) delete trimmed[prop];
            const copy = { ...override };
            if (Object.keys(trimmed).length) copy[styleKey] = trimmed;
            else delete copy[styleKey];
            next[key] = copy;
            changed = true;
        }
        return changed ? next : overrides;
    }

    private _writeLayoutKeyOverride(key: string, patch: Partial<ReportKeyOverride>): void {
        const section = this.selectedLayoutSection();
        if (!section || !key) return;
        const current = section.keyOverrides?.[key] ?? {};
        const lang = this.reportLanguage();
        const localizedPatch: Partial<ReportKeyOverride> =
            typeof patch.label === 'string'
                ? { ...patch, labels: { ...(current.labels ?? {}), ...(patch.labels ?? {}), [lang]: patch.label } }
                : patch;
        this._patchSelectedLayout({
            keyOverrides: {
                ...(section.keyOverrides ?? {}),
                [key]: stripFixedOverrideValue({ ...current, ...localizedPatch }),
            },
        });
    }

    private _patchSelectedKeyOverride(patch: Partial<ReportKeyOverride>, unset: (keyof ReportKeyOverride)[] = []): void {
        const section = this.selectedLayoutSection();
        const key = this._selectedLayoutRulesKey();
        if (!section || !key) return;
        const current = { ...(section.keyOverrides?.[key] ?? {}) };
        const lang = this.reportLanguage();
        const localizedPatch: Partial<ReportKeyOverride> =
            typeof patch.label === 'string'
                ? { ...patch, labels: { ...(current.labels ?? {}), ...(patch.labels ?? {}), [lang]: patch.label } }
                : patch;
        const next: ReportKeyOverride = { ...current, ...localizedPatch };
        for (const field of unset) delete next[field];
        this._patchSelectedLayout({
            keyOverrides: {
                ...(section.keyOverrides ?? {}),
                [key]: next,
            },
        });
    }

    selectedLayoutCellOverride(): ReportKeyOverride | null {
        const key = this._selectedLayoutRulesKey();
        if (!key) return null;
        return this.selectedLayoutSection()?.keyOverrides?.[key] ?? {};
    }

    selectedLayoutCellTitle(): string {
        const key = this._selectedLayoutRulesKey();
        if (!key) return '';
        const section = this.selectedLayoutSection();
        const lang = this.reportLanguage();
        const override = section?.keyOverrides?.[key]?.labels?.[lang] ?? section?.keyOverrides?.[key]?.label;
        if (typeof override === 'string') return override;
        if (section?.type === 'dataTable') {
            const column = this.selectedDataTableColumns().find((item) => item.key === key);
            if (column) return column.label;
        }
        const option = this.layoutParamOptions().find((item) => item.key === key);
        const plain = option?.label || humanizeParamKey(key);
        const columns = this.selectedLayoutTableColumns();
        if (columns.length && !columns.some((column) => column.key === key)) {
            const name = tableDataName(key) || (section?.label || '').trim() || plain;
            return name
                ? this._transloco.translate('smartReport.sheetTableOf', { name })
                : this._transloco.translate('smartReport.sheetTable');
        }
        return plain;
    }

    selectedCellRuleCount(): number {
        const key = this._selectedLayoutRulesKey();
        return key ? (this.selectedLayoutSection()?.keyOverrides?.[key]?.rules?.length ?? 0) : 0;
    }

    /** Column key for table rules and overrides (never `column#row`). */
    private _selectedLayoutRulesKey(): string | null {
        const key = this.selectedLayoutCellKey();
        return key ? layoutTableRulesKey(key) : null;
    }

    selectedBlockRuleCount(): number {
        return this.selectedLayoutSection()?.valueRules?.length ?? 0;
    }

    /** Excel-like conditional formatting for the selected value, or for every value of the block. */
    openSelectedValueRules(): void {
        const section = this.selectedLayoutSection();
        if (!section) return;
        const rulesKey = this._selectedLayoutRulesKey();
        const own = rulesKey ? section.keyOverrides?.[rulesKey]?.rules ?? [] : [];
        const block = section.valueRules ?? [];
        const scope: ReportRuleScope = !rulesKey || (!own.length && block.length) ? 'block' : 'value';
        this._raiseAppOverlay();
        const dialogRef = this._dialog.open<ReportValueRulesDialogComponent, ReportValueRulesDialogData, ReportValueRulesDialogResult>(
            ReportValueRulesDialogComponent,
            {
                data: {
                    mode: 'value',
                    title: rulesKey ? this.selectedLayoutCellTitle() : this._layoutSectionLayerLabel(section),
                    rules: cloneReportValue(scope === 'value' ? own : block),
                    allowScope: Boolean(rulesKey),
                    scope,
                    samples: this._valueRuleSamples(rulesKey),
                    reportIcons: this._reportIconChoices(),
                },
                maxWidth: '96vw',
            }
        );
        dialogRef.afterClosed().subscribe((result) => {
            if (!result) return;
            const rules = sanitizeValueRules(result.rules);
            this._patchLayoutSectionById(section.id, (current) => {
                const keyOverrides = { ...(current.keyOverrides ?? {}) };
                if (rulesKey) {
                    const next = { ...(keyOverrides[rulesKey] ?? {}) };
                    delete next.rules;
                    if (result.scope === 'value' && rules.length) next.rules = rules;
                    keyOverrides[rulesKey] = next;
                }
                if (result.scope === 'value' && rulesKey) return { keyOverrides };
                return { keyOverrides, valueRules: rules.length ? rules : undefined };
            });
        });
    }

    private _patchLayoutSectionById(id: string, patch: (section: ReportSection) => Partial<ReportSection>): void {
        this.layoutSections.update((list) =>
            list.map((section) => (section.id === id ? { ...section, ...patch(section) } : section))
        );
    }

    /** Recolor a shape or icon from a data value, e.g. red when the SOAT is "vencido". */
    openSelectedShapeRules(): void {
        this._openSelectedFieldRules('shape');
    }

    /** Swap an image block URL when a data value matches (e.g. moto vs automóvil). */
    openSelectedImageRules(): void {
        const section = this.selectedLayoutSection();
        if (section?.type === 'image') {
            this._openSelectedFieldRules('image');
            return;
        }
        const sheet = this.selectedSheetImage();
        if (sheet) this._openSheetImageRules(sheet);
    }

    sheetPreviewImageSrc(image: ReportSheetImage): string {
        const root = this.previewData() as Record<string, unknown>;
        return resolveRuleImageSource(image, root, this.layoutSections(), image.src) || image.src || '';
    }

    layoutPreviewImageSrc(section: ReportSection): string {
        const root = this.previewData() as Record<string, unknown>;
        const fallback = section.staticContent || '';
        return resolveRuleImageSource(section, root, this.layoutSections(), fallback) || '';
    }

    private _openSelectedFieldRules(mode: 'shape' | 'image'): void {
        const section = this.selectedLayoutSection();
        if (!section) return;
        if (mode === 'shape' && section.type !== 'shape') return;
        if (mode === 'image' && section.type !== 'image') return;
        const root = this.previewData() as Record<string, unknown>;
        this._raiseAppOverlay();
        const dialogRef = this._dialog.open<ReportValueRulesDialogComponent, ReportValueRulesDialogData, ReportValueRulesDialogResult>(
            ReportValueRulesDialogComponent,
            {
                data: {
                    mode,
                    title: this._layoutSectionLayerLabel(section),
                    rules: cloneReportValue(section.valueRules ?? []),
                    field: this._shapeRuleFieldSelectValue(section),
                    tableColumnKey: section.ruleColumnKey,
                    rulesSectionId: section.ruleRulesSectionId,
                    tableMode: section.ruleTableMode,
                    fieldOptions: this._ruleFieldOptions(),
                    samples: shapeRuleTestSamples(section, root, this.layoutSections()),
                    reportIcons: this._reportIconChoices(),
                },
                maxWidth: '96vw',
            }
        );
        dialogRef.afterClosed().subscribe((result) => {
            if (!result) return;
            const rules = sanitizeValueRules(result.rules);
            const field = rules.length ? result.field || undefined : undefined;
            this._patchLayoutSectionById(section.id, () => ({
                valueRules: field ? rules : undefined,
                ruleField: field,
                ruleColumnKey: field ? result.tableColumnKey : undefined,
                ruleRulesSectionId: field ? result.rulesSectionId : undefined,
                ruleTableMode: field && result.tableColumnKey ? result.tableMode ?? 'all' : undefined,
            }));
        });
    }

    private _openSheetImageRules(sheet: ReportSheetImage): void {
        const root = this.previewData() as Record<string, unknown>;
        const binding = sheet;
        this._raiseAppOverlay();
        const dialogRef = this._dialog.open<ReportValueRulesDialogComponent, ReportValueRulesDialogData, ReportValueRulesDialogResult>(
            ReportValueRulesDialogComponent,
            {
                data: {
                    mode: 'image',
                    title: this._transloco.translate('visitaGuide.layoutLayerImage'),
                    rules: cloneReportValue(sheet.valueRules ?? []),
                    field: this._ruleFieldSelectValue(binding),
                    tableColumnKey: sheet.ruleColumnKey,
                    rulesSectionId: sheet.ruleRulesSectionId,
                    tableMode: sheet.ruleTableMode,
                    fieldOptions: this._ruleFieldOptions(),
                    samples: shapeRuleTestSamples(
                        { ...binding, type: 'image', id: sheet.id, order: 0 } as ReportSection,
                        root,
                        this.layoutSections()
                    ),
                    reportIcons: this._reportIconChoices(),
                },
                maxWidth: '96vw',
            }
        );
        dialogRef.afterClosed().subscribe((result) => {
            if (!result) return;
            const rules = sanitizeValueRules(result.rules);
            const field = rules.length ? result.field || undefined : undefined;
            this._patchSheetImage(sheet.id, {
                valueRules: field ? rules : undefined,
                ruleField: field,
                ruleColumnKey: field ? result.tableColumnKey : undefined,
                ruleRulesSectionId: field ? result.rulesSectionId : undefined,
                ruleTableMode: field && result.tableColumnKey ? result.tableMode ?? 'all' : undefined,
            });
        });
    }

    private _patchSheetImage(id: string, patch: Partial<ReportSheetImage>): void {
        this._state.sheetImages.update((list) =>
            list.map((item) => {
                if (item.id !== id) return item;
                const next = { ...item, ...patch };
                if (typeof patch.x === 'number') next.x = patch.x;
                if (typeof patch.y === 'number') next.y = patch.y;
                return next;
            })
        );
    }

    private _ruleFieldSelectValue(binding: {
        ruleField?: string;
        ruleColumnKey?: string;
    }): string {
        if (!binding.ruleField) return '';
        if (binding.ruleColumnKey) {
            return `${binding.ruleField}\0${binding.ruleColumnKey}`;
        }
        return binding.ruleField;
    }

    /** Icons and emojis already on the sheet, plus those other rules use, so they can be reused. */
    private _reportIconChoices(): ReportRuleIconChoice[] {
        const choices = new Map<string, ReportRuleIconChoice>();
        const add = (svg: string | undefined, name: string | undefined, keepColors: boolean | undefined) => {
            if (svg && !choices.has(svg)) choices.set(svg, { svg, name: name || '', keepColors: Boolean(keepColors) });
        };
        for (const section of this.layoutSections()) {
            if (section.type === 'shape' && section.shape === 'icon') add(section.iconSvg, section.iconName, section.iconKeepColors);
            for (const rule of section.valueRules ?? []) add(rule.iconSvg, rule.iconName, rule.iconKeepColors);
            for (const override of Object.values(section.keyOverrides ?? {})) {
                for (const rule of override?.rules ?? []) add(rule.iconSvg, rule.iconName, rule.iconKeepColors);
            }
        }
        return [...choices.values()].slice(0, 16);
    }

    private _valueRuleSamples(key: string | null): string[] {
        const section = this.selectedLayoutSection();
        const samples = new Set<string>();
        const push = (value: unknown): void => {
            const text = formatReportCellValue(value);
            if (text && text !== '—') samples.add(text);
        };

        if (section?.type === 'dataTable') {
            for (const record of this._dataTableRecords(section)) {
                if (!key) {
                    for (const entry of Object.values(record)) push(entry);
                } else if (Object.prototype.hasOwnProperty.call(record, key)) {
                    push(record[key]);
                }
                if (samples.size > 40) break;
            }
            return [...samples].slice(0, 8);
        }

        const source = this.layoutSourceValue();
        if (source != null && typeof source !== 'object') samples.add(String(source));
        if (Array.isArray(source)) {
            for (const entry of source) {
                if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
                const record = entry as Record<string, unknown>;
                if (!key) {
                    for (const value of Object.values(record)) push(value);
                } else if (Object.prototype.hasOwnProperty.call(record, key)) {
                    push(record[key]);
                } else {
                    const tail = key.includes('.') ? key.slice(key.lastIndexOf('.') + 1) : key;
                    if (Object.prototype.hasOwnProperty.call(record, tail)) push(record[tail]);
                }
                if (samples.size > 40) break;
            }
        }
        for (const item of collectLayoutSheetItems(source, { hiddenKeys: [] })) {
            if (item.kind === 'field') {
                if (!key || item.key === key) samples.add(item.entry.value);
                continue;
            }
            for (const column of item.table.columns) {
                const path = tableColumnPath(item.table.key, column.key);
                if (key && path !== key && item.table.key !== key) continue;
                for (const row of item.table.rows) push(row[column.key]);
            }
            if (samples.size > 40) break;
        }
        return [...samples].filter((value) => value && value !== '—').slice(0, 8);
    }

    private _dataTableRecords(section: ReportSection): Record<string, unknown>[] {
        const value = valueAtDataPath(this.previewData(), section.dataPath);
        if (Array.isArray(value)) {
            return value.filter(
                (entry): entry is Record<string, unknown> => Boolean(entry) && typeof entry === 'object' && !Array.isArray(entry)
            );
        }
        return value && typeof value === 'object' && !Array.isArray(value) ? [value as Record<string, unknown>] : [];
    }

    private _shapeRuleFieldSelectValue(section: ReportSection): string {
        return this._ruleFieldSelectValue(section);
    }

    private _ruleFieldOptions(): ReportShapeFieldOption[] {
        const options = new Map<string, ReportShapeFieldOption>();
        const root = this.previewData();
        const tableSuffix = this._transloco.translate('reportRules.tableColumnSuffix');
        for (const section of this.layoutSections()) {
            if (!section.dataPath || section.type === 'shape') continue;
            const value = valueAtDataPath(root, section.dataPath);
            const blockLabel = this._layoutSectionLayerLabel(section);
            if (value != null && typeof value !== 'object') {
                options.set(section.dataPath, { path: section.dataPath, label: blockLabel, sample: String(value) });
                continue;
            }
            for (const item of collectLayoutSheetItems(value, { hiddenKeys: [] })) {
                if (item.kind === 'field') {
                    const path = joinReportDataPath(section.dataPath, item.key);
                    const label = section.keyOverrides?.[item.key]?.label || item.label;
                    if (!options.has(path)) {
                        options.set(path, { path, label: `${blockLabel} · ${label}`, sample: item.entry.value });
                    }
                    continue;
                }
                const arrayPath =
                    item.table.key && item.table.key !== '__list'
                        ? joinReportDataPath(section.dataPath, item.table.key)
                        : section.dataPath;
                if (!arrayPath) continue;
                for (const column of item.table.columns) {
                    const colKey = tableColumnPath(item.table.key, column.key);
                    const optionKey = `${arrayPath}\0${colKey}`;
                    if (options.has(optionKey)) continue;
                    options.set(optionKey, {
                        path: arrayPath,
                        selectKey: optionKey,
                        label: `${blockLabel} · ${column.label} ${tableSuffix}`,
                        sample: item.table.rows[0]?.[column.key],
                        tableColumnKey: colKey,
                        rulesSectionId: section.id,
                    });
                }
            }
            if (section.type === 'dataTable') {
                for (const column of this._derivedDataTableColumns(section)) {
                    const colKey = column.key;
                    const optionKey = `${section.dataPath}\0${colKey}`;
                    if (options.has(optionKey)) continue;
                    const records = this._dataTableRecords(section);
                    const sample = records[0]?.[colKey];
                    options.set(optionKey, {
                        path: section.dataPath,
                        selectKey: optionKey,
                        label: `${blockLabel} · ${column.label} ${tableSuffix}`,
                        sample: sample != null ? formatReportCellValue(sample) : undefined,
                        tableColumnKey: colKey,
                        rulesSectionId: section.id,
                    });
                }
            }
        }
        return [...options.values()].slice(0, 300);
    }

    setSelectedLayoutCellLabel(value: string): void {
        this._patchSelectedKeyOverride({ label: value });
    }

    setSelectedLayoutCellBackground(value: string): void {
        this._patchSelectedKeyOverride({ backgroundColor: value });
    }

    selectedLayoutCellIsTable(): boolean {
        const key = this.selectedLayoutCellKey();
        if (!key) return false;
        return this.selectedLayoutTableColumns().length > 0;
    }

    selectedLayoutCellColor(): string {
        const custom = this.selectedLayoutCellOverride()?.backgroundColor;
        if (custom) return custom;
        return this.selectedLayoutCellIsTable() ? '#fffbeb' : '#fafaf9';
    }

    selectedLayoutCellHasBorder(): boolean {
        return Number(this.selectedLayoutCellOverride()?.borderWidth ?? 0) > 0;
    }

    setSelectedLayoutCellBorderEnabled(enabled: boolean): void {
        if (!enabled) {
            this._patchSelectedKeyOverride({ borderWidth: 0 });
            return;
        }
        const current = this.selectedLayoutCellOverride();
        this._patchSelectedKeyOverride({
            borderWidth: current?.borderWidth && current.borderWidth > 0 ? current.borderWidth : 1,
            borderColor: current?.borderColor || '#d6d3d1',
            borderRadius: current?.borderRadius && current.borderRadius > 0 ? current.borderRadius : 8,
        });
    }

    setSelectedLayoutCellBorderColor(value: string): void {
        this._patchSelectedKeyOverride({ borderColor: value });
    }

    setSelectedLayoutCellBorderWidth(value: string | number): void {
        const width = Number(value);
        if (!Number.isFinite(width)) return;
        this._patchSelectedKeyOverride({ borderWidth: Math.max(1, Math.min(12, Math.round(width))) });
    }

    selectedLayoutCellBorderRadius(): number {
        const explicit = Number(this.selectedLayoutCellOverride()?.borderRadius);
        if (Number.isFinite(explicit) && explicit >= 0) return explicit;
        return this.selectedLayoutCellHasBorder() ? 8 : 0;
    }

    setSelectedLayoutCellBorderRadius(value: string | number): void {
        const radius = Number(value);
        if (!Number.isFinite(radius)) return;
        this._patchSelectedKeyOverride({ borderRadius: Math.max(0, Math.min(48, Math.round(radius))) });
    }

    selectedLayoutCellRowLineMode(): 'inherit' | 'none' | ReportRowLineStyle {
        const override = this.selectedLayoutCellOverride();
        if (override?.showRowLine === false) return 'none';
        if (override?.showRowLine === true) {
            const style = override.rowLineStyle;
            return style === 'dotted' || style === 'dashed' ? style : 'solid';
        }
        return 'inherit';
    }

    setSelectedLayoutCellRowLineMode(mode: 'inherit' | 'none' | ReportRowLineStyle): void {
        if (mode === 'inherit') {
            this._patchSelectedKeyOverride({}, ['showRowLine', 'rowLineStyle', 'rowLineColor', 'rowLineWidth', 'rowLineMark']);
            return;
        }
        if (mode === 'none') {
            this._patchSelectedKeyOverride({ showRowLine: false }, ['rowLineStyle', 'rowLineColor', 'rowLineWidth', 'rowLineMark']);
            return;
        }
        this._patchSelectedKeyOverride({
            showRowLine: true,
            rowLineStyle: mode,
            rowLineColor: this.selectedLayoutCellRowLineColor(),
            rowLineWidth: this.selectedLayoutCellRowLineWidth(),
            rowLineMark: this.selectedLayoutCellRowLineMark(),
        });
    }

    selectedLayoutCellRowLineColor(): string {
        return (
            this.selectedLayoutCellOverride()?.rowLineColor ||
            this.selectedLayoutSection()?.rowLineColor ||
            '#d6d3d1'
        );
    }

    setSelectedLayoutCellRowLineColor(value: string): void {
        const mode = this.selectedLayoutCellRowLineMode();
        this._patchSelectedKeyOverride({
            showRowLine: mode === 'none' ? false : true,
            rowLineStyle: mode === 'inherit' || mode === 'none' ? this.selectedLayoutRowLineStyle() : mode,
            rowLineColor: value,
        });
    }

    selectedLayoutCellEffectiveRowLineStyle(): ReportRowLineStyle {
        const mode = this.selectedLayoutCellRowLineMode();
        if (mode === 'dotted' || mode === 'dashed' || mode === 'solid') return mode;
        return this.selectedLayoutRowLineStyle();
    }

    selectedLayoutCellRowLineWidth(): number {
        return clampRowLineWidth(
            this.selectedLayoutCellOverride()?.rowLineWidth ?? this.selectedLayoutSection()?.rowLineWidth
        );
    }

    setSelectedLayoutCellRowLineWidth(value: string | number): void {
        const mode = this.selectedLayoutCellRowLineMode();
        this._patchSelectedKeyOverride({
            rowLineWidth: clampRowLineWidth(value),
            ...(mode === 'inherit' || mode === 'none'
                ? {}
                : { showRowLine: true, rowLineStyle: mode }),
        });
    }

    selectedLayoutCellRowLineMark(): number {
        const style = this.selectedLayoutCellEffectiveRowLineStyle();
        return clampRowLineMark(
            this.selectedLayoutCellOverride()?.rowLineMark ?? this.selectedLayoutSection()?.rowLineMark,
            style,
            defaultRowLineMark(style)
        );
    }

    setSelectedLayoutCellRowLineMark(value: string | number): void {
        const mode = this.selectedLayoutCellRowLineMode();
        const style = this.selectedLayoutCellEffectiveRowLineStyle();
        this._patchSelectedKeyOverride({
            rowLineMark: clampRowLineMark(value, style),
            ...(mode === 'inherit' || mode === 'none'
                ? {}
                : { showRowLine: true, rowLineStyle: mode }),
        });
    }

    selectLayoutSheetItem(key: string): void {
        this.selectedLayoutCellKey.set(layoutTableRulesKey(key));
        this.selectedLayoutCellPart.set('cell');
        const section = this.selectedLayoutSection();
        if (section) this._focusLayoutEditor(section, 'cell');
    }

    selectDataTableColumn(columnKey: string): void {
        this.selectedLayoutCellKey.set(columnKey);
        this.selectedLayoutCellPart.set('value');
        const section = this.selectedLayoutSection();
        if (section) this._focusLayoutEditor(section, 'value');
    }

    clearSelectedLayoutCell(): void {
        this.selectedLayoutCellKey.set(null);
        this.selectedLayoutCellPart.set('cell');
    }

    removeSelectedLayoutCell(): void {
        const key = this.selectedLayoutCellKey();
        if (!key) return;
        this.setLayoutParamVisible(key, false);
        this.clearSelectedLayoutCell();
    }

    addLayoutParam(key: string): void {
        this.setLayoutParamVisible(key, true);
    }

    layoutHiddenParamOptions(): LayoutSheetItem[] {
        const section = this.selectedLayoutSection();
        return collectLayoutSheetItems(this.layoutSourceValue(), {
            keyOrder: section?.keyOrder,
        }).filter((item) => !this.isLayoutParamVisible(item.key));
    }

    setSelectedLayoutBackground(value: string): void {
        this._patchSelectedLayoutStyle({ backgroundColor: value });
    }

    setSelectedLayoutPadding(value: string | number): void {
        const padding = Number(value);
        if (!Number.isFinite(padding)) return;
        this._patchSelectedLayoutStyle({ padding: String(Math.max(4, Math.min(240, Math.round(padding)))) });
    }

    setSelectedLayoutBorderEnabled(enabled: boolean): void {
        if (!enabled) {
            this._patchSelectedLayoutStyle({ borderWidth: 0 });
            return;
        }
        const current = this.selectedLayoutSection()?.style;
        const isShape = this.selectedLayoutSection()?.type === 'shape';
        this._patchSelectedLayoutStyle({
            borderWidth: current?.borderWidth && current.borderWidth > 0 ? current.borderWidth : 1,
            borderColor: current?.borderColor || (isShape ? '#111827' : '#d6d3d1'),
            ...(isShape
                ? {}
                : {
                      borderRadius:
                          current?.borderRadius && current.borderRadius > 0 ? current.borderRadius : 8,
                  }),
        });
    }

    setSelectedLayoutBorderColor(value: string): void {
        this._patchSelectedLayoutStyle({ borderColor: value });
    }

    setSelectedLayoutBorderWidth(value: string | number): void {
        const width = Number(value);
        if (!Number.isFinite(width)) return;
        this._patchSelectedLayoutStyle({ borderWidth: Math.max(1, Math.min(12, Math.round(width))) });
    }

    setSelectedLayoutBorderRadius(value: string | number): void {
        const radius = Number(value);
        if (!Number.isFinite(radius)) return;
        this._patchSelectedLayoutStyle({ borderRadius: Math.max(0, Math.min(SHAPE_PILL_RADIUS, Math.round(radius))) });
    }

    selectedLayoutHasBorder(): boolean {
        return Number(this.selectedLayoutSection()?.style?.borderWidth ?? 0) > 0;
    }

    selectedLayoutShowsParams(): boolean {
        const type = this.selectedLayoutSection()?.type;
        return type === 'keyValueGrid' || type === 'table' || type === 'card' || type === 'field' || type === 'dataTable';
    }

    selectedLayoutHasPairLayout(): boolean {
        const type = this.selectedLayoutSection()?.type;
        return type === 'field' || type === 'keyValueGrid' || type === 'card';
    }

    selectedLayoutPairLayout(): 'stack' | 'inline' {
        const section = this.selectedLayoutSection();
        if (!section) return 'stack';
        if (section.pairLayout === 'inline') return 'inline';
        if (section.pairLayout === 'stack') return 'stack';
        return section.type === 'card' ? 'inline' : 'stack';
    }

    setSelectedLayoutPairLayout(layout: 'stack' | 'inline'): void {
        this._patchSelectedLayout({ pairLayout: layout });
    }

    /** Whole-block chrome. A title block is the object; a heading inside a data block is not. */
    selectedLayoutEditsWholeBlock(): boolean {
        const section = this.selectedLayoutSection();
        if (!section || this.selectedLayoutCellKey()) return false;
        if (section.type === 'header') return true;
        return this.selectedLayoutCellPart() !== 'title';
    }

    /** Title text inside a data block. A header block is the title itself and can be removed. */
    private _selectedTitleIsHeadingOnly(): boolean {
        const section = this.selectedLayoutSection();
        return (
            Boolean(section) &&
            section?.type !== 'header' &&
            !this.selectedLayoutCellKey() &&
            this.selectedLayoutCellPart() === 'title'
        );
    }

    selectedLayoutShowsRowLines(): boolean {
        return this.selectedLayoutSection()?.showRowLines !== false;
    }

    setSelectedLayoutShowRowLines(enabled: boolean): void {
        this._patchSelectedLayout({
            showRowLines: enabled,
            rowLineStyle: this.selectedLayoutRowLineStyle(),
            rowLineColor: this.selectedLayoutRowLineColor(),
        });
    }

    selectedLayoutRowLineStyle(): ReportRowLineStyle {
        const style = this.selectedLayoutSection()?.rowLineStyle;
        return style === 'dotted' || style === 'dashed' ? style : 'solid';
    }

    setSelectedLayoutRowLineStyle(style: ReportRowLineStyle): void {
        this._patchSelectedLayout({ showRowLines: true, rowLineStyle: style });
    }

    selectedLayoutRowLineColor(): string {
        return this.selectedLayoutSection()?.rowLineColor || '#d6d3d1';
    }

    setSelectedLayoutRowLineColor(value: string): void {
        this._patchSelectedLayout({ showRowLines: true, rowLineColor: value });
    }

    selectedLayoutRowLineWidth(): number {
        return clampRowLineWidth(this.selectedLayoutSection()?.rowLineWidth);
    }

    setSelectedLayoutRowLineWidth(value: string | number): void {
        this._patchSelectedLayout({ showRowLines: true, rowLineWidth: clampRowLineWidth(value) });
    }

    selectedLayoutRowLineMark(): number {
        const style = this.selectedLayoutRowLineStyle();
        return clampRowLineMark(this.selectedLayoutSection()?.rowLineMark, style, defaultRowLineMark(style));
    }

    setSelectedLayoutRowLineMark(value: string | number): void {
        this._patchSelectedLayout({
            showRowLines: true,
            rowLineMark: clampRowLineMark(value, this.selectedLayoutRowLineStyle()),
        });
    }

    layoutRowLineStyleKey(style: ReportRowLineStyle): string {
        if (style === 'dotted') return 'visitaGuide.layoutRowLineDotted';
        if (style === 'dashed') return 'visitaGuide.layoutRowLineDashed';
        return 'visitaGuide.layoutRowLineSolid';
    }

    setSelectedLayoutLabelColor(value: string): void {
        this._patchSelectedLayoutStyle({ labelColor: value });
    }

    setSelectedLayoutValueColor(value: string): void {
        this._patchSelectedLayoutStyle({ valueColor: value });
    }

    layoutParamLabel(key: string): string {
        return this.layoutParamOptions().find((item) => item.key === key)?.label || humanizeParamKey(key);
    }

    layoutSourceValue(): unknown {
        const section = this.selectedLayoutSection();
        if (!section?.dataPath) return null;
        return valueAtDataPath(this.previewData(), section.dataPath);
    }

    layoutParamGroups(): LayoutParamGroup[] {
        return layoutParamGroups(this.layoutSourceValue());
    }

    layoutOrderedItems(): LayoutSheetItem[] {
        const section = this.selectedLayoutSection();
        return collectLayoutSheetItems(this.layoutSourceValue(), {
            hiddenKeys: section?.hiddenKeys,
            keyOrder: section?.keyOrder,
        });
    }

    selectedLayoutTableColumns(): { key: string; label: string; visible: boolean }[] {
        const cellKey = this._selectedLayoutRulesKey();
        if (!cellKey) return [];
        const section = this.selectedLayoutSection();
        if (section?.type === 'dataTable') return this.selectedDataTableColumns();
        const tables = collectObjectTables(this.layoutSourceValue(), {
            keyOrder: section?.keyOrder,
            hideColumns: false,
        });
        const table =
            tables.find((item) => item.key === cellKey) ??
            tables.find((item) => item.columns.some((column) => tableColumnPath(item.key, column.key) === cellKey));
        if (!table) return [];
        return table.columns.map((column) => {
            const key = tableColumnPath(table.key, column.key);
            return { key, label: column.label, visible: this.isLayoutParamVisible(key) };
        });
    }

    moveSelectedLayoutTableColumn(columnKey: string, delta: -1 | 1): void {
        const columns = this.selectedLayoutTableColumns();
        const from = columns.findIndex((column) => column.key === columnKey);
        const to = from + delta;
        if (from < 0 || to < 0 || to >= columns.length) return;
        const order = columns.map((column) => column.key);
        const [moved] = order.splice(from, 1);
        order.splice(to, 0, moved);
        const section = this.selectedLayoutSection();
        if (!section) return;
        const current = section.keyOrder?.length
            ? [...section.keyOrder]
            : collectLayoutSheetItems(this.layoutSourceValue(), { hiddenKeys: [] }).map((item) => item.key);
        const columnSet = new Set(columns.map((column) => column.key));
        const without = current.filter((key) => !columnSet.has(key));
        const tableAnchor =
            collectObjectTables(this.layoutSourceValue(), { hideColumns: false }).find(
                (item) =>
                    item.key === this._selectedLayoutRulesKey() ||
                    item.columns.some(
                        (column) => tableColumnPath(item.key, column.key) === this._selectedLayoutRulesKey()
                    )
            )?.key ?? this._selectedLayoutRulesKey();
        const tableAt = without.indexOf(tableAnchor || '');
        without.splice(tableAt >= 0 ? tableAt + 1 : without.length, 0, ...order);
        this._patchSelectedLayout({ keyOrder: without });
    }

    /** Columns of a table that was pulled out of its block, in the order the sheet uses. */
    selectedDataTableColumns(): { key: string; label: string; visible: boolean }[] {
        const section = this.selectedLayoutSection();
        if (section?.type !== 'dataTable') return [];
        const hidden = new Set(section.hiddenKeys ?? []);
        const saved = (section.columns ?? []).filter((column) => column?.key);
        const seen = new Set<string>();
        const source: { key: string; label: string }[] = [];
        for (const column of [...saved, ...this._derivedDataTableColumns(section)]) {
            if (!column?.key || seen.has(column.key)) continue;
            if (isAutoOmittedParamKey(column.key) && !saved.some((item) => item.key === column.key)) continue;
            seen.add(column.key);
            source.push({ key: column.key, label: column.label || humanizeParamKey(column.key) });
        }
        return source.map((column) => ({ ...column, visible: !hidden.has(column.key) }));
    }

    moveSelectedDataTableColumn(columnKey: string, delta: -1 | 1): void {
        const section = this.selectedLayoutSection();
        if (!section || section.type !== 'dataTable') return;
        const columns = this.selectedDataTableColumns().map((column) => ({
            key: column.key,
            label: column.label,
        }));
        const from = columns.findIndex((column) => column.key === columnKey);
        const to = from + delta;
        if (from < 0 || to < 0 || to >= columns.length) return;
        const [moved] = columns.splice(from, 1);
        columns.splice(to, 0, moved);
        this._patchSelectedLayout({ columns });
    }

    private _derivedDataTableColumns(section: ReportSection): { key: string; label: string }[] {
        const value = valueAtDataPath(this.previewData(), section.dataPath);
        const records = Array.isArray(value)
            ? value.filter((entry) => entry && typeof entry === 'object' && !Array.isArray(entry))
            : value && typeof value === 'object'
              ? [value]
              : [];
        const keys: string[] = [];
        for (const record of records as Record<string, unknown>[]) {
            for (const key of Object.keys(record)) {
                if (!keys.includes(key)) keys.push(key);
            }
        }
        const hidden = new Set(section.hiddenKeys ?? []);
        const visible = keys.filter((key) => !hidden.has(key));
        const concealed = keys.filter((key) => hidden.has(key));
        return [...visible, ...concealed].map((key) => ({ key, label: humanizeParamKey(key) }));
    }

    layoutParamOptions(): { key: string; label: string }[] {
        const value = this.layoutSourceValue();
        return collectLayoutSheetItems(value).map((item) => ({
            key: item.key,
            label: item.label,
        }));
    }

    isLayoutParamVisible(key: string): boolean {
        return !isHiddenParamKey(key, this.selectedLayoutSection()?.hiddenKeys);
    }

    setLayoutParamVisible(key: string, visible: boolean): void {
        const section = this.selectedLayoutSection();
        if (!section) return;
        this._patchSelectedLayout({ hiddenKeys: setHiddenParamKey(section.hiddenKeys, key, visible) });
        if (!visible && this.selectedLayoutCellKey() && !this.isLayoutParamVisible(this.selectedLayoutCellKey()!)) {
            this.clearSelectedLayoutCell();
        }
    }

    onLayoutParamDrop(event: CdkDragDrop<LayoutSheetItem[]>): void {
        if (event.previousIndex === event.currentIndex) return;
        const visible = this.layoutOrderedItems().map((item) => item.key);
        moveItemInArray(visible, event.previousIndex, event.currentIndex);
        this._setLayoutKeyOrderFromVisible(visible);
    }

    moveSelectedLayoutParam(delta: -1 | 1): void {
        const key = this.selectedLayoutCellKey();
        if (!key) return;
        const visible = this.layoutOrderedItems().map((item) => item.key);
        const from = visible.indexOf(key);
        const to = from + delta;
        if (from < 0 || to < 0 || to >= visible.length) return;
        moveItemInArray(visible, from, to);
        this._setLayoutKeyOrderFromVisible(visible);
    }

    canMoveSelectedLayoutParam(delta: -1 | 1): boolean {
        const key = this.selectedLayoutCellKey();
        if (!key) return false;
        const visible = this.layoutOrderedItems().map((item) => item.key);
        const from = visible.indexOf(key);
        const to = from + delta;
        return from >= 0 && to >= 0 && to < visible.length;
    }

    private _setLayoutKeyOrderFromVisible(visibleOrdered: string[]): void {
        const section = this.selectedLayoutSection();
        if (!section) return;
        const allKeys = collectLayoutSheetItems(this.layoutSourceValue(), { hiddenKeys: [] }).map((item) => item.key);
        const seed = sortByKeyOrder(allKeys, section.keyOrder, (key) => key);
        this._patchSelectedLayout({ keyOrder: applyVisibleKeyReorder(seed, visibleOrdered) });
    }

    canApplyLayoutStyleToAll(): boolean {
        return this.layoutSections().length > 1 && Boolean(this.selectedLayoutSection());
    }

    applySelectedLayoutStyleToAll(): void {
        const source = this.selectedLayoutSection();
        if (!source || this.layoutSections().length < 2) return;

        const snapshot = this._layoutStyleSnapshot(source);
        const showRowLines = source.showRowLines !== false;
        const rowLineStyle = source.rowLineStyle;
        const rowLineColor = source.rowLineColor;
        const rowLineWidth = source.rowLineWidth;
        const rowLineMark = source.rowLineMark;
        const columnsPerRow = source.columnsPerRow;

        this.layoutSections.update((list) =>
            list.map((section) => {
                if (section.id === source.id) return section;

                const style = { ...(section.style ?? {}) };
                for (const key of Object.keys(snapshot) as (keyof typeof snapshot)[]) {
                    const value = snapshot[key];
                    if (value === undefined) delete style[key];
                    else (style as Record<string, unknown>)[key] = value;
                }

                return {
                    ...section,
                    showRowLines,
                    rowLineStyle,
                    rowLineColor,
                    rowLineWidth,
                    rowLineMark,
                    columnsPerRow:
                        source.type === 'keyValueGrid' && section.type === 'keyValueGrid'
                            ? columnsPerRow
                            : section.columnsPerRow,
                    style,
                };
            })
        );

        this._snack.open(this._transloco.translate('visitaGuide.layoutStyleAppliedToAll'), undefined, {
            duration: 2500,
        });
    }

    private _layoutStyleSnapshot(section: ReportSection): NonNullable<ReportSection['style']> {
        const style = section.style ?? {};
        return {
            fontSize: style.fontSize,
            fontWeight: style.fontWeight,
            fontStyle: style.fontStyle,
            textDecoration: style.textDecoration,
            fontFamily: style.fontFamily,
            textAlign: style.textAlign,
            color: style.color,
            labelColor: style.labelColor,
            valueColor: style.valueColor,
            titleStyle: style.titleStyle ? { ...style.titleStyle } : undefined,
            labelStyle: style.labelStyle ? { ...style.labelStyle } : undefined,
            valueStyle: style.valueStyle ? { ...style.valueStyle } : undefined,
            backgroundColor: style.backgroundColor,
            padding: style.padding,
            borderWidth: style.borderWidth,
            borderColor: style.borderColor,
            tableBorderColor: style.tableBorderColor,
            tableBorderWidth: style.tableBorderWidth,
            tableHeaderBackground: style.tableHeaderBackground,
            tableHeaderColor: style.tableHeaderColor,
            tableCellBackground: style.tableCellBackground,
            tableCellColor: style.tableCellColor,
            borderRadius: style.borderRadius,
            rotation: style.rotation,
            zIndex: style.zIndex,
            variant: style.variant,
            variantRules: style.variantRules ? cloneReportValue(style.variantRules) : undefined,
        };
    }

    removeSelectedLayoutSection(): void {
        const ids = new Set(this.selectedLayoutSectionIds());
        const primary = this.selectedLayoutSectionId();
        if (primary) ids.add(primary);
        const drop = new Set([...ids].filter((id) => !this.isLayoutLayerLocked(`sec:${id}`)));
        if (!drop.size) return;
        this.layoutSections.update((list) =>
            this._compactLayoutPages(
                list.filter((section) => !drop.has(section.id)).map((section, index) => ({ ...section, order: index }))
            )
        );
        this.selectedLayoutSectionIds.set([]);
        this.selectedLayoutSectionId.set(null);
        this.layoutEditorKind.set(null);
    }

    private _pushLayoutUndo(): void {
        this._flushLayoutHistory();
        this._queueLayoutHistory(this._layoutDesignSnapshot());
        this._flushLayoutHistory();
    }

    selectedLayoutDataSection(): ReportSection | null {
        const s = this.selectedLayoutSection();
        return s && (s.type === 'keyValueGrid' || s.type === 'dataTable') ? s : null;
    }

    smartFormatSection(sectionId?: string): void {
        const targetId = sectionId || this.selectedLayoutSectionId();
        if (!targetId) {
            this.smartFormatAllSections();
            return;
        }

        const section = this.layoutSections().find((s) => s.id === targetId);
        if (!section || (section.type !== 'keyValueGrid' && section.type !== 'dataTable')) {
            this._snack.open(this._transloco.translate('visitaGuide.smartFormatSelectBlock'), undefined, { duration: 2500 });
            return;
        }

        this._pushLayoutUndo();
        this._applySmartFormatToSection(section.id);
        this._snack.open(this._transloco.translate('visitaGuide.smartFormatBlockApplied'), undefined, { duration: 2500 });
    }

    smartFormatAllSections(): void {
        const dataSections = this.layoutSections().filter(
            (s) => s.type === 'keyValueGrid' || s.type === 'dataTable'
        );
        if (!dataSections.length) {
            this._snack.open(this._transloco.translate('visitaGuide.smartFormatNoBlocks'), undefined, { duration: 2500 });
            return;
        }

        this._pushLayoutUndo();
        for (const s of dataSections) {
            this._applySmartFormatToSection(s.id);
        }
        this._snack.open(this._transloco.translate('visitaGuide.smartFormatBlocksApplied', { count: dataSections.length }), undefined, {
            duration: 2500,
        });
    }

    smartFormatSelectedSection(): void {
        const dataSection = this.selectedLayoutDataSection();
        if (dataSection) {
            this.smartFormatSection(dataSection.id);
        } else {
            this.smartFormatAllSections();
        }
    }

    private _applySmartFormatToSection(sectionId: string): void {
        const section = this.layoutSections().find((s) => s.id === sectionId);
        if (!section || !section.dataPath) return;

        const data = valueAtDataPath(this.previewData(), section.dataPath);
        const discovered = collectLayoutSheetItems(data, { hiddenKeys: [] });
        const itemKeys = new Set(discovered.map((d) => d.key));

        const keyOverrides: Record<string, any> = { ...(section.keyOverrides ?? {}) };

        // 1. Always hide arrayName (raw array dump)
        if (itemKeys.has('arrayName') || keyOverrides['arrayName']) {
            keyOverrides['arrayName'] = { ...(keyOverrides['arrayName'] ?? {}), hidden: true };
        }

        // 2. Redundant identity echo keys
        const identityKeys = [
            'fullName',
            'firstName',
            'lastName',
            'firstSurname',
            'secondSurname',
            'documentNumber',
            'documentType',
            'consultedSubject',
        ];
        const isLookupResult = section.dataPath.startsWith('results.');
        if (isLookupResult) {
            const nonIdentityVisibleItems = discovered.filter(
                (item) => item.key !== 'arrayName' && !identityKeys.includes(item.key)
            );
            if (nonIdentityVisibleItems.length > 0) {
                // Section has other fields/tables: hide redundant identity echoes
                for (const k of identityKeys) {
                    if (itemKeys.has(k)) {
                        keyOverrides[k] = { ...(keyOverrides[k] ?? {}), hidden: true };
                    }
                }
            } else {
                // All fields were identity: keep fullName, documentType, documentNumber visible
                for (const k of ['arrayName', 'firstName', 'lastName', 'firstSurname', 'secondSurname', 'consultedSubject']) {
                    if (itemKeys.has(k)) {
                        keyOverrides[k] = { ...(keyOverrides[k] ?? {}), hidden: true };
                    }
                }
            }
        }

        // 3. Labels and colSpan for long text
        const longTextKeys = new Set(['legend', 'details', 'message', 'observations', 'notes']);
        const gridCols = Number(section.columnsPerRow) || 2;

        for (const item of discovered) {
            const k = item.key;
            const existing = keyOverrides[k] ?? {};
            const nextOverride = { ...existing };

            // Localized label if not set
            if (!nextOverride.label) {
                const localized = SMART_FIELD_LABELS[k] || humanizeParamField(k);
                if (localized) {
                    nextOverride.label = localized;
                }
            }

            // ColSpan for long text or length > 65
            const valStr = item.kind === 'field' && item.entry?.value != null ? String(item.entry.value).trim() : '';
            if (longTextKeys.has(k.toLowerCase()) || valStr.length > 65) {
                if (!nextOverride.colSpan || nextOverride.colSpan < gridCols) {
                    nextOverride.colSpan = gridCols;
                }
            }

            keyOverrides[k] = nextOverride;
        }

        // 4. Clean semantic status rules if section doesn't have custom rules
        let valueRules = section.valueRules;
        if (!valueRules || !valueRules.length) {
            valueRules = SMART_DEFAULT_VALUE_RULES;
        }

        this._patchLayoutSectionById(section.id, () => ({
            keyOverrides,
            valueRules,
        }));
    }

    async saveLayoutTemplate(): Promise<boolean> {
        this.isSavingLayout.set(true);
        try {
            const saved = await this._persistGuideToSmartBatch();
            if (!saved) throw new Error('template');
            this._snack.open(this._transloco.translate('visitaGuide.layoutSaved'), undefined, {
                duration: 2500,
            });
            this._refreshTemplates();
            return true;
        } catch (err: unknown) {
            console.error('Failed to save layout template:', err);
            const detail = this._extractSaveErrorMessage(err);
            const fallback = this._transloco.translate('visitaGuide.layoutSaveFailed');
            const alert = detail ? `${fallback}: ${detail}` : fallback;
            this._snack.open(alert, undefined, {
                duration: 4500,
            });
            return false;
        } finally {
            this.isSavingLayout.set(false);
        }
    }

    onActionMenuTriggerClick(event: Event, menuElement: HTMLElement): void {
        event.stopPropagation();
        if (typeof HTMLButtonElement !== 'undefined' && 'commandForElement' in HTMLButtonElement.prototype) {
            return;
        }
        if (typeof menuElement.togglePopover === 'function') {
            menuElement.togglePopover();
        }
    }

    onActionMenuTriggerKeydown(event: KeyboardEvent, menuElement: HTMLElement, triggerElement: HTMLElement): void {
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            event.stopPropagation();
            const isOpen = this._isPopoverOpen(menuElement);
            if (isOpen) {
                this._focusFirstMenuItem(menuElement);
            } else {
                this._pendingKeyboardEnterMenu.add(menuElement);
                triggerElement.click();
            }
            return;
        }
        if (event.key === 'Enter' || event.key === ' ') {
            this._pendingKeyboardEnterMenu.add(menuElement);
        }
    }

    onActionMenuToggle(event: Event, triggerElement: HTMLElement, menuElement: HTMLElement): void {
        const toggleEvent = event as Event & { newState?: string };
        const open = toggleEvent.newState ? toggleEvent.newState === 'open' : this._isPopoverOpen(menuElement);
        triggerElement.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (!open) return;

        const group = menuElement.querySelector<HTMLElement>('[focusgroup~="menu"]');
        if (group && typeof HTMLElement !== 'undefined' && !('focusGroup' in HTMLElement.prototype)) {
            group.setAttribute('role', 'menu');
            group.querySelectorAll<HTMLButtonElement>('button:not([role])').forEach((item) => {
                item.setAttribute('role', 'menuitem');
            });
        }

        if (typeof CSS === 'undefined' || !CSS.supports('position-area: block-end')) {
            const menuPosition = computeFallbackMenuPosition(
                triggerElement.getBoundingClientRect(),
                menuElement.getBoundingClientRect(),
                { width: window.innerWidth, height: window.innerHeight }
            );
            menuElement.style.left = `${menuPosition.left}px`;
            menuElement.style.top = `${menuPosition.top}px`;
        }

        if (this._pendingKeyboardEnterMenu.delete(menuElement)) {
            this._focusFirstMenuItem(menuElement);
        }
    }

    onActionMenuKeydown(event: KeyboardEvent, menuElement: HTMLElement, triggerElement: HTMLElement): void {
        if (event.key === 'Tab') {
            this.closeActionMenu(menuElement);
            return;
        }
        if (event.key === 'Escape') {
            event.stopPropagation();
            this.closeActionMenu(menuElement);
            triggerElement.focus();
            return;
        }
        if (typeof HTMLElement !== 'undefined' && 'focusGroup' in HTMLElement.prototype) return;
        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;

        const items = this._enabledMenuItems(menuElement);
        if (!items.length) return;
        const current = items.indexOf(document.activeElement as HTMLButtonElement);
        const next =
            event.key === 'Home'
                ? 0
                : event.key === 'End'
                  ? items.length - 1
                  : current < 0
                    ? 0
                    : (current + (event.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length;
        event.preventDefault();
        event.stopPropagation();
        items[next].focus({ preventScroll: true });
    }

    closeActionMenu(menuElement?: HTMLElement | null): void {
        if (!menuElement) return;
        if (this._isPopoverOpen(menuElement) && typeof menuElement.hidePopover === 'function') {
            menuElement.hidePopover();
        }
    }

    async duplicateLayoutTemplate(menuElement?: HTMLElement): Promise<void> {
        this.closeActionMenu(menuElement);
        if (this.isSavingLayout() || this.isDuplicatingTemplate() || this.isDeletingTemplate()) return;
        this.isDuplicatingTemplate.set(true);
        try {
            const copyName = buildDuplicateTemplateName(
                this.reportTitle() || this.selectedTemplate()?.name,
                this._transloco.translate('visitaGuide.templateCopyWord'),
                this._transloco.translate('visitaGuide.defaultReportTitle')
            );
            await this._ensureLinkedConfiguration();
            const created = await this._persistWorkingTemplate({ forceCreate: true, nameOverride: copyName });
            if (!created?._id) throw new Error('template');
            this.reportTitle.set(created.name || copyName);
            this._markLayoutClean();
            this._persistLayoutDraft(this._layoutDesignSnapshot());
            this._refreshTemplates();
            void this._router.navigate([], {
                relativeTo: this._route,
                queryParams: { templateId: created._id, templateChoice: 'mine' },
                queryParamsHandling: 'merge',
                replaceUrl: true,
            });
            this._snack.open(this._transloco.translate('visitaGuide.templateDuplicated'), undefined, {
                duration: 2800,
            });
        } catch (error: unknown) {
            console.error('Failed to duplicate template:', error);
            const detail = this._extractSaveErrorMessage(error);
            const fallback = this._transloco.translate('visitaGuide.templateDuplicateFailed');
            this._snack.open(detail ? `${fallback}: ${detail}` : fallback, undefined, { duration: 4500 });
        } finally {
            this.isDuplicatingTemplate.set(false);
        }
    }

    requestDeleteTemplate(
        template: SmartReportTemplate | null | undefined,
        source: 'studio' | 'list',
        event?: Event,
        menuElement?: HTMLElement
    ): void {
        event?.stopPropagation();
        this.closeActionMenu(menuElement);
        if (!canDeleteReportTemplate(template) || this.isDeletingTemplate()) return;
        this.pendingDeleteTemplate.set({ template: template!, source });
        const dialog = this._deleteTemplateDialog?.nativeElement;
        if (dialog && !dialog.open) {
            dialog.returnValue = '';
            dialog.showModal();
        }
    }

    onDeleteDialogPointerDown(event: PointerEvent, dialog: HTMLDialogElement): void {
        if (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype) return;
        this._dialogPressedOutside = this._isOutsideRect(event, dialog);
    }

    onDeleteDialogPointerUp(event: PointerEvent, dialog: HTMLDialogElement): void {
        if (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype) return;
        if (this._dialogPressedOutside && this._isOutsideRect(event, dialog)) {
            dialog.close('');
        }
        this._dialogPressedOutside = false;
    }

    onDeleteDialogClose(dialog: HTMLDialogElement): void {
        const action = dialog.returnValue;
        dialog.returnValue = '';
        const pending = this.pendingDeleteTemplate();
        if (action !== 'delete' || !pending?.template?._id) {
            this.pendingDeleteTemplate.set(null);
            return;
        }
        void this._executeDeleteTemplate(pending.template, pending.source);
    }

    private async _executeDeleteTemplate(template: SmartReportTemplate, source: 'studio' | 'list'): Promise<void> {
        const templateId = template._id;
        if (!templateId || this.isDeletingTemplate()) return;
        this.isDeletingTemplate.set(true);
        try {
            await firstValueFrom(this._reports.deleteTemplate(templateId));
            if (this.selectedTemplate()?._id === templateId) {
                this._state.selectedTemplate.set(null);
            }
            if (this.clonedTemplate()?._id === templateId) {
                this._state.clonedTemplate.set(null);
            }
            this._refreshTemplates();
            this._snack.open(this._transloco.translate('visitaGuide.templateDeleted'), undefined, {
                duration: 3000,
            });
            if (source === 'studio') {
                this._layoutLeaveConfirmed = true;
                clearScratchDraft();
                this._markLayoutClean();
                const target = this._router.url.startsWith('/smart-reports')
                    ? ['/smart-reports', 'templates']
                    : ['/smart-batch', 'templates'];
                void this._router.navigate(target, { replaceUrl: true });
            }
        } catch (error: unknown) {
            console.error('Failed to delete template:', error);
            const detail = this._extractSaveErrorMessage(error);
            const fallback = this._transloco.translate('visitaGuide.templateDeleteFailed');
            this._snack.open(detail ? `${fallback}: ${detail}` : fallback, undefined, { duration: 4500 });
        } finally {
            this.isDeletingTemplate.set(false);
            this.pendingDeleteTemplate.set(null);
        }
    }

    private _isPopoverOpen(popoverElement: HTMLElement): boolean {
        try {
            return popoverElement.matches(':popover-open') || popoverElement.classList.contains(':popover-open');
        } catch {
            return popoverElement.classList.contains(':popover-open');
        }
    }

    private _enabledMenuItems(menuElement: HTMLElement): HTMLButtonElement[] {
        const group = menuElement.querySelector<HTMLElement>('[focusgroup~="menu"]');
        if (!group) return [];
        return Array.from(group.querySelectorAll<HTMLButtonElement>('button')).filter(
            (item) => !item.disabled && item.getAttribute('aria-disabled') !== 'true'
        );
    }

    private _focusFirstMenuItem(menuElement: HTMLElement): void {
        const firstItem = this._enabledMenuItems(menuElement)[0];
        firstItem?.focus({ preventScroll: true });
    }

    private _isOutsideRect(event: PointerEvent, targetElement: HTMLElement): boolean {
        const boundingRect = targetElement.getBoundingClientRect();
        return (
            event.clientX < boundingRect.left ||
            event.clientX > boundingRect.right ||
            event.clientY < boundingRect.top ||
            event.clientY > boundingRect.bottom
        );
    }

    private _extractSaveErrorMessage(err: unknown): string | null {
        if (!err) return null;
        if (typeof err === 'string') return err;
        const e = err as { error?: { message?: string; error?: string }; message?: string };
        const msg = e.error?.message || e.error?.error || e.message;
        if (msg && msg !== 'template') return msg;
        return null;
    }

    private async _persistGuideToSmartBatch(): Promise<boolean> {
        await this._ensureLinkedConfiguration();
        const template = await this._persistWorkingTemplate();
        if (!template && this.isReportStudio()) return false;
        await this._syncConfigurationExtras(template?._id ?? null);
        this._markLayoutClean();
        this._persistLayoutDraft(this._layoutDesignSnapshot());
        return true;
    }

    private async _ensureLinkedConfiguration(): Promise<void> {
        if (this.designSource() === 'simulated') return;
        const catalog = this.availableFeatures();
        const rawGraph = this._state.flowGraph();
        const hydratedGraph =
            catalog.length && endpointNodes(rawGraph).length ? hydrateFlowGraph(rawGraph, catalog) : rawGraph;
        if (hydratedGraph !== rawGraph) {
            this._state.flowGraph.set(hydratedGraph);
        }
        const flowFeatures = endpointNodes(hydratedGraph).length ? flattenFlowGraph(hydratedGraph) : [];
        const features = flowFeatures.length ? flowFeatures : this.selectedFeatures();
        if (flowFeatures.length) {
            this._state.selectedFeatures.set(flowFeatures);
        }
        const existing = this._state.configId();
        if (!existing && !features.length) return;
        const previousConfig = this._state.configuration();
        const entities = this.entities().length ? this.entities() : (['citizen'] as GuideEntity[]);
        const resolved = await this._pipeline.resolve(
            entities,
            this.countryIsos()[0] ?? 'co',
            this.reportTitle() || pipelineName(entities),
            features,
            this.executor() === 'browser' ? 'browser' : 'queue',
            hydratedGraph,
            existing
        );
        this._applyStepSequenceTransition(previousConfig?.steps, resolved.configuration?.steps);
        this._state.configId.set(resolved.configId);
        this._state.configuration.set(resolved.configuration);
        if (resolved.configId && endpointNodes(this._state.flowGraph()).length) {
            writeStoredFlow(resolved.configId, this._state.flowGraph());
        }
        if (resolved.template && !this.selectedTemplate()) {
            this._state.clonedTemplate.set(resolved.template);
            this._state.selectedTemplate.set(resolved.template);
        }
    }

    private _remapStoredResults(
        previousSteps: BatchConfiguration['steps'],
        nextSteps: BatchConfiguration['steps'],
        seqMap: Map<number, number>
    ): void {
        const removed = removedStepSequences(previousSteps, nextSteps);
        const transform = (results: Record<string | number, unknown> | undefined) => {
            let next = { ...(results ?? {}) };
            for (const sequence of removed) {
                next = purgeResultSequence(next, sequence);
            }
            if (seqMap.size) {
                next = remapResultsRecord(next, seqMap);
            }
            next = ensureResultSlots(next, nextSteps);
            return trimResultsToSteps(next, nextSteps);
        };

        const batch = this._state.batch();
        if (batch?.rows?.length) {
            this._state.batch.set({
                ...batch,
                rows: batch.rows.map((row) => ({
                    ...row,
                    results: transform(row.results as Record<string | number, unknown>) as typeof row.results,
                    errors: row.errors?.map((error) => ({
                        ...error,
                        step: seqMap.get(Number(error.step)) ?? error.step,
                    })),
                })),
            });
        }

        const external = this.externalPreview();
        if (external?.results) {
            this.externalPreview.set({
                ...external,
                results: transform(external.results as Record<string | number, unknown>),
            });
        }

        const template = this.selectedTemplate();
        const sample = template?.sampleData;
        if (sample?.results) {
            this._state.selectedTemplate.set({
                ...template!,
                sampleData: {
                    ...sample,
                    results: transform(sample.results as Record<string | number, unknown>),
                },
            });
        }

        const retained = this.retainedConsult();
        if (retained?.results) {
            this.retainedConsult.set({
                ...retained,
                results: transform(retained.results as Record<string | number, unknown>),
            });
        }
    }

    /**
     * When consultas are added or reordered, step sequences can change. Remap layout
     * blocks and stored batch results so existing blocks keep the same payload.
     */
    private _applyStepSequenceTransition(
        previousSteps: BatchConfiguration['steps'],
        nextSteps: BatchConfiguration['steps']
    ): void {
        for (const sequence of removedStepSequences(previousSteps, nextSteps)) {
            this.layoutSections.update((sections) => removeReportSectionsForSequence(sections, sequence));
            this._clearSheetImageRulesForSequence(sequence);
        }

        const seqMap = buildStepSequenceMap(previousSteps, nextSteps);
        if (seqMap.size) {
            this.layoutSections.update((sections) => remapReportSectionPaths(sections, seqMap));
            this._state.sheetImages.update((images) =>
                images.map((image) => ({
                    ...image,
                    ruleField: remapResultsPath(image.ruleField, seqMap),
                }))
            );
            this._remapStoredResults(previousSteps, nextSteps, seqMap);
        } else if (removedStepSequences(previousSteps, nextSteps).length) {
            this._remapStoredResults(previousSteps, nextSteps, seqMap);
        }
        this._ensurePreviewResultSlots(nextSteps);
        this._preserveLayoutFieldOrder();
    }

    /** New consult fields append at the end; existing keys keep their relative order. */
    private _preserveLayoutFieldOrder(): void {
        const root = this.previewData();
        this.layoutSections.update((sections) =>
            sections.map((section) => {
                if (!section.dataPath) return section;
                const value = valueAtDataPath(root, section.dataPath);
                const discovered = collectLayoutSheetItems(value, {
                    hiddenKeys: section.hiddenKeys,
                    keyOrder: section.keyOrder,
                    keyOverrides: section.keyOverrides,
                }).map((item) => item.key);
                if (!discovered.length) return section;
                const keyOrder = mergeLayoutKeyOrder(section.keyOrder, discovered);
                const prev = section.keyOrder ?? [];
                if (prev.length === keyOrder.length && prev.every((key, index) => key === keyOrder[index])) {
                    return section;
                }
                return { ...section, keyOrder };
            })
        );
    }

    private _ensurePreviewResultSlots(steps: BatchConfiguration['steps'] | undefined): void {
        if (!orderedBatchSteps(steps).length) return;
        const batch = this._state.batch();
        if (batch?.rows?.length) {
            this._state.batch.set({
                ...batch,
                rows: batch.rows.map((row) => ({
                    ...row,
                    results: ensureResultSlots(row.results, steps) as typeof row.results,
                })),
            });
            return;
        }
        const external = this.externalPreview();
        if (external) {
            this.externalPreview.set({
                ...external,
                results: ensureResultSlots(external.results as Record<string | number, unknown>, steps),
            });
            return;
        }
        const template = this.selectedTemplate();
        const sample = template?.sampleData;
        if (sample) {
            this._state.selectedTemplate.set({
                ...template!,
                sampleData: {
                    ...sample,
                    results: ensureResultSlots(sample.results as Record<string | number, unknown>, steps),
                },
            });
        }
    }

    private async _syncConfigurationExtras(templateId: string | null): Promise<void> {
        let graph = this._state.flowGraph();
        const flowIds = usedFeatureIds(graph);
        const stepIds = orderedBatchSteps(this.configuration()?.steps)
            .map((step) => (typeof step.appFeature === 'object' ? step.appFeature?._id : step.appFeature) ?? '')
            .filter(Boolean);
        const diverges =
            flowIds.length > 0 &&
            (flowIds.length !== stepIds.length || flowIds.some((id, index) => id !== stepIds[index]));
        if (diverges && this.designSource() !== 'simulated') {
            await this._ensureLinkedConfiguration();
            graph = this._state.flowGraph();
        }
        const configId = this._state.configId();
        if (!configId) return;
        const patch: Partial<BatchConfiguration> = {
            executor: this.executor() === 'browser' ? 'browser' : 'queue',
        };
        if (templateId) patch.preferredReportTemplate = templateId;
        if (endpointNodes(graph).length) patch.visitaFlow = serializeVisitaFlow(graph);
        let updated;
        try {
            updated = await firstValueFrom(this._batch.updateConfiguration(configId, patch));
        } catch {
            const { visitaFlow: _ignored, ...rest } = patch;
            updated = await firstValueFrom(this._batch.updateConfiguration(configId, rest));
        }
        this._state.configuration.set({
            ...(this._state.configuration() ?? updated.data),
            ...updated.data,
        });
        if (endpointNodes(graph).length) writeStoredFlow(configId, graph);
    }

    async saveLayoutAndGenerate(): Promise<void> {
        const saved = await this.saveLayoutTemplate();
        if (!saved) return;
        if (this.mode() === 'batch') {
            this._continueBatchUpload();
            return;
        }
        this.reportStudioStep.set('preview');
        this.step.set('generate');
    }

    private _continueBatchUpload(): void {
        const configId = this._state.configId();
        if (!configId) {
            this._snack.open(this._transloco.translate('visitaGuide.consultFailed'), undefined, {
                duration: 3500,
            });
            return;
        }
        void this._router.navigate(['/smart-batch', configId, 'batch', 'new'], {
            queryParams: { from: 'guide' },
        });
    }

    private _patchSelectedLayout(patch: Partial<ReportSection>): void {
        const id = this.selectedLayoutSectionId();
        if (!id || this._selectionIsLocked()) return;
        this.layoutSections.update((list) =>
            list.map((section) => (section.id === id ? { ...section, ...patch } : section))
        );
    }

    private _patchSelectedLayoutStyle(patch: NonNullable<ReportSection['style']>): void {
        const id = this.selectedLayoutSectionId();
        if (!id || this._selectionIsLocked()) return;
        this.layoutSections.update((list) =>
            list.map((section) =>
                section.id === id
                    ? { ...section, style: { ...(section.style ?? {}), ...patch } }
                    : section
            )
        );
    }

    private _sectionFromCard(card: GuideResultCard): ReportSection {
        return {
            id: `consulta-${card.sequence}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            type: 'keyValueGrid',
            order: 0,
            dataPath: `results.${card.sequence}`,
            label: card.label,
            columnsPerRow: 2,
            showWhenEmpty: true,
            emptyMessage:
                card.error ||
                this._transloco.translate(
                    card.status === 'skipped'
                        ? 'visitaGuide.resultStatusSkipped'
                        : 'visitaGuide.resultStatusEmpty'
                ),
        };
    }

    toggleInclude(sequence: number): void {
        if (this.isRetryingAnyResult()) return;
        this._state.includeItems.update((items) =>
            items.map((item) =>
                item.sequence === sequence ? { ...item, included: !item.included } : item
            )
        );
    }

    dropInclude(event: CdkDragDrop<unknown>): void {
        if (this.isRetryingAnyResult()) return;
        const items = [...this.includeItems()];
        moveItemInArray(items, event.previousIndex, event.currentIndex);
        this._state.includeItems.set(items);
    }

    pickVisitaTemplate(): void {
        const template = this.clonedTemplate() ?? this.systemTemplates()[0] ?? null;
        if (!template) {
            this.pickScratch();
            return;
        }
        this._applyPickedTemplate(template, 'visita');
        this._afterTemplatePicked();
    }

    templateBrowse = signal<SmartReportTemplate | null>(null);
    templateBrowseLoading = signal(false);
    private _templateBrowseGen = 0;

    openTemplateBrowse(template: SmartReportTemplate, event: Event): void {
        event.stopPropagation();
        event.preventDefault();
        const gen = ++this._templateBrowseGen;
        this.templateBrowse.set(template);
        this.templateBrowseLoading.set(true);
        const id = template._id;
        if (!id) {
            this.templateBrowseLoading.set(false);
            return;
        }
        this._reports.getTemplate(id).subscribe({
            next: (full) => {
                if (gen !== this._templateBrowseGen) return;
                this.templateBrowse.set(full ?? template);
                this.templateBrowseLoading.set(false);
            },
            error: () => {
                if (gen !== this._templateBrowseGen) return;
                this.templateBrowseLoading.set(false);
            },
        });
    }

    closeTemplateBrowse(): void {
        this._templateBrowseGen += 1;
        this.templateBrowse.set(null);
        this.templateBrowseLoading.set(false);
    }

    useBrowsedTemplate(): void {
        const template = this.templateBrowse();
        if (!template) return;
        const system = String(template.type ?? '').toLowerCase() === 'system';
        this.closeTemplateBrowse();
        if (system) this.pickSystemTemplate(template);
        else this.pickMyTemplate(template);
    }

    browsePreviewData(template: SmartReportTemplate): SampleReportData {
        const sample = template.sampleData ?? {};
        return {
            batchName: sample.batchName || template.name || '',
            rowIndex: sample.rowIndex ?? 0,
            inputData: sample.inputData ?? {},
            results: sample.results ?? {},
            errors: sample.errors,
            report: sample.report,
        };
    }

    browseLayerZ(template: SmartReportTemplate): Record<string, number> {
        return templateLayerZ(template);
    }

    browseHiddenLayerIds(template: SmartReportTemplate): string[] {
        return Object.entries(template.layoutLayerFlags ?? {})
            .filter(([, flags]) => flags?.hidden)
            .map(([id]) => id);
    }

    pickSystemTemplate(template: SmartReportTemplate): void {
        this._applyPickedTemplate(template, 'visita');
        this._afterTemplatePicked();
    }

    pickMyTemplate(template: SmartReportTemplate): void {
        this._applyPickedTemplate(template, 'mine');
        this._afterTemplatePicked();
    }

    pickScratch(): void {
        if (this.mode() === 'batch') {
            this._snack.open(this._transloco.translate('visitaGuide.templateBatchCreateHint'), undefined, {
                duration: 4500,
            });
            return;
        }
        this._state.templateChoice.set('scratch');
        this._state.selectedTemplate.set(null);
        this._resetLayoutBranding();
        this.layoutSections.set([]);
        this.seedDefaultLayout();
        this.selectedLayoutSectionId.set(this.layoutSections()[0]?.id ?? null);
        this._preferCompactFormatBar();
        writeScratchDraft(this._layoutDesignSnapshot());
        this.enterLayout();
        this._markLayoutClean();
        this._goTo('layout');
    }

    isTemplateSelected(template: SmartReportTemplate): boolean {
        return Boolean(template._id && this.selectedTemplate()?._id === template._id);
    }

    async openDesigner(blank: boolean): Promise<void> {
        this._bridgePreviewData();
        if (blank) {
            this.pickScratch();
            return;
        }
        this.enterLayout();
        this._goTo('layout');
    }

    openMoldEditor(): void {
        void this.openDesigner(false);
    }

    openFullReport(): void {
        if (this.isRetryingAnyResult()) return;
        const configId = this._state.configId();
        const batchId = this._state.batchId();
        if (!configId || !batchId) return;
        void this._router.navigate(['/smart-batch', configId, 'batch', batchId, 'report']);
    }

    onLayoutSheetImageChange(image: ReportSheetImage): void {
        this._state.sheetImages.update((list) =>
            list.map((item) =>
                item.id === image.id
                    ? {
                          ...item,
                          ...image,
                          x: typeof image.x === 'number' ? image.x : item.x,
                          y: typeof image.y === 'number' ? image.y : item.y,
                          src: scalableImageSrc(image.src ?? item.src),
                      }
                    : item
            )
        );
    }

    onSheetImagesSelected(event: Event): void {
        const input = event.target as HTMLInputElement;
        const files = Array.from(input.files ?? []);
        input.value = '';
        const remaining = Math.max(0, 12 - this.sheetImages().length);
        const origin = this._pendingSheetImagePoint;
        this._pendingSheetImagePoint = null;
        files.slice(0, remaining).forEach((file, index) => {
            if (!this._acceptLayoutImageFile(file)) return;
            const reader = new FileReader();
            reader.onload = async () => {
                const raw = String(reader.result ?? '');
                if (!raw) return;
                const src = scalableImageSrc(raw);
                const ratio = await imageAspectRatio(src);
                const width = ratio && ratio < 1 ? Math.round(160 * ratio) : 160;
                const height = ratio ? Math.round(width / ratio) : 80;
                const offset = origin ? index : this.sheetImages().length;
                this._state.sheetImages.update((list) => [
                    ...list,
                    {
                        id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                        src,
                        x: (origin?.x ?? 48) + offset * 24,
                        y: (origin?.y ?? 48) + offset * 24,
                        width: Math.max(24, width),
                        height: Math.max(16, height),
                        rotation: 0,
                        page: origin?.page ?? 0,
                        zIndex: clampReportSheetZ(this._topLayoutZ() + 1 + index),
                    },
                ]);
            };
            reader.readAsDataURL(file);
        });
    }

    clearSheetImage(id: string): void {
        this._state.sheetImages.update((list) => list.filter((item) => item.id !== id));
        if (this.selectedLayoutOverlay() === `img:${id}`) this.selectedLayoutOverlay.set(null);
    }

    readonly layoutJumpUrlValue = LAYOUT_JUMP_URL_VALUE;

    canSetLayoutJump(): boolean {
        return Boolean(this.selectedLayoutSection() || this.selectedSheetImage());
    }

    layoutJumpTargets(excludeId?: string | null): { id: string; label: string; section: ReportSection }[] {
        const skip = excludeId ?? this.selectedLayoutSectionId();
        return this.layoutSections()
            .filter((section) => !isReportPageAnchor(section) && section.id !== skip)
            .map((section) => ({
                id: section.id,
                label: this._layoutSectionLayerLabel(section),
                section,
            }));
    }

    selectedLayoutJumpTarget(): string {
        const item = this.selectedSheetImage() || this.selectedLayoutSection();
        if (item && item.linkUrl != null && !item.linkToSectionId) return LAYOUT_JUMP_URL_VALUE;
        return item?.linkToSectionId || '';
    }

    setSelectedLayoutJumpTarget(sectionId: string): void {
        this._applyLayoutJump(this.selectedSheetImage() || this.selectedLayoutSection(), sectionId, 'selected');
    }

    selectedLayoutLinkUrl(): string {
        return this.selectedSheetImage()?.linkUrl || this.selectedLayoutSection()?.linkUrl || '';
    }

    setSelectedLayoutLinkUrl(value: string): void {
        this._applyLayoutLinkUrl(this.selectedSheetImage() || this.selectedLayoutSection(), value, 'selected');
    }

    toggleSelectedLayoutLinkUrl(): void {
        if (this.selectedLayoutJumpTarget() === LAYOUT_JUMP_URL_VALUE) {
            this.setSelectedLayoutJumpTarget('');
            return;
        }
        this.setSelectedLayoutJumpTarget(LAYOUT_JUMP_URL_VALUE);
    }

    contextLayoutJumpTarget(): string {
        const item = this.layoutContextSheetImage() || this.layoutContextSection();
        if (item && item.linkUrl != null && !item.linkToSectionId) return LAYOUT_JUMP_URL_VALUE;
        return item?.linkToSectionId || '';
    }

    setContextLayoutJumpTarget(sectionId: string): void {
        this._applyLayoutJump(this.layoutContextSheetImage() || this.layoutContextSection(), sectionId, 'context');
    }

    contextLayoutLinkUrl(): string {
        return this.layoutContextSheetImage()?.linkUrl || this.layoutContextSection()?.linkUrl || '';
    }

    setContextLayoutLinkUrl(value: string): void {
        this._applyLayoutLinkUrl(this.layoutContextSheetImage() || this.layoutContextSection(), value, 'context');
    }

    toggleContextLayoutLinkUrl(): void {
        if (this.contextLayoutJumpTarget() === LAYOUT_JUMP_URL_VALUE) {
            this.setContextLayoutJumpTarget('');
            return;
        }
        this.setContextLayoutJumpTarget(LAYOUT_JUMP_URL_VALUE);
    }

    private _applyLayoutJump(
        item: ReportSection | ReportSheetImage | null | undefined,
        sectionId: string,
        origin: 'selected' | 'context'
    ): void {
        if (!item) return;
        if (sectionId === LAYOUT_JUMP_URL_VALUE) {
            this._writeLayoutLink(item, { linkToSectionId: undefined, linkUrl: item.linkUrl || '' }, origin);
            return;
        }
        this._writeLayoutLink(
            item,
            { linkToSectionId: sectionId || undefined, linkUrl: undefined },
            origin
        );
    }

    private _applyLayoutLinkUrl(
        item: ReportSection | ReportSheetImage | null | undefined,
        value: string,
        origin: 'selected' | 'context'
    ): void {
        if (!item) return;
        const trimmed = value.trim();
        if (/^(javascript|data):/i.test(trimmed)) {
            this._writeLayoutLink(item, { linkToSectionId: undefined, linkUrl: '' }, origin);
            return;
        }
        const linkUrl = sanitizeReportLinkUrl(trimmed) || trimmed;
        this._writeLayoutLink(item, { linkToSectionId: undefined, linkUrl }, origin);
    }

    private _writeLayoutLink(
        item: ReportSection | ReportSheetImage,
        patch: { linkToSectionId?: string; linkUrl?: string },
        origin: 'selected' | 'context'
    ): void {
        const image =
            origin === 'context' ? this.layoutContextSheetImage() : this.selectedSheetImage();
        if (image && image.id === item.id) {
            this._patchSheetImage(image.id, patch);
            return;
        }
        if (origin === 'selected') {
            this._patchSelectedLayout(patch);
            return;
        }
        this.layoutSections.update((list) =>
            list.map((section) => (section.id === item.id ? { ...section, ...patch } : section))
        );
    }

    private _isTocJumpTarget(section: ReportSection): boolean {
        if (section.linkToSectionId || section.linkUrl) return false;
        if (section.type === 'divider' || section.type === 'spacer' || section.type === 'shape') return false;
        return true;
    }

    selectedSheetImage(): ReportSheetImage | null {
        const overlay = this.selectedLayoutOverlay();
        if (!overlay?.startsWith('img:')) return null;
        const id = overlay.slice(4);
        return this.sheetImages().find((item) => item.id === id) ?? null;
    }

    imageOverlayId(id: string): ReportOverlayId {
        return `img:${id}`;
    }

    setSelectedSheetImageRotation(value: string | number): void {
        const image = this.selectedSheetImage();
        if (!image) return;
        const rotation = Number(value);
        if (!Number.isFinite(rotation)) return;
        this.onLayoutSheetImageChange({ ...image, rotation: Math.round(rotation) });
    }

    onLogoSelected(event: Event): void {
        this.onCompanyLogosSelected(event, 'header');
    }

    headerBandLogos(): ReportHeaderLogo[] {
        return this.headerLogos().filter((logo) => logo.band !== 'footer');
    }

    footerBandLogos(): ReportHeaderLogo[] {
        return this.headerLogos().filter((logo) => logo.band === 'footer');
    }

    onCompanyLogosSelected(event: Event, band: 'header' | 'footer'): void {
        const input = event.target as HTMLInputElement;
        const files = Array.from(input.files ?? []);
        input.value = '';
        const inBand = band === 'footer' ? this.footerBandLogos() : this.headerBandLogos();
        const room = Math.max(0, 8 - inBand.length);
        files.slice(0, room).forEach((file) => {
            if (!this._acceptLayoutImageFile(file)) return;
            const reader = new FileReader();
            reader.onload = () => {
                const raw = String(reader.result ?? '');
                if (!raw) return;
                const src = scalableImageSrc(raw);
                const siblings = band === 'footer' ? this.footerBandLogos() : this.headerBandLogos();
                const align = (['left', 'center', 'right'] as const)[siblings.length % 3];
                this._setHeaderLogos([
                    ...this.headerLogos(),
                    {
                        id: `hdr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                        src,
                        align,
                        band,
                        width: HEADER_LOGO_DEFAULT_WIDTH,
                        height: HEADER_LOGO_DEFAULT_HEIGHT,
                    },
                ]);
            };
            reader.readAsDataURL(file);
        });
    }

    setHeaderLogoAlign(id: string, align: ReportHeaderLogo['align']): void {
        this._setHeaderLogos(this.headerLogos().map((logo) => (logo.id === id ? { ...logo, align } : logo)));
    }

    setHeaderLogoHeight(id: string, value: string | number): void {
        const logo = this.headerLogos().find((item) => item.id === id);
        if (!logo) return;
        const size = fitHeaderLogoSize(logo.width, logo.height, Number(value));
        this._setHeaderLogos(this.headerLogos().map((item) => (item.id === id ? { ...item, ...size } : item)));
    }

    setHeaderLogoSize(size: { id: string; width: number; height: number }): void {
        const fitted = fitHeaderLogoSize(size.width, size.height);
        this._setHeaderLogos(
            this.headerLogos().map((item) => (item.id === size.id ? { ...item, width: fitted.width, height: fitted.height } : item))
        );
    }

    headerLogoAlignKey(align: ReportHeaderLogo['align']): string {
        if (align === 'center') return 'visitaGuide.layoutHeaderCenter';
        if (align === 'right') return 'visitaGuide.layoutHeaderRight';
        return 'visitaGuide.layoutHeaderLeft';
    }

    removeHeaderLogo(id: string): void {
        this._setHeaderLogos(this.headerLogos().filter((logo) => logo.id !== id));
        if (this.selectedLayoutOverlay() === `hdr:${id}`) {
            this.selectedLayoutOverlay.set(null);
            this.layoutEditorKind.set(null);
        }
    }

    private _setHeaderLogos(list: ReportHeaderLogo[]): void {
        this._state.headerLogos.set(list);
    }

    private _headerLogosFromTemplate(template: SmartReportTemplate): ReportHeaderLogo[] {
        const stored = Array.isArray(template.headerLogos) ? template.headerLogos.filter((logo) => logo?.src) : [];
        if (stored.length) {
            return stored.map((logo) => ({
                id: logo.id || `hdr-${Math.random().toString(36).slice(2, 7)}`,
                src: logo.src,
                align: logo.align === 'center' || logo.align === 'right' ? logo.align : 'left',
                band: logo.band === 'footer' ? 'footer' : 'header',
                width: logo.width || HEADER_LOGO_DEFAULT_WIDTH,
                height: logo.height || HEADER_LOGO_DEFAULT_HEIGHT,
            }));
        }
        if (
            !template.logo ||
            template.logoSettings?.enabled ||
            template.logoSettings?.x !== undefined ||
            template.logoSettings?.y !== undefined
        ) {
            return [];
        }
        return [
            {
                id: 'company-logo',
                src: template.logo,
                align: 'left',
                band: 'header',
                width: Math.min(220, template.logoSettings?.width || HEADER_LOGO_DEFAULT_WIDTH),
                height: Math.min(56, template.logoSettings?.height || HEADER_LOGO_DEFAULT_HEIGHT),
            },
        ];
    }

    setFieldValue(key: string, value: string): void {
        this._state.setInputValue(key, value);
    }

    fieldValue(key: string): string {
        return this.inputValues()[key] ?? '';
    }

    setIdCheck(answer: IdCheckAnswer | null): void {
        this._state.idCheck.set(answer);
        const fields = this.idCheckFields();
        if (!answer || !fields) return;
        const typeOptions = this.inputFields().find((field) => field.key === fields.typeKey)?.options;
        for (const [key, value] of Object.entries(idCheckFill(answer, fields, this.inputValues(), typeOptions))) {
            this.setFieldValue(key, value);
        }
    }

    async generatePdf(_printHtmlOverride?: string | null, listSize?: number | null): Promise<void> {
        this.isGenerating.set(true);
        try {
            const template = await this._persistWorkingTemplate();
            if (!template?._id) throw new Error('template');
            this._markLayoutClean();
            const engine = this.pdfEngine() === 'pdfkit' ? 'pdfkit' : 'puppeteer';
            const batchId = this._state.batchId();
            const rowIndex = Number(this.previewData()['rowIndex']);
            const probed = Boolean(listSize);
            const isThemed = this._themedLayout() || this.renderMode() === 'system_dossier';
            const printHtml = isThemed
                ? undefined
                : probed
                  ? await this._printHtmlForListProbe(Number(listSize))
                  : (_printHtmlOverride ?? (await this._printHtmlForCurrentRecord()));
            const sampleData = probed ? this.printPreviewData() : this.previewData();
            const fileName = `${this.fileBaseName()}${probed ? `-tabla-${listSize}` : ''}.pdf`;
            if (batchId) {
                const report = await firstValueFrom(
                    this._reports.createReport({
                        template: template._id,
                        smartBatch: batchId,
                        name: this.reportTitle() || template.name,
                    })
                );
                const result = await firstValueFrom(
                    this._reports.generateReport(report._id!, {
                        engine,
                        language: this.reportLanguage(),
                        ...(Number.isFinite(rowIndex) ? { rowIndex } : {}),
                        ...(printHtml ? { printHtml } : {}),
                        ...this._verificationRequest(),
                    })
                );
                if (!result.pdf?.buffer) throw new Error('pdf');
                const dataUrl = `data:application/pdf;base64,${result.pdf.buffer}`;
                this._state.pdfDataUrl.set(dataUrl);
                this.downloadDataUrl(dataUrl, fileName);
                this._snack.open(this._transloco.translate('visitaGuide.pdfReady'), undefined, {
                    duration: 3000,
                });
                return;
            }
            const blob = await firstValueFrom(
                this._reports.downloadTemplateSample(template._id, {
                    sampleData,
                    language: this.reportLanguage(),
                    ...(printHtml ? { printHtml } : {}),
                    ...this._verificationRequest(),
                })
            );
            const url = URL.createObjectURL(blob);
            this._state.pdfDataUrl.set(url);
            this.downloadDataUrl(url, fileName);
            this._snack.open(this._transloco.translate('visitaGuide.pdfReady'), undefined, {
                duration: 3000,
            });
        } catch (err: unknown) {
            const httpErr = err as { status?: number; error?: { message?: string; error?: string; code?: string } };
            const isCreditsError =
                httpErr?.status === 402 ||
                isInsufficientCreditsError(httpErr?.error ?? (err instanceof Error ? err.message : null));
            this._snack.open(
                this._transloco.translate(isCreditsError ? 'systemDossier.insufficientCreditsToast' : 'visitaGuide.pdfFailed'),
                undefined,
                { duration: 4500 }
            );
        } finally {
            this.sampleProbeSize.set(null);
            this.isGenerating.set(false);
        }
    }

    private async _printHtmlForListProbe(listSize: number): Promise<string | undefined> {
        const capture = (): string | null =>
            this._previews?.toArray().find((item) => item.printCapture())?.exportPrintHtml() ?? null;
        this._cdr.detectChanges();
        const before = capture();
        this.sampleProbeSize.set(listSize);
        let latest: string | null = null;
        for (let attempt = 0; attempt < 16; attempt += 1) {
            await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
            this._cdr.detectChanges();
            latest = capture();
            if (latest?.includes('<html') && latest !== before) return latest;
        }
        return latest ?? before ?? undefined;
    }

    private async _printHtmlForCurrentRecord(): Promise<string | undefined> {
        const records = this.previewRecords();
        if (records.length <= 1) return (await this._waitForEditorPrintHtml()) ?? undefined;
        const current = this.previewData();
        return (
            (await this._waitForRecordPrintHtml(current, records)) ??
            (await this._waitForEditorPrintHtml()) ??
            undefined
        );
    }

    private async _waitForEditorPrintHtml(): Promise<string | null> {
        for (let attempt = 0; attempt < 12; attempt++) {
            await new Promise<void>((resolve) => {
                requestAnimationFrame(() => resolve());
                setTimeout(() => resolve(), 50);
            });
            const html = this._editorPrintHtml();
            if (html?.includes('<html')) return html;
        }
        return this._editorPrintHtml();
    }

    private async _waitForRecordPrintHtml(
        record: Record<string, any>,
        records: Record<string, any>[]
    ): Promise<string | undefined> {
        const others = records.filter((item) => item !== record);
        const markers = uniquePrintMarkers(record, others);
        const rowIndex = Number(record['rowIndex']);
        for (let attempt = 0; attempt < 80; attempt++) {
            await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
            this._cdr.detectChanges();
            const html = this._capturePrintHtml();
            if (html && htmlMatchesPrintMarkers(html, markers, Number.isFinite(rowIndex) ? rowIndex : undefined)) {
                return html;
            }
        }
        return undefined;
    }

    private _capturePrintHtml(): string | null {
        const visible = this._visiblePreview();
        const printCapture = this._previews?.toArray().find((item) => item.printCapture());
        return visible?.exportPrintHtml() ?? printCapture?.exportPrintHtml() ?? null;
    }

    private _visiblePreview(): ReportPreviewComponent | undefined {
        const previews = this._previews?.toArray() ?? [];
        if (this.step() === 'generate') {
            return (
                previews.find((item) => !item.printCapture() && !item.reorderable()) ??
                previews.find((item) => !item.printCapture())
            );
        }
        return previews.find((item) => item.reorderable());
    }

    private _editorPrintHtml(): string | null {
        const printCapture = this._previews?.toArray().find((item) => item.printCapture());
        return (
            printCapture?.exportPrintHtml() ??
            this._visiblePreview()?.exportPrintHtml() ??
            this._previews?.toArray().at(-1)?.exportPrintHtml() ??
            null
        );
    }

    downloadJson(): void {
        const payload = {
            input: this._state.buildRow(),
            rows: this.batch()?.rows ?? [],
            included: this.includeItems().filter((item) => item.included),
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        this.downloadDataUrl(url, `${this.fileBaseName()}.json`);
        URL.revokeObjectURL(url);
    }

    entityTitleKeys(): string[] {
        return this.entities()
            .map((entity) => this.entityOptions.find((item) => item.id === entity)?.titleKey)
            .filter((key): key is string => Boolean(key));
    }

    flagFor(iso: string): string {
        return getCountryFlag(iso);
    }

    flagSrcFor(iso: string): string | null {
        return countryFlagImageUrl(iso);
    }

    isWorldFeature(feature: AppFeature): boolean {
        return isWorldCountry(feature.country);
    }

    private _sourceCountForCountry(iso: string): number {
        return filterFeaturesForCountry(this.availableFeatures(), countryNameForIso(iso)).filter(
            isSmartBatchCatalogFeature
        ).length;
    }

    canRetryResult(card: GuideResultCard): boolean {
        return card.status === 'failed' || card.status === 'empty' || card.status === 'skipped';
    }

    isRetryingResult(sequence: number): boolean {
        return this.retryingSequences().includes(sequence);
    }

    async retryResultCard(card: GuideResultCard): Promise<void> {
        await this.retrySources([card.sequence]);
        if (this._sourceRetry.last()?.result !== 'error') return;
        this._snack.open(this._transloco.translate('visitaGuide.retryEndpointFailed'), undefined, { duration: 3500 });
    }

    async retrySources(sequences: number[]): Promise<void> {
        const batch = this.batch();
        const config = this.configuration();
        if (this.designSource() === 'simulated' || !batch || !config) return;
        await this._sourceRetry.retry(batch, config, this.resultRowIndex(), sequences, (next) => this._state.batch.set(next));
    }

    resultStatusKey(status: 'ok' | 'failed' | 'skipped' | 'empty'): string {
        const keys = {
            ok: 'visitaGuide.resultStatusOk',
            failed: 'visitaGuide.resultStatusFailed',
            skipped: 'visitaGuide.resultStatusSkipped',
            empty: 'visitaGuide.resultStatusEmpty',
        };
        return keys[status];
    }

    layoutConsultTooltip(card: { label: string; code?: string }): string {
        const name = card.label.trim();
        const code = card.code?.trim() || '';
        if (code && code !== name) return `${name} — ${code}`;
        return name;
    }

    includeCardStatus(sequence: number): 'ok' | 'failed' | 'skipped' | 'empty' | null {
        return this.resultCards().find((card) => card.sequence === sequence)?.status ?? null;
    }

    resultsAllHintLabel(): string {
        const summary = this.resultSummary();
        return this._transloco.translate('visitaGuide.resultsAllHint', {
            count: summary.total,
            ok: summary.ok,
            failed: summary.failed,
        });
    }

    flowContinueKey(): string {
        if (this.editingEndpointsFromLayout() && this._layoutFlowNeedsConsult()) {
            return 'visitaGuide.layoutConsultAndReturn';
        }
        if (this.editingEndpointsFromLayout()) return 'visitaGuide.layoutReturnFromFlow';
        return 'visitaGuide.executeQuery';
    }

    confirmEndpoints(): void {
        if (this.editingEndpointsFromLayout() || (this.consultThenReturnToLayout() && this.step() === 'endpoints')) {
            void this._finishEndpointsAndReturnToLayout();
            return;
        }
        if (this.intent() !== 'blank' && this.designSource() === 'simulated') {
            this._state.designSource.set('live');
        }
        this.goNext();
    }

    async previewEndpointsWithSample(): Promise<void> {
        if (!this.selectedFeatures().length) {
            this._snack.open(this._transloco.translate('visitaGuide.pickEndpoints'), undefined, {
                duration: 2500,
            });
            return;
        }
        this._state.designSource.set('simulated');
        this._state.wantsReport.set(true);
        try {
            await this._syncSimulatedBindingsFromSelection();
        } catch {
            this._snack.open(this._transloco.translate('visitaGuide.simulatedSampleFailed'), undefined, {
                duration: 4000,
            });
        }
        if (!this.layoutSections().length) {
            this._seedOpeningSheet();
            this.selectedLayoutSectionId.set(this.layoutSections()[0]?.id ?? null);
        }
        this.enterLayout();
        this._pushTrail('endpoints');
        this.step.set('layout');
    }

    setEndpointChain(chain: AppFeature[]): void {
        this._state.selectedFeatures.set(chain);
    }

    setFlowGraph(graph: FlowGraph): void {
        this._state.flowGraph.set(graph);
    }

    private _persistEndpointFlowToSmartBatch(): Promise<void> {
        this._flowPersistTail = this._flowPersistTail
            .catch(() => undefined)
            .then(() => this._writeEndpointFlowNow());
        return this._flowPersistTail;
    }

    private async _writeEndpointFlowNow(): Promise<void> {
        if (!this.entities().length || !this.selectedFeatures().length) return;
        if (!endpointNodes(this._state.flowGraph()).length) return;
        await this._ensureLinkedConfiguration();
        const id = this._state.configId();
        const graph = this._state.flowGraph();
        if (id && endpointNodes(graph).length) writeStoredFlow(id, graph);
    }

    private async _continueAfterEndpoints(next: GuideStepId): Promise<void> {
        if (this.designSource() === 'simulated') {
            try {
                await this._syncSimulatedBindingsFromSelection();
            } catch {
                this._snack.open(this._transloco.translate('visitaGuide.simulatedSampleFailed'), undefined, {
                    duration: 4000,
                });
            }
            const target = next === 'input' || next === 'consult' || next === 'mode' ? 'layout' : next;
            if (target === 'layout') this._dropTrailFrom('layout');
            if (target === 'layout') this.step.set('layout');
            else this._goTo(target);
            return;
        }
        try {
            await this._persistEndpointFlowToSmartBatch();
        } catch {
            /* consult can still create the configuration */
        }
        this._goTo(next);
    }

    selectedEndpointsLabel(): string {
        return this._transloco.translate('visitaGuide.endpointsSelected', {
            count: this.selectedFeatures().length,
        });
    }

    toggleFeature(feature: AppFeature): void {
        const current = this.selectedFeatures();
        if (current.some((item) => item._id === feature._id)) {
            this._state.selectedFeatures.set(current.filter((item) => item._id !== feature._id));
            return;
        }
        this._state.selectedFeatures.set([...current, feature]);
        this._notePremiumEndpoints(this._premiumNames([feature]));
    }

    removeFeatureFromCart(feature: AppFeature): void {
        this._state.selectedFeatures.set(this.selectedFeatures().filter((item) => item._id !== feature._id));
    }

    dropEndpointOnCart(event: CdkDragDrop<AppFeature[]>): void {
        if (event.previousContainer === event.container) {
            const list = [...this.selectedFeatures()];
            moveItemInArray(list, event.previousIndex, event.currentIndex);
            this._state.selectedFeatures.set(list);
            return;
        }
        const feature = event.item.data as AppFeature | undefined;
        if (!feature?._id || this.isFeatureSelected(feature)) return;
        const list = [...this.selectedFeatures()];
        const index = Math.min(Math.max(0, event.currentIndex), list.length);
        list.splice(index, 0, feature);
        this._state.selectedFeatures.set(list);
        this._notePremiumEndpoints(this._premiumNames([feature]));
    }

    dropEndpointOnCatalog(event: CdkDragDrop<AppFeature[]>): void {
        if (event.previousContainer === event.container) return;
        const feature = event.item.data as AppFeature | undefined;
        if (!feature?._id) return;
        this.removeFeatureFromCart(feature);
    }

    isFeatureSelected(feature: AppFeature): boolean {
        return this.selectedFeatures().some((item) => item._id === feature._id);
    }

    toggleRequiredParamFilter(field: string): void {
        const current = this.requiredParamFilters();
        this._state.requiredParamFilters.set(
            current.includes(field) ? current.filter((item) => item !== field) : [...current, field]
        );
    }

    isRequiredParamFilterActive(field: string): boolean {
        return this.requiredParamFilters().includes(field);
    }

    clearRequiredParamFilters(): void {
        this._state.requiredParamFilters.set([]);
    }

    paramFilterLabelKey(field: string): string {
        return paramFieldLabelKey(field);
    }

    paramFilterLabelParams(field: string): { field: string } {
        return { field: humanizeParamField(field) };
    }

    featureIcon(feature: AppFeature): string {
        return featureGroupIcon(feature);
    }

    featureGroupLabelKey(group: FeatureGroupId): string {
        const keys: Record<FeatureGroupId, string> = {
            citizen: 'visitaGuide.entityPerson',
            vehicle: 'visitaGuide.entityVehicle',
            company: 'visitaGuide.entityCompany',
            other: 'createBatchConfig.groupOther',
        };
        return keys[group];
    }

    featureDisplayName(feature: AppFeature): string {
        this._activeLang();
        const catalog = getAppFeatureCatalogCopy(this._transloco, feature.code);
        if (catalog.title) return catalog.title;
        const lang = (this._activeLang() ?? this._transloco.getActiveLang()).split('-')[0].toLowerCase();
        if (lang === 'es' && feature.nameES?.trim()) return feature.nameES.trim();
        return (feature.name || feature.code || '').trim();
    }

    featureParamFields(feature: AppFeature): FeatureParamChip[] {
        return featureParamChips(feature);
    }

    paramChipClass(required: boolean): string {
        return requiredParamChipClass(required);
    }

    paramEnumClass(): string {
        return paramEnumChipClass;
    }

    endpointHoverDetails(feature: AppFeature) {
        return visitaEndpointTooltipDetails(
            feature,
            (key, params) => this._transloco.translate(key, params),
            {
                ...getAppFeatureCatalogCopy(this._transloco, feature.code),
                title: this.featureDisplayName(feature),
            }
        );
    }

    hoveredEndpointDetails() {
        const feature = this.hoveredEndpoint();
        return feature ? this.endpointHoverDetails(feature) : null;
    }

    onEndpointCardEnter(feature: AppFeature, event: MouseEvent): void {
        if (this._endpointHoverHide) {
            clearTimeout(this._endpointHoverHide);
            this._endpointHoverHide = null;
        }
        this._endpointHoverArmed = true;
        this.hoveredEndpoint.set(feature);
        this._armEndpointHover(event);
    }

    onEndpointCardMove(feature: AppFeature, event: MouseEvent): void {
        if (this.hoveredEndpoint()?._id !== feature._id) this.hoveredEndpoint.set(feature);
        this._endpointHoverArmed = true;
        this._armEndpointHover(event);
    }

    /** Show the tooltip only while the cursor is still; any move hides it and restarts the wait. */
    private _armEndpointHover(event: MouseEvent | PointerEvent): void {
        this._placeEndpointHover(event);
        this.endpointHoverVisible.set(false);
        if (this._endpointHoverShow) clearTimeout(this._endpointHoverShow);
        this._endpointHoverShow = setTimeout(() => {
            this.endpointHoverVisible.set(true);
            this._endpointHoverShow = null;
        }, 420);
    }

    private _placeEndpointHover(event: MouseEvent): void {
        const pad = 10;
        const offset = 16;
        const maxW = Math.min(384, window.innerWidth - 32);
        const tipH = 140;
        const flipX = event.clientX + offset + maxW > window.innerWidth - pad;
        const flipY = event.clientY + offset + tipH > window.innerHeight - pad;
        this.endpointHoverFlipX.set(flipX);
        this.endpointHoverFlipY.set(flipY);
        this.endpointHoverLeft.set(flipX ? event.clientX - offset : event.clientX + offset);
        this.endpointHoverTop.set(flipY ? event.clientY - offset : event.clientY + offset);
    }

    onEndpointCardLeave(): void {
        this._endpointHoverArmed = false;
        if (this._endpointHoverShow) {
            clearTimeout(this._endpointHoverShow);
            this._endpointHoverShow = null;
        }
        this.endpointHoverVisible.set(false);
        if (this._endpointHoverHide) clearTimeout(this._endpointHoverHide);
        this._endpointHoverHide = setTimeout(() => {
            this.hoveredEndpoint.set(null);
            this._endpointHoverHide = null;
        }, 280);
    }

    selectVisibleEndpoints(): void {
        const visible = this.visibleEndpointFeatures();
        const current = this.selectedFeatures();
        const seen = new Set(current.map((item) => item._id));
        const merged = [...current];
        for (const feature of visible) {
            if (seen.has(feature._id)) continue;
            seen.add(feature._id);
            merged.push(feature);
        }
        this._state.selectedFeatures.set(merged);
    }

    clearEndpointSelection(): void {
        this._state.selectedFeatures.set([]);
    }

    ensureFeaturesLoaded(): void {
        if (this.availableFeatures().length || this.isLoadingFeatures()) return;
        this.isLoadingFeatures.set(true);
        this.featuresError.set(null);
        this._batch.getAvailableFeatures().subscribe({
            next: (res) => {
                const catalog = res.data || [];
                this.availableFeatures.set(catalog);
                this.isLoadingFeatures.set(false);
                this._applyPendingFeatureIds();
                this._rehydrateActiveFlowWithCatalog(catalog);
            },
            error: () => {
                this.isLoadingFeatures.set(false);
                this.featuresError.set(this._transloco.translate('visitaGuide.endpointsLoadFailed'));
            },
        });
    }

    private _rehydrateActiveFlowWithCatalog(catalog: AppFeature[]): void {
        if (!catalog.length) return;
        const current = this._state.flowGraph();
        if (!endpointNodes(current).length) return;
        const hydrated = hydrateFlowGraph(current, catalog);
        this._state.flowGraph.set(hydrated);
        const ordered = flattenFlowGraph(hydrated);
        if (ordered.length) {
            this._state.selectedFeatures.set(ordered);
        }
    }

    private _sectionsForPreview(template: SmartReportTemplate): ReportSection[] {
        const cards = this.layoutSourceCards();
        const includedItems = this.includeItems().length
            ? this.includeItems().filter((item) => item.included)
            : cards.map((card) => ({
                  sequence: card.sequence,
                  label: card.label,
                  included: true,
              }));
        const includedSet = new Set(includedItems.map((item) => item.sequence));
        const sections = cloneReportValue(template.sections ?? []).filter((section) => {
            const path = section.dataPath ?? '';
            const match = path.match(/results\.(\d+)/);
            if (!match) return true;
            return includedSet.size === 0 || includedSet.has(Number(match[1]));
        });
        const bySeq = new Map<number, ReportSection[]>();
        const rest: ReportSection[] = [];
        for (const section of sections) {
            const match = section.dataPath?.match(/results\.(\d+)/);
            if (!match) {
                rest.push(section);
                continue;
            }
            const seq = Number(match[1]);
            bySeq.set(seq, [...(bySeq.get(seq) ?? []), section]);
        }
        const cardBySeq = new Map(cards.map((card) => [card.sequence, card]));
        for (const item of includedItems) {
            if (bySeq.has(item.sequence)) continue;
            const card = cardBySeq.get(item.sequence);
            const emptyMessage =
                card?.error ||
                (card?.status === 'skipped'
                    ? this._transloco.translate('visitaGuide.resultStatusSkipped')
                    : this._transloco.translate('visitaGuide.resultStatusEmpty'));
            bySeq.set(item.sequence, [
                {
                    id: `visita-step-${item.sequence}`,
                    type: 'keyValueGrid',
                    order: item.sequence,
                    dataPath: `results.${item.sequence}`,
                    label: item.label,
                    showWhenEmpty: true,
                    emptyMessage,
                },
            ]);
        }
        if (!includedItems.length) return [...rest, ...sections];
        return [...rest, ...includedItems.flatMap((item) => bySeq.get(item.sequence) ?? [])];
    }

    private _consultStatsSteps(): {
        sequence: number;
        enabled?: boolean;
        featureCode?: string;
        appFeature?: { code?: string; name?: string; url?: string; description?: string; baseCategory?: string };
    }[] {
        const configured = [...(this.configuration()?.steps ?? [])].filter((step) => step.enabled !== false);
        if (configured.length) {
            return configured.map((step) => {
                const feature =
                    typeof step.appFeature === 'object' && step.appFeature
                        ? step.appFeature
                        : this.selectedFeatures().find((item) => item._id === String(step.appFeature));
                return {
                    sequence: step.sequence,
                    enabled: step.enabled,
                    featureCode: feature?.code,
                    appFeature: feature,
                };
            });
        }
        return this.selectedFeatures().map((feature, index) => ({
            sequence: index + 1,
            enabled: true,
            featureCode: feature.code,
            appFeature: feature,
        }));
    }

    private _withConsultStats(record: SampleReportData): SampleReportData {
        return {
            ...record,
            consultStats: buildConsultStats(
                {
                    results: (record.results as Record<string | number, unknown>) ?? {},
                    errors: record.errors ?? [],
                    inputData: record.inputData ?? {},
                },
                { steps: this._consultStatsSteps() }
            ),
        } as SampleReportData;
    }

    /** Persist consult payloads on the template sample, not on the layout. */
    private _sampleDataForPersist(_draft: SmartReportTemplate): SampleReportData {
        if (this.designSource() === 'simulated') {
            return this.previewData();
        }
        const stored = this.selectedTemplate()?.sampleData;
        const live = this.previewData() as SampleReportData;
        const base = mergeConsultSample(
            mergeConsultSample(stored, this.retainedConsult()),
            live
        );
        const next: SampleReportData = {
            ...cloneReportValue(base),
            batchName: this.reportTitle().trim() || base.batchName,
            consultedAt: live.consultedAt || base.consultedAt,
            generatedAt: this.reportGeneratedAt() || live.generatedAt || base.generatedAt,
        };
        // A template is used again for other people, so the scan of this one doesn't go with it.
        delete next.idCheck;
        this.retainedConsult.set(next);
        return next;
    }

    private async _persistWorkingTemplate(options?: {
        forceCreate?: boolean;
        nameOverride?: string;
    }): Promise<SmartReportTemplate | null> {
        const draft = this.previewTemplate();
        if (!draft) return null;
        const configId = this._state.configId();
        const name = ((options?.nameOverride ?? this.reportTitle()).trim() || draft.name || '').slice(0, 150);
        if (name && !options?.forceCreate) this._applyTemplateNameToTitle(name, this.reportTitle());
        const payload: Partial<SmartReportTemplate> = {
            name,
            description: draft.description,
            primaryColor: this.primaryColor() || draft.primaryColor,
            identityColor: this.identityColor() || draft.identityColor || '#000000',
            pageBackgroundColor: this._themedLayout()
                ? this.themeTokens().page || this.pageBackgroundColor() || '#ffffff'
                : this.pageBackgroundColor() || '#ffffff',
            logo: this.headerLogos().length ? '' : this.logoDataUrl() || draft.logo || '',
            header: draft.header,
            footer: draft.footer,
            legend: (this.legend() || '').slice(0, 2000),
            legendPosition: this.legendPosition(),
            termsAndConditions: (this.termsAndConditions() || '').slice(0, 4000),
            termsPosition: this.termsPosition(),
            showPageNumbers: this.showPageNumbers(),
            pageNumberPosition: this.pageNumberPosition(),
            pageNumberDivider: this.pageNumberDivider(),
            watermark: this._watermarkPayload(),
            logoSettings: {
                enabled: this.headerLogos().length ? false : Boolean(this.logoDataUrl() || draft.logo),
                x: this.logoX(),
                y: this.logoY(),
                width: this.logoWidth(),
                height: this.logoHeight(),
                rotation: this.logoRotation(),
                autoFitContent: true,
            },
            sheetImages: cloneReportValue(this.sheetImages()),
            customFonts: cloneReportValue(this.customFonts()),
            headerLogos: cloneReportValue(this.headerLogos()),
            layoutLayerFlags: cloneReportValue(this.layoutLayerFlags()),
            layoutOverlayZ: { ...this.layoutOverlayZ() },
            sections: cloneReportValue(this.layoutSections()).map((section) =>
                materializeSectionTypography(section, this.primaryColor(), this.previewData())
            ),
            pageSize: this.pageSize(),
            orientation: this.orientation(),
            margins: draft.margins,
            bodyTopPadding: draft.bodyTopPadding ?? 0,
            pdfEngine: this.pdfEngine(),
            security: this._securityPayload(),
            signature: this._signaturePayload(),
            sampleData: this._sampleDataForPersist(draft),
            reportTheme: this._themedLayout()
                ? toBackendReportThemePayload(this.reportTheme(), this.themeTokens(), this.scoreSettings())
                : draft.reportTheme
                  ? null
                  : undefined,
            renderMode: this.renderMode(),
            systemBranding: this.systemBranding(),
            language: this.reportLanguage(),
            scoreScale: this.scoreSettings().format,
            themeTokens: this._themedLayout() ? this.themeTokens() : undefined,
            scoreSettings: this.scoreSettings(),
            endpointDesign: this._endpointDesignForSave(),
            batchConfiguration:
                this.designSource() === 'simulated' ? undefined : (configId ?? draft.batchConfiguration),
            category: this.entities().length === 1 ? this.entities()[0] : draft.category,
            ...(this._themedLayout() || Number(draft.layoutVersion) >= 2 ? { layoutVersion: 2 as const } : {}),
        };

        const isSystemTemplate = draft.type === 'System';
        if (draft._id && !isSystemTemplate && !options?.forceCreate) {
            const updated = await firstValueFrom(this._reports.updateTemplate(draft._id, payload));
            const saved = {
                ...updated,
                name: name || updated.name,
                sampleData: updated.sampleData ?? payload.sampleData,
                ...(Number(payload.layoutVersion) >= 2 ? { layoutVersion: 2 as const } : {}),
            };
            this._reports.retainTemplate(saved);
            this._state.selectedTemplate.set(saved);
            clearScratchDraft();
            return saved;
        }

        const created = await firstValueFrom(
            this._reports.createTemplate({
                ...payload,
                type: 'client',
                country: this.countryNames()[0] || draft.country,
            })
        );
        const saved = {
            ...created,
            name: name || created.name,
            sampleData: created.sampleData ?? payload.sampleData,
            ...(Number(payload.layoutVersion) >= 2 ? { layoutVersion: 2 as const } : {}),
        };
        this._reports.retainTemplate(saved);
        this._state.selectedTemplate.set(saved);
        if (saved?._id) clearScratchDraft();
        this._state.clonedTemplate.set(saved);
        this._state.templateChoice.set('mine');
        return saved;
    }

    /** The sheet title that represents the template name. */
    private _templateTitleSection(title = this.reportTitle()): ReportSection | undefined {
        const headers = this.layoutSections().filter(
            (section) => section.type === 'header' && !isReportPageAnchor(section)
        );
        const seeded = headers.find((section) => section.id?.startsWith('titulo-'));
        if (seeded) return seeded;
        const needle = title.trim();
        if (!needle) return undefined;
        return headers.find((section) => (section.staticContent || section.label || '').trim() === needle);
    }

    private _applyTemplateNameToTitle(name: string, previous = this.reportTitle()): void {
        const block = this._templateTitleSection(previous);
        if (!block?.id) return;
        const shown = (block.staticContent || block.label || '').trim();
        const prior = previous.trim();
        if (!block.id.startsWith('titulo-') && shown && shown !== prior && shown !== name.trim()) return;
        if (shown === name) return;
        this.layoutSections.update((list) =>
            list.map((section) =>
                section.id === block.id ? { ...section, label: name, staticContent: name } : section
            )
        );
    }

    private _rememberTitleFromSection(section: ReportSection, value: string): void {
        const title = this._templateTitleSection();
        if (!title || section.id !== title.id) return;
        const plain = value
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 150);
        if (!plain || plain === this.reportTitle()) return;
        this._state.reportTitle.set(plain);
    }

    private _refreshTemplates(): void {
        this._reports.getTemplates().subscribe();
    }

    private _premiumNames(features: AppFeature[]): string[] {
        return features.filter((feature) => feature.catalogHidden).map((feature) => feature.name || feature.code);
    }

    private _premiumNamesInTemplate(template: SmartReportTemplate): string[] {
        const catalog = this.availableFeatures();
        if (!catalog.length) return [];
        const byCode = new Map(catalog.filter((feature) => feature.code).map((feature) => [feature.code, feature]));
        const names: string[] = [];
        for (const step of template.presetSteps ?? []) {
            const code = step.appFeatureCode;
            if (!code) continue;
            const feature = byCode.get(code);
            if (feature?.catalogHidden) {
                names.push(feature.name || code);
                continue;
            }
            if (!feature) names.push(code);
        }
        return names;
    }

    private _notePremiumEndpoints(names: string[]): void {
        const unique = [...new Set(names.map((name) => name.trim()).filter(Boolean))];
        if (!unique.length) return;
        this._snack.open(this._transloco.translate('visitaGuide.premiumEndpointNote', { names: unique.join(', ') }), undefined, {
            duration: 8000,
        });
    }

    private _applyPickedTemplate(template: SmartReportTemplate, choice: GuideTemplateChoice): void {
        this._notePremiumEndpoints(this._premiumNamesInTemplate(template));
        clearScratchDraft();
        this._state.templateChoice.set(choice);
        this._state.selectedTemplate.set(template);
        this.hydrateCustomize(template, true);
        if (this.mode() === 'batch') return;
        this.layoutSections.set(
            cloneReportValue(template.sections ?? []).map((section, index) => ({ ...section, order: index }))
        );
        this.seedDefaultLayout();
        this.selectedLayoutSectionId.set(this.layoutSections()[0]?.id ?? null);
        this._preferCompactFormatBar();
        this.enterLayout();
        this._markLayoutClean();
    }

    /** Use returns to the template list. Edit returns to the design canvas. */
    private _reportBackToTemplate = false;

    editPickedTemplate(template: SmartReportTemplate, event: Event): void {
        event.stopPropagation();
        const system = String(template.type ?? '').toLowerCase() === 'system';
        this._reportBackToTemplate = false;
        this._applyPickedTemplate(template, system ? 'visita' : 'mine');
        this._openReportFromTemplate();
    }

    private _afterTemplatePicked(): void {
        this._reportBackToTemplate = true;
        this._openReportFromTemplate();
    }

    /** Opens Generar Reporte for this consult, with the chosen template already selected. */
    private async _openReportFromTemplate(): Promise<void> {
        if (this.mode() === 'batch') {
            void this._finishBatchTemplatePick();
            return;
        }
        const template = this.selectedTemplate();
        const configId = this._state.configId();
        const batchId = this._state.batchId();
        if (!template?._id || !configId || !batchId) {
            this._snack.open(this._transloco.translate('visitaGuide.pickTemplate'), undefined, {
                duration: 2500,
            });
            return;
        }
        const nextUrl = `/smart-batch/${configId}/batch/${batchId}/report`;
        if (!(await this.canLeaveGuide(nextUrl))) return;
        try {
            await firstValueFrom(
                this._batch.updateConfiguration(configId, { preferredReportTemplate: template._id })
            );
        } catch {
            // The report screen still receives the template in the address.
        }
        void this._router.navigate(['/smart-batch', configId, 'batch', batchId, 'report'], {
            queryParams: { templateId: template._id },
        });
    }

    private async _finishBatchTemplatePick(): Promise<void> {
        const template = this.selectedTemplate();
        const configId = this._state.configId();
        if (!template?._id || !configId) {
            this._snack.open(this._transloco.translate('visitaGuide.pickTemplate'), undefined, {
                duration: 2500,
            });
            return;
        }
        try {
            await firstValueFrom(
                this._batch.updateConfiguration(configId, { preferredReportTemplate: template._id })
            );
        } catch {
            this._snack.open(this._transloco.translate('visitaGuide.layoutSaveFailed'), undefined, {
                duration: 3500,
            });
            return;
        }
        this._continueBatchUpload();
    }

    private _sortedTemplates(
        templates: SmartReportTemplate[],
        selected: Set<GuideEntity>
    ): SmartReportTemplate[] {
        return templates.slice().sort((a, b) => {
            const aMatch = a.category && selected.has(a.category) ? 0 : 1;
            const bMatch = b.category && selected.has(b.category) ? 0 : 1;
            if (aMatch !== bMatch) return aMatch - bMatch;
            return (a.name || '').localeCompare(b.name || '');
        });
    }

    private _templateMatchesSearch(template: SmartReportTemplate): boolean {
        const query = this.templateSearchQuery().trim().toLowerCase();
        if (!query) return true;
        const blob = `${template.name ?? ''} ${template.description ?? ''} ${template.category ?? ''}`.toLowerCase();
        return blob.includes(query);
    }

    private _resetLayoutBranding(): void {
        this._state.reportTitle.set(pipelineName(this.entities()));
        this._state.primaryColor.set('#0f172a');
        this._state.identityColor.set('#000000');
        this._state.pageBackgroundColor.set('#ffffff');
        this._state.logoDataUrl.set(null);
        this._state.logoX.set(32);
        this._state.logoY.set(32);
        this._state.logoWidth.set(160);
        this._state.logoHeight.set(60);
        this._state.logoRotation.set(0);
        this._state.sheetImages.set([]);
        this._state.customFonts.set([]);
        this._state.headerLogos.set([]);
        this._state.legend.set('');
        this._state.legendPosition.set('left');
        this._state.termsAndConditions.set('');
        this._state.termsPosition.set('left');
        this._state.watermarkEnabled.set(false);
        this._state.watermarkType.set('text');
        this._state.watermarkLogo.set(null);
        this._state.watermarkText.set('');
        this._state.watermarkOpacity.set(0.08);
        this._state.watermarkPattern.set('single');
        this._state.watermarkX.set(250);
        this._state.watermarkY.set(420);
        this._state.watermarkWidth.set(280);
        this._state.watermarkHeight.set(160);
        this._state.watermarkRotation.set(-15);
        this._state.showPageNumbers.set(true);
        this._state.pageNumberPosition.set('bottom-center');
        this._state.pageNumberDivider.set(false);
        this._state.pageSize.set('A4');
        this._state.orientation.set('portrait');
        this._state.pdfEngine.set('puppeteer');
        this._state.securityEnabled.set(false);
        this._state.securityPassword.set('');
        this._state.signatureEnabled.set(false);
        this._state.signatureImage.set(null);
        this._state.signatureX.set(48);
        this._state.signatureY.set(720);
        this._state.signatureWidth.set(160);
        this._state.signatureHeight.set(64);
        this._state.signaturePage.set(0);
        this._signatureAnchored = false;
    }

    private _securityPayload(): NonNullable<SmartReportTemplate['security']> {
        const password = this.securityPassword();
        return {
            enabled: this.securityEnabled(),
            ...(password && password !== '******' ? { password } : {}),
        };
    }

    private _watermarkPayload(): NonNullable<SmartReportTemplate['watermark']> {
        return {
            enabled: this.watermarkEnabled(),
            type: this.watermarkType(),
            logo: this.watermarkLogo() || '',
            text: (this.watermarkText() || this.reportTitle() || 'CONFIDENTIAL').slice(0, 100),
            opacity: this.watermarkOpacity(),
            pattern: this.watermarkPattern(),
            x: this.watermarkX(),
            y: this.watermarkY(),
            width: this.watermarkWidth(),
            height: this.watermarkHeight(),
            rotation: this.watermarkRotation(),
        };
    }

    private _signaturePayload(): NonNullable<SmartReportTemplate['signature']> {
        return {
            enabled: this.signatureEnabled() && Boolean(this.signatureImage()),
            image: this.signatureImage() || '',
            x: this.signatureX(),
            y: this.signatureY(),
            width: this.signatureWidth(),
            height: this.signatureHeight(),
            page: Math.max(0, this.signaturePage()),
        };
    }

    private hydrateCustomize(template: SmartReportTemplate, force = false): void {
        if (force || !this.reportTitle()) this._state.reportTitle.set(template.name);
        if (template._id) {
            this._state.renderMode.set(template.renderMode === 'system_dossier' ? 'system_dossier' : 'builder');
        } else if (template.renderMode === 'system_dossier' || template.renderMode === 'builder') {
            this._state.renderMode.set(template.renderMode);
        }
        if (template.systemBranding) {
            this._state.systemBranding.set({
                ...defaultSystemBranding(),
                ...template.systemBranding,
            });
        } else if (force) {
            this._state.systemBranding.set(defaultSystemBranding());
        }
        const parsedTheme = extractReportThemeConfig(
            template.reportTheme,
            template.themeTokens,
            template.scoreSettings,
            template.scoreScale
        );
        if (parsedTheme.themeId) {
            this._themeAppliedExplicitly.set(true);
            this._state.reportTheme.set(parsedTheme.themeId);
            this._state.themeTokens.set(parsedTheme.tokens);
            this._state.primaryColor.set(parsedTheme.tokens.accent);
            this._state.pageBackgroundColor.set(parsedTheme.tokens.page);
        } else {
            this._themeAppliedExplicitly.set(false);
            if (template.language === 'es' || template.language === 'en' || template.language === 'pt') {
                this._state.themeTokens.update((tokens) => ({ ...tokens, locale: template.language! }));
            }
        }
        if (parsedTheme.themeId || template.scoreSettings || template.scoreScale) {
            this._state.scoreSettings.set(parsedTheme.scoreSettings);
        } else if (force) {
            this._state.scoreSettings.set({ ...defaultScoreSettings(), enabled: false });
        }
        if (!parsedTheme.themeId && (force || template.primaryColor)) {
            this._state.primaryColor.set(template.primaryColor || '#0f172a');
        }
        if (force || template.identityColor) this._state.identityColor.set(template.identityColor || '#000000');
        if (!parsedTheme.themeId && (force || template.pageBackgroundColor)) {
            this._state.pageBackgroundColor.set(template.pageBackgroundColor || '#ffffff');
        }
        if (force || template.logo) this._state.logoDataUrl.set(template.logo || null);
        const headerLogos = this._headerLogosFromTemplate(template);
        this._state.headerLogos.set(headerLogos);
        this._state.sheetImages.set(cloneReportValue(Array.isArray(template.sheetImages) ? template.sheetImages : []));
        const baseFonts = sanitizeCustomFonts(template.customFonts);
        this._state.customFonts.set(
            parsedTheme.themeId ? mergeThemeFonts(baseFonts, parsedTheme.tokens) : baseFonts
        );
        if (force || template.layoutLayerFlags) {
            this.layoutLayerFlags.set(cloneReportValue(template.layoutLayerFlags ?? {}));
        }
        if (force || template.layoutOverlayZ) {
            this.layoutOverlayZ.set({ ...(template.layoutOverlayZ ?? {}) });
        }
        if (force || template.legend) this._state.legend.set(template.legend || '');
        if (force || template.legendPosition) {
            this._state.legendPosition.set(template.legendPosition ?? 'left');
        }
        if (force || template.termsAndConditions) {
            this._state.termsAndConditions.set(template.termsAndConditions || '');
        }
        if (force || template.termsPosition) {
            this._state.termsPosition.set(template.termsPosition ?? 'left');
        }
        if (force || typeof template.showPageNumbers === 'boolean') {
            this._state.showPageNumbers.set(template.showPageNumbers ?? true);
        }
        if (force || template.pageNumberPosition) {
            this._state.pageNumberPosition.set(template.pageNumberPosition ?? 'bottom-center');
        }
        if (force || typeof template.pageNumberDivider === 'boolean') {
            this._state.pageNumberDivider.set(template.pageNumberDivider === true);
        }
        if (force || template.pageSize) {
            this._state.pageSize.set(template.pageSize ?? 'A4');
        }
        if (force || template.orientation) {
            this._state.orientation.set(template.orientation ?? 'portrait');
        }
        if (force || template.pdfEngine) {
            this._state.pdfEngine.set(template.pdfEngine ?? 'puppeteer');
        }
        if (force || template.security) {
            this._state.securityEnabled.set(Boolean(template.security?.enabled));
            this._state.securityPassword.set(template.security?.enabled ? '******' : '');
        }
        if (force && !template.security) {
            this._state.securityEnabled.set(false);
            this._state.securityPassword.set('');
        }
        if (force || template.signature) {
            this._state.signatureEnabled.set(Boolean(template.signature?.enabled && template.signature?.image));
            this._state.signatureImage.set(template.signature?.image || null);
            this._state.signatureX.set(template.signature?.x ?? 48);
            this._state.signatureY.set(template.signature?.y ?? 720);
            this._state.signatureWidth.set(template.signature?.width ?? 160);
            this._state.signatureHeight.set(template.signature?.height ?? 64);
            this._state.signaturePage.set(template.signature?.page ?? 0);
            this._signatureAnchored = true;
        }
        if (force && !template.signature) {
            this._state.signatureEnabled.set(false);
            this._state.signatureImage.set(null);
            this._state.signatureX.set(48);
            this._state.signatureY.set(720);
            this._state.signatureWidth.set(160);
            this._state.signatureHeight.set(64);
            this._state.signaturePage.set(0);
        }
        if (force || template.watermark) {
            this._state.watermarkEnabled.set(Boolean(template.watermark?.enabled));
            this._state.watermarkType.set(template.watermark?.type === 'logo' ? 'logo' : 'text');
            const headerSrcs = new Set(headerLogos.map((logo) => logo.src));
            const dedicated = template.watermark?.logo?.trim() || '';
            const workspaceLogo = template.logo && !headerSrcs.has(template.logo) ? template.logo : '';
            this._state.watermarkLogo.set(
                dedicated || (template.watermark?.type === 'logo' ? workspaceLogo : '') || null
            );
            this._state.watermarkText.set(template.watermark?.text || '');
            this._state.watermarkOpacity.set(template.watermark?.opacity ?? 0.08);
            this._state.watermarkPattern.set(
                template.watermark?.pattern === 'repeated' ? 'repeated' : 'single'
            );
            this._state.watermarkX.set(typeof template.watermark?.x === 'number' ? template.watermark.x : 250);
            this._state.watermarkY.set(typeof template.watermark?.y === 'number' ? template.watermark.y : 420);
            this._state.watermarkWidth.set(
                typeof template.watermark?.width === 'number' ? template.watermark.width : 280
            );
            this._state.watermarkHeight.set(
                typeof template.watermark?.height === 'number' ? template.watermark.height : 160
            );
            this._state.watermarkRotation.set(
                typeof template.watermark?.rotation === 'number' ? template.watermark.rotation : -15
            );
        }
        if (force && !template.watermark) {
            this._state.watermarkEnabled.set(false);
            this._state.watermarkLogo.set(null);
            this._state.watermarkType.set('text');
            this._state.watermarkText.set('');
            this._state.watermarkOpacity.set(0.08);
            this._state.watermarkPattern.set('single');
            this._state.watermarkX.set(250);
            this._state.watermarkY.set(420);
            this._state.watermarkWidth.set(280);
            this._state.watermarkHeight.set(160);
            this._state.watermarkRotation.set(-15);
        }
        if (force || template.logoSettings) {
            this._state.logoX.set(typeof template.logoSettings?.x === 'number' ? template.logoSettings.x : 32);
            this._state.logoY.set(typeof template.logoSettings?.y === 'number' ? template.logoSettings.y : 32);
            this._state.logoWidth.set(
                typeof template.logoSettings?.width === 'number' ? template.logoSettings.width : 160
            );
            this._state.logoHeight.set(
                typeof template.logoSettings?.height === 'number' ? template.logoSettings.height : 60
            );
            this._state.logoRotation.set(
                typeof template.logoSettings?.rotation === 'number' ? template.logoSettings.rotation : 0
            );
        }
    }

    private ensureIncludeItems(): void {
        const cards = this.layoutSourceCards();
        const current = this.includeItems();
        const same =
            current.length === cards.length &&
            current.every((item, index) => item.sequence === cards[index]?.sequence);
        if (same) return;
        const previous = new Map(current.map((item) => [item.sequence, item.included]));
        this._state.includeItems.set(
            cards.map((card) => ({
                sequence: card.sequence,
                label: card.label,
                featureCode: card.code,
                included: previous.get(card.sequence) ?? true,
            }))
        );
    }

    private _hasRequiredInputs(): boolean {
        return this.inputFields()
            .filter((field) => field.required)
            .every((field) => (this.inputValues()[field.key] ?? '').trim().length > 0);
    }

    private async runConsult(): Promise<void> {
        if (this.designSource() === 'simulated') {
            this.isWorking.set(false);
            this._dropTrailFrom('layout');
            this.step.set('layout');
            return;
        }
        this.isWorking.set(false);
        this.consultGate.set('idle');
        this._consultStop = false;
        this._consultRunBatchId = null;
        this.consultActiveSequence.set(null);
        this.consultLive.set({});
        this._state.consultError.set(null);
    }

    /** Start the lookups after the cost screen. */
    async confirmAndRunConsult(): Promise<void> {
        if (this.consultGate() !== 'idle' || this.isWorking() || this.step() !== 'consult') return;

        if (this.mode() !== 'batch') {
            this.isWorking.set(true);
            const short = await this._account.checkRequestsLeft(this.consultCost().items.length);
            this.isWorking.set(false);
            if (short || !this._alive || this.step() !== 'consult') return;
        }

        this.consultGate.set('running');
        this.isWorking.set(true);

        try {
            await this._persistEndpointFlowToSmartBatch();
            if (!this._alive || this._consultStop) return;
            const resolved = await this._pipeline.resolve(
                this.entities(),
                this.countryIsos()[0] ?? 'co',
                pipelineName(this.entities()),
                this.selectedFeatures(),
                this.executor() === 'browser' ? 'browser' : 'queue',
                this._state.flowGraph(),
                this._state.configId()
            );
            if (!this._alive || this._consultStop) return;

            this._applyStepSequenceTransition(this._state.configuration()?.steps, resolved.configuration?.steps);
            this._state.configId.set(resolved.configId);
            this._state.configuration.set(resolved.configuration);
            if (resolved.template) {
                this._state.clonedTemplate.set(resolved.template);
                this._state.selectedTemplate.set(resolved.template);
                this.hydrateCustomize(resolved.template);
            }

            if (this.mode() === 'batch') {
                if (this._consultStop) return;
                this.isWorking.set(false);
                if (
                    this.intent() === 'report' ||
                    this.intent() === 'template' ||
                    this.wantsReport()
                ) {
                    this._refreshTemplates();
                    this.step.set('template');
                    return;
                }
                void this._router.navigate(['/smart-batch', resolved.configId, 'batch', 'new'], {
                    queryParams: { from: 'guide' },
                });
                return;
            }

            const row = this._state.buildRow();
            if (!Object.keys(row).length) throw new Error('empty row');

            const created = await firstValueFrom(
                this._batch.createSmartBatch({
                    batchConfiguration: resolved.configId,
                    name:
                        this._order?.runName ||
                        `${pipelineName(this.entities())} — ${new Date().toISOString().slice(0, 16)}`,
                    rows: [row],
                    ...(this.idCheckFields() && this.idCheck() ? { idCheckId: this.idCheck()!.id } : {}),
                })
            );
            const batchId = created.data._id;
            if (!batchId) throw new Error('missing batch');
            this._consultRunBatchId = batchId;
            this._state.batchId.set(batchId);
            this._state.batch.set(created.data);

            if (!this._alive || this._consultStop || this.step() !== 'consult') {
                this._consultRunBatchId = null;
                void this._cancelConsultBatch(batchId);
                return;
            }
            const started = await firstValueFrom(this._batch.startSmartBatch(batchId));
            this._state.batch.set(started.data);
            if (!this._alive || this._consultStop || this.step() !== 'consult') {
                this._consultRunBatchId = null;
                void this._cancelConsultBatch(batchId);
                return;
            }
            this.maybeStartBrowserRunner(started.data, resolved.configuration);
            this._startPoll(batchId);
        } catch (error) {
            if (this._consultStop || this.step() !== 'consult') return;
            this.isWorking.set(false);
            const missingEndpoints = endpointsNotInAccountCodes(error);
            this._state.consultError.set(
                missingEndpoints
                    ? this._transloco.translate('visitaGuide.endpointsNotInAccount', { codes: missingEndpoints })
                    : this._transloco.translate('visitaGuide.consultFailed')
            );
            await this.goBack();
        }
    }

    consultCostLabel(credits: number | null): string {
        if (credits == null || !Number.isFinite(credits)) {
            return this._transloco.translate('visitaGuide.consultCostUnknown');
        }
        const cost = credits.toLocaleString(undefined, { maximumFractionDigits: 4 });
        return this._transloco.translate('visitaGuide.endpointInfoCredits', { cost });
    }

    private _featureWithPrice(feature: AppFeature): AppFeature {
        const live = this.availableFeatures().find((item) => item._id === feature._id);
        if (!live) return feature;
        const current = this._featureCredits(feature);
        const listed = this._featureCredits(live);
        return current == null && listed != null ? live : feature;
    }

    private _featureCredits(feature: AppFeature | null | undefined): number | null {
        if (!feature) return null;
        const priced = feature as AppFeature & { price?: number; smartCheckPrice?: number };
        const price = Number(priced.price ?? priced.smartCheckPrice);
        return Number.isFinite(price) ? price : null;
    }

    async stopConsult(): Promise<void> {
        await this._abandonConsult();
    }

    /** Leave the consult without touching a batch from an earlier run. */
    private async _abandonConsult(): Promise<void> {
        const batchId = this._consultRunBatchId;
        this._consultStop = true;
        this._consultRunBatchId = null;
        this._browserRunner.stop();
        this._stopPoll();
        this.consultActiveSequence.set(null);
        this.isWorking.set(false);
        if (this.consultGate() === 'running') this.consultGate.set('stopped');
        if (!batchId) return;
        const cancelled = await this._cancelConsultBatch(batchId);
        if (cancelled && this._state.batchId() === batchId) this._state.batch.set(cancelled);
    }

    private async _cancelConsultBatch(batchId: string): Promise<SmartBatch | null> {
        try {
            const res = await firstValueFrom(this._batch.cancelSmartBatch(batchId));
            return res.data;
        } catch {
            return null;
        }
    }

    private maybeStartBrowserRunner(batch: SmartBatch, config: BatchConfiguration): void {
        const executor = batch.executor ?? config.executor;
        if (executor !== 'browser') return;
        void this._browserRunner.runBatch(
            batch,
            prepareStepsForRun(config.steps ?? [], config),
            (next) => this._state.batch.set(next),
            () => this._state.consultError.set(this._transloco.translate('visitaGuide.consultFailed')),
            {
                onStepStart: ({ step }) => this.consultActiveSequence.set(step.sequence),
                onStepComplete: ({ step, ok, message }) => {
                    this.consultLive.update((current) => ({
                        ...current,
                        [step.sequence]: { ok, error: ok ? null : message ?? null },
                    }));
                    this.consultActiveSequence.set(null);
                },
            }
        );
    }

    private _startPoll(batchId: string): void {
        this._stopPoll();
        const tick = () => {
            this._batch.getSmartBatch(batchId).subscribe({
                next: (res) => {
                    if (this.step() !== 'consult') {
                        this._stopPoll();
                        return;
                    }
                    this._state.batch.set(res.data);
                    const status = res.data.status;
                    if (status === 'cancelled' || this._consultStop) {
                        this._stopPoll();
                        this.isWorking.set(false);
                        this.consultActiveSequence.set(null);
                        this.consultGate.set('stopped');
                        return;
                    }
                    if (status === 'completed' || status === 'failed') {
                        this._consultRunBatchId = null;
                        this._stopPoll();
                        this.ensureIncludeItems();
                        if (this._order) {
                            void this._finishOrder(this._order, res.data);
                            return;
                        }
                        this.isWorking.set(false);
                        if (this.consultThenReturnToLayout()) {
                            this._returnToLayoutAfterConsult();
                            return;
                        }
                        this.step.set('results');
                    }
                },
            });
        };
        tick();
        this._pollSub = interval(POLL_MS)
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe(() => tick());
    }

    private _stopPoll(): void {
        this._pollSub?.unsubscribe();
        this._pollSub = null;
    }

    private _resumeFromUrl(): void {
        const pendingPreview = this._previewBridge.consumePendingPreviewData();

        if (pendingPreview) this.externalPreview.set(pendingPreview);

        const pathStepRaw = this._route.snapshot.paramMap.get('step');
        if (pathStepRaw && !isGuideStep(pathStepRaw)) {
            this._state.step.set('intent');
            this._guideUrlReady = true;
            void this._router.navigate(['/smart-batch'], { replaceUrl: true });
            return;
        }

        const parsed = parseGuideUrl(this._route.snapshot.queryParamMap);
        // The path is the screen. A bare `/smart-batch` is always the start, even if a previous
        // visit left another step in memory. Old `?step=` links still open that screen.
        const step = (pathStepRaw && isGuideStep(pathStepRaw) ? pathStepRaw : null) ?? parsed.step;
        this._pendingFeatureIds = parsed.features;

        if (
            this._route.snapshot.queryParamMap.get('design') === 'simulated' &&
            !(parsed.templateId && parsed.templateChoice !== 'scratch')
        ) {
            this.startBlankTemplate({ restore: true });
            this._guideUrlReady = true;
            return;
        }

        if (
            parsed.templateChoice !== 'scratch' &&
            parsed.templateId &&
            (step === 'layout' || step === 'generate')
        ) {
            this._state.step.set(step);
            this._guideUrlReady = true;
            this._openSavedTemplateInLayout(parsed.templateId, parsed.configId, step);
            return;
        }

        if (parsed.intent && !this._state.intent()) {
            this._state.intent.set(parsed.intent);
            this._state.wantsReport.set(parsed.intent === 'report' || parsed.intent === 'template');
        }
        if (parsed.countries.length) this._state.countryIsos.set(parsed.countries);
        if (parsed.entities.length) this._state.entities.set(parsed.entities);
        if (parsed.mode) this._state.mode.set(parsed.mode);
        if (parsed.fromLayout) {
            this.editingEndpointsFromLayout.set(true);
            this._state.addingConsult.set(true);
        }
        this._state.applyDeductions();
        if ((parsed.fromLayout || step === 'endpoints') && step !== 'country' && step !== 'entity') {
            this._ensureEndpointCatalogContext();
        }

        if (parsed.configId) {
            this._state.configId.set(parsed.configId);
            this._batch.getConfiguration(parsed.configId).subscribe({
                next: (res) => this._hydrateFromConfiguration(res.data),
            });
        }
        if (parsed.batchId) {
            this._state.batchId.set(parsed.batchId);
            this._batch.getSmartBatch(parsed.batchId).subscribe({
                next: (res) => {
                    this._state.batch.set(res.data);
                    if (this.templateChoice() === 'scratch') {
                        this.ensureIncludeItems();
                        this.seedDefaultLayout();
                        if (!draftIsScratch(readScratchDraft()) && !this._layoutSavedFingerprint) {
                            this._markLayoutClean();
                        }
                    }
                },
            });
        }

        if (parsed.templateChoice === 'scratch' && (step === 'layout' || step === 'generate')) {
            if (parsed.configId) this._state.editingSavedLayout.set(true);
            this._state.intent.set('template');
            this._state.wantsReport.set(true);
            this._resumeScratchTemplate();
        }

        if (step !== 'layout' && step !== 'generate') {
            this._state.editingSavedLayout.set(false);
        }

        if (!step || step === 'intent') {
            this._state.step.set('intent');
        } else if (
            step === 'layout' ||
            step === 'generate' ||
            (parsed.fromLayout && step === 'endpoints') ||
            this.visibleSteps().includes(step)
        ) {
            if (step === 'layout' && parsed.templateChoice !== 'scratch') this.enterLayout();
            if (step === 'include') this.ensureIncludeItems();
            if (step === 'template') this._refreshTemplates();
            this._state.step.set(step);
            if (step === 'layout' || step === 'generate') {
                this._restoreLayoutDraftIfAny();
                if (step === 'generate') this.reportStudioStep.set('preview');
            }
        } else {
            this._state.step.set('intent');
        }

        this._applyPendingFeatureIds();
        this._guideUrlReady = true;
        this._continueFromStart();
    }

    private _resumeScratchTemplate(): void {
        if (this._state.configId()) this._state.editingSavedLayout.set(true);
        this._state.templateChoice.set('scratch');
        this._state.selectedTemplate.set(null);
        const draft = readScratchDraft();
        if (draftIsScratch(draft)) {
            this._applyLayoutSnapshot(JSON.stringify(draft));
        } else {
            this._resetLayoutBranding();
            this.layoutSections.set([]);
            this.seedDefaultLayout();
        }
        this.selectedLayoutSectionId.set(this.layoutSections()[0]?.id ?? null);
        this._preferCompactFormatBar();
        this.enterLayout();
        if (!draftIsScratch(draft)) this._markLayoutClean();
    }

    private _applyPendingFeatureIds(): void {
        const ids = new Set(this._pendingFeatureIds);
        if (!ids.size || !this.availableFeatures().length) return;
        const catalog = this.availableFeatures();
        const selected = catalog.filter((feature) => ids.has(feature._id));
        if (selected.length) this._state.selectedFeatures.set(selected);
        this._restoreConsultationFlow(selected.length ? selected : catalog);
        this._pendingFeatureIds = [];
    }

    private _hydrateFromConfiguration(config: BatchConfiguration): void {
        const id = config._id ?? config.id ?? null;
        if (id) this._state.configId.set(id);
        this._state.configuration.set(config);
        if (config.executor === 'browser' || config.executor === 'queue') {
            this._state.executor.set(config.executor);
        }
        const draft = readFlowDraft();
        const savedFlow =
            parseFlowGraph(config.visitaFlow) ??
            readStoredFlow(id) ??
            (draft?.configId === id ? draft.graph : null);
        if (savedFlow) this._pendingVisitaFlow = savedFlow;
        const populated = featuresFromConfiguration(config);
        const ids = featureIdsFromConfiguration(config);
        if (populated.length) {
            this._state.selectedFeatures.set(populated);
            this._restoreConsultationFlow(populated);
            return;
        }
        if (ids.length) {
            this._pendingFeatureIds = ids;
            this._applyPendingFeatureIds();
        }
        this._applySavedFlowExecutor();
    }

    private _restoreConsultationFlow(features: AppFeature[]): void {
        if (this._consultFlowSnapshot) return;
        const catalog = this.availableFeatures().length ? this.availableFeatures() : features;
        if (this._pendingVisitaFlow) {
            this._state.flowGraph.set(hydrateFlowGraph(this._pendingVisitaFlow, catalog));
            this._pendingVisitaFlow = null;
            const ordered = flattenFlowGraph(this._state.flowGraph());
            if (ordered.length) this._state.selectedFeatures.set(ordered);
        } else {
            const draft = readFlowDraft();
            const draftIds = draft ? usedFeatureIds(draft.graph) : [];
            const ids = new Set(features.map((feature) => feature._id).filter(Boolean));
            const draftMatches = draftIds.length === ids.size && draftIds.every((id) => ids.has(id));
            if (draft && draftMatches) {
                const graph = hydrateFlowGraph(draft.graph, catalog);
                this._state.flowGraph.set(graph);
                this._state.selectedFeatures.set(flattenFlowGraph(graph));
                if (draft.inputValues && Object.keys(draft.inputValues).length) {
                    this._state.inputValues.set(draft.inputValues);
                }
                if (draft.executor) this._state.executor.set(draft.executor);
            } else if (!endpointNodes(this._state.flowGraph()).length && features.length) {
                this._state.flowGraph.set(graphFromLinearChain(features));
            }
        }
        if (this.editingEndpointsFromLayout() && !this._consultFlowSnapshot) this._takeConsultSnapshot();
        this._applySavedFlowExecutor();
    }

    /** The Async/Sync choice travels with the flow, including after a reload. */
    private _applySavedFlowExecutor(): void {
        const draft = readFlowDraft();
        if (!draft?.executor) return;
        const configId = this._state.configId();
        if (configId) {
            if (draft.configId !== configId) return;
        } else if (draft.configId) {
            return;
        }
        this._state.executor.set(draft.executor);
    }

    private _writeGuideUrl(state: ReturnType<typeof parseGuideUrl>): void {
        if (!this._guideUrlReady) return;
        const path = this._router.url.split('?')[0].replace(/\/$/, '');
        const onGuide =
            path === '/smart-batch' ||
            path.startsWith('/smart-batch/guide/') ||
            path === '/smart-reports' ||
            path === '/smart-reports/builder' ||
            path.startsWith('/smart-reports/builder/');
        if (!onGuide) return;

        const target = guideStepPath(state.step, this._router.url);
        // The step is the path. Query params only keep choices this screen has already reached.
        const query = serializeGuideUrl(state);
        query.step = null;
        query.design = this.designSource() === 'simulated' ? 'simulated' : null;
        if (this._guideUrlMatches(target, query)) return;

        void this._router.navigate([target], { queryParams: query, replaceUrl: true });
    }

    /** True when the address bar already shows this guide screen, so we don't navigate in a loop. */
    private _guideUrlMatches(target: string, query: Record<string, string | null>): boolean {
        const path = this._router.url.split('?')[0].replace(/\/$/, '');
        if (path !== target) return false;

        const current = this._route.snapshot.queryParamMap;
        const keys = new Set([...current.keys, ...Object.keys(query)]);
        for (const key of keys) {
            if ((query[key] || null) !== (current.get(key) || null)) return false;
        }
        return true;
    }

    private _openSavedTemplateInLayout(
        templateId: string,
        configId: string | null,
        step: 'layout' | 'generate' | 'intent' | string = 'layout'
    ): void {
        this._reports.getTemplate(templateId).subscribe({
            next: (template) => {
                this._state.editingSavedLayout.set(true);
                this._state.intent.set('template');
                this._state.wantsReport.set(true);
                this._state.mode.set('single');
                this._state.templateChoice.set('mine');
                this._state.selectedTemplate.set(template);
                this._state.clonedTemplate.set(template);
                const entity = template.category;
                if (entity === 'citizen' || entity === 'company' || entity === 'vehicle') {
                    this._state.entities.set([entity]);
                } else if (!this.entities().length) {
                    this._state.entities.set(['citizen']);
                }
                this._state.applyDeductions();
                this.ensureFeaturesLoaded();

                const linkedConfig =
                    configId ||
                    (typeof template.batchConfiguration === 'string'
                        ? template.batchConfiguration
                        : template.batchConfiguration?._id ?? null);
                if (template.endpointDesign?.source === 'simulated') {
                    this._restoreSimulatedDesign(template.endpointDesign);
                } else if (linkedConfig) {
                    this._state.configId.set(linkedConfig);
                    this._batch.getConfiguration(linkedConfig).subscribe({
                        next: (res) => this._hydrateFromConfiguration(res.data),
                    });
                }

                this.hydrateCustomize(template, true);
                const themeId = normalizeReportThemeId(template.reportTheme);
                const rawSections = cloneReportValue(template.sections ?? []).map((section, index) => ({
                    ...section,
                    order: index,
                }));
                const hydratedSections = themeId
                    ? rawSections.length
                        ? withStarterFrames(
                              rawSections.filter((s) => (s.type as string) !== 'sourceCards'),
                              themeId
                          )
                        : starterSections(themeId)
                    : rawSections;
                this.layoutSections.set(hydratedSections);
                this.selectedLayoutSectionId.set(this.layoutSections()[0]?.id ?? null);
                this._preferCompactFormatBar();
                this.enterLayout();
                this._markLayoutClean();
                this._state.step.set(step === 'generate' ? 'generate' : 'layout');
                if (step === 'generate') this.reportStudioStep.set('preview');
            },
        });
    }

    private _bridgePreviewData(): void {
        const row = this.batch()?.rows?.[0];
        if (!row) return;
        const data = buildRowDataForResolution(row, {
            steps: this.configuration()?.steps,
            errors: row.errors,
        });
        this._previewBridge.setPendingPreviewData({
            inputData: data.inputData,
            results: data.results,
            errors: row.errors,
            report: data.report,
        });
    }

    private fileBaseName(): string {
        return (this.reportTitle() || pipelineName(this.entities()) || 'visita-report')
            .replace(/[^\w\-]+/g, '-')
            .slice(0, 60);
    }

    private downloadDataUrl(url: string, filename: string): void {
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = filename;
        anchor.click();
    }
}
