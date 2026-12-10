import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { isSafeHttpsUrl } from 'app/core/security/safe-url.util';
import { AuthRequiredGateService } from 'app/core/services/auth-required-gate.service';
import {
    extractClientSettingsPayload,
    invoiceBillingDetailsComplete,
} from 'app/modules/settings/utils/invoice-billing-complete';
import { SubscriptionService } from 'app/modules/subscription-plans/subscription.service';
import { HumanAuthnPlansService } from './human-authn-plans.service';
import { HumanAuthnBillingRequiredDialogComponent } from './human-authn-billing-required-dialog.component';
import { HumanAuthnVolumeConfirmDialogComponent } from './human-authn-volume-confirm-dialog.component';

const SMART_AGENT_CHECKOUT_SOURCE = 'smart_agent';

const CATALOG_PLAN_CODES: Record<'plus' | 'business' | 'free', string> = {
    plus: 'human_authn_plus',
    business: 'human_authn_business',
    free: 'human_authn_pyg',
};

@Component({
    selector: 'human-authn-plans',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        TranslocoModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
    ],
    templateUrl: './human-authn-plans.component.html',
    styleUrls: ['../../smart-enroll/plans/smart-enroll-plans.component.scss'],
})
export class HumanAuthnPlansComponent implements OnInit {
    private _activatedRoute = inject(ActivatedRoute);
    private _authGate = inject(AuthRequiredGateService);
    private _changeDetectorRef = inject(ChangeDetectorRef);
    private _dialog = inject(MatDialog);
    private _plansService = inject(HumanAuthnPlansService);
    private _router = inject(Router);
    private _snackBar = inject(MatSnackBar);
    private _subscriptionService = inject(SubscriptionService);
    private _translocoService = inject(TranslocoService);

    client: any;
    currentSubscription: any[] = [];
    currentView: 'current' | 'change' | 'select' = 'change';
    plans: Record<string, any> = {};
    selectedPlan: 'plus' | 'business' | 'free' | null = null;
    subscribingToPlan = false;
    showExtraInfo = false;
    private _sessionConfirmHandled = false;

    planSettings = {
        plus: { max: 1000, min: 300, notches: [] as number[], step: 100, value: 0 },
        business: { max: 2500, min: 1000, notches: [] as number[], step: 100, value: 0 },
    };

    sliderOptions: { max?: number; min?: number; notches?: number[]; step?: number; value?: number } = {};

    constructor() {
        const raw = localStorage.getItem('verifik_account') || localStorage.getItem('user');
        if (!raw || raw === 'undefined' || raw === 'null') {
            this.client = null;
            return;
        }
        try {
            this.client = JSON.parse(raw);
        } catch {
            this.client = null;
        }
    }

    ngOnInit(): void {
        this._authGate.runWithAuthOrDialog({
            onAuthenticated: () => this._runPlansEntryAfterAuthGate(),
            panelClass: 'auth-required-dialog',
        });
    }

    private _runPlansEntryAfterAuthGate(): void {
        const sessionId = this._activatedRoute.snapshot.queryParamMap.get('session_id')?.trim();
        if (sessionId && !this._sessionConfirmHandled) {
            this._sessionConfirmHandled = true;
            void this._router.navigate([], {
                queryParams: { session_id: null },
                queryParamsHandling: 'merge',
                replaceUrl: true,
            });
            this._subscriptionService.confirmCheckoutSession(sessionId).subscribe({
                next: () => {
                    this._snackBar.open(
                        this._translocoService.translate('subscriptionPlans.sessionConfirmSuccess'),
                        undefined,
                        { duration: 4000 }
                    );
                    this._bootstrap();
                },
                error: () => this._bootstrap(),
            });
            return;
        }

        this._bootstrap();
    }

    private _bootstrap(): void {
        this._loadCatalog();
        this._loadMySubscription();
    }

