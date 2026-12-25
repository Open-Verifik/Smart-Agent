// @vitest-environment jsdom
import { readFileSync } from 'fs';
import path from 'path';
import { firstValueFrom, of, throwError } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import {
    hasReadyBlocks,
    isReadyBlock,
    markReadyBlocksForPrint,
    newReadyBlockSection,
    nextReadyBlockFrame,
    READY_BLOCK_FLAGS,
    READY_BLOCK_KINDS,
    READY_BLOCK_TOOLS,
    readyBlockKind,
    readyBlockPrintMarker,
    readyBlocksLookKey,
    readyBlocksRequest,
    readyBlockUnitsFor,
    readyBlockWindow,
    sanitizeReadyBlockHtml,
    sanitizeReadyBlockUnits,
} from './report-ready-block.util';
import { sanitizeTemplateForApi, SmartReportService, type ReportSection } from './smart-report.service';

/** Pieces drawn by the server for invented rows: a report it cannot read and an issued person report. */
const SERVER: Record<'generic' | 'person', Record<string, string[]>> = JSON.parse(
    readFileSync(path.resolve(__dirname, 'report-ready-block.fixture.json'), 'utf-8')
);
/** The same expression the server uses to find a block in the sheet sent to print. */
const SERVER_MARKER = /<!--ready-block:([A-Za-z0-9_-]{1,120}):(\d{1,5}):(-?\d{1,5}):(\d{1,5})-->[\s\S]*?<!--\/ready-block-->/g;

const asDom = (html: string): string => {
    const holder = document.createElement('div');
    holder.innerHTML = html;
    return holder.innerHTML;
};

const block = (kind: string, extra: Partial<ReportSection> = {}): ReportSection => ({
    id: `b_${kind}`,
    type: 'readyBlock',
    order: 0,
    config: { block: kind },
    ...extra,
});

describe('ready-made blocks: naming', () => {
    it('knows the five blocks and nothing else', () => {
        expect(READY_BLOCK_TOOLS.map((tool) => tool.kind)).toEqual([...READY_BLOCK_KINDS]);
        expect(Object.keys(READY_BLOCK_FLAGS).sort()).toEqual([...READY_BLOCK_KINDS].sort());
        expect(readyBlockKind(block('score'))).toBe('score');
        expect(isReadyBlock(block('other'))).toBe(false);
        expect(isReadyBlock({ type: 'text', config: { block: 'score' } })).toBe(false);
        expect(isReadyBlock(null)).toBe(false);
        expect(hasReadyBlocks([{ id: 't', type: 'text', order: 0 }, block('findings')])).toBe(true);
        expect(hasReadyBlocks([])).toBe(false);
    });

    it('makes a block with an id that can travel in the sheet sent to print', () => {
        const section = newReadyBlockSection('sourceTables', { page: 0, x: 40, y: 80, width: 714, height: 320 }, 3);

        expect(section).toMatchObject({ type: 'readyBlock', order: 3, config: { block: 'sourceTables' } });
        expect(section.id).toMatch(/^[A-Za-z0-9_-]{1,120}$/);
        expect(readyBlockPrintMarker(section.id, null, 4)).not.toBeNull();
    });
});

describe('ready-made blocks: where a new one lands', () => {
    const paper = { width: 794, height: 1123 };
    const size = { width: 714, height: 170 };

    it('starts at the top of an empty sheet, under the logo if there is one', () => {
        expect(nextReadyBlockFrame([], size, paper)).toEqual({ page: 0, x: 40, y: 40, ...size });
        expect(nextReadyBlockFrame([], size, paper, 100).y).toBe(124);
    });

    it('goes under what is already there, in the order it is added', () => {
        const first = nextReadyBlockFrame([], size, paper);
        const second = nextReadyBlockFrame([first], { width: 714, height: 320 }, paper);
        expect(second).toMatchObject({ page: 0, y: 234 });
        expect(nextReadyBlockFrame([second, first], size, paper).y).toBe(578);
    });

    it('opens the next sheet when it does not fit', () => {
        const full = { page: 1, x: 40, y: 700, width: 714, height: 250 };
        expect(nextReadyBlockFrame([full], size, paper)).toMatchObject({ page: 2, y: 40 });
    });
});

