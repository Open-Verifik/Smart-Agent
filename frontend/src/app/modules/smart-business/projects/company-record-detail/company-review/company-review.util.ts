import { KYB_COUNTRY_CHECKS, KYB_INTERNATIONAL_CHECKS } from '../../setup/steps/corporate-docs/kyb-check-catalog.util';
import type { BusinessMemberKYCRecord, BusinessRegistrationDossier, CorporateDocumentRecord, ListCheck, PaperConcern } from '../../../smart-business.types';

/** What a check came to. `look` needs the reviewer's eyes and `none` means nobody asked. */
export type Verdict = 'ok' | 'look' | 'bad' | 'none';
export type Section = 'compare' | 'owners' | 'papers' | 'sources';
export type FileState = 'filling' | 'waiting' | 'asked' | 'approved' | 'declined';

export interface Finding {
    /** Set on the one that can be asked again. */
    canAskAgain?: boolean;
    id: string;
    /** Who it is about. */
    member?: BusinessMemberKYCRecord;
    /** The paper it is about. */
    paper?: CorporateDocumentRecord;
    /** Kind of paper, when the company only left a code for it. */
    paperKind?: string;
    params: Record<string, string | number>;
    section: Section;
}

export interface CompareRow {
    company: string;
    fact: 'name' | 'taxNumber' | 'address' | 'founded' | 'signs';
    paper: string;
    registry: string;
    verdict: Verdict;
}

export interface SourceRow {
    /** When it was asked, if the server kept it. */
    at: string | null;
    /** The list's code. Empty for the official registry. */
    code: string;
    names: string[];
    /** `none` when the source never answered. */
    verdict: Verdict;
}

export interface PersonRow {
    /** The ID and the face together: the server gives one answer for both. */
    identity: Verdict;
    lists: Verdict;
    member: BusinessMemberKYCRecord;
    name: string;
}

export type SealId = 'company' | 'lists' | 'owners' | 'signer' | 'papers';

export interface FileSeal {
    id: SealId;
    isOk: boolean;
}

const LIST_TITLES = new Map([...Object.values(KYB_COUNTRY_CHECKS).flat(), ...KYB_INTERNATIONAL_CHECKS].map(({ titleKey, value }) => [value, titleKey]));

/** Translation key of a list's name. Empty for one that the catalog doesn't have. */
export const listTitleKey = (code: string): string => LIST_TITLES.get(code) || '';

const LOW_WORDS = /\b(s\s*a\s*s|s\s*a|s\s*de\s*r\s*l|de\s*c\s*v|ltda|inc|llc|corp|ltd)\b/g;

