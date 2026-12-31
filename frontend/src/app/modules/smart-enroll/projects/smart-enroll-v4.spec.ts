// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { ChangeDetectorRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';
import { TranslocoService } from '@jsverse/transloco';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { savedBackgroundOf } from 'app/shared/backdrop/backdrop';
import { environment } from '../../../../environments/environment';
import { environment as production } from '../../../../environments/environment.prod';
import { environment as staging } from '../../../../environments/environment.staging';
import en from '../../../../../public/i18n/en.json';
import es from '../../../../../public/i18n/es.json';
import fr from '../../../../../public/i18n/fr.json';
import ja from '../../../../../public/i18n/ja.json';
import ko from '../../../../../public/i18n/ko.json';
import pt from '../../../../../public/i18n/pt.json';
import zh from '../../../../../public/i18n/zh.json';
import { canChooseV4, enrollmentSegment, flowEnrollmentClient, readEnrollmentClient } from './enrollment-client.util';
import { PreviewV4Component } from './setup/preview/preview-v4/preview-v4.component';
import { contrastRatio, V4_DEFAULT_FIELD, v4Palette } from './setup/preview/preview-v4/v4-palette';
import { SetupHostComponent } from './setup/setup-host.component';
import { SetupUserInterfaceComponent } from './setup/steps/user-interface/user-interface.component';
import { VerifyBackgroundPickerComponent } from './setup/steps/user-interface/verify-background-picker.component';
import { VerifyStylePickerComponent } from './verify-style-picker.component';

const saved = (settings: Record<string, string>) => ({ onboardingSettings: settings, type: 'onboarding' });

const setAvailable = (value: boolean): void => {
    (environment as { smartEnrollV4Available: boolean }).smartEnrollV4Available = value;
};

const createForm = (settings: Record<string, string> = {}, flow: Record<string, unknown> = {}): FormGroup =>
    new FormGroup({
        name: new FormControl('Aurora'),
        target: new FormControl(flow['target'] ?? 'personal'),
        branding: new FormGroup({
            backgroundStyle: new FormControl(flow['backgroundStyle'] ?? 'solid'),
            buttonColor: new FormControl(flow['buttonColor'] ?? '#3f3f46'),
            buttonTextColor: new FormControl('#ffffff'),
            logo: new FormControl('https://example.com/white.png'),
            logoOnWhite: new FormControl(null),
        }),
        projectFlow: new FormGroup({
            type: new FormControl(flow['type'] ?? 'onboarding'),
            onboardingSettings: new FormGroup({
                enrollmentClient: new FormControl(settings['enrollmentClient'] ?? 'v2'),
                verifyStyle: new FormControl(settings['verifyStyle'] ?? 'a'),
            }),
            signUpForm: new FormGroup({ email: new FormControl(true), phone: new FormControl(flow['phone'] ?? true) }),
            steps: new FormGroup({
                document: new FormControl(flow['document'] ?? 'mandatory'),
                liveness: new FormControl(flow['liveness'] ?? 'mandatory'),
            }),
        }),
    });

beforeAll(() => {
    try {
        TestBed.initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    } catch {
        // Environment already initialized
    }
});

beforeEach(() => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
        providers: [
            { provide: ChangeDetectorRef, useValue: { markForCheck: vi.fn() } },
            { provide: MatSnackBar, useValue: { open: vi.fn() } },
            { provide: TranslocoService, useValue: { translate: (key: string) => key } },
        ],
    });
});

afterEach(() => setAvailable(true));

