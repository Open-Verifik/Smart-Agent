import { Injectable, signal } from '@angular/core';
import type { GuideEntity } from '../visita-guide/visita-guide.catalog';
import type { SimpleTierId } from '../visita-guide/simple-endpoint-packs.util';
import type { ReportOrder } from './reports-start.util';

const COUNTRY_KEY = 'verifik_reports_country';
const DEFAULT_COUNTRY = 'co';

const savedCountry = (): string => {
    try {
        return localStorage.getItem(COUNTRY_KEY) || DEFAULT_COUNTRY;
    } catch {
        return DEFAULT_COUNTRY;
    }
};

/**
 * What the person chose and typed on the start page. It outlives the page: each step of the guide is a
 * new one, and coming back must show the same plate and level.
 */
@Injectable({ providedIn: 'root' })
export class ReportsStartState {
    readonly kind = signal<GuideEntity>('citizen');
    readonly iso = signal(savedCountry());
    readonly levels = signal<Partial<Record<GuideEntity, SimpleTierId>>>({});
    readonly values = signal<Partial<Record<GuideEntity, Record<string, string>>>>({});

    /** The report or list being prepared. The guide picks it up on the step that runs it. */
    readonly order = signal<ReportOrder | null>(null);
    /** The guide was opened from the start page, so its first "back" returns there. */
    readonly handedOver = signal(false);

    chooseCountry(iso: string): void {
        this.iso.set(iso);
        try {
            localStorage.setItem(COUNTRY_KEY, iso);
        } catch {
            // Only the memory between visits is lost.
        }
    }

    chooseLevel(level: SimpleTierId): void {
        this.levels.update((levels) => ({ ...levels, [this.kind()]: level }));
    }

    type(key: string, value: string): void {
        const kind = this.kind();
        this.values.update((all) => ({ ...all, [kind]: { ...all[kind], [key]: value } }));
    }

    /** The report is done: the next one starts with an empty form. */
    clearValues(kind: GuideEntity): void {
        this.values.update((all) => ({ ...all, [kind]: {} }));
    }
}
