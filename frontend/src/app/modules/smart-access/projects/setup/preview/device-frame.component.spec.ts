import '@angular/compiler';
import { describe, expect, it } from 'vitest';

import { DEVICE_SIZES, frameScale } from './device-frame.component';

describe('frameScale', () => {
    it('shrinks a device until all of it fits, whichever side is short', () => {
        expect(frameScale(DEVICE_SIZES.desktop, { height: 2000, width: 688 })).toBe(0.5);
        expect(frameScale(DEVICE_SIZES.tablet, { height: 560, width: 2000 })).toBe(0.5);
    });

    it('never draws it bigger than it is, nor upside down before there is room', () => {
        expect(frameScale(DEVICE_SIZES.mobile, { height: 3000, width: 3000 })).toBe(1);
        expect(frameScale(DEVICE_SIZES.mobile, { height: 0, width: 0 })).toBe(0);
    });
});
