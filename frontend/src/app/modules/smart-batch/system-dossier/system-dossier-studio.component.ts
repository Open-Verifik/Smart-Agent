import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    OnInit,
    computed,
    effect,
    inject,
    input,
    output,
    signal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterModule } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { sanitizePreviewHtmlDocument } from 'app/core/security/preview-html-sanitize.util';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { UserService } from 'app/core/user/user.service';
import { Subject, catchError, debounceTime, of, switchMap } from 'rxjs';
import {
    DEFAULT_SYSTEM_REPORT_DESIGN,
    ReportRenderMode,
    SampleReportData,
    SmartReportService,
    SmartReportTemplate,
    SYSTEM_REPORT_DESIGNS,
    SystemReportBranding,
    SystemReportDesign,
    WhiteLabelEntitlement,
    defaultSystemBranding,
} from '../smart-report.service';
import { ReportDesignPickerComponent } from './report-design-picker.component';

const MAX_LOGO_BYTES = 400 * 1024;
const ALLOWED_LOGO_TYPES = new Set(['image/png', 'image/jpeg', 'image/jpg', 'image/webp']);
const SAFE_HEX_RE = /^#[0-9a-fA-F]{6}$/;

/**
 * Isolated Option A (`system_dossier`) designer matching `reports.verifik.co`.
 * Intentionally decoupled from the drag-and-drop builder canvas so neither flow
 * affects the other.
 */
