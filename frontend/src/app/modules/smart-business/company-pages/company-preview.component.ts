import { NgClass, NgStyle } from '@angular/common';
import {
    AfterViewInit,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    ElementRef,
    inject,
    Input,
    OnChanges,
    OnDestroy,
    SimpleChanges,
    ViewChild,
} from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { Subscription } from 'rxjs';

import { Backdrop, backdropOf, backdropPalette } from 'app/shared/backdrop/backdrop';
import { PageBackdropComponent } from 'app/shared/backdrop/page-backdrop.component';
import { v4Palette } from 'app/modules/smart-enroll/projects/setup/preview/preview-v4/v4-palette';
import { FileSheet, ICONS, SEAL_ICONS, SEAL_KEYS, SEAL_SHAPE, SealKey } from './company-art';
import { CompanyFileComponent } from './company-file.component';
import { CompanyBackground, companyBackgroundOf, streetColors } from './company-scene';
import { CompanySceneComponent } from './company-scene.component';
import { OwnerRingComponent, PersonState } from './owner-ring.component';
import { PaperArtComponent, PaperKind } from './paper-art.component';

export const COMPANY_SCREENS = ['start', 'company', 'papers', 'owners', 'done'] as const;

export type CompanyScreen = (typeof COMPANY_SCREENS)[number];
export type CompanyDevice = 'computer' | 'phone';

/** The size each device is drawn at. The whole page is then made smaller to fit the panel. */
const FRAMES: Record<CompanyDevice, { height: number; maxScale: number; width: number }> = {
    computer: { width: 1280, height: 800, maxScale: 1 },
    phone: { width: 390, height: 800, maxScale: 0.8 },
};

interface Shown {
    done: SealKey[];
    /** The words beside the file. */
    said: string;
    saidSub: string;
    sheets: FileSheet[];
    step: number;
}

const SHOWN: Record<CompanyScreen, Shown> = {
    start: { done: [], said: 'aside.start', saidSub: 'aside.startSub', sheets: [], step: 0 },
    company: { done: [], said: 'aside.which', saidSub: 'aside.whichSub', sheets: ['record'], step: 1 },
    papers: { done: ['company'], said: 'aside.open', saidSub: 'aside.openSub', sheets: ['record'], step: 2 },
    owners: { done: ['company', 'papers'], said: 'owners.aside', saidSub: 'owners.asideSub', sheets: ['record', 'papers'], step: 4 },
    done: { done: [...SEAL_KEYS], said: 'approved.aside', saidSub: 'approved.asideSub', sheets: ['record', 'papers', 'owners'], step: 0 },
};

/** What each step of the setup is about. */
const SCREEN_OF_STEP: CompanyScreen[] = ['start', 'company', 'papers', 'owners', 'done', 'start'];

/** An invented company, as in the tour of these pages. */
const SAMPLE = {
    address: 'Av. Roble 120, Bogotá',
    country: 'Colombia',
    founded: new Date(2019, 2, 14),
    name: 'Tostadora Luna Clara',
    owners: [
        { initials: 'VM', name: 'Valeria Montes Ruiz', share: 47, state: 'done' },
        { initials: 'IC', name: 'Inés Cerro Alto', share: 28, state: 'invited' },
        { initials: 'DS', name: 'Diego Salas Prieto', share: 25, state: 'invited' },
    ] as { initials: string; name: string; share: number; state: PersonState }[],
    representative: 'Valeria Montes Ruiz',
    taxNumber: '900000000-0',
};

const PAPER_KINDS: Record<string, PaperKind> = {
    bank_document: 'bank',
    business_document: 'deed',
    proof_of_address: 'address',
    tax_document: 'tax',
};

