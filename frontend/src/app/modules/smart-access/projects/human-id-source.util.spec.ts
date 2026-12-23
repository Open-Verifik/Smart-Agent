import { describe, expect, it } from 'vitest';
import type { EnrollProject } from '../../smart-enroll/projects/smart-enroll-projects.types';
import {
    isHumanIdSourceBlocking,
    normalizeLinkedProjects,
    pickHumanIdSourceId,
    resolveHumanIdSourceState,
    toHumanIdSourceOptions,
    verifiesContactWithCode,
    withHumanIdSource,
    type HumanIdSourceOption,
} from './human-id-source.util';

const project = (id: string, name: string, flow: Record<string, unknown> | null): EnrollProject =>
    ({
        _id: id,
        name,
        projectFlows: flow
            ? [{ _id: `${id}-flow`, type: 'onboarding', signUpForm: { email: true, emailGateway: 'mailgun' }, ...flow }]
            : [],
    }) as unknown as EnrollProject;

const option = (
    id: string,
    humanIdOn: boolean,
    active = true,
    verifiesContact = true,
    demoMode = false
): HumanIdSourceOption => ({
    id,
    name: id,
    humanIdOn,
    active,
    verifiesContact,
    demoMode,
});

describe('toHumanIdSourceOptions', () => {
    it('lists SmartEnroll projects for people, with the usable ones first', () => {
        const options = toHumanIdSourceOptions([
            project('p-off', 'Beta', { target: 'personal', status: 'active', humanAuthn: { enabled: false } }),
            project('p-draft', 'Alpha', { target: 'personal', status: 'draft', humanAuthn: { enabled: true } }),
            project('p-ready', 'Zeta', { target: 'personal', status: 'active', humanAuthn: { enabled: true } }),
        ]);

        expect(options.map((o) => o.id)).toEqual(['p-ready', 'p-draft', 'p-off']);
        expect(options[0]).toEqual({ id: 'p-ready', name: 'Zeta', active: true, humanIdOn: true, verifiesContact: true, demoMode: false });
    });

    it('leaves out business projects and projects with no sign-up flow', () => {
        const options = toHumanIdSourceOptions([
            project('biz', 'Business', { target: 'business', status: 'active', humanAuthn: { enabled: true } }),
            project('none', 'No flow', null),
            { _id: 'login', name: 'Sign-in', projectFlows: [{ _id: 'f', type: 'login', status: 'active' }] } as unknown as EnrollProject,
        ]);

        expect(options).toEqual([]);
    });

    it('treats HumanID as off unless it is explicitly on', () => {
        const [only] = toHumanIdSourceOptions([project('p', 'People', { target: 'personal', status: 'active' })]);

        expect(only.humanIdOn).toBe(false);
    });

    it('handles an empty or missing list', () => {
        expect(toHumanIdSourceOptions(null)).toEqual([]);
        expect(toHumanIdSourceOptions(undefined)).toEqual([]);
    });
});

describe('normalizeLinkedProjects', () => {
    it('keeps one entry per project, from ids, entries and populated projects', () => {
        expect(
            normalizeLinkedProjects(['a', { project: 'b', allowSignUpRedirect: true }, { project: { _id: 'c' } }, { project: 'a' }, null, ''])
        ).toEqual([
            { project: 'a', allowSignUpRedirect: false },
            { project: 'b', allowSignUpRedirect: true },
            { project: 'c', allowSignUpRedirect: false },
        ]);
    });

    it('returns an empty list for anything that is not a list', () => {
        expect(normalizeLinkedProjects(undefined)).toEqual([]);
        expect(normalizeLinkedProjects('a')).toEqual([]);
    });
});

describe('pickHumanIdSourceId', () => {
    const options = [option('ready', true), option('off', false)];

    it('picks the linked SmartEnroll project, preferring one that issues HumanIDs', () => {
        expect(pickHumanIdSourceId([{ project: 'off' }, { project: 'ready' }], options)).toBe('ready');
        expect(pickHumanIdSourceId([{ project: 'off' }], options)).toBe('off');
    });

    it('picks nothing when no SmartEnroll project is linked', () => {
        expect(pickHumanIdSourceId([], options)).toBeNull();
        expect(pickHumanIdSourceId([{ project: 'something-else' }], options)).toBeNull();
    });

    it('falls back to what the saved project reports while the list is not loaded', () => {
        const meta = [
            { _id: 'biz', flowType: 'onboarding' as const, target: 'business' as const },
            { _id: 'saved', flowType: 'onboarding' as const, target: 'personal' as const, humanAuthn: { mode: 'standard' } },
        ];

        expect(pickHumanIdSourceId([{ project: 'biz' }, { project: 'saved' }], [], meta)).toBe('saved');
        expect(pickHumanIdSourceId([{ project: 'biz' }], [], meta)).toBeNull();
    });
});