describe('ready-made blocks: asking the server', () => {
    const row = { rowIndex: 0, inputData: { documentNumber: '1' }, results: { 1: { ok: true } } };

    it('asks for nothing when the sheet has no block', () => {
        expect(readyBlocksRequest({ sections: [{ id: 't', type: 'text', order: 0 }] }, row, {})).toBeNull();
        expect(readyBlocksRequest(null, row, {})).toBeNull();
    });

    it('sends the blocks, their look and the row of the sheet, and no other section', () => {
        const styled = block('score', {
            style: { backgroundColor: '#13203d', color: '#ffffff', fontFamily: 'Georgia, serif', fontSize: 12, borderRadius: 2, zIndex: 9, rotation: 4 },
            frame: { page: 0, x: 1, y: 2, width: 3, height: 4 },
            label: 'x',
        });
        const request = readyBlocksRequest(
            { sections: [{ id: 't', type: 'text', order: 0, staticContent: 'secret' }, styled], _id: 'tpl', client: 'c' } as never,
            row,
            { primaryColor: '#4f46e5', pageBackgroundColor: '#0b1730', locale: 'en' }
        );

        expect(request).toEqual({
            sections: [
                {
                    id: 'b_score',
                    type: 'readyBlock',
                    order: 0,
                    config: { block: 'score' },
                    style: { backgroundColor: '#13203d', color: '#ffffff', fontFamily: 'Georgia, serif', fontSize: 12, borderRadius: 2 },
                },
            ],
            primaryColor: '#4f46e5',
            pageBackgroundColor: '#0b1730',
            sampleData: row,
            locale: 'en',
        });
        expect(request?.sampleData).toBe(row);
    });

    it('asks again when an option or a colour changes, and not when a block is moved', () => {
        const key = (section: ReportSection, primaryColor = '#4f46e5') =>
            readyBlocksLookKey(readyBlocksRequest({ sections: [section] }, row, { primaryColor, locale: 'es' })!);
        const base = key(block('themeCards'));

        expect(key(block('themeCards', { frame: { page: 1, x: 9, y: 9, width: 9, height: 9 } }))).toBe(base);
        expect(key(block('themeCards', { config: { block: 'themeCards', columns: 3 } }))).not.toBe(base);
        expect(key(block('themeCards', { style: { fontSize: 14 } }))).not.toBe(base);
        expect(key(block('themeCards'), '#000000')).not.toBe(base);
    });
});

