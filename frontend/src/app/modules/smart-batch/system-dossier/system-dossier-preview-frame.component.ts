import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    computed,
    effect,
    inject,
    input,
    signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { sanitizePreviewHtmlDocument } from 'app/core/security/preview-html-sanitize.util';
import { TranslocoModule } from '@jsverse/transloco';
import { Subject, catchError, debounceTime, of, switchMap } from 'rxjs';
import { SampleReportData, SmartReportService, SmartReportTemplate } from '../smart-report.service';

/**
 * Lightweight, read-only sandboxed iframe renderer for Option A (`system_dossier`)
 * templates, reused across Template Browse, Wizard Preview, and Deliver/Review.
 */
@Component({
    selector: 'system-dossier-preview-frame',
    standalone: true,
    imports: [CommonModule, MatProgressSpinnerModule, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        @if (loading()) {
            <div class="flex min-h-[46vh] flex-col items-center justify-center gap-3">
                <mat-spinner diameter="36"></mat-spinner>
                <p class="text-sm text-stone-500">{{ 'smartBatchLanding.templatePreviewLoading' | transloco }}</p>
            </div>
        } @else if (trustedHtml()) {
            <iframe
                sandbox=""
                [srcdoc]="trustedHtml()"
                [attr.title]="template().name || 'System Dossier Preview'"
                class="h-[68vh] w-full rounded-xl border border-stone-200 bg-white shadow-sm dark:border-gray-800"
                data-testid="system-dossier-preview-frame-iframe"
            ></iframe>
        } @else if (template().thumbnail?.image) {
            <div class="flex justify-center">
                <img
                    [src]="template().thumbnail!.image"
                    [alt]="template().name || 'Report preview'"
                    class="max-h-[68vh] w-auto rounded-xl border border-stone-200 bg-white shadow-sm dark:border-gray-800"
                />
            </div>
        } @else {
            <div class="flex min-h-[46vh] items-center justify-center p-6 text-sm text-red-600 dark:text-red-400">
                {{ 'systemDossier.previewError' | transloco }}
            </div>
        }
    `,
})
export class SystemDossierPreviewFrameComponent {
    private readonly _reports = inject(SmartReportService);
    private readonly _sanitizer = inject(DomSanitizer);
    private readonly _destroyRef = inject(DestroyRef);

    readonly template = input.required<Partial<SmartReportTemplate>>();
    readonly sampleData = input<SampleReportData>({});
    readonly language = input<'es' | 'en' | 'pt'>('es');

    private readonly _trigger$ = new Subject<void>();
    readonly html = signal<string>('');
    readonly loading = signal<boolean>(true);

    readonly trustedHtml = computed<SafeHtml | null>(() => {
        const raw = this.html();
        if (!raw) return null;
        const safe = sanitizePreviewHtmlDocument(raw);
        return this._sanitizer.bypassSecurityTrustHtml(safe);
    });

    constructor() {
        this._trigger$
            .pipe(
                debounceTime(180),
                switchMap(() => {
                    this.loading.set(true);
                    const tpl = this.template();
                    const lang =
                        this.language() === 'en' ? 'en' : this.language() === 'pt' ? 'pt' : 'es';
                    return this._reports
                        .previewHtmlWithMeta(
                            { ...tpl, renderMode: 'system_dossier' },
                            this.sampleData() || tpl.sampleData || {},
                            { preview: true, language: lang }
                        )
                        .pipe(catchError(() => of(null)));
                }),
                takeUntilDestroyed(this._destroyRef)
            )
            .subscribe((result) => {
                this.loading.set(false);
                this.html.set(result?.html || '');
            });

        effect(() => {
            this.template();
            this.sampleData();
            this.language();
            this._trigger$.next();
        });
    }
}
