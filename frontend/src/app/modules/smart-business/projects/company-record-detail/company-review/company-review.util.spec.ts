import { describe, expect, it } from 'vitest';
import { markWords, proofOf } from './company-proof.util';
import { checksPassed, compareRows, findingsOf, historyKind, papersInOrder, peopleRows, readable, sealsOf, sourceRows, stateOf } from './company-review.util';

const person = (more = {}): any => ({
    _id: 'p1',
    documentNumber: '1',
    firstName: 'Maria',
    fullName: 'Maria Montes Ruiz',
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
        checks: [{ answer: 'clear', at: '2026-12-28T10:00:00Z', code: 'world_api_ofac', kind: 'person', name: 'Maria Montes Ruiz' }],
        isSent: true,
        log: [],
        missingPapers: [],
        registry: { address: 'CALLE 85 12 10', foundedOn: '', name: 'TOSTADORA LUNA CLARA S A S', representatives: ['MONTES RUIZ MARIA', 'MARIA MONTES RUIZ'] },
        registryAt: null,
        registryReason: '',
        requestedPapers: [],
        sentAt: null,
        ...review,
    },
});

const ids = (dossier: any) => findingsOf(dossier).map(({ id }) => id);
const open = (dossier: any) => sealsOf(dossier).filter(({ isOk }) => !isOk).map(({ id }) => id);
/** The proof of the first finding, with the marked words in brackets. */
const marks = (dossier: any) =>
    proofOf(dossier, findingsOf(dossier)[0])?.rows.map(({ values }) => values.map((words) => words.map(({ differs, text }) => (differs ? `[${text}]` : text)).join(' ')));
const verdicts = (dossier: any) => Object.fromEntries(compareRows(dossier).map(({ fact, verdict }) => [fact, verdict]));