describe('ready-made blocks: the sheet shows what the server drew', () => {
    it.each(['generic', 'person'] as const)('keeps every piece of the %s report as the PDF has it', (name) => {
        const clean = sanitizeReadyBlockUnits(SERVER[name]);

        expect(Object.keys(clean)).toEqual(Object.keys(SERVER[name]));
        for (const [id, units] of Object.entries(SERVER[name])) {
            expect(clean[id]).toHaveLength(units.length);
            units.forEach((unit, index) => expect(clean[id][index]).toBe(asDom(unit)));
        }
    });

    it('keeps the QR, the gauge and the marks the page flow reads', () => {
        const clean = sanitizeReadyBlockUnits(SERVER.person);
        const verification = clean['b_verification'].join('');

        expect(verification).toContain('A1B2-C3D4-E5F6-0718');
        expect(verification).toMatch(/<svg[^>]*viewBox="0 0 \d+ \d+"/);
        expect(verification).toMatch(/<path d="M\d+ \d+h1v1h-1z/);
        expect(clean['b_score'].join('')).toContain('<path d="M10 60A50 50 0 0 1 110 60" fill="none"');
        clean['b_sourceTables'].forEach((unit, index) => {
            expect(unit.startsWith(`<div class="repeat-item" data-repeat-item="" data-flow-row="${index}"`)).toBe(true);
        });
    });

    it('shows as text what a source wrote as markup', () => {
        const text = sanitizeReadyBlockUnits(SERVER.generic)['b_sourceTables'].join('');

        expect(text).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
        expect(text).not.toContain('<script');
    });
});

describe('ready-made blocks: nothing else gets on the sheet', () => {
    const clean = (html: string) => sanitizeReadyBlockHtml(html);

    it('drops tags the server never draws, with what they carry', () => {
        const html = clean(
            '<div style="color:#111"><script>alert(1)</script><img src=x onerror="alert(2)"><iframe src="//evil"></iframe>' +
                '<a href="javascript:alert(3)">x</a><style>*{display:none}</style><form action="//evil"><input name="p"></form>' +
                '<svg viewBox="0 0 1 1"><foreignObject><div>y</div></foreignObject><use href="#a"/><path d="M0 0h1v1z"/></svg>ok</div>'
        );

        expect(html).not.toMatch(/<(script|img|iframe|a|style|form|input|foreignObject|use)\b/i);
        expect(html).not.toMatch(/onerror|javascript:|evil/i);
        expect(html).toContain('<path d="M0 0h1v1z">');
        expect(html).toContain('ok');
    });

    it('drops handlers, links, ids and classes that are not the one the page flow reads', () => {
        const html = clean('<div class="fixed inset-0 repeat-item" id="app" onclick="x()" data-x="1" title="t" style="color:#111"><span class="repeat-item">a</span></div>');

        expect(html).toBe('<div style="color:#111"><span class="repeat-item">a</span></div>');
    });

    it.each([
        'background:url(https://evil/x.png)',
        'background-image: URL( "//evil" )',
        'width:expression(alert(1))',
        'position:fixed;inset:0',
        'position: absolute; top:0',
        'behavior:url(x.htc)',
        '-moz-binding:url(x)',
        'color:red;@import "x"',
        'color:red\\3b position:fixed',
    ])('drops a style that could load, run or cover something: %s', (style) => {
        expect(clean(`<div style="${style.replace(/"/g, '&quot;')}">a</div>`)).toBe('<div>a</div>');
    });

    it('keeps only pieces filed under an id it can trust', () => {
        const units = sanitizeReadyBlockUnits({
            b_ok: ['<div style="color:#111">a</div>', 7, null, '<script>1</script>'],
            'bad id"><script>': ['<div>b</div>'],
            constructor: ['<div>c</div>'],
            prototype: ['<div>d</div>'],
            ['__proto__']: ['<div>e</div>'],
            b_text: '<div>f</div>',
        });

        expect(units).toEqual({ b_ok: ['<div style="color:#111">a</div>'] });
        expect(readyBlockUnitsFor(units, 'b_ok')).toEqual(['<div style="color:#111">a</div>']);
        expect(readyBlockUnitsFor(units, 'toString')).toBeUndefined();
        expect(readyBlockUnitsFor(units, 'constructor')).toBeUndefined();
        expect(readyBlockUnitsFor(units, '__proto__')).toBeUndefined();
        expect(readyBlockUnitsFor(units, 'valueOf')).toBeUndefined();
        expect(sanitizeReadyBlockUnits(null)).toEqual({});
        expect(sanitizeReadyBlockUnits('x')).toEqual({});
    });
});

describe('ready-made blocks: pages and print', () => {
    it('shows on each sheet the pieces that belong to it', () => {
        const units = ['a', 'b', 'c', 'd'];

        expect(readyBlockWindow(units, null)).toEqual(units);
        expect(readyBlockWindow(units, { start: 0, end: 3 })).toEqual(['a', 'b', 'c']);
        expect(readyBlockWindow(units, { start: 3, end: 4 })).toEqual(['d']);
    });

    it('marks a block the way the server looks for it', () => {
        const whole = readyBlockPrintMarker('b_score', null, 1)!;
        const slice = readyBlockPrintMarker('bloque-sourceTables-1-ab3', { start: 4, end: 9 }, 12)!;

        expect([...whole.matchAll(SERVER_MARKER)].map((match) => match.slice(1))).toEqual([['b_score', '0', '-1', '1']]);
        expect([...slice.matchAll(SERVER_MARKER)].map((match) => match.slice(1))).toEqual([['bloque-sourceTables-1-ab3', '4', '9', '12']]);
    });

    it('does not mark a block whose id could close the comment', () => {
        expect(readyBlockPrintMarker('x--><script>', null, 1)).toBeNull();
        expect(readyBlockPrintMarker('', null, 1)).toBeNull();
        expect(readyBlockPrintMarker('b_score', null, Number.NaN)).toBeNull();
    });

    it('sends the marker in place of what the sheet drew', () => {
        const sheet = document.createElement('div');
        sheet.innerHTML =
            '<section><div data-ready-block="b_verification" data-ready-from="0" data-ready-to="-1" data-ready-count="1" style="height:90px"><div>CODE-ON-SCREEN</div></div></section>' +
            '<section><div data-ready-block="b_sourceTables" data-ready-from="2" data-ready-to="5" data-ready-count="9"><div>rows</div></div></section>';

        expect(markReadyBlocksForPrint(sheet)).toBe(true);
        expect(sheet.innerHTML).not.toContain('CODE-ON-SCREEN');
        expect(sheet.innerHTML).not.toContain('height:90px');
        expect([...sheet.innerHTML.matchAll(SERVER_MARKER)].map((match) => match.slice(1))).toEqual([
            ['b_verification', '0', '-1', '1'],
            ['b_sourceTables', '2', '5', '9'],
        ]);
    });

    it('says so when a block could not be marked', () => {
        const sheet = document.createElement('div');
        sheet.innerHTML = '<div data-ready-block="bad id" data-ready-from="0" data-ready-to="-1" data-ready-count="1">x</div>';

        expect(markReadyBlocksForPrint(sheet)).toBe(false);
    });
});

describe('ready-made blocks: the service', () => {
    const row = { rowIndex: 0, inputData: {}, results: {} };
    const requestFor = (section: ReportSection, data = row) => readyBlocksRequest({ sections: [section] }, data, { locale: 'es' })!;
    const serviceWith = (post: ReturnType<typeof vi.fn>) => new SmartReportService({ post } as never);

    it('asks the block endpoint and hands back cleaned pieces', async () => {
        const post = vi.fn(() => of({ data: { blocks: { b_score: ['<div style="color:#111">7<script>x()</script></div>'] } } }));
        const units = await firstValueFrom(serviceWith(post).readyBlocks(requestFor(block('score'))));

        expect(post.mock.calls[0][0]).toMatch(/\/v2\/smart-report-templates\/ready-blocks$/);
        expect(post.mock.calls[0][1]).toMatchObject({ sections: [{ id: 'b_score', type: 'readyBlock' }], locale: 'es' });
        expect(units).toEqual({ b_score: ['<div style="color:#111">7</div>'] });
    });

    it('asks once for the same sheet and row, and again when either changes', async () => {
        const post = vi.fn(() => of({ data: { blocks: {} } }));
        const service = serviceWith(post);

        await firstValueFrom(service.readyBlocks(requestFor(block('score'))));
        await firstValueFrom(service.readyBlocks(requestFor(block('score'))));
        expect(post).toHaveBeenCalledTimes(1);

        await firstValueFrom(service.readyBlocks(requestFor(block('score', { config: { block: 'score', scoreDisplay: 'number' } }))));
        await firstValueFrom(service.readyBlocks(requestFor(block('score', { config: { block: 'score', scoreDisplay: 'number' } }), { ...row })));
        expect(post).toHaveBeenCalledTimes(3);
    });

    it('asks again after an answer that failed', async () => {
        const post = vi.fn().mockReturnValueOnce(throwError(() => new Error('offline'))).mockReturnValue(of({ data: { blocks: {} } }));
        const service = serviceWith(post);

        await expect(firstValueFrom(service.readyBlocks(requestFor(block('score'))))).rejects.toThrow('offline');
        await expect(firstValueFrom(service.readyBlocks(requestFor(block('score'))))).resolves.toEqual({});
        expect(post).toHaveBeenCalledTimes(2);
    });

    it('saves a block with its options', () => {
        const section = block('themeCards', { config: { block: 'themeCards', columns: 3, title: 'Temas' }, style: { backgroundColor: '#13203d' }, frame: { page: 0, x: 1, y: 2, width: 3, height: 4 } });
        const saved = sanitizeTemplateForApi({ name: 'T', sections: [section] }, 'update');

        expect(saved.sections?.[0]).toMatchObject({ type: 'readyBlock', config: section.config, style: section.style });
    });
});
