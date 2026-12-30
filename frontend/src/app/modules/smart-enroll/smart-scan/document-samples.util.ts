import type { DocumentType } from './smart-scan.types';

type Side = 'front' | 'back';

/**
 * Verifik's samples that looked like photos of real people's documents, drawn again with an invented
 * person. `was` is the file each one replaces: a team's version of an ID starts with a copy of its address.
 */
const REDRAWN_SAMPLES: Readonly<
    Record<string, Partial<Record<Side, { file: string; was: string }>>>
> = {
    CCPA: {
        front: { file: 'ccpa-front', was: 'CCPA/front-1765407946387-image.png' },
        back: { file: 'ccpa-back', was: 'CCPA/back-1765407946759-image.jpeg' },
    },
    CCVE: { front: { file: 'ccve-front', was: 'CCVE/front-1764801466984-image.png' } },
    CURP: { front: { file: 'curp', was: 'CURP/front-1771261292916-image.jpeg' } },
    DNI: { back: { file: 'dni-back', was: 'DNI/back-1770915816659-image.png' } },
    DRCC: {
        front: { file: 'drcc-front', was: 'DRCC/front-1764802736435-image.png' },
        back: { file: 'drcc-back', was: 'DRCC/back-1764802736824-image.png' },
    },
    DRCC_FULL: { front: { file: 'drcc-both', was: 'DRCC_FULL/front-1764799509725-image.png' } },
    DRDO: { front: { file: 'drdo-front', was: 'DRDO/front-1771378473565-image.jpeg' } },
    DRGT: { front: { file: 'drgt-front', was: 'DRGT/front-1771640840080-image.jpeg' } },
    DRNI: { front: { file: 'drni-both', was: 'DRNI/front-1771378107939-image.jpeg' } },
    DRPY: { front: { file: 'drpy-front', was: 'DRPY/front-1771641003127-image.jpeg' } },
    DRSV: { front: { file: 'drsv-front', was: 'DRSV/front-1771376081996-image.jpeg' } },
    DUI: { front: { file: 'dui-front', was: 'DUI/front-1771639064751-image.jpeg' } },
    RC: { front: { file: 'rc', was: 'RC/front-1771260519017-image.jpeg' } },
    TLCC_FULL: {
        front: { file: 'tlcc-front', was: 'TLCC/front-1765913593670-image.png' },
        back: { file: 'tlcc-back', was: 'TLCC/back-1765913593996-image.png' },
    },
};

const REPLACED = Object.values(REDRAWN_SAMPLES).flatMap((sides) => Object.values(sides));

const pathOf = (file: string): string => `images/document-samples/${file}.webp`;

export type SampleSource = Pick<DocumentType, 'code' | 'client' | 'frontImage' | 'backImage'>;

/** The sample to show for a document type. A picture that a team uploaded is always shown as it is. */
export const samplePicture = (
    type: SampleSource | null | undefined,
    side: Side
): string | undefined => {
    const url = side === 'back' ? type?.backImage : type?.frontImage;
    if (!type || !url || url.startsWith('data:')) return url;
    const copy = REPLACED.find(({ was }) => url.endsWith(`/${was}`));
    if (copy) return pathOf(copy.file);
    const redrawn = type.client ? undefined : REDRAWN_SAMPLES[type.code]?.[side];
    return redrawn ? pathOf(redrawn.file) : url;
};
