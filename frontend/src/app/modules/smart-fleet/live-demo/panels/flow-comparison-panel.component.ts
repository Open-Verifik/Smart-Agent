import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
    FlowComparisonMode,
    LiveDemoI18nKey,
    LiveDemoStore,
} from '../core';

@Component({
    selector: 'fleet-flow-comparison-panel',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './flow-comparison-panel.component.html',
    styleUrls: ['./flow-comparison-panel.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FlowComparisonPanelComponent {
    readonly store = inject(LiveDemoStore);

    readonly scenario = this.store.activeScenario;
    readonly mode = this.store.flowComparisonMode;
    readonly cryptoReady = this.store.cryptoEngineReady;
    readonly scenarioCrypto = this.store.activeScenarioCrypto;
    readonly lastDecrypt = this.store.lastDecryptResult;
    readonly seededWorkspace = this.store.seededWorkspace;
    readonly seedingProjects = this.store.seedingProjects;
    readonly seedError = this.store.seedError;
    readonly isAuthenticated = this.store.isAuthenticated;
    readonly lang = this.store.lang;

    readonly smartEnrollAppRegId = computed<string>(
        () =>
            this.lastDecrypt()?.linkedSmartEnrollAppRegId ??
            this.scenarioCrypto()?.smartEnrollAppRegId ??
            (this.lang() === 'es' ? 'Sin sembrar aún' : 'Not seeded yet')
    );

    readonly humanAuthnAppRegId = computed<string>(
        () =>
            this.lastDecrypt()?.linkedHumanAuthnAppRegId ??
            this.scenarioCrypto()?.humanAuthnAppRegId ??
            (this.lang() === 'es' ? 'Sin sembrar aún' : 'Not seeded yet')
    );

    readonly activeRecordId = computed<string>(
        () =>
            this.store.sessionHumanId()?.recordId ??
            this.lastDecrypt()?.recordId ??
            this.scenarioCrypto()?.recordId ??
            this.scenario().credential.credentialId
    );

    readonly activeHumanIdPreview = computed<string>(
        () =>
            this.store.sessionHumanId()?.humanIdPreview ??
            this.scenarioCrypto()?.humanIdPreview ??
            this.scenario().credential.encryptedPayloadPreview
    );

    readonly copy = computed(() => {
        const isEs = this.lang() === 'es';
        return {
            smartEnrollBullets: isEs
                ? [
                      'OCR de Cédula, Licencia y SOAT + 1× Registro Oficial (RUNT)',
                      'Validaciones: documentValidation, informationValidation, compareFaceVerification',
                      'Persiste AppRegistration auditable, revisión manual y exportación CV PDF',
                  ]
                : [
                      'ID, License & SOAT OCR + 1× Official Transit Registry (RUNT)',
                      'Populates documentValidation, informationValidation & compareFaceVerification',
                      'Persistent AppRegistration audit log, manual review queue & PDF CV export',
                  ],
            smartEnrollFoot: isEs
                ? 'Ideal para: Ingreso Día 1 y cumplimiento KYC'
                : 'Best for: Day-1 onboarding & regulatory KYC',
            humanAuthnBullets: isEs
                ? [
                      'steps.document: "skip" · steps.humanAuthn: "mandatory" · storage: "none"',
                      'Emite zelfKey.encryptedProof (HumanID) con 0 plantillas biométricas',
                      'Descifrado real /v2/human-id/decrypt al iniciar turno o compuerta',
                  ]
                : [
                      'steps.document: "skip" · steps.humanAuthn: "mandatory" · storage: "none"',
                      'Mints zelfKey.encryptedProof (HumanID) with 0 stored face templates',
                      'Real /v2/human-id/decrypt at shift start or logistics warehouse gate',
                  ],
            humanAuthnFoot: isEs
                ? 'Ideal para: Control recurrente anti-impostor sin costo por comparación'
                : 'Best for: Recurring anti-impostor checks with zero biometric DB',
            bridgeLabel: isEs
                ? 'Vínculo Criptográfico Cruzado'
                : 'Cryptographic Cross-Link',
            bridgeDetail: isEs
                ? 'publicData.smartEnrollAppRegistrationId ancla el HumanID al KYC aprobado en SmartEnroll.'
                : 'publicData.smartEnrollAppRegistrationId binds each shift-start HumanID to the verified SmartEnroll AppRegistration.',
            modeHint:
                this.mode() === 'linked'
                    ? isEs
                        ? 'Flujo recomendado: SmartEnroll verifica identidad y documentos 1 vez; HumanAuthn sella un HumanID para descifrado diario sin almacenar biometría.'
                        : 'Recommended architecture: SmartEnroll completes 1× KYC & Official Registry checks; HumanAuthn seals a zero-storage HumanID for fast daily shift decryption.'
                    : this.mode() === 'smart-enroll'
                      ? isEs
                          ? 'Solo SmartEnroll: ideal para alta inicial, pero repetir comparaciones 1:1 en cada turno incrementa costos de API y retención biométrica.'
                          : 'SmartEnroll only: comprehensive Day-1 KYC, but repeating remote 1:1 face-compare calls every shift increases API cost and biometric retention.'
                      : isEs
                        ? 'Solo HumanAuthn: máximo desempeño sin almacenamiento biométrico para control de turnos, opcionalmente activando OCR cuando se requiera.'
                        : 'HumanAuthn only: zero-storage cryptographic shift verification at minimal cost, with optional document OCR whenever required.',
            recordIdLabel: isEs ? 'HumanID Record ID' : 'HumanID Record ID',
            humanIdProofLabel: isEs ? 'Prueba HumanID Real' : 'Real HumanID Proof',
            testDecryptCta: isEs
                ? 'Probar Descifrado Real →'
                : 'Test Live Decrypt →',
        };
    });

    t(key: LiveDemoI18nKey): string {
        return this.store.translate(key);
    }

    setMode(mode: FlowComparisonMode): void {
        this.store.setFlowComparisonMode(mode);
    }

    seedWorkspace(): void {
        void this.store.seedRealProjects();
    }

    openDriverSimulator(): void {
        this.store.setRightTab('driver');
    }

    openCryptoInspector(): void {
        this.store.setCryptoDialogOpen(true);
    }
}
