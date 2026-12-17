import { CommonModule } from '@angular/common';
import {
    AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    ElementRef,
    inject,
    NgZone,
    OnDestroy,
    signal,
    ViewChild,
} from '@angular/core';
import * as THREE from 'three';
import { LiveDemoStore } from '../core';
import { buildLogisticsScene } from './logistics-scene.builder';
import { buildRidesharingScene } from './ridesharing-scene.builder';
import {
    DioramaSceneHandle,
    disposeObject3D,
    StageVisualStatus,
} from './scene-shared.utils';

const DEFAULT_AZIMUTH = Math.PI / 4; // Classic 45deg isometric angle
const DEFAULT_ELEVATION = Math.atan(1 / Math.SQRT2); // ~35.264deg true isometric
const DEFAULT_ZOOM = 1.02;
const CAMERA_RADIUS = 24;
const BASE_FRUSTUM_SIZE = 14.2;

const MIN_AZIMUTH = DEFAULT_AZIMUTH - 0.72;
const MAX_AZIMUTH = DEFAULT_AZIMUTH + 0.72;
const MIN_ELEVATION = 0.42; // ~24deg (never clips under slab)
const MAX_ELEVATION = 1.02; // ~58deg (never flips overhead)
const MIN_ZOOM = 0.74;
const MAX_ZOOM = 1.65;
const MAX_PAN = 2.1;

function clamp(val: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, val));
}

