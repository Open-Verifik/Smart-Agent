import { describe, expect, it } from 'vitest';
import { checksPassed, compareRows, findingsOf, historyKind, papersInOrder, passedParts, peopleRows, readable, sourceRows, stateOf } from './company-review.util';

const person = (more = {}): any => ({
    _id: 'p1',
    documentNumber: '1',
    firstName: 'Valeria',
    fullName: 'Valeria Montes Ruiz',
    isPrimary: true,
    isUBO: true,
    kycStatus: 'COMPLETED',
    lastName: 'Montes Ruiz',
    ownershipPercentage: 60,
    role: 'legal_representative',
    ...more,
});

const file = ({ review = {}, ...more }: any = {}): any => ({
    _id: 'f1',
    company: { address: 'Calle 85 # 12-10', checkDigit: '1', city: 'Bogotá', country: 'CO', legalName: 'Tostadora Luna Clara S.A.S.', taxId: '900123456' },
    documents: [{ _id: 'd1', category: 'business_document', filename: 'a.pdf', ocrData: { legalName: 'TOSTADORA LUNA CLARA SAS', taxId: '900123456' }, status: 'PENDING' }],
    officialRegistryChecks: { dianStatus: 'ACTIVE', sanctionsScreening: { status: 'CLEAN' } },
    representatives: [person()],
    status: 'NEEDS_MANUAL_REVIEW',
    ...more,
    review: {
        checks: [{ answer: 'clear', at: '2026-12-28T10:00:00Z', code: 'world_api_ofac', kind: 'person', name: 'Valeria Montes Ruiz' }],
        isSent: true,
        log: [],
        missingPapers: [],
        registry: { address: 'CALLE 85 12 10', foundedOn: '', name: 'TOSTADORA LUNA CLARA S A S', representatives: ['MONTES RUIZ VALERIA', 'VALERIA MONTES RUIZ'] },
        registryAt: null,
        registryReason: '',
        requestedPapers: [],
        sentAt: null,
        ...review,
    },
});

const ids = (dossier: any) => findingsOf(dossier).map(({ id }) => id);
const verdicts = (dossier: any) => Object.fromEntries(compareRows(dossier).map(({ fact, verdict }) => [fact, verdict]));

