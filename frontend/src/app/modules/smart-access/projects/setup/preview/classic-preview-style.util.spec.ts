import { describe, expect, it } from 'vitest';

import { classicPreviewVars } from './classic-preview-style.util';

describe('classicPreviewVars', () => {
    it("uses the project's own button text color", () => {
        const vars = classicPreviewVars('a', { buttonColor: '#9fe870', buttonTextColor: '#163300' });
        expect(vars['--style-cta']).toBe('#9fe870');
        expect(vars['--style-cta-text']).toBe('#163300');
    });

    it('keeps the accent of the look when the button color is too pale for text', () => {
        expect(classicPreviewVars('a', { buttonColor: '#9fe870' })['--style-mark']).toBe('#163300');
        expect(classicPreviewVars('a', { buttonColor: '#2642ff' })['--style-mark']).toBe('#2642ff');
    });

    it('colors the active tab and softens the shadow only in Paper', () => {
        const paper = classicPreviewVars('c', { buttonColor: '#2642ff' });
        expect(paper['--style-segment-on-text']).toBe('#2642ff');
        expect(paper['--style-cta-shadow']).toContain('0 8px 20px');
        expect(classicPreviewVars('e', { buttonColor: '#2642ff' })['--style-segment-on-text']).toBe('#151581');
    });

    it('falls back to the look when the project has no branding', () => {
        expect(classicPreviewVars('d', {})['--style-ink']).toBe('#f8fafc');
    });
});
