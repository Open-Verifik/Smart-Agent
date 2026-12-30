/**
 * A plate's ownership history lists every owner the vehicle had. The other sources of a vehicle report must
 * be asked about the current one. Same order of preference as the reports of reports.verifik.co
 * (verifik-backend, `SmartReport/composers/presenters/colombia-runt-owners.js`): change both together.
 */
export const CURRENT_OWNER_KEY = 'activeOwner';

export interface VehicleOwner {
    documentType: string;
    documentNumber: string;
    active: boolean;
}

type Row = Record<string, unknown>;

const PREFERRED_TYPES = new Set(['CC', 'NIT', 'CE', 'PA', 'PPT']);
const SECONDARY_TYPES = new Set(['TI', 'RC']);
const PAST = /\b(inactiv[oa]|anterior|hist[oó]ric[oa]|finalizad[oa]|expropietari[oa]|closed|former|inactive)\b/i;
const CURRENT = /\b(vigente|activ[oa]|actual|current|active)\b/i;
const PLEDGED = /inscrit|activ|vigent/i;

const isRow = (value: unknown): value is Row => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
const text = (value: unknown): string => String(value ?? '').trim();

const ownersIn = (payload: unknown): Row[] => {
    if (!isRow(payload)) return [];
    const list = payload['owners'] ?? payload['propietarios'];
    if (Array.isArray(list)) return list.filter(isRow);
    return ownersIn(payload['data']);
};

const timeOf = (value: unknown): number => {
    const raw = text(value);
    if (!raw) return -Infinity;
    const dmy = /^(\d{2})\/(\d{2})\/(\d{4})/.exec(raw);
    if (dmy) return Date.UTC(Number(dmy[3]), Number(dmy[2]) - 1, Number(dmy[1]));
    const ymd = /^(\d{4})[-/](\d{2})[-/](\d{2})/.exec(raw);
    if (ymd) return Date.UTC(Number(ymd[1]), Number(ymd[2]) - 1, Number(ymd[3]));
    const time = new Date(raw).getTime();
    return Number.isNaN(time) ? -Infinity : time;
};

const higher = (left: number[], right: number[]): number => {
    const at = left.findIndex((value, index) => value !== right[index]);
    return at < 0 ? 0 : right[at] > left[at] ? 1 : -1;
};

/** Owners with a document, the current one first. */
export const rankVehicleOwners = (payload: unknown): VehicleOwner[] => {
    const ranked = ownersIn(payload)
        .map((row, index) => {
            const documentType = text(row['documentType'] ?? row['tipoDocumento']).toUpperCase();
            const documentNumber = text(row['documentNumber'] ?? row['numeroDocumento'])
                .toUpperCase()
                .replace(/[^A-Z0-9]/g, '');
            const status = text(row['tipoPropietario'] ?? row['estado']);
            const active = !text(row['ownershipEndDate'] ?? row['fechaFin']) && !PAST.test(status);
            const id = Number(row['ownerId']);
            return {
                owner: { documentType, documentNumber, active },
                rank: [
                    active ? 1 : 0,
                    PREFERRED_TYPES.has(documentType) ? 2 : SECONDARY_TYPES.has(documentType) ? 1 : 0,
                    CURRENT.test(status) ? 1 : 0,
                    timeOf(row['ownershipStartDate'] ?? row['fechaInicio']),
                    Number.isFinite(id) ? id : -Infinity,
                    PLEDGED.test(text(row['pledge'])) ? 1 : 0,
                    index,
                ],
            };
        })
        .filter(({ owner }) => owner.documentType && owner.documentNumber)
        .sort((left, right) => higher(left.rank, right.rank))
        .map(({ owner }) => owner);
    const keys = ranked.map((owner) => `${owner.documentType}:${owner.documentNumber}`);
    return ranked.filter((_owner, index) => keys.indexOf(keys[index]) === index);
};

/**
 * The program that runs lists in the background can't pick the current owner, so a flow that needs it runs
 * in the open page.
 */
export const needsThisTab = (flow: unknown): boolean => {
    const edges = isRow(flow) && Array.isArray(flow['edges']) ? flow['edges'] : [];
    return edges.some((edge) => isRow(edge) && text(edge['fromPath']).startsWith(`${CURRENT_OWNER_KEY}.`));
};

/** Earlier answers, with the current owner first in those that are an ownership history. */
export const withCurrentOwners = (results: Record<string, unknown>): Record<string, unknown> =>
    Object.fromEntries(
        Object.entries(results).map(([sequence, payload]) => {
            const [owner] = rankVehicleOwners(payload);
            return [sequence, owner ? { [CURRENT_OWNER_KEY]: owner, ...(payload as object) } : payload];
        })
    );
