import { CommonModule } from '@angular/common';
import {
    AfterViewInit,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    ElementRef,
    Input,
    OnChanges,
    OnDestroy,
    OnInit,
    SimpleChanges,
    ViewChild,
    inject,
} from '@angular/core';
import { FormGroup } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { Subscription } from 'rxjs';

import { Backdrop, backdropOf, backdropPalette } from 'app/shared/backdrop/backdrop';
import { PageBackdropComponent } from 'app/shared/backdrop/page-backdrop.component';
import { DEFAULT_PHONE_COUNTRY_CODE } from 'app/core/constants/phone-country-codes.constant';
import { PreviewView } from '../../setup.service';
import { Branding } from '../../setup.types';
import { resolveLogoMetrics, VerifyLogoShape } from '../preview-verify-shell/verify-style';
import { PORTRAIT_PHOTO } from './v4-art.data';
import { V4ArtComponent } from './v4-art.component';
import { v4Palette } from './v4-palette';
import { V4_STEP_ICONS, V4PassComponent, V4Seal } from './v4-pass.component';

export type V4PreviewScreen = 'contact' | 'otp' | 'consent' | 'ready' | 'front' | 'selfie' | 'submitted';
export type V4PreviewDevice = 'computer' | 'phone';

type DocumentCategory = 'license' | 'government_id' | 'passport';

interface DocumentTypeValue {
    configurations?: Array<{ active?: boolean; documentCategory?: string }>;
    country?: string;
}

/** The size each device is drawn at. The whole page is then made smaller to fit the panel. */
const FRAMES: Record<V4PreviewDevice, { height: number; maxScale: number; width: number }> = {
    computer: { width: 1280, height: 800, maxScale: 1 },
    phone: { width: 390, height: 800, maxScale: 0.85 },
};

const CATEGORIES: DocumentCategory[] = ['license', 'government_id', 'passport'];

const CATEGORY_LABELS: Record<DocumentCategory, string> = {
    license: 'smart_enroll.verify.license',
    government_id: 'smart_enroll.verify.nationalId',
    passport: 'smart_enroll.verify.passport',
};

/** An invented person, shown once the sign-up form is behind. */
const SAMPLE = { email: 'ana@example.com', firstName: 'Ana', lastName: 'Torres', phone: '300 555 0134' };

