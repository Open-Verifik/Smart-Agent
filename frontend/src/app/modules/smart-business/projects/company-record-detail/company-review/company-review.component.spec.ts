import '@angular/compiler';
import { ElementRef, Injector, runInInjectionContext } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { describe, expect, it } from 'vitest';
import { CompanyReviewComponent } from './company-review.component';

const signer: any = { _id: 'p1', fullName: 'Valeria Montes', isPrimary: true, kycStatus: 'INVITED', role: 'legal_representative' };

const review = (isDemo: boolean): CompanyReviewComponent => {
    const injector = Injector.create({
        providers: [
            { provide: ElementRef, useValue: new ElementRef(null) },
            { provide: TranslocoService, useValue: { getActiveLang: () => 'en', translate: (key: string) => key } },
        ],
    });
    const component = runInInjectionContext(injector, () => new CompanyReviewComponent());

    component.dossier = {
        _id: 'f1',
        company: { country: 'CO', legalName: 'Tostadora Luna Clara', taxId: '999000001' },
        documents: [],
        isDemo,
        officialRegistryChecks: { dianStatus: 'PENDING' },
        representatives: [signer],
        review: { checks: [], isSent: true, log: [], missingPapers: [], registry: null, registryReason: 'registry_did_not_answer', requestedPapers: [] },
        status: 'NEEDS_MANUAL_REVIEW',
        unansweredChecks: 1,
    } as any;
    component.ngOnChanges({ dossier: {} as any });

    return component;
};

const offers = (component: CompanyReviewComponent) => ({
    askAgain: component.findings.some(({ canAskAgain }) => canAskAgain),
    askForPapers: component.canAsk,
    link: component.hasLink(signer),
});

describe('CompanyReviewComponent', () => {
    it('offers nothing that would be sent or charged on a demo company, and keeps it for real ones', () => {
        expect(offers(review(false))).toEqual({ askAgain: true, askForPapers: true, link: true });
        expect(offers(review(true))).toEqual({ askAgain: false, askForPapers: false, link: false });
        expect(review(true).findings.length).toBe(review(false).findings.length);
    });
});