/** The pages where a company verifies, with this project's name, color and background. */
@Component({
    selector: 'company-preview',
    standalone: true,
    imports: [
        CompanyFileComponent,
        CompanySceneComponent,
        MatIconModule,
        NgClass,
        NgStyle,
        OwnerRingComponent,
        PageBackdropComponent,
        PaperArtComponent,
        TranslocoModule,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrl: './company-preview.component.scss',
    templateUrl: './company-preview.component.html',
})
export class CompanyPreviewComponent implements AfterViewInit, OnChanges, OnDestroy {
    @Input({ required: true }) form!: FormGroup;
    @Input() stepIndex = 0;

    @ViewChild('stage') stageRef?: ElementRef<HTMLElement>;

    readonly devices: { icon: string; id: CompanyDevice; label: string }[] = [
        { icon: 'computer', id: 'computer', label: 'desktop' },
        { icon: 'smartphone', id: 'phone', label: 'mobile' },
    ];
    readonly icons = ICONS;
    readonly off = 'text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-gray-800';
    readonly on = 'bg-stone-900 text-white dark:bg-white dark:text-stone-900';
    /** Where the texts of the pages are. */
    readonly page = 'smartBusiness.companyPages.page.';
    readonly sample = SAMPLE;
    readonly screens = COMPANY_SCREENS;
    readonly sealIcons = SEAL_ICONS;
    readonly sealKeys = SEAL_KEYS;
    readonly sealShape = SEAL_SHAPE;
    readonly startRows = [
        { icon: SEAL_ICONS.company, key: 'number' },
        { icon: SEAL_ICONS.papers, key: 'papers' },
        { icon: SEAL_ICONS.owners, key: 'owners' },
        { icon: ICONS.id, key: 'you' },
    ];

    readonly today = new Date();

    background: CompanyBackground = 'scene';
    colors: Record<string, string> = {};
    device: CompanyDevice = 'computer';
    gradient: Backdrop = 'solid';
    papers: { kind: PaperKind; label: string }[] = [];
    picture = '';
    scale = 0.4;
    screen: CompanyScreen = 'start';

    private readonly _cdr = inject(ChangeDetectorRef);
    private readonly _transloco = inject(TranslocoService);
    private _changes?: Subscription;
    private _resizes?: ResizeObserver;

    get frame(): { height: number; maxScale: number; width: number } {
        return FRAMES[this.device];
    }

    get language(): string {
        return this._transloco.getActiveLang();
    }

    get project(): string {
        return this.form.get('name')?.value?.trim() || 'Verifik';
    }

    get shown(): Shown {
        return SHOWN[this.screen];
    }

    /** What the strip of a phone says. */
    get stripName(): string {
        return this.screen === 'start' ? this.project : SAMPLE.name;
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['stepIndex']) this.screen = SCREEN_OF_STEP[this.stepIndex] || 'start';
        if (!changes['form']) return;

        this._changes?.unsubscribe();
        this._changes = this.form.valueChanges.subscribe(() => this._read());
        this._read();
    }

    ngAfterViewInit(): void {
        const stage = this.stageRef?.nativeElement;

        if (!stage || typeof ResizeObserver === 'undefined') return;

        this._resizes = new ResizeObserver(() => this._fit());
        this._resizes.observe(stage);
    }

    ngOnDestroy(): void {
        this._changes?.unsubscribe();
        this._resizes?.disconnect();
    }

    dateOf(date: Date): string {
        return new Intl.DateTimeFormat(this._transloco.getActiveLang(), { dateStyle: 'long' }).format(date);
    }

    isDone(key: SealKey): boolean {
        return this.shown.done.includes(key);
    }

    turn(device: CompanyDevice): void {
        this.device = device;
        this._fit();
    }

    private _read(): void {
        const branding = this.form.get('branding')?.value || {};
        const palette = v4Palette(branding.buttonColor, branding.buttonTextColor);

        this.picture = (branding.image || '').trim();
        this.background = companyBackgroundOf(branding.backgroundStyle, this.picture);
        this.gradient = backdropOf(this.background);
        this.colors = {
            ...palette,
            ...backdropPalette(this.gradient, palette),
            ...streetColors(palette['--field'], palette['--on-field']),
            ...(this.background === 'picture' ? { '--on-field': '#ffffff' } : {}),
        };
        this.papers = this._papersAsked();
        this._cdr.markForCheck();
    }

    /** The papers of the project's first country, as they are being set up. */
    private _papersAsked(): { kind: PaperKind; label: string }[] {
        const countries = this.form.get('projectFlow.business.documentTypes')?.value;
        const asked = (Array.isArray(countries) ? countries[0]?.configurations : null) || [];
        const categories = asked
            .filter((config: { active?: boolean }) => config?.active)
            .map((config: { documentCategory: string }) => config.documentCategory)
            .filter((category: string) => PAPER_KINDS[category]);

        return (categories.length ? categories : ['business_document', 'tax_document']).slice(0, 3).map((category: string) => ({
            kind: PAPER_KINDS[category],
            label: `smartEnrollProjects.setup.documents.category.${category}`,
        }));
    }

    private _fit(): void {
        const width = this.stageRef?.nativeElement.clientWidth || 0;

        if (!width) return;

        this.scale = Math.min(this.frame.maxScale, width / this.frame.width);
        this._cdr.markForCheck();
    }
}