describe('company review', () => {
    it('finds nothing to look at in a company where everything passed', () => {
        expect(ids(file())).toEqual([]);
        expect(passedParts(file()).map(({ id }) => id)).toEqual(['company', 'lists', 'owners', 'signer']);
        expect(checksPassed(file())).toBe(true);
    });

    it('ignores accents, capitals and company endings when it compares, and never the rest', () => {
        expect(verdicts(file())).toMatchObject({ address: 'ok', name: 'ok', signs: 'ok', taxNumber: 'ok' });
        expect(verdicts(file({ review: { registry: { address: 'Avenida 9 # 100-20', foundedOn: '', name: 'Otra Empresa SAS', representatives: ['Diego Salas'] } } }))).toMatchObject({
            address: 'look',
            name: 'look',
            signs: 'look',
        });
    });

    it('leaves a paper that the company replaced out of the review, and puts it last', () => {
        const [good] = file().documents;
        const replaced = { ...good, _id: 'd0', isReplaced: true, ocrData: { legalName: 'Otra Empresa SAS', taxId: '800555444' } };
        const dossier = file({ documents: [replaced, good] });

        expect(ids(dossier)).toEqual([]);
        expect(verdicts(dossier)).toMatchObject({ name: 'ok', taxNumber: 'ok' });
        expect(papersInOrder(dossier).map(({ _id }) => _id)).toEqual(['d1', 'd0']);
    });

    it('says when a paper is about another company, but not over a check digit', () => {
        const [good] = file().documents;
        const withRead = (ocrData: object) => file({ documents: [{ ...good, ocrData }] });

        expect(ids(withRead({ legalName: 'Otra Empresa SAS' }))).toEqual(['paperAnother']);
        expect(ids(withRead({ taxId: '800555444' }))).toEqual(['paperAnother']);
        expect(ids(withRead({ legalName: 'Tostadora Luna Clara', taxId: '900.123.456-1' }))).toEqual([]);
    });

    it('shows both sides when the ID of a person has another name or number', () => {
        const documentValidation = { documentNumber: '99', OCRExtraction: { documentNumber: '99|2', fullName: 'JUAN RIVAS' } };
        const member = person({ documentValidation, idMatch: { isMismatch: true, name: 'mismatch', number: 'mismatch' }, kycStatus: 'NEEDS_MANUAL_VERIFICATION' });

        expect(findingsOf(file({ representatives: [member] }))).toEqual([
            { id: 'idAnother', params: { given: 'Valeria Montes Ruiz, 1', name: 'Valeria Montes Ruiz', read: 'JUAN RIVAS, 99' }, section: 'owners' },
        ]);
    });

    it('asks the reviewer to open a paper that nobody has read, until one is approved', () => {
        const [good] = file().documents;
        const unread = { ...good, ocrData: { fields: [], legalName: '', taxId: '' } };

        expect(ids(file({ documents: [unread] }))).toEqual(['paperUnread']);
        expect(ids(file({ documents: [{ ...unread, ocrData: undefined }] }))).toEqual(['paperUnread']);
        expect(ids(file({ documents: [{ ...unread, status: 'VERIFIED' }] }))).toEqual([]);
    });

    it('gives the reason for a missing paper only when the company wrote one', () => {
        const without = (reason: string) => ids(file({ review: { missingPapers: [{ documentType: 'RUT_CO', reason }] } }));

        expect(without('It is being renewed')).toEqual(['paperWithout']);
        expect(without('')).toEqual(['paperWithoutReason']);
    });

    it('compares who signs with the name read on the paper', () => {
        const [good] = file().documents;
        const withSigner = (value: string) =>
            file({ documents: [{ ...good, ocrData: { fields: [{ mapKey: 'legalRepresentativeName', value }] } }] });

        expect(ids(withSigner('VALERIA MONTES RUIZ'))).toEqual([]);
        expect(ids(withSigner('DIEGO SALAS'))).toEqual(['signer']);
    });

    it('marks no result when only one source says something', () => {
        expect(verdicts(file({ documents: [], review: { registry: null } }))).toEqual({ address: 'none', name: 'none', signs: 'none', taxNumber: 'none' });
    });

    it('never shows a source that did not answer as clear or as not found', () => {
        const silent = file({
            officialRegistryChecks: { dianStatus: 'NOT_CHECKED', sanctionsScreening: { status: 'NOT_CHECKED' } },
            review: { checks: [{ answer: 'noAnswer', at: null, code: 'world_api_ofac', kind: 'person', name: 'Valeria Montes Ruiz' }], registry: null, registryReason: 'registry_did_not_answer' },
            unansweredChecks: 2,
        });

        expect(findingsOf(silent)).toMatchObject([
            { canAskAgain: true, id: 'registrySilent' },
            { canAskAgain: true, id: 'listsSilent' },
        ]);
        expect(sourceRows(silent).map(({ verdict }) => verdict)).toEqual(['none', 'none']);
        expect(peopleRows(silent)[0].lists).toBe('look');
        expect(passedParts(silent).map(({ id }) => id)).toEqual(['owners', 'signer']);
        expect(checksPassed(silent)).toBe(false);
    });

    it('says once that nobody asked', () => {
        const unasked = file({ officialRegistryChecks: { dianStatus: 'NOT_CHECKED', sanctionsScreening: { status: 'NOT_CHECKED' } }, review: { checks: [], registry: null } });

        expect(ids(unasked)).toEqual(['nothingAsked']);
        expect(sourceRows(unasked)).toEqual([]);
        expect(peopleRows(unasked)[0].lists).toBe('none');
    });

    it('puts a possible match and what the people say before everything else', () => {
        const risky = file({
            documents: [],
            officialRegistryChecks: { dianStatus: 'MISMATCH', sanctionsScreening: { status: 'FLAGGED' } },
            representatives: [person({ ownAnswer: { answer: 'different_share', statedShare: 40 } }), person({ _id: 'p2', fullName: 'Diego Salas', isPrimary: false, kycStatus: 'INVITED', role: 'beneficial_owner' })],
            review: { checks: [{ answer: 'hit', at: null, code: 'world_api_ofac', kind: 'person', name: 'Valeria Montes Ruiz' }], registryReason: 'company_not_active' },
        });

        expect(ids(risky)).toEqual(['listHit', 'saysShare', 'registryInactive', 'peoplePending', 'noPapers']);
        expect(peopleRows(risky)).toMatchObject([{ identity: 'ok', lists: 'bad' }, { identity: 'none', lists: 'none' }]);
    });

    it('groups the names that got the same answer from a list', () => {
        const check = (name: string, answer: string) => ({ answer, at: null, code: 'world_api_ofac', kind: 'person', name });
        const rows = sourceRows(file({ review: { checks: [check('A', 'clear'), check('B', 'noAnswer'), check('C', 'clear')] } }));

        expect(rows.map(({ names, verdict }) => [names.join(), verdict])).toEqual([['Tostadora Luna Clara S.A.S.', 'ok'], ['A,C', 'ok'], ['B', 'none']]);
    });

    it('knows where the file is', () => {
        const requestedPapers = [{ documentType: 'RUT', isOpen: true, reason: '' }];

        expect(stateOf(file({ status: 'COMPLETED' }))).toBe('approved');
        expect(stateOf(file({ status: 'REJECTED' }))).toBe('declined');
        expect(stateOf(file({ status: 'IN_PROGRESS', review: { requestedPapers } }))).toBe('asked');
        expect(stateOf(file({ status: 'IN_PROGRESS', review: { isSent: false } }))).toBe('filling');
        expect(stateOf(file())).toBe('waiting');
    });

    it('reads codes and actions as words', () => {
        expect(readable('CAMARA_DE_COMERCIO')).toBe('Camara de comercio');
        expect(readable('Proof of address')).toBe('Proof of address');
        expect(['SUBMITTED', 'MANUAL_REVIEW_APPROVE', 'ADMIN_REVIEW_REJECT', 'REQUEST_DOCUMENTS', 'NEW_ONE'].map(historyKind)).toEqual(['sent', 'approved', 'declined', 'asked', 'other']);
    });
});
