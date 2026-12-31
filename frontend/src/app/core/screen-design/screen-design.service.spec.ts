import { environment as production } from 'environments/environment.prod';
import { environment as staging } from 'environments/environment.staging';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ScreenDesignService } from './screen-design.service';

describe('ScreenDesignService', () => {
    afterEach(() => vi.unstubAllGlobals());

    it('shows the new screens whatever an older version saved in the browser', () => {
        vi.stubGlobal('localStorage', { getItem: () => 'today' });

        expect(new ScreenDesignService().available).toBe(true);
    });

    it.each([production, staging])('has them only on the staging and sandbox addresses', (built) => {
        const availableOn = (hostname: string): boolean => {
            vi.stubGlobal('window', { location: { hostname, origin: `https://${hostname}` } });
            return built.newScreensAvailable;
        };

        expect(availableOn('sandbox.verifik.co')).toBe(true);
        expect(availableOn('staging.verifik.co')).toBe(true);
        expect(availableOn('ai.verifik.co')).toBe(false);
        expect(availableOn('app.verifik.co')).toBe(false);
        expect(availableOn('prod.verifik.co')).toBe(false);
    });
});
