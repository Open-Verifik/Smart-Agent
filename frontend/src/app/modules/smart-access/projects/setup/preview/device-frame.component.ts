import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';

export type PreviewDevice = 'desktop' | 'mobile' | 'tablet';

interface Size {
    height: number;
    width: number;
}

/** The window of each device, in the pixels its browser counts. */
export const DEVICE_SIZES: Record<PreviewDevice, Size> = {
    desktop: { height: 800, width: 1280 },
    mobile: { height: 800, width: 390 },
    tablet: { height: 1024, width: 768 },
};

const GAP = 24;

/** How much smaller the device is drawn so that all of it fits. It never grows past its real size. */
export const frameScale = (device: Size, room: Size): number =>
    Math.max(0, Math.min(1, (room.width - GAP * 2) / device.width, (room.height - GAP * 2) / device.height));

/** Shows a page at the real size of a device, and shrinks the whole device to fit, so the page keeps its proportions. */
@Component({
    selector: 'device-frame',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <div
            class="screen"
            [attr.data-device]="device()"
            [style.height.px]="size().height"
            [style.transform]="'translate(-50%, -50%) scale(' + scale() + ')'"
            [style.width.px]="size().width"
        >
            <ng-content></ng-content>
        </div>
    `,
    styles: `
        :host {
            position: relative;
            display: block;
            flex: 1;
            min-width: 0;
            min-height: min(560px, 55vh);
            overflow: hidden;
        }

        .screen {
            position: absolute;
            top: 50%;
            left: 50%;
            display: flex;
            overflow: hidden auto;
            --screen-radius: 16px;
            border-radius: var(--screen-radius);
            box-shadow:
                0 0 0 1px rgb(15 23 42 / 0.12),
                0 24px 60px -20px rgb(15 23 42 / 0.35);
            scrollbar-width: thin;
        }

        [data-device='tablet'] {
            --screen-radius: 28px;
        }

        [data-device='mobile'] {
            --screen-radius: 40px;
        }
    `,
})
export class DeviceFrameComponent {
    device = input.required<PreviewDevice>();

    private readonly _host: HTMLElement = inject(ElementRef).nativeElement;
    private readonly _room = signal<Size>({ height: 0, width: 0 });

    readonly size = computed(() => DEVICE_SIZES[this.device()]);
    readonly scale = computed(() => frameScale(this.size(), this._room()));

    constructor() {
        const observer =
            typeof ResizeObserver === 'undefined'
                ? null
                : new ResizeObserver(() => this._room.set({ height: this._host.clientHeight, width: this._host.clientWidth }));

        afterNextRender(() => observer?.observe(this._host));
        inject(DestroyRef).onDestroy(() => observer?.disconnect());
    }
}
