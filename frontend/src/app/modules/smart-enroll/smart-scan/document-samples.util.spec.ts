import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { samplePicture } from './document-samples.util';

const old = 'https://cdn.example.com/document-types/DRCC/front-1764802736435-image.png';
const other = 'https://cdn.example.com/document-types/DRCC/front-1800000000000-image.png';

describe('samplePicture', () => {
    it('shows the redrawn sample for Verifik’s document, whatever its file is called', () => {
        const redrawn = 'images/document-samples/drcc-front.webp';
        expect(samplePicture({ code: 'DRCC', frontImage: old }, 'front')).toBe(redrawn);
        expect(samplePicture({ code: 'DRCC', client: null, frontImage: other }, 'front')).toBe(
            redrawn
        );
    });

    it('shows it for a team’s version that still has the old sample, and leaves the team’s own picture', () => {
        expect(samplePicture({ code: 'DRCC', client: 'team', frontImage: old }, 'front')).toBe(
            'images/document-samples/drcc-front.webp'
        );
        expect(samplePicture({ code: 'DRCC', client: 'team', frontImage: other }, 'front')).toBe(
            other
        );
        expect(
            samplePicture({ code: 'DRCC', frontImage: 'data:image/png;base64,AA' }, 'front')
        ).toBe('data:image/png;base64,AA');
    });

    it('knows an old sample under another code too', () => {
        expect(
            samplePicture({ code: 'MY_LICENSE', client: 'team', frontImage: old }, 'front')
        ).toBe('images/document-samples/drcc-front.webp');
    });

    it('leaves every other document, and a missing picture, as they are', () => {
        expect(samplePicture({ code: 'CC', frontImage: other }, 'front')).toBe(other);
        expect(samplePicture({ code: 'DRCC', frontImage: old }, 'back')).toBeUndefined();
        expect(samplePicture({ code: 'DRSV', backImage: other }, 'back')).toBeUndefined();
        expect(samplePicture(null, 'front')).toBeUndefined();
    });

    it('has a file for every redrawn sample', () => {
        const files = ['CCPA', 'CURP', 'DRCC', 'DRCC_FULL', 'DRSV', 'RC', 'TLCC_FULL'].flatMap(
            (code) => [
                samplePicture({ code, frontImage: other }, 'front'),
                samplePicture({ code, backImage: other }, 'back'),
            ]
        );
        const redrawn = files.filter((file) => !!file);
        expect(redrawn).toHaveLength(10);
        expect(
            redrawn.filter((file) => !existsSync(resolve(process.cwd(), 'public', file!)))
        ).toEqual([]);
    });
});
