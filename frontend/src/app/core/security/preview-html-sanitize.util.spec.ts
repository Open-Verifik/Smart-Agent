/** @vitest-environment jsdom */
import { describe, expect, it } from 'vitest';
import { sanitizePreviewHtmlDocument } from './preview-html-sanitize.util';

const previewDocument = `<!DOCTYPE html><html data-print-pages="2" data-layout-version="2"><head><meta charset="utf-8"/>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter&amp;display=swap" />
<style data-report-fonts>@font-face{font-family:"Custom";src:url("data:font/woff2;base64,AAAA");font-weight:400}
@page{size:210mm 297mm;margin:0}
.print-sheet{position:absolute;color:var(--report-link-color,#2563eb)!important}
.bad{background:url(javascript:alert(1))}
@media print{a{text-decoration:none!important}}</style>
<meta http-equiv="refresh" content="0;url=javascript:alert(1)">
</head><body><div class="print-sheet" style="color:#111827;background:url(javascript:alert(1));width:10px">
<img src="data:image/png;base64,aaaa" alt="logo">
<a href="https://verifika.com/docs">ok</a>
<a href="javascript:alert(1)">bad</a>
<a href="vbscript:msgbox(1)">vb</a>
<a href="data:text/html,&lt;script&gt;alert(1)&lt;/script&gt;">data</a>
<script>alert(1)</script>
<img src="x" onerror="alert(1)">
<iframe src="data:text/html,<script>alert(1)</script>"></iframe>
</div></body></html>`;

describe('sanitizePreviewHtmlDocument', () => {
    it('keeps preview layout and strips active content', () => {
        const out = sanitizePreviewHtmlDocument(previewDocument);

        expect(out.startsWith('<!DOCTYPE html>')).toBe(true);
        expect(out).toContain('data-print-pages="2"');
        expect(out).toContain('class="print-sheet"');
        expect(out).toContain('@page{size:210mm 297mm;margin:0}');
        expect(out).toContain('position:absolute');
        expect(out).toContain('data:font/woff2;base64,AAAA');
        expect(out).toContain('https://fonts.googleapis.com/css2?family=Inter');
        expect(out).toContain('data:image/png;base64,aaaa');
        expect(out).toContain('https://verifika.com/docs');
        expect(out).toContain('color:#111827');
        expect(out).toContain('width:10px');

        expect(out).not.toContain('<script');
        expect(out).not.toContain('onerror');
        expect(out).not.toContain('javascript:');
        expect(out).not.toContain('vbscript:');
        expect(out).not.toContain('data:text/html');
        expect(out).not.toContain('<iframe');
        expect(out).not.toContain('http-equiv');
        expect(out).not.toContain('.bad');
    });

    it('returns an empty string for blank input', () => {
        expect(sanitizePreviewHtmlDocument('   ')).toBe('');
    });
});