describe('company review', () => {
    it('finds nothing to look at in a company where everything passed', () => {
        expect(ids(file())).toEqual([]);
        expect(sealsOf(file())).toEqual(['company', 'lists', 'owners', 'signer', 'papers'].map((id) => ({ id, isOk: true })));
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

        expect(ids(file({ representatives: [member] }))).toEqual(['idAnother']);
        expect(marks(file({ representatives: [member] }))).toEqual([
            ['[Maria] [Montes] [Ruiz]', '[JUAN] [RIVAS]'],
            ['[1]', '[99]'],
        ]);
    });

    it('asks the reviewer to open a paper that nobody has read, until one is approved', () => {
        const [good] = file().documents;
        const unread = { ...good, ocrData: { fields: [], legalName: '', taxId: '' } };

        expect(ids(file({ documents: [unread] }))).toEqual(['paperUnread']);
        expect(ids(file({ documents: [{ ...unread, ocrData: undefined }] }))).toEqual(['paperUnread']);
        expect(ids(file({ documents: [{ ...unread, status: 'VERIFIED' }] }))).toEqual([]);
    });

    it('points to a paper of another kind and to an old certificate, until one is approved', () => {
        const [good] = file().documents;
        const withConcern = (concern: object, more: object = {}) => file({ documents: [{ ...good, ocrData: { ...good.ocrData, concerns: [concern] }, ...more }] });
        const old = { issuedOn: '2019-03-14', kind: 'oldPaper' };

        expect(ids(withConcern({ kind: 'otherPaper' }))).toEqual(['otherPaper']);
        expect(ids(withConcern({ kind: 'otherPaper' }, { ocrData: { concerns: [{ kind: 'otherPaper' }], fields: [] } }))).toEqual(['otherPaper']);
        expect(findingsOf(withConcern(old))).toMatchObject([{ id: 'oldPaper', params: { date: '2019-03-14' } }]);
        expect([open(withConcern(old)), open(withConcern({ kind: 'otherPaper' }))]).toEqual([['papers'], ['papers']]);
        expect(ids(withConcern(old, { status: 'VERIFIED' }))).toEqual([]);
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

        expect(ids(withSigner('MARIA MONTES RUIZ'))).toEqual([]);
        expect(ids(withSigner('DIEGO SALAS'))).toEqual(['signer']);
    });

    it('marks no result when only one source says something', () => {
        expect(verdicts(file({ documents: [], review: { registry: null } }))).toEqual({ address: 'none', name: 'none', signs: 'none', taxNumber: 'none' });
    });

    it('never shows a source that did not answer as clear or as not found', () => {
        const silent = file({
            officialRegistryChecks: { dianStatus: 'NOT_CHECKED', sanctionsScreening: { status: 'NOT_CHECKED' } },
            review: { checks: [{ answer: 'noAnswer', at: null, code: 'world_api_ofac', kind: 'person', name: 'Maria Montes Ruiz' }], registry: null, registryReason: 'registry_did_not_answer' },
            unansweredChecks: 2,
        });

        expect(findingsOf(silent)).toMatchObject([
            { canAskAgain: true, id: 'registrySilent' },
            { canAskAgain: true, id: 'listsSilent' },
        ]);
        expect(sourceRows(silent).map(({ verdict }) => verdict)).toEqual(['none', 'none']);
        expect(peopleRows(silent)[0].lists).toBe('look');
        expect(open(silent)).toEqual(['company', 'lists']);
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
            review: { checks: [{ answer: 'hit', at: null, code: 'world_api_ofac', kind: 'person', name: 'Maria Montes Ruiz' }], registryReason: 'company_not_active' },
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

    it('keeps a seal open while anything about that part needs a look', () => {
        const [good] = file().documents;

        expect(open(file({ representatives: [person({ ownAnswer: { answer: 'different_share', statedShare: 40 } })] }))).toEqual(['owners', 'signer']);
        expect(open(file({ representatives: [person({ isUBO: false, kycStatus: 'INVITED' }), person({ _id: 'p2', isPrimary: false, role: 'beneficial_owner' })] }))).toEqual(['signer']);
        expect(open(file({ documents: [] }))).toEqual(['papers']);
        expect(open(file({ documents: [{ ...good, ocrData: { legalName: 'Otra Empresa SAS' } }] }))).toEqual(['papers']);
        expect(open(file({ review: { registry: { address: 'Avenida 9 # 100-20', foundedOn: '', name: 'Tostadora Luna Clara', representatives: [] } } }))).toEqual(['company']);
    });

    it('gives no owners seal to a company that names no owners', () => {
        expect(sealsOf(file({ representatives: [person({ isUBO: false })] })).map(({ id }) => id)).toEqual(['company', 'lists', 'signer', 'papers']);
    });

    it('marks only the words that differ', () => {
        const differing = (one: string, other: string) => markWords(one, other).filter(({ differs }) => differs).map(({ text }) => text);

        expect(differing('Café Luna S.A.S.', 'CAFE LUNA S A S')).toEqual([]);
        expect(differing('CAFE LUNA S A S', 'Café Luna S.A.S.')).toEqual([]);
        expect(differing('Calle 85 # 12-10', 'CALLE 85 12 10')).toEqual([]);
        expect(differing('Transportes La Nube Ltda', 'Transportes Nube SAS')).toEqual(['La', 'Ltda']);
        expect(differing('株式会社ルナ', '株式会社ソル')).toEqual(['株式会社ルナ']);
    });

    it('shows the names side by side when the registry has another one', () => {
        const other = file({
            officialRegistryChecks: { dianStatus: 'MISMATCH', sanctionsScreening: { status: 'CLEAN' } },
            review: { registry: { address: '', foundedOn: '', name: 'Tostadora Sol Claro SAS', representatives: [] }, registryReason: 'name_differs' },
        });

        expect(marks(other)?.[0]).toEqual(['Tostadora [Luna] [Clara] S.A.S.', 'Tostadora [Sol] [Claro] SAS', 'TOSTADORA LUNA CLARA SAS']);
    });

    it('shows who may be on a list, on which one, and their photos', () => {
        const member = person({ documentFrontUrl: 'https://x.test/id.jpg', selfieUrl: 'https://x.test/face.jpg' });
        const hit = file({
            officialRegistryChecks: { dianStatus: 'ACTIVE', sanctionsScreening: { status: 'FLAGGED' } },
            representatives: [member],
            review: { checks: [{ answer: 'hit', at: null, code: 'world_api_ofac', kind: 'person', name: 'MARIA MONTES RUIZ' }] },
        });
        const proof = proofOf(hit, findingsOf(hit)[0]);

        expect(proof?.lists).toEqual(['world_api_ofac']);
        expect(proof?.photos.map(({ url }) => url)).toEqual(['https://x.test/face.jpg', 'https://x.test/id.jpg']);
    });

    it('does not mark a difference that the server took as the same', () => {
        const documentValidation = { documentNumber: '1', OCRExtraction: { documentNumber: '1', fullName: 'MARIA MONTES' } };
        const member = person({ documentValidation, idMatch: { isMismatch: false, name: 'match', number: 'match' }, kycStatus: 'NEEDS_MANUAL_VERIFICATION' });

        expect(marks(file({ representatives: [member] }))).toEqual([['Maria Montes Ruiz', 'MARIA MONTES'], ['1', '1']]);
    });
});