    private _loadCatalog(): void {
        this._plansService.getCatalogPlans({ sort: 'price' }).subscribe({
            next: (response) => {
                this.plans = {};
                (response?.data ?? []).forEach((plan: any) => {
                    if (plan.code === CATALOG_PLAN_CODES.business) this.plans['business'] = plan;
                    if (plan.code === CATALOG_PLAN_CODES.plus) this.plans['plus'] = plan;
                    if (plan.code === CATALOG_PLAN_CODES.free) this.plans['free'] = plan;
                });
                this._changeDetectorRef.markForCheck();
            },
            error: () => {
                this._snackBar.open(this._translocoService.translate('humanAuthnPlans.loadError'), undefined, {
                    duration: 4000,
                });
            },
        });
    }

    private _loadMySubscription(): void {
        this._plansService.getClientPlans().subscribe({
            next: (response) => {
                this.currentSubscription = response?.data ?? [];
                this.currentView = this.currentSubscription.length ? 'current' : 'change';
                this._changeDetectorRef.markForCheck();
            },
            error: () => {
                this.currentView = 'change';
                this._changeDetectorRef.markForCheck();
            },
        });
    }

    getPlan(key: string): any {
        return this.plans?.[key];
    }

    getAddedEnrollments(): number {
        return 100 * (this.sliderOptions?.value || 0);
    }

    getSliderAmount(plan: string): number {
        return (this.getPlan(plan)?.encryptLimit || 0) + this.getAddedEnrollments();
    }

    getTrackFillPercentage(): number {
        if (!this.sliderOptions?.notches?.length) return 0;
        const maxIndex = this.sliderOptions.notches.length - 1;
        return ((this.sliderOptions.value || 0) / maxIndex) * 100;
    }

    calculatePrice(planKey: string): number {
        const plan = this.getPlan(planKey);
        if (!plan || planKey === 'free') return 0;

        return Number(plan.price || 0) + Number(plan.unitPrice || 0) * this.getAddedEnrollments();
    }

    monthlyTotal(planKey: 'plus' | 'business' | 'free'): number {
        return this.calculatePrice(planKey);
    }

    calculateSubscriptionPrice(subscription: any): number {
        const catalog = subscription?.plan;

        if (subscription?.code === CATALOG_PLAN_CODES.free) return 0;

        if (!catalog) return Number(subscription?.amount || 0);

        const baseIncluded = Number(catalog.encryptLimit || 0);
        const total = Number(subscription.encryptLimit || 0);
        const volumeAboveBase = Math.max(0, total - baseIncluded);

        return Number(catalog.price || 0) + Number(catalog.unitPrice || 0) * volumeAboveBase;
    }

    capitalizeFirstLetter(value: string): string {
        return value ? value.charAt(0).toUpperCase() + value.slice(1) : '';
    }

    creditCardLogo(brand: string): string {
        const logos: Record<string, string> = {
            amex: 'https://cdn.verifik.co/assets/billing-svg/AmericanExpressLogo.svg',
            link: 'https://cdn.verifik.co/assets/billing-svg/StripeLinkLogo.svg',
            mastercard: 'https://cdn.verifik.co/assets/billing-svg/MasterCardLogo.svg',
            visa: 'https://cdn.verifik.co/assets/billing-svg/VisaLogo.svg',
        };

        return logos[brand?.toLowerCase()] || '';
    }

    getPlanColorClass(code: string): string {
        const normalized = (code || '').toLowerCase();

        if (normalized.includes('plus')) return 'plus';
        if (normalized.includes('business')) return 'business';

        return 'free';
    }

    activeUserCreditCost(planKey: string): number {
        return Number(this.getPlan(planKey)?.activeUserCreditCost ?? 0.4);
    }

    getPrimaryActiveSubscription(): any | null {
        if (!this.currentSubscription?.length) return null;

        return this.currentSubscription.find((sub) => !sub.cancelAt) ?? this.currentSubscription[0];
    }

    isActiveCatalogPlan(planKey: 'plus' | 'business' | 'free'): boolean {
        const sub = this.getPrimaryActiveSubscription();
        if (!sub || sub.cancelAt) return false;

        return sub.code === CATALOG_PLAN_CODES[planKey];
    }

    changeView(view: 'current' | 'change' | 'select', plan?: 'plus' | 'business' | 'free'): void {
        this.currentView = view;
        this.selectedPlan = plan ?? null;
        this._setSliderValues();
        this._changeDetectorRef.markForCheck();
    }

