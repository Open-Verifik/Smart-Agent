import { nextTrail } from './follow-window.directive';

describe('nextTrail', () => {
    it('trails against the direction the page moves', () => {
        expect(nextTrail(0, 40, 16)).toBeLessThan(0);
        expect(nextTrail(0, -40, 16)).toBeGreaterThan(0);
    });

    it('stays within the gap above the column, however fast the page moves', () => {
        let trail = 0;
        for (let i = 0; i < 60; i++) trail = nextTrail(trail, 500, 16);
        expect(Math.abs(trail)).toBeLessThanOrEqual(18);
    });

    it('settles at zero once the page stops', () => {
        let trail = -18;
        let frames = 0;
        while (trail && frames < 200) {
            trail = nextTrail(trail, 0, 16);
            frames++;
        }
        expect(trail).toBe(0);
        expect(frames).toBeLessThan(60);
    });

    it('ignores jumps', () => {
        expect(nextTrail(0, 1500, 16)).toBe(0);
    });
});