@Component({
    selector: 'fleet-isometric-stage-3d',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './isometric-stage-3d.component.html',
    styleUrls: ['./isometric-stage-3d.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IsometricStage3dComponent implements AfterViewInit, OnDestroy {
    readonly store = inject(LiveDemoStore);
    private readonly ngZone = inject(NgZone);

    @ViewChild('canvasHost', { static: true })
    private canvasHostRef!: ElementRef<HTMLDivElement>;

    readonly webglUnavailable = signal<boolean>(false);
    readonly isDragging = signal<boolean>(false);
    readonly prefersReducedMotion = signal<boolean>(false);
    readonly zoomPct = signal<number>(100);

    readonly visualStatus = computed<StageVisualStatus>(() => {
        const outcome = this.store.decryptOutcome();
        const tier = this.store.computedTierForDay();
        if (
            this.store.manualImpostorActive() ||
            outcome === 'impostor-blocked' ||
            tier === 'locked'
        ) {
            return 'impostor-blocked';
        }
        if (tier === 'daily') {
            return 'high-watch';
        }
        return 'verified';
    });

    readonly isAnimationHalted = computed<boolean>(() => {
        return this.store.isPaused() || this.prefersReducedMotion();
    });

    readonly verificationGateLabel = computed<string>(() => {
        const scenario = this.store.activeScenario();
        return this.store.lang() === 'es'
            ? scenario.verificationGateEs
            : scenario.verificationGateEn;
    });

    readonly activeStatusPillText = computed<string>(() => {
        const status = this.visualStatus();
        const stats = this.store.driverStats();
        if (status === 'impostor-blocked') {
            return `${this.store.translate('stage.impostorDetected')} · ${this.store.translate('stage.shiftLockedAuto')}`;
        }
        if (status === 'high-watch') {
            return `${this.store.translate('driver.status.highWatch')} · ${stats.livenessPct}% ${this.store.translate('stage.liveness')}`;
        }
        return `${this.store.translate('stage.biometricMatch')}: ${stats.livenessPct}% ${this.store.translate('stage.liveness')} · ${this.store.translate('stage.tokenizedProof')}`;
    });

    // Three.js core instances
    private renderer: THREE.WebGLRenderer | null = null;
    private scene: THREE.Scene | null = null;
    private camera: THREE.OrthographicCamera | null = null;
    private ridesharingHandle: DioramaSceneHandle | null = null;
    private logisticsHandle: DioramaSceneHandle | null = null;
    private resizeObserver: ResizeObserver | null = null;
    private reducedMotionMedia: MediaQueryList | null = null;

    // Camera orbit / pan / zoom state with smooth damping
    private azimuth = DEFAULT_AZIMUTH;
    private targetAzimuth = DEFAULT_AZIMUTH;
    private elevation = DEFAULT_ELEVATION;
    private targetElevation = DEFAULT_ELEVATION;
    private zoom = DEFAULT_ZOOM;
    private targetZoom = DEFAULT_ZOOM;
    private panX = 0;
    private targetPanX = 0;
    private panZ = 0;
    private targetPanZ = 0;

    // Pointer drag tracking
    private activePointerId: number | null = null;
    private dragMode: 'orbit' | 'pan' = 'orbit';
    private lastPointerX = 0;
    private lastPointerY = 0;

    // Render loop state
    private rafId: number | null = null;
    private lastFrameMs = 0;
    private simTime = 0;
    private currentVertical = this.store.vertical();
    private currentStatus: StageVisualStatus = 'verified';
    private currentAnimate = true;
    private disposed = false;

    private readonly handleReducedMotionChange = (e: MediaQueryListEvent) => {
        this.prefersReducedMotion.set(e.matches);
        this.currentAnimate = !this.store.isPaused() && !e.matches;
    };

    constructor() {
        // Reactively sync store vertical, visual status, and pause state into Three.js loop
        effect(() => {
            const vertical = this.store.vertical();
            const status = this.visualStatus();
            const halted = this.isAnimationHalted();

            this.currentVertical = vertical;
            this.currentStatus = status;
            this.currentAnimate = !halted;

            this.applyActiveVerticalVisibility(vertical);
        });
    }

    ngAfterViewInit(): void {
        if (typeof window !== 'undefined' && 'matchMedia' in window) {
            this.reducedMotionMedia = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            );
            this.prefersReducedMotion.set(this.reducedMotionMedia.matches);
            this.reducedMotionMedia.addEventListener(
                'change',
                this.handleReducedMotionChange
            );
        }

        this.ngZone.runOutsideAngular(() => {
            this.initThreeStage();
        });
    }

    ngOnDestroy(): void {
        this.disposed = true;

        if (this.rafId !== null) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }

        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
            this.resizeObserver = null;
        }

        if (this.reducedMotionMedia) {
            this.reducedMotionMedia.removeEventListener(
                'change',
                this.handleReducedMotionChange
            );
            this.reducedMotionMedia = null;
        }

        if (this.ridesharingHandle) {
            this.ridesharingHandle.dispose();
            this.ridesharingHandle = null;
        }

        if (this.logisticsHandle) {
            this.logisticsHandle.dispose();
            this.logisticsHandle = null;
        }

        if (this.scene) {
            disposeObject3D(this.scene);
            this.scene.clear();
            this.scene = null;
        }

        if (this.renderer) {
            this.renderer.dispose();
            const dom = this.renderer.domElement;
            if (dom && dom.parentNode) {
                dom.parentNode.removeChild(dom);
            }
            this.renderer = null;
        }

        this.camera = null;
    }

    zoomIn(): void {
        this.targetZoom = clamp(this.targetZoom * 1.16, MIN_ZOOM, MAX_ZOOM);
        this.updateZoomPct();
    }

    zoomOut(): void {
        this.targetZoom = clamp(this.targetZoom / 1.16, MIN_ZOOM, MAX_ZOOM);
        this.updateZoomPct();
    }

    resetView(): void {
        this.targetAzimuth = DEFAULT_AZIMUTH;
        this.targetElevation = DEFAULT_ELEVATION;
        this.targetZoom = DEFAULT_ZOOM;
        this.targetPanX = 0;
        this.targetPanZ = 0;
        this.updateZoomPct();
    }

    openCryptoProof(): void {
        this.store.setCryptoDialogOpen(true);
    }

    onPointerDown(event: PointerEvent): void {
        if (this.webglUnavailable()) {
            return;
        }
        const host = this.canvasHostRef.nativeElement;
        host.setPointerCapture(event.pointerId);
        this.activePointerId = event.pointerId;
        this.dragMode = event.button === 2 || event.shiftKey ? 'pan' : 'orbit';
        this.lastPointerX = event.clientX;
        this.lastPointerY = event.clientY;
        this.isDragging.set(true);
    }

    onPointerMove(event: PointerEvent): void {
        if (this.activePointerId !== event.pointerId) {
            return;
        }
        const dx = event.clientX - this.lastPointerX;
        const dy = event.clientY - this.lastPointerY;
        this.lastPointerX = event.clientX;
        this.lastPointerY = event.clientY;

        if (this.dragMode === 'pan') {
            const panScale = 0.015 / Math.max(0.7, this.zoom);
            const cosA = Math.cos(this.azimuth);
            const sinA = Math.sin(this.azimuth);
            this.targetPanX = clamp(
                this.targetPanX - (dx * cosA + dy * sinA) * panScale,
                -MAX_PAN,
                MAX_PAN
            );
            this.targetPanZ = clamp(
                this.targetPanZ - (-dx * sinA + dy * cosA) * panScale,
                -MAX_PAN,
                MAX_PAN
            );
        } else {
            this.targetAzimuth = clamp(
                this.targetAzimuth - dx * 0.0055,
                MIN_AZIMUTH,
                MAX_AZIMUTH
            );
            this.targetElevation = clamp(
                this.targetElevation + dy * 0.0045,
                MIN_ELEVATION,
                MAX_ELEVATION
            );
        }
    }

    onPointerUp(event: PointerEvent): void {
        if (this.activePointerId !== event.pointerId) {
            return;
        }
        const host = this.canvasHostRef.nativeElement;
        if (host.hasPointerCapture(event.pointerId)) {
            host.releasePointerCapture(event.pointerId);
        }
        this.activePointerId = null;
        this.isDragging.set(false);
    }

    onWheel(event: WheelEvent): void {
        if (this.webglUnavailable()) {
            return;
        }
        event.preventDefault();
        const factor = event.deltaY > 0 ? 0.92 : 1.08;
        this.targetZoom = clamp(this.targetZoom * factor, MIN_ZOOM, MAX_ZOOM);
        this.updateZoomPct();
    }

    onContextMenu(event: MouseEvent): void {
        event.preventDefault();
    }

    private updateZoomPct(): void {
        const pct = Math.round((this.targetZoom / DEFAULT_ZOOM) * 100);
        this.zoomPct.set(pct);
    }

    private initThreeStage(): void {
        const host = this.canvasHostRef.nativeElement;
        const width = Math.max(host.clientWidth, 320);
        const height = Math.max(host.clientHeight, 260);

        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
            });
        } catch {
            this.ngZone.run(() => this.webglUnavailable.set(true));
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.06;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.display = 'block';
        host.appendChild(renderer.domElement);
        this.renderer = renderer;

        renderer.setClearColor(0x000000, 0);
        const scene = new THREE.Scene();
        scene.background = null;
        this.scene = scene;

        // Orthographic isometric camera
        const aspect = width / height;
        const halfH = BASE_FRUSTUM_SIZE / 2;
        const halfW = halfH * aspect;
        const camera = new THREE.OrthographicCamera(
            -halfW,
            halfW,
            halfH,
            -halfH,
            0.1,
            100
        );
        camera.zoom = this.zoom;
        camera.updateProjectionMatrix();
        this.camera = camera;

        // Studio lighting rig: airy Hemisphere + soft directional key light + cool architectural fill
        const hemiLight = new THREE.HemisphereLight('#FFFFFF', '#D5DFEE', 1.38);
        hemiLight.position.set(0, 18, 0);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight('#FFFBF2', 1.48);
        keyLight.position.set(11, 18, 9);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(2048, 2048);
        keyLight.shadow.camera.near = 2;
        keyLight.shadow.camera.far = 48;
        const shadowSpan = 11.5;
        keyLight.shadow.camera.left = -shadowSpan;
        keyLight.shadow.camera.right = shadowSpan;
        keyLight.shadow.camera.top = shadowSpan;
        keyLight.shadow.camera.bottom = -shadowSpan;
        keyLight.shadow.bias = -0.0004;
        keyLight.shadow.normalBias = 0.025;
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight('#DCEBFF', 0.48);
        fillLight.position.set(-12, 10, -8);
        scene.add(fillLight);

        // Soft studio floor shadow catcher directly beneath the beveled slab
        const shadowPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(34, 34),
            new THREE.ShadowMaterial({ opacity: 0.13 })
        );
        shadowPlane.rotation.x = -Math.PI / 2;
        shadowPlane.position.y = -0.88;
        shadowPlane.receiveShadow = true;
        scene.add(shadowPlane);

        // Build both studio dioramas once so vertical switching is instant and seamless
        this.ridesharingHandle = buildRidesharingScene();
        this.logisticsHandle = buildLogisticsScene();
        scene.add(this.ridesharingHandle.group);
        scene.add(this.logisticsHandle.group);

        this.applyActiveVerticalVisibility(this.currentVertical);
        this.updateCameraTransform();

        // Responsive container observation
        this.resizeObserver = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry || !this.renderer || !this.camera) {
                return;
            }
            const nextW = Math.max(Math.round(entry.contentRect.width), 240);
            const nextH = Math.max(Math.round(entry.contentRect.height), 220);
            const nextAspect = nextW / nextH;
            const frustumH = BASE_FRUSTUM_SIZE / 2;
            const frustumW = frustumH * nextAspect;

            this.camera.left = -frustumW;
            this.camera.right = frustumW;
            this.camera.top = frustumH;
            this.camera.bottom = -frustumH;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(nextW, nextH, false);
        });
        this.resizeObserver.observe(host);

        this.lastFrameMs = performance.now();
        this.renderLoop(this.lastFrameMs);
    }

    private applyActiveVerticalVisibility(vertical: 'ridesharing' | 'logistics'): void {
        if (this.ridesharingHandle) {
            this.ridesharingHandle.group.visible = vertical === 'ridesharing';
        }
        if (this.logisticsHandle) {
            this.logisticsHandle.group.visible = vertical === 'logistics';
        }
    }

    private updateCameraTransform(): void {
        if (!this.camera) {
            return;
        }
        const cosE = Math.cos(this.elevation);
        const cx = this.panX + CAMERA_RADIUS * cosE * Math.sin(this.azimuth);
        const cy = 0.25 + CAMERA_RADIUS * Math.sin(this.elevation);
        const cz = this.panZ + CAMERA_RADIUS * cosE * Math.cos(this.azimuth);

        this.camera.position.set(cx, cy, cz);
        this.camera.lookAt(this.panX, 0.25, this.panZ);
        if (Math.abs(this.camera.zoom - this.zoom) > 0.0005) {
            this.camera.zoom = this.zoom;
            this.camera.updateProjectionMatrix();
        }
    }

    private renderLoop = (nowMs: number): void => {
        if (this.disposed) {
            return;
        }
        this.rafId = requestAnimationFrame(this.renderLoop);

        const rawDelta = Math.min(0.05, Math.max(0, (nowMs - this.lastFrameMs) / 1000));
        this.lastFrameMs = nowMs;

        // Smooth camera damping (always active so manual orbit/zoom stays silky even when paused)
        const damp = Math.min(1, rawDelta * 10);
        this.azimuth += (this.targetAzimuth - this.azimuth) * damp;
        this.elevation += (this.targetElevation - this.elevation) * damp;
        this.zoom += (this.targetZoom - this.zoom) * damp;
        this.panX += (this.targetPanX - this.panX) * damp;
        this.panZ += (this.targetPanZ - this.panZ) * damp;
        this.updateCameraTransform();

        if (this.currentAnimate) {
            this.simTime += rawDelta;
        }

        const activeHandle =
            this.currentVertical === 'logistics'
                ? this.logisticsHandle
                : this.ridesharingHandle;

        if (activeHandle) {
            activeHandle.update({
                status: this.currentStatus,
                simTime: this.simTime,
                delta: this.currentAnimate ? rawDelta : 0,
                animate: this.currentAnimate,
            });
        }

        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    };
}
