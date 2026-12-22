// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { sanitizeIconSvg } from './report-icon.util';

describe('sanitizeIconSvg', () => {
    it('strips script, foreignObject, and inline event handlers while keeping vector paths', () => {
        const dirty =
            '<svg viewBox="0 0 24 24"><path d="M0 0h24v24H0z" onclick="alert(1)"></path><script>alert(2)</script><foreignObject><div>x</div></foreignObject></svg>';
        const clean = sanitizeIconSvg(dirty);

        expect(clean).toBeTruthy();
        expect(clean).toContain('<path');
        expect(clean).not.toContain('<script');
        expect(clean).not.toContain('foreignObject');
        expect(clean).not.toContain('onclick');
    });

    it('returns null for empty or non-svg input', () => {
        expect(sanitizeIconSvg('')).toBeNull();
        expect(sanitizeIconSvg('<div>not an svg</div>')).toBeNull();
    });
});