    goBack(direction: 'current' | 'change'): void {
        if (this.sliderOptions) this.sliderOptions.value = 0;
        this.currentView = direction;
        this.selectedPlan = null;
        this._changeDetectorRef.markForCheck();
    }

    private _setSliderValues(): void {
        if (!this.selectedPlan || this.selectedPlan === 'free') {
            this.sliderOptions = {};
            return;
        }

        this.sliderOptions = this.planSettings[this.selectedPlan];
        if (this.sliderOptions?.notches?.length) return;

        const notches: number[] = [];
        let val = this.sliderOptions.min ?? 0;
        const max = this.sliderOptions.max ?? 0;

        while (val <= max) {
            notches.push(val);
            val += 100;
        }

        this.sliderOptions.notches = notches;
    }

    manageBilling(): void {
        this._subscriptionService.createPortalSession({}).subscribe({
            next: (result) => {
                const url = result?.data?.url;
                if (url && isSafeHttpsUrl(url)) {
                    window.location.href = url;
                }
            },
            error: () => {
                this._snackBar.open(this._translocoService.translate('humanAuthnPlans.redirectError'), undefined, {
                    duration: 4000,
                });
            },
        });
    }

    purchaseEnterprise(): void {
        const lang = this._translocoService.getActiveLang() === 'es' ? 'es' : 'en';
        const urls: Record<string, string> = {
            es: 'https://api.whatsapp.com/send?phone=573208184565&text=%C2%A1Hola!%20estoy%20interesado%20en%20un%20plan%20enterprise%20de%20HumanAuthn.',
            en: 'https://api.whatsapp.com/send?phone=573208184565&text=Hello!%20I%20am%20interested%20in%20a%20HumanAuthn%20enterprise%20plan.',
        };

        window.open(urls[lang], '_blank', 'noopener,noreferrer');
    }

    checkout(): void {
        if (this.subscribingToPlan || !this.selectedPlan) return;

        const catalog = this.getPlan(this.selectedPlan);
        if (!catalog?.stripeProduct) {
            this._snackBar.open(this._translocoService.translate('humanAuthnPlans.checkoutNoPrice'), undefined, {
                duration: 4000,
            });
            return;
        }

        this._plansService.getClientSettings({ findOne: true }).subscribe({
            next: (response) => {
                const billing = extractClientSettingsPayload(response);
                if (!invoiceBillingDetailsComplete(billing?.invoiceSettings)) {
                    this._dialog.open(HumanAuthnBillingRequiredDialogComponent);
                    return;
                }
                this._startCheckout(catalog);
            },
            error: () => this._startCheckout(catalog),
        });
    }

    private _startCheckout(catalog: any): void {
        const quantity = this.selectedPlan === 'free' ? 1 : this.getSliderAmount(this.selectedPlan as string);
        const hasActive = this.currentSubscription.some((row) => !row.cancelAt);
        const body = {
            plan: catalog.stripeProduct,
            quantity,
            source: SMART_AGENT_CHECKOUT_SOURCE,
        };

        const proceed = () => {
            this.subscribingToPlan = true;
            const request$ = hasActive
                ? this._plansService.upgradeClientPlan(body)
                : this._plansService.postClientPlan(body);

            request$.subscribe({
                next: (session) => {
                    const url = session?.data?.url || session?.url;
                    if (url && isSafeHttpsUrl(url)) {
                        window.location.href = url;
                        return;
                    }
                    this.subscribingToPlan = false;
                    this._snackBar.open(this._translocoService.translate('humanAuthnPlans.checkoutNoPrice'), undefined, {
                        duration: 4000,
                    });
                },
                error: () => {
                    this.subscribingToPlan = false;
                    this._snackBar.open(this._translocoService.translate('humanAuthnPlans.checkoutError'), undefined, {
                        duration: 4000,
                    });
                    this._changeDetectorRef.markForCheck();
                },
            });
        };

        if (this.selectedPlan === 'free' || !hasActive) {
            proceed();
            return;
        }

        this._dialog
            .open(HumanAuthnVolumeConfirmDialogComponent, {
                data: { quantity, monthlyTotal: this.monthlyTotal(this.selectedPlan) },
            })
            .afterClosed()
            .subscribe((ok) => {
                if (ok) proceed();
            });
    }
}
