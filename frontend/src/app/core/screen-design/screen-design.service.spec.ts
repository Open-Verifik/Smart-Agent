import { environment } from 'environments/environment';
import { environment as production } from 'environments/environment.prod';
import { environment as staging } from 'environments/environment.staging';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SCREEN_DESIGN_STORAGE_KEY, ScreenDesignService } from './screen-design.service';

const setAvailable = (value: boolean): void => {
    (environment as { designSwitchAvailable: boolean }).designSwitchAvailable = value;
};

describe('ScreenDesignService', () => {
    let saved: Map<string, string>;

    beforeEach(() => {
        saved = new Map();
        vi.stubGlobal('localStorage', {
            getItem: (key: string) => saved.get(key) ?? null,
            setItem: (key: string, value: string) => saved.set(key, value),
        });
    });

    afterEach(() => {
        setAvailable(true);
        vi.unstubAllGlobals();
    });

    it('starts on the new design and remembers the choice', () => {
        const service = new ScreenDesignService();
        expect(service.isNew()).toBe(true);

        service.choose('today');
        expect(service.isNew()).toBe(false);
        expect(new ScreenDesignService().design()).toBe('today');

        service.choose('new');
        expect(new ScreenDesignService().design()).toBe('new');
    });

    it("keeps today's design where the switch isn't available, whatever is saved", () => {
        setAvailable(false);
        saved.set(SCREEN_DESIGN_STORAGE_KEY, 'new');

        expect(new ScreenDesignService().design()).toBe('today');
    });

    it('works when the browser blocks storage', () => {
        const blocked = () => {
            throw new Error('blocked');
        };
        vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked });

        const service = new ScreenDesignService();
        service.choose('today');
        expect(service.design()).toBe('today');
    });

    it.each([production, staging])('is only available on the staging and sandbox addresses', (built) => {
        const availableOn = (hostname: string): boolean => {
            vi.stubGlobal('window', { location: { hostname, origin: `https://${hostname}` } });
            return built.designSwitchAvailable;
        };

        expect(availableOn('sandbox.verifik.co')).toBe(true);
        expect(availableOn('staging.verifik.co')).toBe(true);
        expect(availableOn('ai.verifik.co')).toBe(false);
        expect(availableOn('app.verifik.co')).toBe(false);
        expect(availableOn('prod.verifik.co')).toBe(false);
    });
});
