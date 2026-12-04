import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

const SOURCE = fs.readFileSync(path.resolve(__dirname, 'visita-guide.component.ts'), 'utf8');

/** Regression for #1202: the "Tus consultas" highlight flickered between cards after a click. */
describe('VisitaGuide consult list scroll sync (#1202)', () => {
    it('holds observer updates while a card click scrolls the sheet', () => {
        const nav = SOURCE.match(/navigateToConsultCard\(card: GuideResultCard\): void \{[\s\S]*?\n    \}/);
        expect(nav).not.toBeNull();
        expect(nav![0]).toContain('this._holdConsultScrollSync();');
        expect(SOURCE).toMatch(/if \(performance\.now\(\) < this\._consultHoldUntil\) return;/);
    });

    it('ignores the first report of a new observer when a card is already active', () => {
        expect(SOURCE).toContain('if (initial && this.activeConsultSequence() != null) return;');
    });

    it('only moves the highlight to the selected block when the selection changes', () => {
        expect(SOURCE).toContain('selectedId !== this._consultLastSelectedId');
    });

    it('debounces observer re-creation instead of re-arming on every layout change', () => {
        expect(SOURCE).toContain('_scheduleConsultObserverRefresh()');
        expect(SOURCE).not.toMatch(/queueMicrotask\(\(\) => requestAnimationFrame\(\(\) => this\._refreshConsultScrollObserver\(\)\)\)/);
    });
});