describe('SmartEnroll v4: links and where it is offered', () => {
    it('links a v4 project to /v4, also with a style still saved behind it', () => {
        const flow = saved({ enrollmentClient: 'v4', verifyStyle: 'a' });

        expect(enrollmentSegment(readEnrollmentClient(flow))).toBe('v4');
        expect(enrollmentSegment(flowEnrollmentClient({ ...flow, humanAuthn: { enabled: true } }))).toBe('v4');
    });

    it('keeps the links of every other project', () => {
        expect(enrollmentSegment(flowEnrollmentClient(saved({ verifyStyle: 'c' })))).toBe('verify');
        expect(enrollmentSegment(flowEnrollmentClient(saved({ enrollmentClient: 'legacy' })))).toBe('sign-up');
        expect(enrollmentSegment(flowEnrollmentClient({ type: 'humanAuthn' }))).toBe('verify');
        expect(enrollmentSegment(flowEnrollmentClient(null))).toBe('sign-up');
    });

    it('is never offered or linked where v4 is not hosted', () => {
        setAvailable(false);

        expect(canChooseV4('onboarding', 'personal')).toBe(false);
        expect(flowEnrollmentClient(saved({ enrollmentClient: 'v4' }))).toBe('v2');
    });

    it('is closed in the production build outside our own staging and sandbox addresses', () => {
        expect(production.smartEnrollV4Available).toBe(false);
        expect(staging.smartEnrollV4Available).toBe(false);
    });

    it('is only for people who sign up, not companies, logins or HumanID projects', () => {
        expect(canChooseV4('onboarding', 'personal')).toBe(true);
        expect(canChooseV4('onboarding', 'business')).toBe(false);
        expect(canChooseV4('login', 'personal')).toBe(false);
        expect(canChooseV4('humanAuthn', 'personal')).toBe(false);
        expect(canChooseV4('smartlink', 'personal')).toBe(false);
    });
});

describe('SmartEnroll v4: what the setup saves', () => {
    const payload = (settings: Record<string, string>, before: string, flow: Record<string, string> = {}) =>
        (SetupHostComponent.prototype as any)._enrollmentClientPayload.call(
            { _savedEnrollmentClient: before, _savedFlowOrder: '' },
            { type: 'onboarding', target: 'personal', onboardingSettings: settings, ...flow }
        ).onboardingSettings;

    it('saves v4 and keeps the style as the way back', () => {
        expect(payload({ enrollmentClient: 'v4', verifyStyle: 'b' }, 'v2')).toEqual({ enrollmentClient: 'v4', verifyStyle: 'b' });
    });

    it('goes back from v4 to a style, or to the first pages', () => {
        expect(payload({ enrollmentClient: 'v2', verifyStyle: 'b' }, 'v4')).toEqual({ enrollmentClient: 'v2', verifyStyle: 'b' });
        expect(payload({ enrollmentClient: '', verifyStyle: '' }, 'v4')).toEqual({ enrollmentClient: 'legacy' });
    });

    it('never sends v4 where it is not hosted, or for a company', () => {
        expect(payload({ enrollmentClient: 'v4', verifyStyle: 'a' }, 'v2', { target: 'business' }).enrollmentClient).toBe('v2');
        setAvailable(false);
        expect(payload({ enrollmentClient: 'v4', verifyStyle: 'a' }, 'v2').enrollmentClient).toBe('v2');
    });

    it('sends nothing new for a project that never chose a design', () => {
        expect(payload({ enrollmentClient: '', verifyStyle: '' }, '')).toBeUndefined();
    });
});

describe('SmartEnroll v4: the User interface step', () => {
    const open = (form: FormGroup) => {
        const step = TestBed.runInInjectionContext(() => new SetupUserInterfaceComponent());
        const picker = TestBed.runInInjectionContext(() => new VerifyStylePickerComponent());

        step.form = form;
        step.ngOnInit();
        picker.control = step.verifyStyleControl;
        picker.clientControl = step.enrollmentClientControl;
        picker.offersV4 = step.offersV4;

        return { picker, step };
    };

    it('chooses v4 without touching the saved style, and again changes nothing', () => {
        const { picker, step } = open(createForm());

        picker.chooseV4();
        picker.chooseV4();

        expect(step.isV4).toBe(true);
        expect(picker.selected()).toBe('v4');
        expect(step.verifyStyleControl?.value).toBe('a');
    });

    it('goes back to the style saved behind v4 with one click', () => {
        const { picker, step } = open(createForm({ enrollmentClient: 'v4', verifyStyle: 'a' }));

        picker.choose('a');

        expect(step.isV4).toBe(false);
        expect(step.enrollmentClientControl?.value).toBe('v2');
        expect(picker.selected()).toBe('a');
    });

    it("starts from v4's blue only when the project never picked a color", () => {
        for (const [before, after] of [
            ['#3f3f46', V4_DEFAULT_FIELD],
            ['#9fe870', V4_DEFAULT_FIELD],
            ['#c0392b', '#c0392b'],
        ]) {
            const { picker, step } = open(createForm({}, { buttonColor: before }));

            picker.chooseV4();

            expect(step.brandingFormGroup?.get('buttonColor')?.value).toBe(after);
        }
    });

    it('saves the second logo in its own field and can take it away', () => {
        const { step } = open(createForm({ enrollmentClient: 'v4' }));

        step.onAttachmentUploaded('logoOnWhite', { attachment: { name: 'dark.png', url: 'https://example.com/dark.png' } as any });
        expect(step.form.value.branding).toMatchObject({ logo: 'https://example.com/white.png', logoOnWhite: 'https://example.com/dark.png' });

        step.clearImage('logoOnWhite');
        expect(step.form.value.branding.logoOnWhite).toBeFalsy();
    });

    it('is not offered in the setups that share this step', () => {
        expect(open(createForm({}, { type: 'login' })).step.offersV4).toBe(false);
        expect(open(createForm({}, { target: 'business' })).step.offersV4).toBe(false);
    });
});

