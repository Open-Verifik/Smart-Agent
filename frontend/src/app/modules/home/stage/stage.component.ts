import {
    afterNextRender,
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    effect,
    ElementRef,
    inject,
    input,
    signal,
    viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DomSanitizer, type SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { StaffPermissionService } from 'app/core/permissions';
import { FleetLiveDemoComponent } from 'app/modules/smart-fleet/live-demo/fleet-live-demo.component';
import { environment } from 'environments/environment';
import { DrawnTourComponent } from './drawn-tour.component';
import { drawnTours } from './drawn-tours';
import { STAGE_APPS, type StageApp, type StageAppId } from './stage-apps';
import { STAGE_ICONS } from './stage-icons';

const APP_KEY = 'verifik_home_app';
const STEP_MS = 4200;
/** The tours' own sizes. */
const COMPUTER = { width: 986, height: 580 };
const PHONE = { width: 390, height: 780 };
/** Below this, a tour for computers can't be read: it goes in its phone form. */
const NARROW = 700;
/** The live tours need this width for their own buttons to fit in one line. */
const LIVE_WIDTH = 1260;
const LIVE_HEIGHT = 720;

const COLORS = [
    { id: 'blue', value: '#2642ff' },
    { id: 'green', value: '#0b6e4f' },
    { id: 'amber', value: '#ffb52e' },
    { id: 'black', value: '#16141a' },
] as const;

const savedApp = (): string | null => {
    try {
        return localStorage.getItem(APP_KEY);
    } catch {
        return null;
    }
};

const prefersStill = (): boolean =>
    typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Every app with its tour inside Home, to try it without leaving the page. */
@Component({
    selector: 'app-stage',
    standalone: true,
    imports: [DrawnTourComponent, FleetLiveDemoComponent, RouterLink, TranslocoPipe],
    templateUrl: './stage.component.html',
    styleUrls: ['../../../core/screen-design/admin-look.scss', './stage.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StageComponent {
    private readonly _permissions = inject(StaffPermissionService);
    private readonly _sanitizer = inject(DomSanitizer);
    private readonly _transloco = inject(TranslocoService);

    /** The quests that are still open. Their apps say what trying them earns. */
    readonly openQuests = input<readonly string[]>([]);

    readonly icons = STAGE_ICONS;
    readonly colors = COLORS;
    readonly lang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });

    readonly apps = computed(() =>
        STAGE_APPS.filter(({ resource }) => this._permissions.canAccessResource(resource))
    );

    private readonly _picked = signal(savedApp());
    readonly app = computed<StageApp | undefined>(
        () => this.apps().find(({ id }) => id === this._picked()) ?? this.apps()[0]
    );

    readonly step = signal(0);
    readonly playing = signal(!prefersStill());
    readonly color = signal<string>(COLORS[0].id);
    private readonly _wantsPhone = signal(false);

    readonly steps = computed(() => {
        const tour = this.app()?.tour;
        return tour?.kind === 'drawn' ? drawnTours(this.lang())[tour.id] : [];
    });

    /** Where the live tour is, and the same address for the frame. */
    readonly liveUrl = computed(() => {
        const tour = this.app()?.tour;
        return tour?.kind === 'live' ? environment.toursUrl + tour.path : null;
    });
    readonly frameUrl = computed<SafeResourceUrl | null>(() => {
        const url = this.liveUrl();
        // Our own address and a path from the list of apps, never something written by a person.
        return url ? this._sanitizer.bypassSecurityTrustResourceUrl(url) : null;
    });
    /** Which live tour has finished loading. */
    readonly loaded = signal<string | null>(null);

    private readonly _scene = viewChild<ElementRef<HTMLElement>>('scene');
    private readonly _list = viewChild<ElementRef<HTMLElement>>('list');
    private readonly _width = signal(COMPUTER.width);
    readonly narrow = computed(() => this._width() < NARROW);
    readonly phone = computed(() => this.narrow() || this._wantsPhone());

    readonly sceneHeight = computed(() => {
        const width = this._width();
        const kind = this.app()?.tour.kind;
        if (kind === 'demo') return null;
        if (kind === 'live') {
            return Math.round(this.narrow() ? LIVE_HEIGHT : LIVE_HEIGHT * this._liveScale());
        }
        return Math.round(
            this.narrow()
                ? (PHONE.height * width) / PHONE.width
                : COMPUTER.height * this._computerScale()
        );
    });

    readonly scale = computed(() => {
        if (this.narrow()) return this._width() / PHONE.width;
        const computer = this._computerScale();
        // A whole phone in the height of a computer, with some air.
        return this._wantsPhone()
            ? ((COMPUTER.height - 24) / PHONE.height) * computer
            : computer;
    });
    readonly frame = computed(() =>
        this.narrow()
            ? { width: this._width(), scale: 1 }
            : { width: this._width() / this._liveScale(), scale: this._liveScale() }
    );
    readonly liveHeight = LIVE_HEIGHT;

    constructor() {
        const destroyRef = inject(DestroyRef);

        effect((onCleanup) => {
            const count = this.steps().length;
            this.step();
            if (!count || !this.playing()) return;
            const timer = setTimeout(() => this.step.update((step) => (step + 1) % count), STEP_MS);
            onCleanup(() => clearTimeout(timer));
        });

        afterNextRender(() => {
            const scene = this._scene()?.nativeElement;
            if (!scene) return;
            const measure = (): void => {
                if (scene.clientWidth) this._width.set(scene.clientWidth);
            };
            measure();
            this._showPicked();
            const observer = new ResizeObserver(measure);
            observer.observe(scene);
            destroyRef.onDestroy(() => observer.disconnect());
        });
    }

    pick(id: StageAppId): void {
        if (id === this.app()?.id) return;
        this._picked.set(id);
        this.step.set(0);
        this.playing.set(!prefersStill());
        try {
            localStorage.setItem(APP_KEY, id);
        } catch {
            // Private windows can refuse. The app is still picked until the page closes.
        }
        setTimeout(() => this._showPicked());
    }

    /** By hand: from here on the tour waits for the person. */
    move(by: number): void {
        const count = this.steps().length;
        if (count) this.goTo((this.step() + by + count) % count);
    }

    goTo(step: number): void {
        this.playing.set(false);
        this.step.set(step);
    }

    setPhone(phone: boolean): void {
        this._wantsPhone.set(phone);
    }

    earns(app: StageApp): boolean {
        return app.quest !== undefined && this.openQuests().includes(app.quest);
    }

    private _computerScale(): number {
        return Math.min(1.15, this._width() / COMPUTER.width);
    }

    private _liveScale(): number {
        return Math.min(1, this._width() / LIVE_WIDTH);
    }

    /** On a phone the apps are in a line that scrolls: the picked one has to be seen. */
    private _showPicked(): void {
        const list = this._list()?.nativeElement;
        const button = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
        if (!list || !button || list.scrollWidth <= list.clientWidth + 4) return;
        list.scrollLeft = button.offsetLeft - list.offsetLeft - 12;
    }
}
