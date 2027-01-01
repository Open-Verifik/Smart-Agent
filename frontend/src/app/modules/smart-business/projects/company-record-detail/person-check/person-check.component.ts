import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import type { BusinessMemberKYCRecord, BusinessRegistrationDossier } from '../../../smart-business.types';
import { ProofPhoto, aboutPerson } from '../company-review/company-proof.util';
import type { OpenedPhoto } from '../company-review/company-review.component';
import { findingsOf, hasLink, listTitleKey, nameOf, personRow, plain, readable } from '../company-review/company-review.util';
import { ReviewHeaderComponent } from '../company-review/review-header.component';
import { ReviewProofComponent } from '../company-review/review-proof.component';
import { ReviewSealsComponent } from '../company-review/review-seals.component';
import { likeness, moreOnId, personSeals } from './person-check.util';

/** The headline already says these. */
const IN_THE_HEADLINE = ['idAnother', 'personFailed', 'personToReview'];

/** One person's ID and face check, as the reviewer of the company needs to see it. */
@Component({
    selector: 'person-check',
    standalone: true,
    imports: [ReviewHeaderComponent, ReviewProofComponent, ReviewSealsComponent, TranslocoModule],
    templateUrl: './person-check.component.html',
    styleUrl: './person-check.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonCheckComponent {
    private _transloco = inject(TranslocoService);

    readonly dossier = input.required<BusinessRegistrationDossier>();
    readonly projectId = input('');
    readonly member = input.required<BusinessMemberKYCRecord>();

    readonly copyLink = output<BusinessMemberKYCRecord>();
    readonly leave = output<void>();
    readonly openPhoto = output<OpenedPhoto>();
    readonly resendLink = output<BusinessMemberKYCRecord>();

    readonly listTitleKey = listTitleKey;
    readonly readable = readable;

    readonly person = computed(() => personRow(this.dossier(), this.member()));
    readonly proof = computed(() => aboutPerson(this.member(), true));
    readonly hasIdData = computed(() => this.proof().photos.length > 0 || this.proof().columns.length > 1);
    readonly seals = computed(() => personSeals(this.person(), this.proof().rows));
    readonly more = computed(() => moreOnId(this.member()));
    readonly likeness = computed(() => (this.person().identity === 'ok' ? likeness(this.member()) : null));
    readonly looks = computed(() => findingsOf(this.dossier()).filter(({ id, member }) => member === this.member() && !IN_THE_HEADLINE.includes(id)));
    readonly headline = computed(() => (this.member().idMatch?.isMismatch && this.person().identity === 'look' ? 'another' : this.person().identity));
    readonly lists = computed(() =>
        (this.dossier().review?.checks || []).filter(({ kind, name }) => kind === 'person' && plain(name) === plain(nameOf(this.member())))
    );
    readonly canCopy = computed(() => hasLink(this.dossier(), this.member()));
    /** Someone who didn't pass gets a new try through the same link. */
    readonly canResend = computed(() => !this.dossier().isDemo && this.person().identity !== 'ok');

    readonly facts = computed(() => {
        const { documentNumber, documentType, email, isPrimary, isUBO, ownershipPercentage, phone, role, verifiedAt } = this.member();

        const signs = !isUBO || isPrimary || role === 'legal_representative';

        return [
            { labelKey: 'smartBusiness.review.compare.signs', value: signs ? this._transloco.translate('smartBusiness.review.person.yes') : '' },
            { labelKey: 'smartBusiness.review.proof.share', value: isUBO ? `${ownershipPercentage || 0}%` : '' },
            { labelKey: 'smartEnrollProjects.review.fields.documentNumber', value: [documentNumber && documentType, documentNumber].filter(Boolean).join(' ') },
            { labelKey: 'smartBusiness.review.details.email', value: email || '' },
            { labelKey: 'smartBusiness.review.details.phone', value: phone || '' },
            { labelKey: 'smartBusiness.review.person.finished', value: this.person().identity === 'ok' ? this._date(verifiedAt) : '' },
        ].filter(({ value }) => value);
    });

    showPhoto({ labelKey, url }: ProofPhoto): void {
        this.openPhoto.emit({ of: this.person().name, title: this._transloco.translate(labelKey), url });
    }

    private _date(value: string | null | undefined): string {
        const at = value ? new Date(value) : null;

        if (!at || Number.isNaN(at.getTime())) return '';

        return new Intl.DateTimeFormat(this._transloco.getActiveLang() || 'en', { dateStyle: 'long' }).format(at);
    }
}