describe('the background of the six looks', () => {
    const open = (settings: Record<string, string> = { enrollmentClient: 'v2' }, flow: Record<string, unknown> = {}) => {
        const step = TestBed.runInInjectionContext(() => new SetupUserInterfaceComponent());

        step.form = createForm(settings, flow);
        (step.form.get('branding') as FormGroup).addControl('image', new FormControl(flow['image'] ?? ''));
        step.ngOnInit();

        return step;
    };

    it('is picked in the six looks only', () => {
        expect(open().isV3).toBe(true);
        expect(open({ enrollmentClient: '', verifyStyle: 'd' }).isV3).toBe(true);
        expect(open({ enrollmentClient: '', verifyStyle: '' }, { type: 'humanAuthn' }).isV3).toBe(true);
        expect(open({ enrollmentClient: '', verifyStyle: '' }).isV3).toBe(false);
        expect(open({ enrollmentClient: 'v4' }).isV3).toBe(false);
        expect(open({}, { type: 'login' }).isV3).toBe(false);
        expect(open({}, { type: 'smartlink' }).isV3).toBe(false);
        expect(open({}, { target: 'business' }).isV3).toBe(false);
    });

    it('asks for a picture when the project has one or wants one', () => {
        expect(open().hasPictureBackground).toBe(false);
        expect(open({}, { image: 'https://example.com/a.jpg' }).hasPictureBackground).toBe(true);
        expect(open({}, { image: 'https://example.com/a.jpg', backgroundStyle: 'silk' }).hasPictureBackground).toBe(false);
        expect(open({}, { backgroundStyle: 'picture' }).hasPictureBackground).toBe(true);
    });

    it('saves the choice in its own field and keeps the picture', () => {
        const step = open({}, { image: 'https://example.com/a.jpg' });
        const picker = TestBed.runInInjectionContext(() => new VerifyBackgroundPickerComponent());

        picker.control = step.backgroundStyleControl!;
        picker.picture = 'https://example.com/a.jpg';
        expect(picker.chosen).toBe('picture');
        picker.choose('scene');
        expect(picker.chosen).toBe('scene');
        expect(step.form.value.branding).toMatchObject({ backgroundStyle: 'scene', image: 'https://example.com/a.jpg' });
        expect(step.form.dirty).toBe(true);
    });

    it('is not erased by opening the setup', () => {
        for (const saved of ['scene', 'picture', 'plain', 'silk', 'solid']) expect(savedBackgroundOf(saved)).toBe(saved);
        expect(savedBackgroundOf('unknown')).toBe('solid');
        expect(savedBackgroundOf(null)).toBe('solid');
    });

    it('has its words in every language', () => {
        for (const words of [en, es, fr, ja, ko, pt, zh]) {
            const styles = words.backgroundStyle as Record<string, string>;

            for (const key of ['stageTitle', 'stageSubtitle', 'scene', 'scene_detail', 'picture', 'picture_detail', 'plain', 'plain_detail']) expect(styles[key]).toBeTruthy();
            expect(Object.keys(words.smart_enroll.verify.rail)).toEqual(['contact', 'document', 'selfie', 'done']);
        }
    });
});