describe('withHumanIdSource', () => {
    it('replaces the previous source and keeps the other links', () => {
        const linked = [{ project: 'other', allowSignUpRedirect: false }, { project: 'old', allowSignUpRedirect: false }];

        expect(withHumanIdSource(linked, 'old', 'new')).toEqual([
            { project: 'other', allowSignUpRedirect: false },
            { project: 'new', allowSignUpRedirect: false },
        ]);
    });

    it('keeps the previous source when people are also sent there to sign up', () => {
        const linked = [{ project: 'old', allowSignUpRedirect: true }];

        expect(withHumanIdSource(linked, 'old', 'new')).toEqual([
            { project: 'old', allowSignUpRedirect: true },
            { project: 'new', allowSignUpRedirect: false },
        ]);
    });

    it('does not link the same project twice, and can clear the source', () => {
        expect(withHumanIdSource([{ project: 'a', allowSignUpRedirect: true }], null, 'a')).toEqual([{ project: 'a', allowSignUpRedirect: true }]);
        expect(withHumanIdSource([{ project: 'a', allowSignUpRedirect: false }], 'a', null)).toEqual([]);
    });
});

describe('resolveHumanIdSourceState', () => {
    const options = [option('ready', true), option('off', false), option('draft', true, false)];

    it('checks nothing when HumanID sign-in is off', () => {
        expect(resolveHumanIdSourceState(false, null, options, true)).toBe('off');
    });

    it('asks for a project when none is chosen, or the chosen one no longer exists', () => {
        expect(resolveHumanIdSourceState(true, null, options, true)).toBe('missing');
        expect(resolveHumanIdSourceState(true, 'deleted', options, true)).toBe('missing');
        expect(resolveHumanIdSourceState(true, null, [], false)).toBe('missing');
    });

    it('tells a project with HumanID off from one that is not live', () => {
        expect(resolveHumanIdSourceState(true, 'off', options, true)).toBe('human_id_off');
        expect(resolveHumanIdSourceState(true, 'draft', options, true)).toBe('inactive');
        expect(resolveHumanIdSourceState(true, 'ready', options, true)).toBe('ready');
    });

    it('does not judge the chosen project when the list could not be loaded', () => {
        expect(resolveHumanIdSourceState(true, 'ready', [], false)).toBe('unknown');
    });
});

describe('isHumanIdSourceBlocking', () => {
    it('blocks only when HumanID sign-in is on and no project can issue the HumanIDs', () => {
        expect(['missing', 'human_id_off', 'demo_mode', 'contact_unverified', 'inactive'].every((s) => isHumanIdSourceBlocking(s as never))).toBe(true);
        expect(['off', 'ready', 'unknown'].some((s) => isHumanIdSourceBlocking(s as never))).toBe(false);
    });
});

describe('sign-up that proves a contact', () => {
    const flow = (signUpForm: Record<string, unknown>) =>
        project('p', 'P', { target: 'personal', status: 'active', humanAuthn: { enabled: true }, signUpForm });

    it('needs a code sent to an email or a phone the form asks for', () => {
        expect(verifiesContactWithCode({ email: true, emailGateway: 'mailgun' })).toBe(true);
        expect(verifiesContactWithCode({ phone: true, phoneGateway: 'whatsapp' })).toBe(true);
        expect(verifiesContactWithCode({ email: true, emailGateway: 'none', phone: true, phoneGateway: 'none' })).toBe(false);
        expect(verifiesContactWithCode({ email: false, emailGateway: 'mailgun', phone: false, phoneGateway: 'sms' })).toBe(false);
        expect(verifiesContactWithCode(undefined)).toBe(false);
    });

    it('blocks a project that only collects the email and phone', () => {
        const options = toHumanIdSourceOptions([flow({ email: true, emailGateway: 'none', phone: true, phoneGateway: 'none' })]);

        expect(options[0].verifiesContact).toBe(false);
        expect(resolveHumanIdSourceState(true, 'p', options, true)).toBe('contact_unverified');
        expect(isHumanIdSourceBlocking('contact_unverified')).toBe(true);
    });

    it('prefers a linked project that proves a contact', () => {
        const options = [option('collects', true, true, false), option('proves', true)];
        const linked = [
            { project: 'collects', allowSignUpRedirect: false },
            { project: 'proves', allowSignUpRedirect: false },
        ];

        expect(pickHumanIdSourceId(linked, options)).toBe('proves');
    });
});

describe('a project in demo mode', () => {
    it('is blocked, and a linked project that is not in demo mode is preferred', () => {
        const [demo] = toHumanIdSourceOptions([
            {
                ...project('demo', 'Demo', { target: 'personal', status: 'active', humanAuthn: { enabled: true } }),
                demoMode: true,
            } as unknown as EnrollProject,
        ]);
        const linked = [
            { project: 'demo', allowSignUpRedirect: false },
            { project: 'real', allowSignUpRedirect: false },
        ];

        expect(demo.demoMode).toBe(true);
        expect(resolveHumanIdSourceState(true, 'demo', [demo], true)).toBe('demo_mode');
        expect(isHumanIdSourceBlocking('demo_mode')).toBe(true);
        expect(pickHumanIdSourceId(linked, [demo, option('real', true)])).toBe('real');
    });
});
