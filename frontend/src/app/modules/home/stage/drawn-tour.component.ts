import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { drawnTours, type DrawnTourId, PHOTO_SIZES, wordsOfDrawings } from './drawn-tours';
import { STAGE_ICONS, type StageIconName, VERIFIK_MARK } from './stage-icons';

interface Seal {
    text: string;
    icon: StageIconName;
}

/** One screen of a drawn tour: the picture with its seals on one side and the step on the other. */
@Component({
    selector: 'drawn-tour',
    standalone: true,
    imports: [NgTemplateOutlet],
    templateUrl: './drawn-tour.component.html',
    styleUrl: './drawn-tour.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        '[class]': '"color-" + color()',
        '[class.is-phone]': 'phone()',
        '[attr.lang]': 'language()',
    },
})
export class DrawnTourComponent {
    readonly tour = input.required<DrawnTourId>();
    readonly step = input(0);
    readonly lang = input('en');
    readonly color = input('blue');
    readonly phone = input(false);

    readonly next = output<void>();
    /** Something was written or picked, so the tour must not move on by itself. */
    readonly touched = output<void>();

    readonly icons = STAGE_ICONS;
    readonly mark = VERIFIK_MARK;
    readonly photoSizes = PHOTO_SIZES;
    readonly tiles = Array.from({ length: 40 }, (_, index) => index);

    readonly plate = signal('JKX482');
    readonly email = signal('maria@example.com');
    readonly emailMe = signal(true);
    readonly size = signal(1);

    readonly language = computed(() => (this.lang().toLowerCase().startsWith('es') ? 'es' : 'en'));
    readonly words = computed(() => wordsOfDrawings(this.language()));
    readonly steps = computed(() => drawnTours(this.language())[this.tour()]);
    readonly screen = computed(
        () => this.steps()[Math.min(this.step(), this.steps().length - 1)]
    );
    readonly stepLine = computed(() =>
        this.words()
            .step.replace('{n}', String(this.step() + 1))
            .replace('{total}', String(this.steps().length))
    );
    readonly title = computed(() =>
        this.screen()
            .title.replace('{plate}', this.plate() || '…')
            .replace('{size}', this.photoSizes[this.size()])
    );

    readonly seals = computed<Seal[]>(() => {
        const words = this.words();
        switch (this.tour()) {
            case 'check':
                return [
                    { text: words.record, icon: 'doc' },
                    { text: words.insurance, icon: 'card' },
                    { text: words.fines, icon: 'warn' },
                    { text: words.theft, icon: 'search' },
                ];
            case 'reports':
                return [
                    { text: words.record, icon: 'doc' },
                    { text: words.fines, icon: 'warn' },
                    { text: words.crashes, icon: 'fleet' },
                    { text: words.debts, icon: 'card' },
                ];
            case 'link':
                return [
                    { text: words.sent, icon: 'mail' },
                    { text: words.opened, icon: 'link' },
                    { text: words.id, icon: 'card' },
                    { text: words.face, icon: 'user' },
                ];
            default:
                return [];
        }
    });

    write(field: 'plate' | 'email', event: Event): void {
        const value = (event.target as HTMLInputElement).value;
        if (field === 'plate') this.plate.set(value.toUpperCase());
        else this.email.set(value);
        this.touched.emit();
    }

    pickSize(index: number): void {
        this.size.set(index);
        this.touched.emit();
    }

    switchEmail(): void {
        this.emailMe.update((on) => !on);
        this.touched.emit();
    }
}