export const plain = (value: string): string =>
    String(value || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .trim();

const plainName = (value: string): string => plain(value).replace(LOW_WORDS, '').replace(/\s+/g, ' ').trim();
const digits = (value: string): string => plain(value).replace(/\s/g, '');
const isWithin = (one: string, other: string): boolean => one.length > 2 && other.length > 2 && (one.includes(other) || other.includes(one));

export const nameOf = ({ firstName, fullName, lastName }: BusinessMemberKYCRecord): string => fullName || `${firstName} ${lastName}`.trim();

const isInFile = ({ isPrimary, isUBO, role }: BusinessMemberKYCRecord): boolean =>
    isUBO || Boolean(isPrimary) || role === 'legal_representative';

export const peopleOf = (dossier: BusinessRegistrationDossier): BusinessMemberKYCRecord[] => (dossier.representatives || []).filter(isInFile);

export const signerOf = (dossier: BusinessRegistrationDossier): BusinessMemberKYCRecord | undefined =>
    dossier.representatives?.find(({ isPrimary }) => isPrimary) ||
    dossier.representatives?.find(({ role }) => role === 'legal_representative');

/** Same rule as the server: without both checks passed, approving needs a written reason. */
export const checksPassed = ({ officialRegistryChecks: checks }: BusinessRegistrationDossier): boolean =>
    checks?.dianStatus === 'ACTIVE' && checks?.sanctionsScreening?.status === 'CLEAN';

export const stateOf = ({ review, status }: BusinessRegistrationDossier): FileState => {
    if (status === 'COMPLETED') return 'approved';
    if (status === 'REJECTED') return 'declined';
    if (review?.requestedPapers.some(({ isOpen }) => isOpen)) return 'asked';

    return status === 'NEEDS_MANUAL_REVIEW' || review?.isSent !== false ? 'waiting' : 'filling';
};

/** Only someone who hasn't finished has a link to use, and nothing is ever sent for a sample company. */
export const hasLink = (dossier: BusinessRegistrationDossier, { kycStatus }: BusinessMemberKYCRecord): boolean =>
    !dossier.isDemo && !['approved', 'declined'].includes(stateOf(dossier)) && ['PENDING', 'INVITED', 'IN_PROGRESS'].includes(kycStatus);

const worst = (checks: ListCheck[]): Verdict => {
    if (!checks.length) return 'none';
    if (checks.some(({ answer }) => answer === 'hit')) return 'bad';

    return checks.some(({ answer }) => answer === 'noAnswer') ? 'look' : 'ok';
};

const IDENTITY: Partial<Record<BusinessMemberKYCRecord['kycStatus'], Verdict>> = {
    COMPLETED: 'ok',
    FAILED: 'bad',
    NEEDS_MANUAL_VERIFICATION: 'look',
};

const checksAbout = (dossier: BusinessRegistrationDossier, name: string): ListCheck[] =>
    (dossier.review?.checks || []).filter((check) => check.kind === 'person' && plain(check.name) === plain(name));

export const personRow = (dossier: BusinessRegistrationDossier, member: BusinessMemberKYCRecord): PersonRow => {
    const name = nameOf(member);

    return {
        identity: IDENTITY[member.kycStatus] || 'none',
        lists: worst(checksAbout(dossier, name)),
        member,
        name,
    };
};

export const peopleRows = (dossier: BusinessRegistrationDossier): PersonRow[] => peopleOf(dossier).map((member) => personRow(dossier, member));

/** The papers that count. One that the company replaced is only evidence of what it sent before. */
const currentPapers = ({ documents }: BusinessRegistrationDossier): CorporateDocumentRecord[] => (documents || []).filter(({ isReplaced }) => !isReplaced);

/** The replaced ones go last. */
export const papersInOrder = (dossier: BusinessRegistrationDossier): CorporateDocumentRecord[] => [
    ...currentPapers(dossier),
    ...(dossier.documents || []).filter(({ isReplaced }) => isReplaced),
];

const readOf = (documents: CorporateDocumentRecord[], key: 'legalName' | 'taxId'): string =>
    documents.map(({ ocrData }) => ocrData?.[key] || '').find(Boolean) || '';

const extracted = (documents: CorporateDocumentRecord[], key: string): string => {
    for (const { ocrData } of documents) {
        const value = ocrData?.fields?.find(({ mapKey }) => mapKey === key)?.value || ocrData?.extraction?.[key];

        if (value) return String(value);
    }

    return '';
};

const compare = (values: string[], isSame: (one: string, other: string) => boolean): Verdict => {
    const known = values.filter(Boolean);

    if (known.length < 2) return 'none';

    return known.every((value) => isSame(known[0], value)) ? 'ok' : 'look';
};

export const sameNumber = (one: string, other: string): boolean => {
    const [a, b] = [digits(one), digits(other)];

    // One source may add the check digit at the end.
    return a === b || (a.length > 5 && b === a.slice(0, -1)) || (b.length > 5 && a === b.slice(0, -1));
};

const isoDay = (value: string): string => {
    const latin = String(value || '').match(/^(\d{2})[/-](\d{2})[/-](\d{4})/);

    return latin ? `${latin[3]}-${latin[2]}-${latin[1]}` : String(value || '').slice(0, 10);
};

const sameAddress = (one: string, other: string): boolean => isWithin(plain(one), plain(other));

/** What the registry, the papers and the company each say. A source that says nothing is left blank, not marked. */
export const compareRows = (dossier: BusinessRegistrationDossier): CompareRow[] => {
    const { company, review } = dossier;
    const documents = currentPapers(dossier);
    const registry = review?.registry;
    const signer = signerOf(dossier);
    const taxId = [company.taxId, company.checkDigit].filter(Boolean).join('-');
    const address = [company.address, company.city].filter((part, index) => part && (!index || !plain(company.address).includes(plain(part)))).join(', ');
    const signers = registry?.representatives || [];
    const readSigners = documents.flatMap(({ ocrData }) => {
        const read = ocrData?.legalRepresentatives?.length ? ocrData.legalRepresentatives : [extracted([{ ocrData } as CorporateDocumentRecord], 'legalRepresentativeName')];

        return read.filter(Boolean);
    });
    const signerName = signer ? nameOf(signer) : '';
    const signerIsIn = (names: string[]): boolean => names.some((name) => isWithin(plain(name), plain(signerName)));
    const knownSigners = [signers, readSigners].filter((names) => names.length);
    const rows: CompareRow[] = [
        { company: company.legalName, fact: 'name', paper: readOf(documents, 'legalName'), registry: registry?.name || '', verdict: 'none' },
        { company: taxId, fact: 'taxNumber', paper: readOf(documents, 'taxId'), registry: '', verdict: 'none' },
        { company: address, fact: 'address', paper: extracted(documents, 'registeredAddress'), registry: registry?.address || '', verdict: 'none' },
        {
            company: isoDay(company.incorporationDate || ''),
            fact: 'founded',
            paper: isoDay(extracted(documents, 'incorporationDate')),
            registry: isoDay(registry?.foundedOn || ''),
            verdict: 'none',
        },
        { company: signerName, fact: 'signs', paper: [...new Set(readSigners)].join(', '), registry: signers.join(', '), verdict: 'none' },
    ];
    const isSame: Record<CompareRow['fact'], (one: string, other: string) => boolean> = {
        address: sameAddress,
        founded: (one, other) => one === other,
        name: (one, other) => isWithin(plainName(one), plainName(other)),
        signs: () => true,
        taxNumber: sameNumber,
    };

    return rows
        .map((row) => ({
            ...row,
            verdict:
                row.fact === 'signs'
                    ? !signerName || !knownSigners.length
                        ? ('none' as const)
                        : knownSigners.every(signerIsIn)
                          ? ('ok' as const)
                          : ('look' as const)
                    : compare([row.company, row.registry, row.paper], isSame[row.fact]),
        }))
        .filter(({ company: one, paper, registry: other }) => one || paper || other);
};

const registryFinding = ({ officialRegistryChecks, review, unansweredChecks }: BusinessRegistrationDossier): Finding | null => {
    const reason = review?.registryReason;
    const at = (id: string, more: Partial<Finding> = {}): Finding => ({ id, params: {}, section: 'sources', ...more });

    if (officialRegistryChecks?.dianStatus === 'ACTIVE') return null;
    if (reason === 'registry_did_not_answer') return at('registrySilent', { canAskAgain: Boolean(unansweredChecks) });
    if (reason === 'company_not_found') return at('registryUnknown');
    if (reason === 'country_not_covered') return at('registryNotCovered');
    if (reason === 'company_not_active') return at('registryInactive');
    if (reason === 'name_differs') return at('registryName', { section: 'compare' });
    if (officialRegistryChecks?.dianStatus === 'MISMATCH') return at('registryName', { section: 'compare' });
    if (officialRegistryChecks?.dianStatus === 'FAILED') return at('registryUnknown');

    return at('registryNotAsked');
};

const listFindings = (dossier: BusinessRegistrationDossier): Finding[] => {
    const { officialRegistryChecks, review, unansweredChecks } = dossier;
    const checks = review?.checks || [];
    const namesWith = (answer: ListCheck['answer']): string[] => [...new Set(checks.filter((one) => one.answer === answer).map(({ name }) => name))];
    const hits = namesWith('hit').map((name): Finding => ({
        id: 'listHit',
        member: peopleOf(dossier).find((member) => plain(nameOf(member)) === plain(name)),
        params: { name },
        section: 'sources',
    }));
    const silent = namesWith('noAnswer');
    const status = officialRegistryChecks?.sanctionsScreening?.status;

    if (!hits.length && !silent.length) {
        if (status === 'FLAGGED') return [{ id: 'listHitUnnamed', params: {}, section: 'sources' }];

        return status === 'CLEAN' ? [] : [{ id: 'listsNotAsked', params: {}, section: 'sources' }];
    }

    return [
        ...hits,
        ...(silent.length
            ? [{ canAskAgain: Boolean(unansweredChecks), id: 'listsSilent', params: { names: silent.join(', ') }, section: 'sources' as const }]
            : []),
    ];
};

const personFinding = (member: BusinessMemberKYCRecord): Finding[] => {
    const name = nameOf(member);
    const about = (id: string, more: Finding['params'] = {}): Finding => ({ id, member, params: { name, ...more }, section: 'owners' });
    const answer = member.ownAnswer?.answer;
    const said =
        answer === 'different_share'
            ? [about('saysShare', { share: member.ownershipPercentage || 0, stated: member.ownAnswer?.statedShare ?? 0 })]
            : answer === 'not_owner'
              ? [about('saysNotOwner')]
              : answer === 'wrong_person'
                ? [about('saysStranger')]
                : answer === 'fraud'
                  ? [about('saysFraud')]
                  : [];

    if (member.kycStatus === 'FAILED') return [...said, about('personFailed')];
    if (member.kycStatus === 'NEEDS_MANUAL_VERIFICATION' && member.idMatch?.isMismatch) return [...said, about('idAnother')];
    if (member.kycStatus === 'NEEDS_MANUAL_VERIFICATION') return [...said, about('personToReview')];

    return said;
};

/** A paper that names another company, or gives another tax number. */
const isAboutAnother = ({ company }: BusinessRegistrationDossier, { ocrData }: CorporateDocumentRecord): boolean =>
    Boolean(ocrData?.legalName && company.legalName && !isWithin(plainName(ocrData.legalName), plainName(company.legalName))) ||
    Boolean(ocrData?.taxId && company.taxId && !sameNumber(company.taxId, ocrData.taxId));

/** The reader is off, failed, or couldn't make out the file. */
const isUnread = ({ ocrData }: CorporateDocumentRecord): boolean => !ocrData?.fields?.length && !ocrData?.legalName && !ocrData?.taxId;

/** It isn't the kind of paper that was asked for, or it's an old certificate. */
const concernOf = ({ ocrData }: CorporateDocumentRecord): PaperConcern | undefined => ocrData?.concerns?.find(({ kind }) => kind === 'otherPaper' || kind === 'oldPaper');

/** Everything that keeps the reviewer from saying yes at a glance, the gravest first. */
export const findingsOf = (dossier: BusinessRegistrationDossier): Finding[] => {
    const registry = registryFinding(dossier);
    const people = peopleOf(dossier);
    const pending = people.filter(({ kycStatus }) => ['PENDING', 'INVITED', 'IN_PROGRESS'].includes(kycStatus)).map(nameOf);
    const address = compareRows(dossier).find(({ fact, verdict }) => fact === 'address' && verdict === 'look');
    const signs = compareRows(dossier).find(({ fact, verdict }) => fact === 'signs' && verdict === 'look');
    const papers = currentPapers(dossier);
    const lists = listFindings(dossier);

    if (registry?.id === 'registryNotAsked' && lists[0]?.id === 'listsNotAsked') {
        registry.id = 'nothingAsked';
        lists.shift();
    }

    return [
        ...lists.filter(({ id }) => id.startsWith('listHit')),
        ...people.flatMap(personFinding),
        ...(registry ? [registry] : []),
        ...lists.filter(({ id }) => !id.startsWith('listHit')),
        ...papers
            .filter((paper) => paper.status === 'PENDING' && isAboutAnother(dossier, paper))
            .map(
                (paper): Finding => ({
                    id: 'paperAnother',
                    paper,
                    params: { paper: paperName(paper) },
                    section: 'papers',
                })
            ),
        ...papers
            .filter((paper) => paper.status === 'PENDING' && isUnread(paper) && !concernOf(paper))
            .map((paper): Finding => ({ id: 'paperUnread', paper, params: { paper: paperName(paper) }, section: 'papers' })),
        ...papers.flatMap((paper): Finding[] => {
            const concern = paper.status === 'PENDING' ? concernOf(paper) : undefined;

            return concern ? [{ id: concern.kind, paper, params: { date: concern.issuedOn || '', paper: paperName(paper) }, section: 'papers' }] : [];
        }),
        ...(signs ? [{ id: 'signer', params: { name: signs.company }, section: 'compare' as const }] : []),
        ...(address ? [{ id: 'address', params: {}, section: 'compare' as const }] : []),
        ...(pending.length ? [{ id: 'peoplePending', params: { names: pending.join(', ') }, section: 'owners' as const }] : []),
        ...papers
            .filter(({ status }) => status === 'REJECTED')
            .map((paper): Finding => ({ id: 'paperRejected', paper, params: { paper: paperName(paper) }, section: 'papers' })),
        ...(dossier.review?.missingPapers || []).map(
            ({ category, documentType, reason }): Finding => ({
                id: reason ? 'paperWithout' : 'paperWithoutReason',
                ...(category && readable(documentType) !== documentType ? { paperKind: category } : {}),
                params: { paper: readable(documentType), reason },
                section: 'papers',
            })
        ),
        ...(papers.length ? [] : [{ id: 'noPapers', params: {}, section: 'papers' as const }]),
    ];
};

/** Each source asked, and what came back. The names that got the same answer from a list share a row. */
export const sourceRows = ({ company, officialRegistryChecks, review }: BusinessRegistrationDossier): SourceRow[] => {
    const status = officialRegistryChecks?.dianStatus || 'NOT_CHECKED';
    const isSilent = review?.registryReason === 'registry_did_not_answer';
    const rows: SourceRow[] = [];

    if (status !== 'NOT_CHECKED' || isSilent || review?.registryReason === 'company_not_found') {
        rows.push({
            at: review?.registryAt || null,
            code: '',
            names: [company.legalName],
            verdict: isSilent ? 'none' : status === 'ACTIVE' ? 'ok' : 'look',
        });
    }

    for (const { answer, at, code, name } of review?.checks || []) {
        const verdict: Verdict = answer === 'clear' ? 'ok' : answer === 'hit' ? 'bad' : 'none';
        const row = rows.find((one) => one.code === code && one.verdict === verdict);

        if (row) row.names.push(name);
        else rows.push({ at, code, names: [name], verdict });
    }

    return rows;
};

/** The findings that keep each seal open. Whoever hasn't passed keeps the owners' or the representative's open too. */
const SEALS_OPENED: Record<string, SealId> = {
    address: 'company',
    listHit: 'lists',
    listHitUnnamed: 'lists',
    listsNotAsked: 'lists',
    listsSilent: 'lists',
    signer: 'signer',
};

/** One for each part of the file, in place only when that part passed and nothing about it is left to look at. */
export const sealsOf = (dossier: BusinessRegistrationDossier, findings = findingsOf(dossier)): FileSeal[] => {
    const owners = peopleOf(dossier).filter(({ isUBO }) => isUBO);
    const signer = signerOf(dossier);
    const isOpen = (seal: SealId): boolean => findings.some(({ id, section }) => (section === 'papers' ? 'papers' : SEALS_OPENED[id]) === seal);
    const isFine = (member: BusinessMemberKYCRecord): boolean =>
        member.kycStatus === 'COMPLETED' && !findings.some((finding) => finding.section === 'owners' && finding.member === member);
    const seals: FileSeal[] = [
        { id: 'company', isOk: dossier.officialRegistryChecks?.dianStatus === 'ACTIVE' },
        { id: 'lists', isOk: dossier.officialRegistryChecks?.sanctionsScreening?.status === 'CLEAN' },
        // A company that names no owners has no owners' seal to earn.
        ...(owners.length ? [{ id: 'owners' as const, isOk: owners.every(isFine) }] : []),
        { id: 'signer', isOk: Boolean(signer && isFine(signer)) },
        { id: 'papers', isOk: true },
    ];

    return seals.map(({ id, isOk }) => ({ id, isOk: isOk && !isOpen(id) }));
};

/** A code as people would write it. */
export const readable = (code: string): string => {
    const text = String(code || '').trim();

    if (!/^[A-Z0-9_]+$|^[a-z0-9]+(_[a-z0-9]+)+$/.test(text)) return text;

    const words = text.replace(/_/g, ' ').toLowerCase();

    return words.charAt(0).toUpperCase() + words.slice(1);
};

export const paperName = ({ documentType, documentTypeName, filename }: CorporateDocumentRecord): string =>
    documentTypeName || readable(documentType || '') || filename;

export type HistoryKind = 'sent' | 'approved' | 'declined' | 'review' | 'asked' | 'newTry' | 'answered' | 'removed' | 'checks' | 'paperApproved' | 'paperRejected' | 'other';

const HISTORY: [RegExp, HistoryKind][] = [
    [/^SUBMITTED$/, 'sent'],
    [/REVIEW_(APPROVE|APPROVED)$/, 'approved'],
    [/REVIEW_(REJECT|REJECTED)$/, 'declined'],
    [/REVIEW_/, 'review'],
    [/^REQUEST_DOCUMENTS$/, 'asked'],
    [/^MEMBER_NEW_TRY$/, 'newTry'],
    [/^MEMBER_ANSWERED$/, 'answered'],
    [/^MEMBER_REMOVED$/, 'removed'],
    [/^CHECKS_FINISHED$/, 'checks'],
    [/^DOCUMENT_(APPROVED|VERIFIED)$/, 'paperApproved'],
    [/^DOCUMENT_REJECTED$/, 'paperRejected'],
];

export const historyKind = (action: string): HistoryKind => HISTORY.find(([pattern]) => pattern.test(action))?.[1] || 'other';
