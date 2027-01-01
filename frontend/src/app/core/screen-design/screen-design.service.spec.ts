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

    it.each([production, staging])('has the new screens and the company file on every address', (built) => {
        for (const hostname of ['ai.verifik.co', 'app.verifik.co', 'sandbox.verifik.co', 'staging.verifik.co']) {
            vi.stubGlobal('window', { location: { hostname, origin: `https://${hostname}` } });

            expect(built.newScreensAvailable).toBe(true);
            expect(built.companyFileAvailable).toBe(true);
        }
    });
});
