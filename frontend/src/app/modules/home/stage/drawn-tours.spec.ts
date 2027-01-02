import { describe, expect, it } from 'vitest';
import { drawnTours } from './drawn-tours';
import { STAGE_APPS } from './stage-apps';

/** What a tour has, without its words. */
const shape = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(shape);
    if (value && typeof value === 'object')
        return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]));
    return typeof value === 'string' ? 'text' : value;
};

describe('the drawn tours of Home', () => {
    it('says the same steps in English and Spanish', () => {
        expect(shape(drawnTours('es'))).toEqual(shape(drawnTours('en')));
        expect(drawnTours('es').check[0]).not.toEqual(drawnTours('en').check[0]);
    });

    it('has one for every app that needs it', () => {
        const tours = drawnTours('en');
        const drawn = STAGE_APPS.filter((app) => app.tour.kind === 'drawn');
        expect(drawn.map((app) => app.id).sort()).toEqual(Object.keys(tours).sort());
        Object.values(tours).forEach((steps) => expect(steps.length).toBeGreaterThan(1));
    });
});