/** The v4 sign-up pages with the project's own name, logo and color, drawn while the project is being set up. */
@Component({
    selector: 'preview-v4',
    standalone: true,
    imports: [CommonModule, PageBackdropComponent, TranslocoModule, V4ArtComponent, V4PassComponent],
    templateUrl: './preview-v4.component.html',
    styleUrls: ['./preview-v4.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreviewV4Component implements OnInit, OnChanges, AfterViewInit, OnDestroy {
    @Input() branding: Branding | null = null;
    @Input() device: V4PreviewDevice = 'phone';
    @Input() flowOrder: 'contact_first' | 'consent_first' = 'contact_first';
    @Input() form: FormGroup | null = null;
    /** A HumanID project ends on its own page, which v4 doesn't change, so the preview stops before it. */
    @Input() humanAuthn = false;
    @Input() view: PreviewView = 'signup';

    @ViewChild('stage') stageRef?: ElementRef<HTMLElement>;

    readonly categoryLabels = CATEGORY_LABELS;
    readonly icons = V4_STEP_ICONS;
    readonly otpSample = ['4', '8', '2', '9', '1', '6'];

    activeScreen: V4PreviewScreen = 'contact';
    logoShape: VerifyLogoShape = 'compact';
    scale = 1;

    private _cdr = inject(ChangeDetectorRef);
    private _formSub: Subscription | null = null;
    private _resizes: ResizeObserver | null = null;

    ngOnInit(): void {
        this.activeScreen = this._screenFor(this.view);
        this._watchForm();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['form'] && !changes['form'].firstChange) this._watchForm();
        if (changes['view'] && !changes['view'].firstChange) this.activeScreen = this._screenFor(this.view);
        if (changes['flowOrder'] && !changes['flowOrder'].firstChange && this.view === 'signup') {
            this.activeScreen = this._screenFor(this.view);
        }
        if (changes['device'] && !changes['device'].firstChange) this._fit();
        this._keepScreenAllowed();
    }

    ngAfterViewInit(): void {
        const stage = this.stageRef?.nativeElement;

        if (!stage || typeof ResizeObserver === 'undefined') return;

        this._resizes = new ResizeObserver(() => this._fit());
        this._resizes.observe(stage);
    }

    ngOnDestroy(): void {
        this._formSub?.unsubscribe();
        this._resizes?.disconnect();
    }

    get frame(): { height: number; maxScale: number; width: number } {
        return FRAMES[this.device];
    }

    get palette(): Record<string, string> {
        const palette = v4Palette(this.branding?.buttonColor, this.branding?.buttonTextColor);

        return { ...palette, ...backdropPalette(this.backdrop, palette) };
    }

    get backdrop(): Backdrop {
        return backdropOf(this.branding?.backgroundStyle);
    }

    // What the project asks for -------------------------------------------------------------------------------------

    get projectName(): string {
        const name = this._value('name');

        return typeof name === 'string' && name.trim() ? name.trim() : 'Verifik';
    }

    /** The corner and the pass are white, so the logo made for white goes first. */
    get logo(): string | null {
        return this.branding?.logoOnWhite || this.branding?.logo || null;
    }

    /** A wide logo already spells the project's name. */
    get showBrandName(): boolean {
        return !this.logo || (this.logoShape !== 'wide' && this.logoShape !== 'ultrawide');
    }

    get asksEmail(): boolean {
        return this._value('projectFlow.signUpForm.email') !== false;
    }

    get asksPhone(): boolean {
        return Boolean(this._value('projectFlow.signUpForm.phone') ?? true);
    }

    get asksSplitName(): boolean {
        return (this._value('projectFlow.signUpForm.fullNameStyle') || 'separate') === 'separate';
    }

    get asksDocument(): boolean {
        return this._value('projectFlow.steps.document') !== 'skip';
    }

    get asksFace(): boolean {
        return this._value('projectFlow.steps.liveness') !== 'skip';
    }

    get canPickGateway(): boolean {
        return this.asksPhone && this._value('projectFlow.signUpForm.phoneGateway') === 'both';
    }

    get countryCode(): string {
        return this._value('projectFlow.signUpForm.countryCode') || DEFAULT_PHONE_COUNTRY_CODE;
    }

    get showAgreements(): boolean {
        return (
            this._value('projectFlow.signUpForm.showTermsAndConditions') !== false ||
            this._value('projectFlow.signUpForm.showPrivacyNotice') !== false
        );
    }

    get country(): string {
        return this._documentTypes.find((type) => type.country)?.country || '';
    }

    get categories(): DocumentCategory[] {
        const active = this._documentTypes
            .flatMap((type) => type.configurations || [])
            .filter((configuration) => configuration.active !== false)
            .map((configuration) => configuration.documentCategory);
        const allowed = CATEGORIES.filter((category) => active.includes(category));

        return allowed.length ? allowed : CATEGORIES;
    }

    // The pages ----------------------------------------------------------------------------------------------------

    get screens(): V4PreviewScreen[] {
        const signUp: V4PreviewScreen[] = this.asksEmail || this.asksPhone ? ['contact', 'otp'] : ['contact'];
        const consent: V4PreviewScreen[] = this.asksDocument || this.asksFace ? ['consent'] : [];
        const start = this.flowOrder === 'consent_first' ? [...consent, ...signUp] : [...signUp, ...consent];

        return [
            ...start,
            ...(this.asksDocument ? (['ready', 'front'] as const) : []),
            ...(this.asksFace ? (['selfie'] as const) : []),
            ...(this.humanAuthn ? [] : (['submitted'] as const)),
        ];
    }

    /** The same four layouts as the real pages. A computer always shows the pass beside the step. */
    get layout(): 'pass' | 'plain' | 'camera' | 'finale' {
        if (this.activeScreen === 'contact' || this.activeScreen === 'consent') return 'pass';
        if (this.activeScreen === 'front') return 'camera';

        return this.activeScreen === 'submitted' ? 'finale' : 'plain';
    }

    get step(): { step: number; total: number } | null {
        const isEarlyConsent = this.activeScreen === 'consent' && this.flowOrder === 'consent_first';
        const steps = ['contact'];

        if (isEarlyConsent) return null;
        if (this.asksDocument || this.asksFace) steps.push('consent');
        else steps.push('otp');
        if (this.asksDocument) steps.push('document');
        if (this.asksFace) steps.push('selfie');

        const group = this.activeScreen === 'ready' || this.activeScreen === 'front' ? 'document' : this.activeScreen;
        const at = group === 'submitted' ? steps.length : group === 'otp' && !steps.includes('otp') ? 1 : steps.indexOf(group) + 1;

        return { step: at, total: steps.length };
    }

    get passName(): string {
        return this._isPast('contact') ? `${SAMPLE.firstName} ${SAMPLE.lastName}` : '';
    }

    get passLines(): string[] {
        const isFilled = this._isPast('contact');
        const lines: string[] = [];

        if (this.asksEmail) lines.push(isFilled ? SAMPLE.email : '');
        if (this.asksPhone) lines.push(isFilled ? `${this.countryCode} ${SAMPLE.phone}` : '');

        return lines;
    }

    get passPhoto(): string | null {
        return this.asksFace && this.activeScreen === 'submitted' ? PORTRAIT_PHOTO : null;
    }

    get seals(): V4Seal[] {
        const seals: V4Seal[] = [];
        const isContactDone = this._isPast('otp');

        if (this.asksEmail) seals.push({ key: 'email', isDone: isContactDone });
        if (this.asksPhone) seals.push({ key: 'phone', isDone: isContactDone });
        if (!seals.length) seals.push({ key: 'contact', isDone: this._isPast('contact') });
        if (this.asksDocument) seals.push({ key: 'document', isDone: this._isPast('front') });
        if (this.asksFace) seals.push({ key: 'selfie', isDone: this.activeScreen === 'submitted' });

        return seals;
    }

    get codeTarget(): string {
        return this.asksEmail ? SAMPLE.email : `${this.countryCode} ${SAMPLE.phone}`;
    }

    get headline(): { sub: string; title: string } {
        if (this.activeScreen === 'submitted') return { sub: 'asideDoneSub', title: 'asideDone' };

        return this.passName ? { sub: 'asideHiSub', title: 'asideHi' } : { sub: 'asideStartSub', title: 'asideStart' };
    }

    get words(): { name: string; project: string } {
        return { name: SAMPLE.firstName, project: this.projectName };
    }

    selectScreen(screen: V4PreviewScreen): void {
        this.activeScreen = screen;
        this._cdr.markForCheck();
    }

    move(by: 1 | -1): void {
        const { screens } = this;
        const next = screens.indexOf(this.activeScreen) + by;

        this.selectScreen(screens[(next + screens.length) % screens.length]);
    }

    onLogoLoad(event: Event): void {
        const image = event.target as HTMLImageElement;

        this.logoShape = resolveLogoMetrics(image.naturalWidth, image.naturalHeight).shape;
        this._cdr.markForCheck();
    }

    private get _documentTypes(): DocumentTypeValue[] {
        const types = this._value('projectFlow.documents.documentTypes');

        return Array.isArray(types) ? types : [];
    }

    private _value(path: string): any {
        return this.form?.get(path)?.value;
    }

    private _isPast(screen: V4PreviewScreen): boolean {
        const at = this.screens.indexOf(screen);

        return at >= 0 && this.screens.indexOf(this.activeScreen) > at;
    }

    private _watchForm(): void {
        this._formSub?.unsubscribe();
        this._formSub =
            this.form?.valueChanges.subscribe(() => {
                this._keepScreenAllowed();
                this._cdr.markForCheck();
            }) || null;
    }

    private _keepScreenAllowed(): void {
        if (!this.screens.includes(this.activeScreen)) this.activeScreen = this._screenFor(this.view);
    }

    private _screenFor(view: PreviewView): V4PreviewScreen {
        const { screens } = this;
        const wanted: Partial<Record<PreviewView, V4PreviewScreen>> = {
            'document-upload': 'ready',
            'document-scan': 'front',
            'document-result': 'front',
            liveness: 'selfie',
            'liveness-result': 'submitted',
            'human-id-access': 'selfie',
            'human-id-result': 'submitted',
        };
        const screen = wanted[view];

        if (!screen) return screens[0];

        return screens.includes(screen) ? screen : screens[screens.length - 1];
    }

    private _fit(): void {
        const width = this.stageRef?.nativeElement.clientWidth || 0;

        if (!width) return;

        const next = Math.min(this.frame.maxScale, width / this.frame.width);

        if (Math.abs(next - this.scale) < 0.001) return;

        this.scale = next;
        this._cdr.markForCheck();
    }
}
