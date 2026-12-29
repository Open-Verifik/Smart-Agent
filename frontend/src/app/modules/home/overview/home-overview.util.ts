import { pickEnrollmentFaceMedia } from 'app/modules/smart-enroll/projects/app-registration-record.utils';
import {
    buildRecordReview,
    type ReviewSeal,
    type ReviewTopic,
} from 'app/modules/smart-enroll/projects/record-review/record-review.util';
import type { AppRegistrationDetail } from 'app/modules/smart-enroll/projects/smart-enroll-projects.types';
import { REVIEW_QUEUE_POPULATE_SELECTS } from 'app/modules/smart-enroll/review-queue/review-queue.util';

/** The person who has waited longest for a reviewer. */
export interface WaitingPerson {
    name: string;
    firstName: string;
    project: string;
    /** Text key of the question the review page opens with. */
    headlineKey: string;
    /** The seal that is still open, when the question belongs to one. */
    openSeal: ReviewSeal['key'] | null;
    photo: string;
    since: string;
    link: string[];
}

export type RecentKind = 'project' | 'report' | 'chat';

/** Something the person was working on, to go back to. */
export interface RecentItem {
    kind: RecentKind;
    id: string;
    name: string;
    at: string;
    link: string[];
}

export interface MonthUsage {
    total: number;
    found: number;
    notFound: number;
}

/** What the review page's question is made of, plus the selfie of this one person. */
const { informationValidation: _allOfTheForm, ...QUEUE_SELECTS } = REVIEW_QUEUE_POPULATE_SELECTS;
export const WAITING_POPULATE_SELECTS: Record<string, string> = {
    ...QUEUE_SELECTS,
    documentValidation: `${QUEUE_SELECTS['documentValidation']} documentNumber OCRExtraction documentLiveness`,
    'documentValidation.documentLiveness': 'isLive',
    face: 'base64 url',
};
export const WAITING_POPULATES = [
    ...Object.keys(WAITING_POPULATE_SELECTS),
    'informationValidation',
];

const SEAL_BY_TOPIC: Record<ReviewTopic, ReviewSeal['key'] | null> = {
    names: 'name',
    face: 'face',
    liveness: 'face',
    document: 'document',
    background: 'background',
    unknown: null,
};

/** `ANDRES MORALES` is how many IDs are read: easier on the eyes as `Andres Morales`. */
export const readableName = (name: string): string => {
    const text = name.trim().replace(/\s+/g, ' ');
    if (text !== text.toUpperCase()) return text;
    return text
        .toLowerCase()
        .replace(/(^|[\s'’-])(\p{L})/gu, (_, before, letter) => before + letter.toUpperCase());
};

const photoOf = (record: AppRegistrationDetail): string => {
    const media = pickEnrollmentFaceMedia(record);
    if (media?.base64)
        return `data:image/jpeg;base64,${media.base64.replace(/^data:[^,]*,/, '').trim()}`;
    return media?.url && /^(https:|data:image\/)/i.test(media.url) ? media.url : '';
};

export const toWaitingPerson = (record: AppRegistrationDetail): WaitingPerson => {
    const { main, topic } = buildRecordReview(record);
    const form = (record.informationValidation ?? {}) as {
        fullName?: string;
        firstName?: string;
        lastName?: string;
    };
    const project = record.project as { _id?: string; name?: string } | string | null | undefined;
    const projectId = typeof project === 'string' ? project : (project?._id ?? '');
    const typed =
        form.fullName ||
        [form.firstName, form.lastName].filter(Boolean).join(' ') ||
        record.name ||
        '';
    const name = readableName(typed);

    return {
        name: name || record.email || record.phone || '',
        firstName: name.split(' ')[0],
        project: typeof project === 'string' ? '' : (project?.name ?? ''),
        headlineKey: `smartEnrollProjects.review.headline.${main.id}`,
        openSeal: SEAL_BY_TOPIC[topic],
        photo: photoOf(record),
        since: record.createdAt ?? '',
        link: projectId
            ? ['/smart-enroll/projects', projectId, 'records', record._id]
            : ['/smart-enroll/review-queue'],
    };
};

export const latestFirst = (items: RecentItem[], limit = 3): RecentItem[] =>
    items
        .filter((item) => item.name && !Number.isNaN(Date.parse(item.at)))
        .sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
        .slice(0, limit);

const UNITS: [Intl.RelativeTimeFormatUnit & string, number][] = [
    ['year', 31_536_000],
    ['month', 2_592_000],
    ['day', 86_400],
    ['hour', 3_600],
    ['minute', 60],
];

const inUnits = (
    iso: string,
    now: number
): { unit: Intl.RelativeTimeFormatUnit; amount: number } | null => {
    const seconds = (now - Date.parse(iso)) / 1000;
    if (Number.isNaN(seconds)) return null;
    const [unit, size] = UNITS.find(([, length]) => seconds >= length) ?? UNITS[UNITS.length - 1];
    return { unit, amount: Math.max(1, Math.floor(seconds / size)) };
};

/** How long someone has waited: `2 hours`, `14 días`. */
export const waitedFor = (iso: string, lang: string, now = Date.now()): string => {
    const time = inUnits(iso, now);
    return time
        ? new Intl.NumberFormat(lang, {
              style: 'unit',
              unit: time.unit,
              unitDisplay: 'long',
          }).format(time.amount)
        : '';
};

/** When something was last touched: `yesterday`, `hace 3 horas`. Days follow the calendar, not 24 hours. */
export const lastTouched = (iso: string, lang: string, now = Date.now()): string => {
    const time = inUnits(iso, now);
    if (!time) return '';
    const midnight = (ms: number): number => new Date(ms).setHours(0, 0, 0, 0);
    const nights = Math.round((midnight(now) - midnight(Date.parse(iso))) / 86_400_000);
    const byDay = nights > 0 && nights < 30;
    return new Intl.RelativeTimeFormat(lang, { numeric: 'auto' }).format(
        byDay ? -nights : -time.amount,
        byDay ? 'day' : time.unit
    );
};

const NEW_ACCOUNT_DAYS = 30;

/** Accounts of the last month. An older one without checks yet this month has seen the first steps. */
export const isRecentAccount = (createdAt: string | null, now = Date.now()): boolean => {
    const opened = Date.parse(createdAt ?? '');
    return !Number.isNaN(opened) && now - opened < NEW_ACCOUNT_DAYS * 86_400_000;
};