describe('SmartEnroll v4: the preview', () => {
    const open = (flow: Record<string, unknown> = {}, inputs: Partial<PreviewV4Component> = {}) => {
        const preview = TestBed.runInInjectionContext(() => new PreviewV4Component());

        Object.assign(preview, { form: createForm({ enrollmentClient: 'v4' }, flow) }, inputs);
        preview.ngOnInit();

        return preview;
    };

    it('shows the logo made for white first', () => {
        const preview = open({}, { branding: { backgroundColor: '#fff', logo: 'white.png', logoOnWhite: 'dark.png' } });

        expect(preview.logo).toBe('dark.png');
        preview.branding = { backgroundColor: '#fff', logo: 'white.png', logoOnWhite: '' };
        expect(preview.logo).toBe('white.png');
    });

    it('draws the background the project picked, and the plain color otherwise', () => {
        const plain = open({}, { branding: { backgroundColor: '#fff', buttonColor: '#2642ff', buttonTextColor: '#ffffff' } });

        expect(plain.backdrop).toBe('solid');
        expect(plain.palette).toEqual(v4Palette('#2642ff', '#ffffff'));
        plain.branding = { ...plain.branding!, backgroundStyle: 'silk' };
        expect(plain.backdrop).toBe('silk');
        expect(plain.palette['--button']).toBe('#2642ff');
    });

    it('walks through the steps the project asks for, in its order', () => {
        expect(open().screens).toEqual(['contact', 'otp', 'consent', 'ready', 'front', 'selfie', 'submitted']);
        expect(open({ document: 'skip' }).screens).toEqual(['contact', 'otp', 'consent', 'selfie', 'submitted']);
        expect(open({ document: 'skip', liveness: 'skip' }).screens).toEqual(['contact', 'otp', 'submitted']);
        expect(open({}, { flowOrder: 'consent_first' }).screens.slice(0, 3)).toEqual(['consent', 'contact', 'otp']);
        expect(open({}, { humanAuthn: true }).screens).not.toContain('submitted');
    });

    it('fills in the pass and its seals on the way', () => {
        const preview = open({ phone: false });

        expect([preview.passName, preview.passPhoto, preview.seals.filter((seal) => seal.isDone).length]).toEqual(['', null, 0]);
        preview.selectScreen('selfie');
        expect(preview.seals.map((seal) => [seal.key, seal.isDone])).toEqual([['email', true], ['document', true], ['selfie', false]]);
        preview.selectScreen('submitted');
        expect(preview.seals.every((seal) => seal.isDone)).toBe(true);
        expect(preview.passPhoto).toContain('data:image/svg+xml');
    });

    it('numbers the steps like the real pages', () => {
        const preview = open();
        const steps = preview.screens.slice(0, -1).map((screen) => {
            preview.selectScreen(screen);
            return preview.step?.step;
        });

        expect(steps).toEqual([1, 1, 2, 3, 3, 4]);
        expect(preview.step?.total).toBe(4);
    });

    it('leaves a page the project no longer asks for', () => {
        const preview = open({}, { view: 'document-scan' });

        expect(preview.activeScreen).toBe('front');
        preview.form?.get('projectFlow.steps.document')?.setValue('skip');
        expect(preview.screens).toContain(preview.activeScreen);
    });

    it('keeps text readable on any project color', () => {
        for (const color of ['#9fe870', '#adff02', '#000000', '#ff7a00', '#808080', '#ffffff', '', null]) {
            const palette = v4Palette(color, '#ffffff');

            expect(contrastRatio(palette['--on-field'], palette['--field'])).toBeGreaterThanOrEqual(4.5);
        }
    });

    it('has every text in the seven languages', () => {
        const keys = (value: object, path = ''): string[] =>
            Object.entries(value).flatMap(([key, item]) => (typeof item === 'object' ? keys(item, `${path}${key}.`) : [`${path}${key}`]));
        const texts = (file: any) => file.smart_enroll.v4;

        for (const file of [es, fr, ja, ko, pt, zh]) {
            expect(keys(texts(file)).sort()).toEqual(keys(texts(en)).sort());
            expect((file as any).smartEnrollProjects.setup.ui.images.logoOnWhite).toBeTruthy();
            expect((file as any).smartEnrollProjects.setup.integrations.verifyStyle.names.v4).toBeTruthy();
        }
    });
});
