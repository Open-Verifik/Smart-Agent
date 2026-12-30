import { DOCUMENT } from '@angular/common';
import { computed, DestroyRef, Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { ResolvedSchemeService } from './resolved-scheme.service';
import {
    isNewYearDate,
    isSeasonalHolidayDate,
    NEW_YEAR_CONFETTI_STORAGE_KEY,
    parseHolidayQueryOverride,
    resolveCelebratedYear,
    resolveInitialSnowEnabled,
    SEASONAL_SNOW_STORAGE_KEY,
    toLocalDayKey,
} from './seasonal-theme.util';

const readReducedMotionPreference = (win: Window | null): boolean => {
    try {
        return Boolean(win?.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    } catch {
        return false;
    }
};

const readStoredSnowPreference = (win: Window | null): string | null => {
    try {
        return win?.localStorage?.getItem(SEASONAL_SNOW_STORAGE_KEY) ?? null;
    } catch {
        return null;
    }
};

const writeStoredSnowPreference = (win: Window | null, enabled: boolean): void => {
    try {
        win?.localStorage?.setItem(SEASONAL_SNOW_STORAGE_KEY, String(enabled));
    } catch {
        // Ignore storage quota or private-mode access errors.
    }
};

/**
 * Coordinates Verifik's seasonal holiday chrome (New Year branding and confetti + optional ambient snowfall),
 * honoring Light/Dark resolved scheme, OS reduced-motion preference, and user toggle persistence.
 */
@Injectable({
    providedIn: 'root',
})
export class SeasonalThemeService {
    private readonly _document = inject(DOCUMENT);
    private readonly _router = inject(Router);
    private readonly _destroyRef = inject(DestroyRef);
    private readonly _resolvedSchemeService = inject(ResolvedSchemeService);
    private readonly _window: Window | null = this._document?.defaultView ?? null;

    readonly queryOverride = signal<boolean | null>(
        parseHolidayQueryOverride(this._window?.location?.search ?? '')
    );

    readonly prefersReducedMotion = signal<boolean>(readReducedMotionPreference(this._window));

    readonly snowEnabled = signal<boolean>(
        resolveInitialSnowEnabled(
            readStoredSnowPreference(this._window),
            this.prefersReducedMotion()
        )
    );

    readonly isHolidaySeason = computed<boolean>(() => {
        const override = this.queryOverride();
        return override !== null ? override : isSeasonalHolidayDate();
    });

    readonly isNewYear = computed<boolean>(() => {
        const override = this.queryOverride();
        return override !== null ? override : isNewYearDate();
    });

    readonly celebratedYear = resolveCelebratedYear();

    readonly snowActive = computed<boolean>(
        () => this.isHolidaySeason() && this.snowEnabled()
    );

    readonly resolvedScheme = toSignal(this._resolvedSchemeService.resolved$, {
        initialValue: 'dark' as const,
    });

    constructor() {
        this._router.events
            .pipe(
                filter((event): event is NavigationEnd => event instanceof NavigationEnd),
                takeUntilDestroyed(this._destroyRef)
            )
            .subscribe(() => {
                this.queryOverride.set(
                    parseHolidayQueryOverride(this._window?.location?.search ?? '')
                );
            });

        const mediaQuery = this._window?.matchMedia?.('(prefers-reduced-motion: reduce)');
        if (mediaQuery?.addEventListener) {
            const onMotionPreferenceChange = (event: MediaQueryListEvent): void => {
                this.prefersReducedMotion.set(event.matches);
                if (event.matches && readStoredSnowPreference(this._window) !== 'true') {
                    this.snowEnabled.set(false);
                }
            };
            mediaQuery.addEventListener('change', onMotionPreferenceChange);
            this._destroyRef.onDestroy(() =>
                mediaQuery.removeEventListener('change', onMotionPreferenceChange)
            );
        }
    }

    /**
     * True the first time it is called each day during the New Year, and never when the
     * person asked their device for less motion.
     */
    claimDailyConfetti(): boolean {
        if (!this.isNewYear() || this.prefersReducedMotion()) {
            return false;
        }
        const today = toLocalDayKey();
        try {
            const storage = this._window?.localStorage;
            if (!storage || storage.getItem(NEW_YEAR_CONFETTI_STORAGE_KEY) === today) {
                return false;
            }
            storage.setItem(NEW_YEAR_CONFETTI_STORAGE_KEY, today);
            return true;
        } catch {
            // Without storage we can't tell whether it already ran today, so stay quiet.
            return false;
        }
    }

    toggleSnow(): void {
        this.setSnowEnabled(!this.snowEnabled());
    }

    setSnowEnabled(enabled: boolean): void {
        this.snowEnabled.set(enabled);
        writeStoredSnowPreference(this._window, enabled);
    }
}
