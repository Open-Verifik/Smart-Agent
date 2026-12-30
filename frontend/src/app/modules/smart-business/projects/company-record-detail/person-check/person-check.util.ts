import type { BusinessMemberKYCRecord } from '../../../smart-business.types';
import { ProofRow, hasDifference, readOnId } from '../company-review/company-proof.util';
import type { PersonRow } from '../company-review/company-review.util';
import type { ShownSeal } from '../company-review/review-seals.component';

const SEAL = 'smartEnrollProjects.review.seal.';

/** Only the parts that were checked for this person. What nobody compared has no seal, neither closed nor open. */
export const personSeals = ({ identity, lists, member }: PersonRow, rows: ProofRow[]): ShownSeal[] => {
    const { documentValidation, idMatch } = member;
    // The server compares the name and the number only after the ID and the face passed.
    const isVerified = identity === 'ok' || (identity === 'look' && Boolean(idMatch?.isMismatch));
    const isDifferent = idMatch ? idMatch.isMismatch : hasDifference(rows);
    const isSame = idMatch ? idMatch.name === 'match' : documentValidation?.namesMatch === true;

    return [
        { isOk: isVerified, labelKey: `${SEAL}document` },
        { isOk: isVerified, labelKey: `${SEAL}face` },
        ...(isDifferent || isSame ? [{ isOk: !isDifferent, labelKey: `${SEAL}name` }] : []),
        ...(lists === 'none' ? [] : [{ isOk: lists === 'ok', labelKey: 'smartBusiness.review.seal.lists' }]),
    ];
};

const FIELDS: [string, string[]][] = [
    ['birthplace', ['placeOfBirth']],
    ['nationality', ['nationality']],
    ['issued', ['dateOfExpedition']],
    ['expires', ['expirationDate']],
    ['sex', ['sex', 'gender']],
    ['blood', ['bloodType']],
    ['height', ['height']],
];

/** What the ID says beyond the facts that are compared. */
export const moreOnId = (member: BusinessMemberKYCRecord): { key: string; value: string }[] =>
    FIELDS.map(([key, names]) => ({ key, value: names.map((name) => readOnId(member, name)).find(Boolean) || '' })).filter(({ value }) => value);

/** From 0 to 100. The server may give it either from 0 to 1 or already as a percentage. */
export const likeness = ({ faceCompareScore: score }: BusinessMemberKYCRecord): number | null =>
    typeof score === 'number' && score > 0 ? Math.round(score > 1 ? score : score * 100) : null;