@Component({
    selector: 'system-dossier-studio',
    standalone: true,
    imports: [CommonModule, FormsModule, MatIconModule, MatProgressSpinnerModule, RouterModule, TranslocoModule, ReportDesignPickerComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './system-dossier-studio.component.html',
})
export class SystemDossierStudioComponent implements OnInit {
    private readonly _reports = inject(SmartReportService);
    private readonly _userService = inject(UserService);
    private readonly _transloco = inject(TranslocoService);
    private readonly _sanitizer = inject(DomSanitizer);
    private readonly _destroyRef = inject(DestroyRef);

    readonly template = input.required<Partial<SmartReportTemplate>>();
    readonly sampleData = input<SampleReportData>({});
    readonly branding = input<SystemReportBranding>(defaultSystemBranding());
    readonly language = input<'es' | 'en'>('es');
    readonly isSimulated = input<boolean>(false);
    readonly saving = input<boolean>(false);
    readonly downloadingSample = input<boolean>(false);
    readonly estimatedLookupCostUsd = input<number>(0);

    readonly brandingChange = output<SystemReportBranding>();
    readonly languageChange = output<'es' | 'en'>();
    readonly modeSwitch = output<ReportRenderMode>();
    readonly saveRequested = output<void>();
    readonly downloadSampleRequested = output<void>();
    readonly continueRequested = output<void>();

    private readonly _sessionUser = toSignal(this._userService.user$, { initialValue: null });
    private readonly _previewTrigger$ = new Subject<void>();

    readonly previewHtml = signal<string>('');
    readonly trustedPreviewHtml = computed<SafeHtml | null>(() => {
        const raw = this.previewHtml();
        if (!raw) return null;
        // Sandboxed iframe srcdoc. DOM sanitizer strips scripts, event handlers, and unsafe URLs.
        const safe = sanitizePreviewHtmlDocument(raw);
        return this._sanitizer.bypassSecurityTrustHtml(safe);
    });
    readonly previewLoading = signal<boolean>(false);
    readonly previewError = signal<string | null>(null);
    readonly logoError = signal<string | null>(null);
    readonly designs = signal<SystemReportDesign[]>([]);
    readonly design = computed<SystemReportDesign>(() => this.branding().design ?? DEFAULT_SYSTEM_REPORT_DESIGN);
    /** The shared designs decide by themselves whether to show the score, so the switch is only for the older look. */
    readonly showTrustScoreToggle = computed<boolean>(() => this.designs().length === 0 || this.design() === 'dossier');
    readonly entitlement = signal<WhiteLabelEntitlement>({
        included: false,
        addonUsd: 1.0,
        baseAddonUsd: 1.0,
        isSandbox: false,
    });

    readonly sessionCredits = computed<number>(() => {
        const raw = Number(this._sessionUser()?.credits);
        return Number.isFinite(raw) ? Math.round(raw * 100) / 100 : 0;
    });

    /** Same rule the server prints and charges with: the client asked for their brand and gave one. */
    readonly requestsWhiteLabel = computed<boolean>(() => {
        const b = this.branding();
        return b.hideVerifikBranding && Boolean(b.logoUrl.trim() || b.businessName.trim());
    });

    readonly whiteLabelAddonCostUsd = computed<number>(() => {
        const ent = this.entitlement();
        if (ent.included || ent.isSandbox || this.isSimulated()) return 0;
        return this.requestsWhiteLabel() ? Number(ent.addonUsd ?? 1.0) : 0;
    });

    readonly requiredLiveCreditsUsd = computed<number>(() => {
        const lookup = Math.max(0, Number(this.estimatedLookupCostUsd()) || 0);
        return Math.round((lookup + this.whiteLabelAddonCostUsd()) * 100) / 100;
    });

    readonly hasInsufficientCredits = computed<boolean>(() => {
        if (this.isSimulated() || this.entitlement().isSandbox) return false;
        const needed = this.whiteLabelAddonCostUsd();
        if (needed <= 0) return false;
        return this.sessionCredits() < this.requiredLiveCreditsUsd();
    });

    readonly showWhiteLabelPriceTag = computed<boolean>(() => !this.entitlement().included && !this.entitlement().isSandbox);

    constructor() {
        this._previewTrigger$
            .pipe(
                debounceTime(260),
                switchMap(() => {
                    this.previewLoading.set(true);
                    this.previewError.set(null);
                    const draftTemplate: Partial<SmartReportTemplate> = {
                        ...this.template(),
                        renderMode: 'system_dossier',
                        systemBranding: this.branding(),
                    };
                    return this._reports
                        .previewHtmlWithMeta(draftTemplate, this.sampleData(), {
                            preview: true,
                            language: this.language(),
                        })
                        .pipe(
                            catchError(() => {
                                this.previewError.set(this.t('systemDossier.previewError'));
                                return of(null);
                            })
                        );
                }),
                takeUntilDestroyed(this._destroyRef)
            )
            .subscribe((result) => {
                this.previewLoading.set(false);
                if (!result) return;
                this.previewHtml.set(result.html || '');
                this.designs.set(SYSTEM_REPORT_DESIGNS.filter((design) => result.designs?.includes(design)));
                if (result.whiteLabel) {
                    this.entitlement.set(result.whiteLabel);
                }
            });

        effect(() => {
            // Track reactive inputs and refresh the live sandboxed dossier preview.
            this.branding();
            this.language();
            this.sampleData();
            this.template();
            this._previewTrigger$.next();
        });
    }

    ngOnInit(): void {
        this._reports
            .getBrandingEntitlement()
            .pipe(
                catchError(() => of(null)),
                takeUntilDestroyed(this._destroyRef)
            )
            .subscribe((ent) => {
                if (ent) this.entitlement.set(ent);
            });
        this._previewTrigger$.next();
    }

    t(key: string, params?: Record<string, unknown>): string {
        return this._transloco.translate(key, params);
    }

    patchBranding(patch: Partial<SystemReportBranding>): void {
        const next: SystemReportBranding = {
            ...this.branding(),
            ...patch,
        };
        if (patch.brandColor !== undefined) {
            const candidate = String(patch.brandColor || '').trim();
            next.brandColor = SAFE_HEX_RE.test(candidate) ? candidate : this.branding().brandColor || '#0c0a08';
        }
        this.brandingChange.emit(next);
    }

    onBrandColorInput(value: string): void {
        const trimmed = String(value || '').trim();
        if (SAFE_HEX_RE.test(trimmed)) {
            this.patchBranding({ brandColor: trimmed });
        }
    }

    onLogoSelected(event: Event): void {
        const inputEl = event.target as HTMLInputElement | null;
        const file = inputEl?.files?.[0];
        if (!file) return;
        this.logoError.set(null);

        if (!ALLOWED_LOGO_TYPES.has(file.type)) {
            this.logoError.set(this.t('systemDossier.logoInvalidType'));
            if (inputEl) inputEl.value = '';
            return;
        }
        if (file.size > MAX_LOGO_BYTES) {
            this.logoError.set(this.t('systemDossier.logoTooLarge'));
            if (inputEl) inputEl.value = '';
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = typeof reader.result === 'string' ? reader.result : '';
            if (dataUrl) {
                this.patchBranding({ logoUrl: dataUrl, hideVerifikBranding: true });
            }
        };
        reader.readAsDataURL(file);
        if (inputEl) inputEl.value = '';
    }

    removeLogo(): void {
        this.logoError.set(null);
        this.patchBranding({ logoUrl: '' });
    }

    onContinueClick(): void {
        if (this.hasInsufficientCredits()) return;
        this.continueRequested.emit();
    }
}
