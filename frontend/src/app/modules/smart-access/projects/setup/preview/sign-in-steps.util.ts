export type PreviewWay = 'face' | 'passkey' | 'code' | 'link';
export type PreviewContact = 'email' | 'phone';
export type PreviewStep = 'first' | 'contact' | 'code' | 'sent' | 'passkey' | 'face' | 'turnLeft' | 'turnRight' | 'open';

export interface PreviewChannels {
    /** Codes by email. */
    email: boolean;
    /** A link by email. */
    link: boolean;
    phone: boolean;
}

/** What comes after picking a way in, in each design. The form sends people to their app right after its last screen. */
const DOOR_STEPS: Record<PreviewWay, PreviewStep[]> = {
    face: ['contact', 'face', 'turnLeft', 'turnRight', 'open'],
    passkey: ['passkey', 'open'],
    code: ['contact', 'code', 'open'],
    link: ['contact', 'sent', 'open'],
};
const FORM_STEPS: Record<PreviewWay, PreviewStep[]> = {
    face: ['face'],
    passkey: [],
    code: ['code'],
    link: ['sent'],
};

/** The way the "Next" button follows until someone picks one on the screen. */
export const defaultWay = (isDoor: boolean, ways: PreviewWay[]): PreviewWay | null => {
    const order: PreviewWay[] = isDoor ? ways : ['code', 'link', 'face', 'passkey'];

    return order.find((way) => ways.includes(way)) ?? null;
};

/** The screens of one way in, from the one the hosted page opens on. */
export const previewSteps = (isDoor: boolean, ways: PreviewWay[], way: PreviewWay | null): PreviewStep[] => {
    if (!way) return ['first'];
    if (!isDoor) return ['first', ...FORM_STEPS[way]];

    // With nothing to choose from, the door goes straight to the question.
    const hasOnlyOneQuestion = ways.length === 1 && (way === 'code' || way === 'link');

    return hasOnlyOneQuestion ? DOOR_STEPS[way] : ['first', ...DOOR_STEPS[way]];
};

/** A link only goes to an email, and a code to whichever of the two the project sends codes to. */
export const canSwitchContact = (way: PreviewWay | null, on: PreviewChannels): boolean =>
    way !== 'link' && on.phone && (on.email || (on.link && way !== 'code'));

export const contactFor = (way: PreviewWay | null, picked: PreviewContact, on: PreviewChannels): PreviewContact => {
    if (canSwitchContact(way, on)) return picked;

    return on.phone && way !== 'link' ? 'phone' : 'email';
};

/** On the form, the open tab decides what its main button sends: a link when email codes are off, and never a link to a phone. */
export const formWay = (way: PreviewWay | null, tab: PreviewContact, on: PreviewChannels): PreviewWay | null => {
    if (way !== 'code' && way !== 'link') return way;
    if (tab === 'phone' && on.phone) return 'code';

    return on.email || !on.link ? way : 'link';
};
