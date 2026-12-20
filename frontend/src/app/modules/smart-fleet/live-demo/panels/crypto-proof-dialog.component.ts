import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    effect,
    ElementRef,
    inject,
    viewChild,
} from '@angular/core';
import {
    FleetDialogBackdropTracker,
    syncModalDialog,
} from '../../fleet-modal-dialog.util';
import { LiveDemoI18nKey, LiveDemoStore } from '../core';

interface EquationStep {
    badge: string;
    title: string;
    detail: string;
    tone: 'neutral' | 'violet' | 'emerald' | 'coral';
}

interface ComparisonRow {
    aspect: string;
    verifik: string;
    legacy: string;
}

@Component({
    selector: 'fleet-crypto-proof-dialog',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './crypto-proof-dialog.component.html',
    styleUrls: ['./crypto-proof-dialog.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CryptoProofDialogComponent {
    readonly store = inject(LiveDemoStore);

    readonly dialogRef =
        viewChild<ElementRef<HTMLDialogElement>>('proofDialog');

    private readonly backdropTracker = new FleetDialogBackdropTracker();
    private readonly supportsClosedBy =
        typeof HTMLDialogElement !== 'undefined' &&
        'closedBy' in HTMLDialogElement.prototype;

    readonly isOpen = this.store.cryptoDialogOpen;
    readonly scenario = this.store.activeScenario;
    readonly decryptOutcome = this.store.decryptOutcome;
    readonly tier = this.store.computedTierForDay;
    readonly cryptoReady = this.store.cryptoEngineReady;
    readonly scenarioCrypto = this.store.activeScenarioCrypto;
    readonly lastPreview = this.store.lastPreviewResult;
    readonly lastDecrypt = this.store.lastDecryptResult;
    readonly previewLoading = this.store.previewLoading;
    readonly sessionHumanId = this.store.sessionHumanId;
    readonly lang = this.store.lang;

    readonly activeRecordId = computed<string>(
        () =>
            this.sessionHumanId()?.recordId ??
            this.lastPreview()?.recordId ??
            this.lastDecrypt()?.recordId ??
            this.scenarioCrypto()?.recordId ??
            this.scenario().credential.credentialId
    );

    readonly activeHumanIdPreview = computed<string>(
        () =>
            this.sessionHumanId()?.humanIdPreview ??
            this.lastPreview()?.humanIdPreview ??
            this.scenarioCrypto()?.humanIdPreview ??
            this.scenario().credential.encryptedPayloadPreview
    );

    readonly linkedSmartEnrollRegId = computed<string | null>(
        () =>
            this.lastDecrypt()?.linkedSmartEnrollAppRegId ??
            this.scenarioCrypto()?.smartEnrollAppRegId ??
            null
    );

    readonly linkedHumanAuthnRegId = computed<string | null>(
        () =>
            this.lastDecrypt()?.linkedHumanAuthnAppRegId ??
            this.scenarioCrypto()?.humanAuthnAppRegId ??
            null
    );

    readonly isBlocked = computed<boolean>(
        () =>
            this.decryptOutcome() === 'impostor-blocked' ||
            this.tier() === 'locked' ||
            this.store.manualImpostorActive()
    );

    readonly equationSteps = computed<EquationStep[]>(() => {
        const isEs = this.lang() === 'es';
        const blocked = this.isBlocked();
        return [
            {
                badge: '01',
                title: isEs ? 'Presencia Humana Viva' : 'Live Human Presence',
                detail: isEs
                    ? 'Prueba de vida 3D en dispositivo'
                    : 'On-device 3D liveness scan',
                tone: 'neutral',
            },
            {
                badge: '+',
                title: isEs ? 'Entropía Almacenada' : 'Stored Entropy',
                detail: isEs
                    ? 'Sal aleatoria de alta entropía'
                    : 'High-entropy salt (non-biometric)',
                tone: 'neutral',
            },
            {
                badge: '→',
                title: isEs
                    ? 'Clave Efímera secp256k1'
                    : 'Ephemeral secp256k1 Key',
                detail: isEs
                    ? 'Derivada solo en RAM (~1.1s)'
                    : 'Derived strictly in RAM (~1.1s)',
                tone: 'violet',
            },
            {
                badge: '→',
                title: blocked
                    ? isEs
                        ? 'Fallo al Descifrar'
                        : 'Decryption Rejected'
                    : isEs
                      ? 'Descifrar HumanID'
                      : 'Decrypt HumanID',
                detail: blocked
                    ? isEs
                        ? 'Tag AEAD inválido · Turno bloqueado'
                        : 'AEAD tag mismatch · Shift locked'
                    : isEs
                      ? 'Credencial firmada verificada'
                      : 'Signed credential unlocked',
                tone: blocked ? 'coral' : 'emerald',
            },
            {
                badge: '→',
                title: isEs ? 'Clave Descartada' : 'Key Discarded',
                detail: isEs
                    ? '0 bytes biométricos guardados'
                    : '0 biometric bytes retained',
                tone: 'emerald',
            },
        ];
    });

    readonly encryptedJson = computed<string>(() => {
        const preview = this.lastPreview();
        const boot = this.scenarioCrypto();
        const sess = this.sessionHumanId();
        const s = this.scenario();
        const c = s.credential;

        if (preview) {
            return JSON.stringify(
                {
                    mode: preview.mode,
                    endpoint: 'POST /v2/fleet/live-demo/preview',
                    recordId: preview.recordId,
                    humanIdPreview: preview.humanIdPreview,
                    latencyMs: preview.latencyMs,
                    biometricsStoredBytes: 0,
                    publicData: preview.publicData,
                },
                null,
                2
            );
        }

        if (sess) {
            return JSON.stringify(
                {
                    mode: 'real-humanid-crypto',
                    sessionEnrolled: true,
                    recordId: sess.recordId,
                    humanIdPreview: sess.humanIdPreview,
                    biometricsStoredBytes: 0,
                    publicData: sess.publicData,
                },
                null,
                2
            );
        }

        if (boot) {
            return JSON.stringify(
                {
                    mode: 'real-humanid-crypto',
                    recordId: boot.recordId,
                    humanIdPreview: boot.humanIdPreview,
                    zelfKeyIssued: boot.zelfKeyIssued,
                    biometricsStoredBytes: boot.biometricsStored,
                    publicData: boot.publicData,
                },
                null,
                2
            );
        }

        return JSON.stringify(
            {
                credentialId: c.credentialId,
                suite: c.encryptionSuite,
                biometricsStoredBytes: c.biometricsStored,
                entropyHash: c.entropyHash,
                ciphertext: c.encryptedPayloadPreview,
                zkProof: c.zkProofHash,
            },
            null,
            2
        );
    });

    readonly decryptedJson = computed<string>(() => {
        const res = this.lastDecrypt();
        const s = this.scenario();
        const c = s.credential;

        if (res) {
            if (!res.verified) {
                return JSON.stringify(
                    {
                        verified: false,
                        mode: res.mode,
                        endpoint: 'POST /v2/fleet/live-demo/decrypt',
                        recordId: res.recordId,
                        latencyMs: res.latencyMs,
                        errorCode: res.errorCode ?? 'ERR_VERIFICATION_FAILED',
                        errorMessage:
                            res.errorMessage ??
                            'Live facial entropy failed to reconstruct the enrolled HumanID key.',
                        decryptedBytes: 0,
                        biometricsStoredBytes: res.biometricsStored,
                        action: 'SHIFT_LOCKED_AUTOMATICALLY',
                    },
                    null,
                    2
                );
            }

            return JSON.stringify(
                {
                    verified: true,
                    mode: res.mode,
                    endpoint: 'POST /v2/fleet/live-demo/decrypt',
                    recordId: res.recordId,
                    latencyMs: res.latencyMs,
                    difficulty: res.difficulty ?? 'REGULAR',
                    biometricsStoredBytes: res.biometricsStored,
                    decryptedPublicData: res.decryptedPublicData ?? {},
                    decryptedMetadata: res.decryptedMetadata ?? {},
                    ephemeralKeyState: 'ZEROIZED_AFTER_VERIFY',
                },
                null,
                2
            );
        }

        if (this.isBlocked()) {
            return JSON.stringify(
                {
                    verified: false,
                    status: 'ERR_VERIFICATION_FAILED',
                    decryptedBytes: 0,
                    action: 'SHIFT_LOCKED_AUTOMATICALLY',
                    reason: 'Live biometric entropy does not reconstruct the enrolled ephemeral key.',
                },
                null,
                2
            );
        }
        return JSON.stringify(
            {
                status: 'READY_FOR_LIVE_DECRYPT',
                driver: s.ocrDocument.fullName,
                cedula: s.ocrDocument.cedulaNumber,
                plate: s.plate,
                registryAnchor: c.publicMetadata.registryAnchor,
                biometricsStoredBytes: 0,
                hint: 'Click Enrolled Photo, Different Person, Upload Photo, or Camera to execute real /v2/fleet/live-demo/decrypt.',
            },
            null,
            2
        );
    });

    readonly comparisonRows = computed<ComparisonRow[]>(() => {
        const isEs = this.lang() === 'es';
        if (isEs) {
            return [
                {
                    aspect: 'Biometría en base de datos',
                    verifik: '0 bytes (solo clave efímera en RAM)',
                    legacy: 'Vectores faciales persistentes en servidor',
                },
                {
                    aspect: 'Impacto ante brecha de datos',
                    verifik: 'Nulo — no existe plantilla que robar',
                    legacy: 'Exposición irreversible de identidad biométrica',
                },
                {
                    aspect: 'Consulta a Registro Oficial',
                    verifik: '1× Registro Oficial al ingreso, anclado en credencial',
                    legacy: 'Consultas repetidas y costosas cada mes',
                },
                {
                    aspect: 'Bloqueo de cuentas compartidas',
                    verifik: 'Criptográfico: el impostor no reconstruye la clave',
                    legacy: 'Depende de comparación 1:1 en servidor externo',
                },
            ];
        }
        return [
            {
                aspect: 'Biometrics Stored on Disk',
                verifik: '0 bytes (ephemeral RAM key derivation only)',
                legacy: 'Persistent face embeddings stored in cloud DB',
            },
            {
                aspect: 'Data Breach Blast Radius',
                verifik: 'Zero — no biometric template exists to leak',
                legacy: 'Permanent exposure of unchangeable biometrics',
            },
            {
                aspect: 'Official Registry',
                verifik: '1× Official Registry at onboarding, cryptographically anchored',
                legacy: 'Repeated recurring lookups every billing cycle',
            },
            {
                aspect: 'Account-Share / Impostor Defense',
                verifik: 'Cryptographic: wrong face fails key reconstruction',
                legacy: 'Relies on repeated remote 1:1 face-compare APIs',
            },
        ];
    });

    readonly labels = computed(() => {
        const isEs = this.lang() === 'es';
        return {
            equationHeading: isEs
                ? 'Arquitectura Criptográfica HumanAuthn Sin Almacenamiento'
                : 'HumanAuthn Zero-Storage Cryptographic Flow',
            encryptedTab: isEs
                ? 'Carga Útil Cifrada (En Reposo)'
                : 'Encrypted Payload (At Rest)',
            decryptedTab: isEs
                ? 'Metadatos Descifrados (Solo RAM)'
                : 'Decrypted Metadata (RAM-Only)',
            comparisonHeading: isEs
                ? 'Verifik HumanAuthn vs. Bases de Datos Biométricas Tradicionales'
                : 'Verifik HumanAuthn vs. Traditional Face Template Databases',
            colAspect: isEs ? 'Dimensión' : 'Dimension',
            colVerifik: 'Verifik HumanAuthn',
            colLegacy: isEs
                ? 'Base de Datos Biométrica Tradicional'
                : 'Traditional Face Template DB',
        };
    });

    constructor() {
        effect(() => {
            const open = this.isOpen();
            const dialog = this.dialogRef()?.nativeElement;
            syncModalDialog(dialog, open);
        });
    }

    t(key: LiveDemoI18nKey): string {
        return this.store.translate(key);
    }

    closeDialog(): void {
        this.store.setCryptoDialogOpen(false);
    }

    refreshPreview(): void {
        void this.store.loadLivePreview();
    }

    onNativeClose(): void {
        if (this.store.cryptoDialogOpen()) {
            this.store.setCryptoDialogOpen(false);
        }
    }

    onDialogPointerDown(event: PointerEvent): void {
        if (this.supportsClosedBy) return;
        this.backdropTracker.onPointerDown(
            event,
            this.dialogRef()?.nativeElement
        );
    }

    onDialogPointerUp(event: PointerEvent): void {
        if (this.supportsClosedBy) return;
        if (
            this.backdropTracker.shouldDismissOnPointerUp(
                event,
                this.dialogRef()?.nativeElement
            )
        ) {
            this.closeDialog();
        }
    }
}
