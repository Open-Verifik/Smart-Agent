import { computed, Injectable, signal } from '@angular/core';
import { environment } from 'environments/environment';

export type ScreenDesign = 'today' | 'new';

export const SCREEN_DESIGN_STORAGE_KEY = 'verifik_screen_design';

const readSaved = (): ScreenDesign => {
    try {
        return localStorage.getItem(SCREEN_DESIGN_STORAGE_KEY) === 'today' ? 'today' : 'new';
    } catch {
        return 'new';
    }
};

/**
 * Lets the team compare a redesigned screen with the one customers have.
 *
 * One choice for every redesigned screen. Where the switch isn't available (production), screens
 * always keep today's design, whatever is saved in the browser.
 */
@Injectable({ providedIn: 'root' })
export class ScreenDesignService {
    readonly available = environment.designSwitchAvailable;

    private readonly _saved = signal<ScreenDesign>(readSaved());

    readonly design = computed<ScreenDesign>(() => (this.available ? this._saved() : 'today'));
    readonly isNew = computed(() => this.design() === 'new');

    choose(design: ScreenDesign): void {
        this._saved.set(design);
        try {
            localStorage.setItem(SCREEN_DESIGN_STORAGE_KEY, design);
        } catch {
            // The choice still holds until the page is closed.
        }
    }
}
