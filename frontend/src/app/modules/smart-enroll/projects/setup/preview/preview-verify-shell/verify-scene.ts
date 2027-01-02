/** Copied from the sign-up pages (web-sdk `auth/verify`). Change both together, so the preview stays true. */
import { Backdrop, BACKDROPS, backdropPalette, toHex, toTone } from 'app/shared/backdrop/backdrop';
import { v4Palette } from '../preview-v4/v4-palette';
import type { VerifyPreviewScreen } from './preview-verify-shell.component';
import { VERIFY_STYLE_COLOR_DEFAULTS, VerifyStyleId } from './verify-style';

/** What a project can have beside its steps: the look's own drawing, its plain color, its picture, or a gradient. */
export type VerifyBackground = 'scene' | 'plain' | 'picture' | Exclude<Backdrop, 'solid'>;

/** What is drawn on the background at each step. */
export type VerifyHero = 'access' | 'key' | 'link' | 'welcome' | 'mail' | 'message' | 'consent' | 'phone' | 'ids' | 'card' | 'flip' | 'reading' | 'read' | 'face' | 'blurred' | 'done' | 'seal';

/**
 * Every project saved before this has 'solid', which nobody chose for these pages. So that means nothing is chosen: the
 * project's picture if it has one, and if not the look's own drawing.
 */
export const verifyBackgroundOf = (saved: string | null | undefined, hasPicture: boolean): VerifyBackground => {
    if (saved === 'scene' || saved === 'plain') return saved;

    const gradient = BACKDROPS.find((backdrop) => backdrop === saved && backdrop !== 'solid');

    return (gradient as VerifyBackground | undefined) || (hasPicture ? 'picture' : 'scene');
};

const OWN: Record<VerifyStyleId, string[]> = {
    //  stage, text on it, two shades of the drawing, a line in it, what stands out, and the text on that
    a: ['#163300', '#ffffff', '#254a0b', '#254a0b', '#254a0b', '#9fe870', '#163300'],
    b: ['#000000', '#ffffff', '#262626', '#262626', '#262626', '#ffffff', '#000000'],
    c: ['#d9dde3', '#1e1e1e', '#e4e7ec', '#eef0f3', '#fbfbfb', '#0d111b', '#ffffff'],
    d: ['#030a18', '#ffffff', '#1f4a8f', '#122b56', '#1c6cff', '#5b9bff', '#030a18'],
    e: ['#dcdcf3', '#151581', '#eaeaf9', '#dcdcf3', '#a5a5dc', '#151581', '#ffffff'],
    f: ['#adff02', '#000000', '#000000', '#000000', '#000000', '#000000', '#adff02'],
};

/** The same drawing in the project's own color, when it isn't the one the look comes with. */
const inColor = (look: VerifyStyleId, color: string): string[] => {
    const [lightness, strength, hue] = toTone(color);
    const isSameAsLook = color.toLowerCase() === VERIFY_STYLE_COLOR_DEFAULTS[look].buttonColor;

    // Black, white and gray say nothing about how to color a drawing. Editorial and Paper have no color on purpose.
    if (isSameAsLook || strength < 0.03 || look === 'b' || look === 'c') return OWN[look];

    if (look === 'a') {
        const ring = toHex([0.37, Math.min(strength, 0.1), hue]);

        return [toHex([0.29, Math.min(strength, 0.09), hue]), '#ffffff', ring, ring, ring, toHex([0.86, Math.min(strength, 0.17), hue]), toHex([0.24, Math.min(strength, 0.08), hue])];
    }
    if (look === 'd') {
        return [
            toHex([0.15, Math.min(strength, 0.035), hue]),
            '#ffffff',
            toHex([0.42, Math.min(strength, 0.12), hue]),
            toHex([0.29, Math.min(strength, 0.08), hue]),
            toHex([0.6, strength, hue]),
            toHex([0.72, Math.min(strength, 0.15), hue]),
            toHex([0.15, 0.03, hue]),
        ];
    }
    if (look === 'e') {
        const ink = toHex([0.31, Math.min(strength, 0.16), hue]);
        const ground = toHex([0.91, Math.min(strength, 0.035), hue]);

        return [ground, ink, toHex([0.95, Math.min(strength, 0.02), hue]), ground, toHex([0.76, Math.min(strength, 0.08), hue]), ink, '#ffffff'];
    }

    const paint = toHex([Math.max(0.84, lightness), Math.max(strength, 0.14), hue]);

    return [paint, '#000000', '#000000', '#000000', '#000000', '#000000', paint];
};

/** All the colors of the stage, for each background. */
export const scenePalette = (background: VerifyBackground, look: VerifyStyleId, button?: string | null, buttonText?: string | null): Record<string, string> => {
    const named = ([stage, on, one, two, line, hot, onHot]: string[]) => ({
        '--sc-hot': hot,
        '--sc-line': line,
        '--sc-on': on,
        '--sc-on-hot': onHot,
        '--sc-one': one,
        '--sc-stage': stage,
        '--sc-two': two,
    });

    if (background === 'scene') return named(inColor(look, button || VERIFY_STYLE_COLOR_DEFAULTS[look].buttonColor));
    if (background === 'picture') return named(['#14161a', '#ffffff', '', '', '', '#ffffff', '#14161a']);

    const palette = v4Palette(button, buttonText);
    const field = palette['--field'];

    if (background === 'plain') return named([field, palette['--on-field'], '', '', '', palette['--on-field'], field]);

    const colors = backdropPalette(background, palette);

    return { ...colors, ...named([`rgb(${colors['--bd-1']})`, colors['--on'], '', '', '', colors['--btn'], colors['--btn-text']]), '--field': field };
};

export const HEROES: Record<VerifyPreviewScreen, VerifyHero> = {
    contact: 'welcome',
    otp: 'mail',
    kycPrompt: 'consent',
    consent: 'consent',
    decline: 'consent',
    ready: 'ids',
    front: 'card',
    reviewFront: 'read',
    selfie: 'face',
    humanId: 'seal',
    submitted: 'done',
};
