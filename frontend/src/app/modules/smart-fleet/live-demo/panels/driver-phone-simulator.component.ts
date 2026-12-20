import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    ElementRef,
    inject,
    OnDestroy,
    signal,
    viewChild,
} from '@angular/core';
import QRCode from 'qrcode';
import { LiveDemoI18nKey, LiveDemoStore, PhoneStep } from '../core';

type ExpandableSection = 'identity' | 'crypto' | 'tier';

interface HorizontalStepNode {
    id: string;
    label: string;
    state: 'completed' | 'active' | 'pending' | 'blocked';
}

@Component({
    selector: 'fleet-driver-phone-simulator',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './driver-phone-simulator.component.html',
    styleUrls: ['./driver-phone-simulator.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DriverPhoneSimulatorComponent implements OnDestroy {
    readonly store = inject(LiveDemoStore);

    readonly cameraVideoRef =
        viewChild<ElementRef<HTMLVideoElement>>('cameraVideo');

    readonly expandedSection = signal<ExpandableSection | null>(null);
    readonly qrDataUrl = signal<string | null>(null);
    readonly qrError = signal<boolean>(false);

    // Live camera state
    readonly cameraOpen = signal<boolean>(false);
    readonly cameraStarting = signal<boolean>(false);
    readonly cameraError = signal<string | null>(null);
    private mediaStream: MediaStream | null = null;

    readonly scenario = this.store.activeScenario;
    readonly stats = this.store.driverStats;
    readonly tier = this.store.computedTierForDay;
    readonly phoneStep = this.store.phoneStep;
    readonly decryptOutcome = this.store.decryptOutcome;
    readonly liveScanMode = this.store.liveScanMode;
    readonly activeScanPhotoUrl = this.store.activeScanPhotoUrl;
    readonly cryptoReady = this.store.cryptoEngineReady;
    readonly cryptoLoading = this.store.cryptoEngineLoading;
    readonly cryptoError = this.store.cryptoEngineError;
    readonly lastDecrypt = this.store.lastDecryptResult;
    readonly scenarioCrypto = this.store.activeScenarioCrypto;
    readonly sessionHumanId = this.store.sessionHumanId;
    readonly enrollingSession = this.store.enrollingSession;
    readonly isPaused = this.store.isPaused;
    readonly lang = this.store.lang;

    readonly activeRecordId = computed<string>(
        () =>
            this.sessionHumanId()?.recordId ??
            this.lastDecrypt()?.recordId ??
            this.scenarioCrypto()?.recordId ??
            this.scenario().credential.credentialId
    );

    readonly liveLatencyMs = computed<number | null>(
        () => this.lastDecrypt()?.latencyMs ?? null
    );

    readonly liveErrorCode = computed<string | null>(
        () => this.lastDecrypt()?.errorCode ?? null
    );

    readonly liveAnnouncement = computed<string>(() => {
        const outcome = this.decryptOutcome();
        const res = this.lastDecrypt();
        const ms = res?.latencyMs ? ` (${res.latencyMs}ms)` : '';
        if (outcome === 'scanning') {
            return this.t('driver.phone.scanning');
        }
        if (outcome === 'impostor-blocked') {
            return `${this.t('driver.phone.failedTitle')}: ${this.t('crypto.identityMismatch')} · ${this.t('crypto.realKeyFailed')}${ms}`;
        }
        if (outcome === 'verified' && res?.verified) {
            return `${this.t('driver.phone.verifiedTitle')}: ${this.t('driver.selfie.match')}${ms}`;
        }
        return '';
    });

    readonly isBlocked = computed<boolean>(
        () =>
            this.decryptOutcome() === 'impostor-blocked' ||
            this.tier() === 'locked' ||
            this.store.manualImpostorActive()
    );

    readonly isHighWatch = computed<boolean>(
        () => !this.isBlocked() && this.tier() === 'daily'
    );

    readonly partnerRole = computed<string>(() => {
        const s = this.scenario();
        return this.lang() === 'es' ? s.partnerTypeEs : s.partnerTypeEn;
    });

    readonly statusPill = computed<{
        tone: 'verified' | 'watch' | 'blocked';
        label: string;
    }>(() => {
        if (this.isBlocked()) {
            return {
                tone: 'blocked',
                label: this.t('driver.status.locked'),
            };
        }
        if (this.isHighWatch()) {
            return {
                tone: 'watch',
                label: this.t('driver.status.highWatch'),
            };
        }
        return {
            tone: 'verified',
            label: this.t('driver.status.verified'),
        };
    });

    readonly progressNodes = computed<HorizontalStepNode[]>(() => {
        const s = this.scenario();
        const blocked = this.isBlocked();
        const watch = this.isHighWatch();
        const isEs = this.lang() === 'es';

        if (s.vertical === 'logistics' && s.logisticsMilestones?.length) {
            return s.logisticsMilestones.map((m, idx) => ({
                id: m.id,
                label: isEs ? m.labelEs : m.labelEn,
                state:
                    blocked && idx === 0
                        ? 'blocked'
                        : blocked && idx > 0
                          ? 'pending'
                          : m.status,
            }));
        }

        return [
            {
                id: 'ocr',
                label: this.t('driver.step.ocr'),
                state: 'completed',
            },
            {
                id: 'registry',
                label: this.t('driver.step.registry'),
                state: 'completed',
            },
            {
                id: 'humanid',
                label: this.t('driver.step.humanid'),
                state: blocked ? 'blocked' : watch ? 'active' : 'completed',
            },
            {
                id: 'on-shift',
                label: this.t('driver.step.onShift'),
                state: blocked ? 'blocked' : 'completed',
            },
        ];
    });

    readonly tierSummaryLabel = computed<string>(() => {
        const tier = this.tier();
        const day = this.store.currentDay();
        const tierKey = `tier.${tier}` as LiveDemoI18nKey;
        const riskKey: LiveDemoI18nKey =
            tier === 'locked'
                ? 'tier.blocked'
                : tier === 'daily'
                  ? 'tier.highWatch'
                  : tier === 'every-2-days'
                    ? 'tier.elevated'
                    : 'tier.lowRisk';
        return `${this.t(tierKey)} (${this.t('timeline.day')} ${day} · ${this.t(riskKey)})`;
    });

    readonly watchFlags = computed<string[]>(() => {
        const s = this.scenario();
        return this.lang() === 'es' ? s.watchFlagsEs : s.watchFlagsEn;
    });

    readonly qrPayloadText = computed<string>(() => {
        const s = this.scenario();
        return `verifik://humanid/v2/${s.credential.credentialId}?plate=${s.plate}&registry=official&biometrics=0`;
    });

    readonly verifyBtnLabel = computed<string>(() =>
        this.lang() === 'es'
            ? 'Verificar Conductor Titular (Descifrar)'
            : 'Verify as Enrolled Driver (Decrypt)'
    );

    readonly impostorBtnLabel = computed<string>(() =>
        this.lang() === 'es'
            ? 'Probar Impostor / Cuenta Compartida (Fallo)'
            : 'Test Impostor / Shared Account (Fail)'
    );

    readonly encryptEquation = computed<{
        step1: string;
        step2: string;
        step3: string;
        step4: string;
    }>(() =>
        this.lang() === 'es'
            ? {
                  step1: 'Rostro Vivo',
                  step2: 'Entropía Alta',
                  step3: 'Clave Efímera',
                  step4: 'QR HumanID',
              }
            : {
                  step1: 'Live Face',
                  step2: 'High-Entropy',
                  step3: 'Ephemeral Key',
                  step4: 'HumanID QR',
              }
    );

    constructor() {
        effect(() => {
            const payload = this.qrPayloadText();
            let cancelled = false;

            QRCode.toDataURL(payload, {
                width: 152,
                margin: 1,
                errorCorrectionLevel: 'M',
                color: {
                    dark: '#18181B',
                    light: '#FFFFFF',
                },
            })
                .then((url) => {
                    if (!cancelled) {
                        this.qrDataUrl.set(url);
                        this.qrError.set(false);
                    }
                })
                .catch(() => {
                    if (!cancelled) {
                        this.qrError.set(true);
                    }
                });

            return () => {
                cancelled = true;
            };
        });
    }

    t(key: LiveDemoI18nKey): string {
        return this.store.translate(key);
    }

    setStep(step: PhoneStep): void {
        if (this.cameraOpen()) {
            this.closeCamera();
        }
        this.store.setPhoneStep(step);
    }

    verifyRealDriver(): void {
        if (this.cameraOpen()) {
            this.closeCamera();
        }
        void this.store.selectScanPreset('enrolled');
    }

    simulateImpostor(): void {
        if (this.cameraOpen()) {
            this.closeCamera();
        }
        void this.store.selectScanPreset('impostor');
    }

    onPhotoFileSelected(event: Event): void {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];
        if (!file) {
            return;
        }
        if (this.cameraOpen()) {
            this.closeCamera();
        }
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                void this.store.uploadCustomScanPhoto(reader.result, file.name);
            }
        };
        reader.readAsDataURL(file);
        input.value = '';
    }

    async openCamera(): Promise<void> {
        this.cameraError.set(null);
        this.store.setPhoneStep('decrypt');

        if (
            typeof navigator === 'undefined' ||
            !navigator.mediaDevices?.getUserMedia
        ) {
            this.cameraError.set(this.t('driver.selfie.cameraDenied'));
            return;
        }

        this.stopMediaTracks();
        this.cameraStarting.set(true);
        this.cameraOpen.set(true);

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'user',
                    width: { ideal: 640 },
                    height: { ideal: 480 },
                },
                audio: false,
            });
            if (!this.cameraOpen()) {
                stream.getTracks().forEach((tr) => tr.stop());
                return;
            }
            this.mediaStream = stream;
            this.attachStreamToVideo();
        } catch {
            this.stopMediaTracks();
            this.cameraOpen.set(false);
            this.cameraError.set(this.t('driver.selfie.cameraDenied'));
        } finally {
            this.cameraStarting.set(false);
        }
    }

    closeCamera(): void {
        this.stopMediaTracks();
        this.cameraOpen.set(false);
        this.cameraStarting.set(false);
    }

    captureAndDecrypt(): void {
        const dataUrl = this.captureVideoFrame();
        if (!dataUrl) {
            return;
        }
        this.closeCamera();
        void this.store.verifyWithLivePhoto(dataUrl);
    }

    captureAndEnrollSession(): void {
        const dataUrl = this.captureVideoFrame();
        if (!dataUrl) {
            return;
        }
        this.closeCamera();
        void this.store.enrollSessionFace(dataUrl);
    }

    clearSessionHumanId(): void {
        this.store.clearSessionFace();
    }

    ngOnDestroy(): void {
        this.stopMediaTracks();
    }

    private attachStreamToVideo(): void {
        queueMicrotask(() => {
            const video = this.cameraVideoRef()?.nativeElement;
            if (video && this.mediaStream) {
                video.srcObject = this.mediaStream;
                void video.play().catch(() => undefined);
            }
        });
    }

    private captureVideoFrame(): string | null {
        const video = this.cameraVideoRef()?.nativeElement;
        if (!video || !video.videoWidth || !video.videoHeight) {
            return null;
        }
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            return null;
        }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg', 0.88);
    }

    private stopMediaTracks(): void {
        if (this.mediaStream) {
            this.mediaStream.getTracks().forEach((track) => track.stop());
            this.mediaStream = null;
        }
        const video = this.cameraVideoRef()?.nativeElement;
        if (video) {
            video.srcObject = null;
        }
    }

    openCryptoProof(): void {
        this.store.setCryptoDialogOpen(true);
    }

    openPolicyBuilder(): void {
        this.store.setRightTab('policy');
    }

    toggleSection(section: ExpandableSection): void {
        this.expandedSection.update((current) =>
            current === section ? null : section
        );
    }

    isExpanded(section: ExpandableSection): boolean {
        return this.expandedSection() === section;
    }
}
