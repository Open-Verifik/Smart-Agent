import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

const BOARD_PATH = path.resolve(__dirname, 'endpoint-chain-board.component.ts');
const VISITA_HTML_PATH = path.resolve(__dirname, 'visita-guide.component.html');

describe('EndpointChainBoardComponent endpoint library close UX (#1193)', () => {
    const boardSource = fs.readFileSync(BOARD_PATH, 'utf8');
    const visitaHtml = fs.readFileSync(VISITA_HTML_PATH, 'utf8');

    it('elevates #libraryPanel above the z-30 canvas toolbars and exposes accessible dialog attributes', () => {
        const panelMatch = boardSource.match(/<aside[\s\S]*?#libraryPanel[\s\S]*?>/);
        expect(panelMatch).not.toBeNull();
        const panelTag = panelMatch![0];

        expect(panelTag).toContain('z-[45]');
        expect(panelTag).toContain('role="dialog"');
        expect(panelTag).toContain('aria-labelledby="flow-library-dialog-title"');
        expect(panelTag).toContain(`[attr.inert]="!libraryOpen() ? '' : null"`);
    });

    it('pins the top-right close (X) button inside the non-scrolling header outside the scrollable list', () => {
        const headerMatch = boardSource.match(
            /id="flow-library-dialog-title"[\s\S]*?<button[\s\S]*?flow-library-close[\s\S]*?<\/button>/
        );
        expect(headerMatch).not.toBeNull();
        const headerBlock = headerMatch![0];

        expect(headerBlock).toContain(`[attr.aria-label]="'visitaGuide.flowHideLibrary' | transloco"`);
        expect(headerBlock).toContain('(click)="closeLibrary(); $event.stopPropagation()"');
        expect(headerBlock).toContain('>close</mat-icon>');

        const headerIdx = boardSource.indexOf('id="flow-library-dialog-title"');
        const scrollListIdx = boardSource.indexOf('flow-library-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain');
        expect(headerIdx).toBeGreaterThan(-1);
        expect(scrollListIdx).toBeGreaterThan(headerIdx);
    });

    it('adapts endpoint cards with named CSS container queries, semantic <article> roots, accessible buttons, and thin scrollbars', () => {
        expect(boardSource).toContain('container: library-panel / inline-size;');
        expect(boardSource).toContain('container: library-card / inline-size;');
        expect(boardSource).toContain('@container library-card (inline-size >= 28rem)');
        expect(boardSource).toContain('<article');
        expect(boardSource).toContain(`[attr.aria-label]="'visitaGuide.endpointInfoOpen' | transloco"`);
        expect(boardSource).toContain('scrollbar-width: thin;');
        expect(boardSource).toContain('@supports not (scrollbar-color: auto)');
    });

    it('closes on backdrop click and Escape without mutating selected endpoints', () => {
        expect(boardSource).toContain('class="flow-library-backdrop');
        expect(boardSource).toContain('(click)="closeLibrary()"');

        const closeMethodMatch = boardSource.match(/closeLibrary\(\): void \{[\s\S]*?\n    \}/);
        expect(closeMethodMatch).not.toBeNull();
        const closeMethod = closeMethodMatch![0];

        expect(closeMethod).toContain('this.libraryOpen.set(false)');
        expect(closeMethod).not.toContain('this.graph.set');
        expect(closeMethod).not.toContain('this._emit(');
        expect(closeMethod).not.toContain('chainChange.emit');
    });

    it('sizes the endpoints step below the 4rem app navbar so the flow canvas does not overflow the viewport', () => {
        expect(visitaHtml).toContain('[class.min-h-screen]="!isFillViewportStep()"');
        expect(visitaHtml).toContain('[class.h-[calc(100dvh-4rem)]]="isFillViewportStep()"');
        expect(visitaHtml).toContain('[class.max-h-[calc(100dvh-4rem)]]="isFillViewportStep()"');
    });

    it('allows clicking anywhere on an unselected library card without double-adding (#1192)', () => {
        expect(boardSource).toContain('(click)="onLibraryCardClick(feature)"');
        expect(boardSource).toContain('(keydown.enter)="onLibraryCardClick(feature)"');
        expect(boardSource).toContain('(click)="addFromLibrary(feature); $event.stopPropagation()"');
        expect(boardSource).toContain('this._suppressLibraryClickUntil = Date.now() + 250;');
        expect(boardSource).toContain('if (Date.now() < this._suppressLibraryClickUntil || this.isAdded(feature)) return;');
    });

    it('renders remove (X) buttons on selected endpoints in both library cards and Resultado final (#1194)', () => {
        expect(boardSource).toContain('class="flow-result-remove');
        expect(boardSource).toContain('(click)="removeNode(source.id); $event.stopPropagation()"');
        expect(boardSource).toContain('flow-library-card-remove');
        expect(boardSource).toContain('(click)="removeFeatureFromLibrary(feature); $event.stopPropagation()"');
        expect(boardSource).toContain(`[attr.aria-label]="'visitaGuide.flowRemoveEndpoint' | transloco"`);
    });

    it('renders a Siguiente footer button inside #libraryPanel that advances while keeping selected endpoints (#1197)', () => {
        const panelFooterMatch = boardSource.match(
            /#libraryPanel[\s\S]*?<footer[\s\S]*?data-testid="library-continue-btn"[\s\S]*?<\/footer>[\s\S]*?<\/aside>/
        );
        expect(panelFooterMatch).not.toBeNull();
        const footer = panelFooterMatch![0];
        expect(footer).toContain('[disabled]="!endpointNodes().length"');
        expect(footer).toContain('(click)="continueFromLibrary()"');
        expect(footer).toContain(`'visitaGuide.countryContinue' | transloco`);

        const methodMatch = boardSource.match(/continueFromLibrary\(\): void \{[\s\S]*?\n    \}/);
        expect(methodMatch).not.toBeNull();
        expect(methodMatch![0]).toContain('if (!this.endpointNodes().length) return;');
        expect(methodMatch![0]).toContain('this.closeLibrary();');
        expect(methodMatch![0]).toContain('this.continueChain.emit();');
    });

    it('renders ES | EN report language toggles in Studio toolbar, Preview, and Generate steps and passes reportLocale to report-preview', () => {
        expect(visitaHtml).toContain('data-testid="studio-report-language-toggle"');
        expect(visitaHtml).toContain('data-testid="preview-report-language-toggle"');
        expect(visitaHtml).toContain('data-testid="generate-report-language-toggle"');
        expect(visitaHtml).toContain(`(click)="setReportLanguage('es')"`);
        expect(visitaHtml).toContain(`(click)="setReportLanguage('en')"`);
        expect(visitaHtml).toContain('[reportLocale]="reportLanguage()"');
    });

    it('renders boolean Yes/No selects, dateFormat hints, and usedBy captions in the input step', () => {
        expect(visitaHtml).toContain(`field.inputType === 'boolean'`);
        expect(visitaHtml).toContain('visitaGuide.paramFieldDateFormatHint');
        expect(visitaHtml).toContain('visitaGuide.paramFieldUsedBy');
        expect(visitaHtml).toContain('visitaGuide.paramFieldYes');
        expect(visitaHtml).toContain('visitaGuide.paramFieldNo');
    });

    it('renders Simple Mode / Advanced Flow toggle, 2-column builder, pitfall actions, report language pill, and document-only chip', () => {
        expect(boardSource).toContain('data-testid="endpoints-mode-toggle"');
        expect(boardSource).toContain('data-testid="endpoints-mode-simple"');
        expect(boardSource).toContain('data-testid="endpoints-mode-advanced"');
        expect(boardSource).toContain('lg:grid-cols-[minmax(0,1fr)_340px]');
        expect(boardSource).toContain('data-testid="simple-blocks-customizer"');
        expect(boardSource).toContain('data-testid="simple-pitfall-swap-btn"');
        expect(boardSource).toContain('data-testid="simple-pitfall-remove-btn"');
        expect(boardSource).toContain('data-testid="simple-report-language-toggle"');
        expect(boardSource).toContain('data-testid="simple-continue-btn"');
        expect(boardSource).toContain('data-testid="simple-preview-sample-btn"');
        expect(boardSource).toContain('data-testid="library-document-only-chip"');

        expect(visitaHtml).toContain('[selectedEntities]="entities()"');
        expect(visitaHtml).toContain('(reportLocaleChange)="setReportLanguage($event)"');
        expect(visitaHtml).toContain('(previewSample)="previewEndpointsWithSample()"');
    });
});
