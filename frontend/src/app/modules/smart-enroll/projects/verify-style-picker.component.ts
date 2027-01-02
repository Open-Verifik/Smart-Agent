import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnDestroy, OnInit, inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { Subject, takeUntil } from 'rxjs';

import { VerifySceneComponent } from './setup/preview/preview-verify-shell/verify-scene.component';
import { v4Palette } from './setup/preview/preview-v4/v4-palette';

interface StylePreview {
    id: 'a' | 'b' | 'c' | 'd' | 'e' | 'f';
    card: string;
    ink: string;
    titleFont: string;
    titleWeight: string;
    titleTransform: string;
    titleTracking: string;
    button: string;
    buttonText: string;
    buttonRadius: string;
    buttonBorder: string;
}

const STYLES: StylePreview[] = [
    {
        id: 'a',
        card: '#ffffff',
        ink: '#0e0f0c',
        titleFont: '"Inter", sans-serif',
        titleWeight: '900',
        titleTransform: 'none',
        titleTracking: '-0.04em',
        button: '#9fe870',
        buttonText: '#163300',
        buttonRadius: '999px',
        buttonBorder: '0',
    },
    {
        id: 'b',
        card: '#ffffff',
        ink: '#000000',
        titleFont: '"Barlow Condensed", sans-serif',
        titleWeight: '700',
        titleTransform: 'uppercase',
        titleTracking: '-0.03em',
        button: '#000000',
        buttonText: '#ffffff',
        buttonRadius: '8px',
        buttonBorder: '0',
    },
    {
        id: 'c',
        card: '#fafafa',
        ink: '#1e1e1e',
        titleFont: '"Outfit", sans-serif',
        titleWeight: '600',
        titleTransform: 'none',
        titleTracking: '-0.03em',
        button: '#0d111b',
        buttonText: '#ffffff',
        buttonRadius: '999px',
        buttonBorder: '0',
    },
    {
        id: 'd',
        card: '#0a1730',
        ink: '#ffffff',
        titleFont: '"Space Grotesk", sans-serif',
        titleWeight: '600',
        titleTransform: 'none',
        titleTracking: '-0.02em',
        button: '#1c6cff',
        buttonText: '#ffffff',
        buttonRadius: '16px',
        buttonBorder: '0',
    },
    {
        id: 'e',
        card: '#ffffff',
        ink: '#151581',
        titleFont: '"Inter Tight", "Inter", sans-serif',
        titleWeight: '400',
        titleTransform: 'none',
        titleTracking: '-0.03em',
        button: '#ffffff',
        buttonText: '#151581',
        buttonRadius: '48px',
        buttonBorder: '1px solid #a1a1cd',
    },
    {
        id: 'f',
        card: '#ffffff',
        ink: '#000000',
        titleFont: '"Roboto Condensed", sans-serif',
        titleWeight: '900',
        titleTransform: 'none',
        titleTracking: '-0.033em',
        button: '#adff02',
        buttonText: '#000000',
        buttonRadius: '16px',
        buttonBorder: '1px solid #000000',
    },
];

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&family=Inter+Tight:wght@400&family=Inter:wght@400;900&family=Outfit:wght@600&family=Roboto+Condensed:wght@900&family=Space+Grotesk:wght@600&display=swap';

@Component({
    selector: 'verify-style-picker',
    standalone: true,
    imports: [CommonModule, TranslocoModule, VerifySceneComponent],
    templateUrl: './verify-style-picker.component.html',
    styleUrls: ['./verify-style-picker.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VerifyStylePickerComponent implements OnInit, OnDestroy {
    @Input() control: FormControl | null = null;
    /** Holds 'v4' when the project uses the pass design. The style stays saved behind it. */
    @Input() clientControl: FormControl | null = null;
    /** Only SmartEnroll can use v4, and only where it is already hosted. */
    @Input() offersV4 = false;
    /** The project's button color, so the drawn pass looks like theirs. */
    @Input() brandColor = '';
    /** The looks of a sign-in page, which says and draws something else than an enrollment. */
    @Input() isSignIn = false;

    readonly styles = STYLES;

    private _cdr = inject(ChangeDetectorRef);
    private _destroy$ = new Subject<void>();

    ngOnInit(): void {
        this._loadFonts();
        this.control?.valueChanges.pipe(takeUntil(this._destroy$)).subscribe(() => this._cdr.markForCheck());
        this.clientControl?.valueChanges.pipe(takeUntil(this._destroy$)).subscribe(() => this._cdr.markForCheck());
    }

    ngOnDestroy(): void {
        this._destroy$.next();
        this._destroy$.complete();
    }

    get isV4(): boolean {
        return this.offersV4 && this.clientControl?.value === 'v4';
    }

    get texts(): string {
        return this.isSignIn ? 'smartAccessSignIn.looks' : 'smartEnrollProjects.setup.integrations.verifyStyle';
    }

    get v4Color(): string {
        return v4Palette(this.brandColor)['--field'];
    }

    selected(): string {
        return this.isV4 ? 'v4' : String(this.control?.value || '');
    }

    chooseV4(): void {
        if (!this.clientControl || this.isV4) return;

        this.clientControl.setValue('v4');
        this.clientControl.markAsDirty();
        this.clientControl.markAsTouched();
    }

    choose(id: StylePreview['id']): void {
        if (!this.control) return;

        const next = this.selected() === id ? '' : id;
        this.control.setValue(next);
        this.control.markAsDirty();
        this.control.markAsTouched();
    }

    private _loadFonts(): void {
        if (document.getElementById('verify-style-picker-fonts')) return;

        const sheet = document.createElement('link');

        sheet.id = 'verify-style-picker-fonts';
        sheet.rel = 'stylesheet';
        sheet.href = FONT_HREF;
        document.head.appendChild(sheet);
    }
}
