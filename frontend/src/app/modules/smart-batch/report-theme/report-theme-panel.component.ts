import { CommonModule } from '@angular/common';
import { Component, computed, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { ColorHexFieldComponent } from '../color-hex-field.component';
import {
    FALLBACK_SCORE_PROFILES,
    resolveScoreProfileId,
    type ScoreProfileOption,
} from './report-score-api.adapter';
import {
    REPORT_THEME_IDS,
    THEME_BLOCK_KINDS,
    THEME_FONT_OPTIONS,
    normalizeReportThemeLocale,
    themeBlockToggleSupport,
    type ReportDensity,
    type ReportThemeId,
    type ReportThemeLocale,
    type ReportThemeTokens,
    type ScoreSettings,
    type ThemeBlockConfig,
    type ThemeBlockKind,
} from './report-theme.model';

const MAX_LOGO_BYTES = 400_000;
const ALLOWED_LOGO_MIME_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);

@Component({
    selector: 'report-theme-panel',
    standalone: true,
    imports: [CommonModule, FormsModule, TranslocoModule, ColorHexFieldComponent],
    templateUrl: './report-theme-panel.component.html',
    styleUrls: ['./report-theme-panel.component.scss'],
})
export class ReportThemePanelComponent {
    private _transloco = inject(TranslocoService);

    readonly panelExpanded = signal(true);

    togglePanel(): void {
        this.panelExpanded.update((open) => !open);
    }

    readonly selectedFormatClass =
        'border-zinc-950 bg-zinc-950 text-white shadow-sm dark:border-white dark:bg-white dark:text-zinc-950';
    readonly idleFormatClass =
        'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800';
    readonly themes = REPORT_THEME_IDS;
    readonly fonts = THEME_FONT_OPTIONS;
    readonly blocks = THEME_BLOCK_KINDS;
    readonly densities: ReportDensity[] = ['compact', 'balanced', 'full'];
    readonly localeOptions: ReadonlyArray<{ value: ReportThemeLocale; labelKey: string }> = [
        { value: 'en', labelKey: 'reportTheme.languageEn' },
        { value: 'es', labelKey: 'reportTheme.languageEs' },
        { value: 'pt', labelKey: 'reportTheme.languagePt' },
    ];

    themeId = input.required<ReportThemeId>();
    tokens = input.required<ReportThemeTokens>();
    score = input.required<ScoreSettings>();
    blockConfig = input<ThemeBlockConfig | null>(null);
    blockKind = input<ThemeBlockKind | null>(null);
    canUngroup = input(false);
    popoverMode = input(false);
    hasActiveTheme = input(true);
    /** API profiles, or the adapter fallback (`cabify_driver`) when that route is down. */
    profiles = input<ScoreProfileOption[]>(FALLBACK_SCORE_PROFILES);

    readonly showBody = computed(() => this.popoverMode() || this.panelExpanded());

    readonly profileChoices = computed(() => {
        const list = this.profiles();
        return list.length ? list : FALLBACK_SCORE_PROFILES;
    });

    readonly profileId = computed(() => resolveScoreProfileId(this.score().profile, this.profileChoices()));

    readonly selectedProfileLabel = computed(() => {
        const selectedProfileId = this.profileId();
        const match = this.profileChoices().find((item) => item.id === selectedProfileId);
        return match ? this.profileLabel(match) : selectedProfileId;
    });

    readonly activeLocale = computed<ReportThemeLocale>(() => normalizeReportThemeLocale(this.tokens().locale));

    readonly visibilitySummaryCount = computed(() => {
        const current = this.tokens();
        return [
            current.showVerifiedBadge !== false,
            current.showWeights !== false,
            current.showDeductions !== false,
            current.showFields !== false,
            current.showHowItWorks !== false,
        ].filter(Boolean).length;
    });

    readonly blockToggleSupport = computed(() => themeBlockToggleSupport(this.blockKind()));
    readonly showBlockWeights = computed(() => this.blockToggleSupport().showWeights);
    readonly showBlockFields = computed(() => this.blockToggleSupport().showFields);
    readonly showBlockDeductions = computed(() => this.blockToggleSupport().showDeductions);
    readonly hasBlockToggleOverrides = computed(
        () => this.showBlockWeights() || this.showBlockFields() || this.showBlockDeductions()
    );

    themeSelected = output<ReportThemeId>();
    starterRequested = output<ReportThemeId>();
    localeChange = output<ReportThemeLocale>();
    ungroupRequested = output<void>();
    tokensChange = output<ReportThemeTokens>();
    scoreChange = output<ScoreSettings>();
    addBlock = output<ThemeBlockKind>();
    configChange = output<ThemeBlockConfig>();
    logoRejected = output<void>();
    closeRequested = output<void>();

    patchTokens(patch: Partial<ReportThemeTokens>): void {
        this.tokensChange.emit({ ...this.tokens(), ...patch });
    }

    patchScore(patch: Partial<ScoreSettings>): void {
        const next = { ...this.score(), ...patch };
        if (next.enabled) next.profile = resolveScoreProfileId(next.profile, this.profileChoices());
        this.scoreChange.emit(next);
    }

    profileLabel(profile: ScoreProfileOption): string {
        if (profile.labelKey) return this._transloco.translate(profile.labelKey);
        return profile.label || profile.id;
    }

    patchConfig(patch: Partial<ThemeBlockConfig>): void {
        const current = this.blockConfig();
        if (!current) return;
        this.configChange.emit({ ...current, ...patch });
    }

    onLogo(event: Event): void {
        const fileInput = event.target as HTMLInputElement;
        const selectedFile = fileInput.files?.[0];
        fileInput.value = '';
        if (!selectedFile) return;
        if (selectedFile.size > MAX_LOGO_BYTES || !ALLOWED_LOGO_MIME_TYPES.has(selectedFile.type)) {
            this.logoRejected.emit();
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            const logo = typeof reader.result === 'string' ? reader.result : '';
            if (logo) this.patchTokens({ logo });
        };
        reader.readAsDataURL(selectedFile);
    }
}
