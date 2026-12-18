// @vitest-environment jsdom
import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import {
    formatSupportMarkdown,
    isSafeHref,
    sanitizeHtmlToFragment,
} from './safe-html.directive';
import { parseSmartAgentRouteContext } from './support-rag.service';
import { buildGuideCodeSnippet } from './support-guide-detail-page/support-guide-detail-page.component';
import {
    filterSmartCheckApis,
    resolveSmartCheckApiDisplayLabel,
    resolveSupportTicketEndpointPrefill,
    SUPPORT_TICKET_TOPIC_OPTIONS,
    ticketCategoryUsesApiPicker,
    ticketSubjectSubtitle,
} from './support-ticket-smartcheck-api-display';
import { SUPPORT_TICKET_SMARTCHECK_APIS } from './support-ticket-smartcheck-apis.constants';
import { isBackendDownloadUrl } from '../../core/services/attachment.service';
import {
    clientTicketPriority,
    readSupportCanEscalate,
    withoutClientPriority,
} from './support-ticket.service';

describe('SafeHtmlDirective & Markdown sanitizer', () => {
    it('allows https/http/mailto/relative URLs and blocks javascript:/data:/vbscript: schemes', () => {
        expect(isSafeHref('https://verifik.co/docs')).toBe(true);
        expect(isSafeHref('mailto:support@mg.verifik.co')).toBe(true);
        expect(isSafeHref('/settings/api_key')).toBe(true);

        expect(isSafeHref('javascript:alert(1)')).toBe(false);
        expect(isSafeHref('  JaVaScRiPt:alert(document.cookie)')).toBe(false);
        expect(isSafeHref('data:text/html,<script>alert(1)</script>')).toBe(false);
        expect(isSafeHref('//evil.example.com/phish')).toBe(false);
    });

    it('blocks every protocol-relative spelling, not just a literal "//"', () => {
        expect(isSafeHref('/\\evil.example.com/phish')).toBe(false);
        expect(isSafeHref('\\\\evil.example.com/phish')).toBe(false);
        expect(isSafeHref('\\/evil.example.com')).toBe(false);
        expect(isSafeHref('/\t/evil.example.com')).toBe(false);
        expect(isSafeHref(' /\n/evil.example.com')).toBe(false);
        expect(isSafeHref('/support/guides/auth-tokens')).toBe(true);
    });

    it('strips script, iframe, svg, style, on* handlers, and unsafe hrefs while keeping safe formatting', () => {
        const malicious =
            '<p>Hello <strong onclick="alert(1)">World</strong></p>' +
            '<script>alert("xss")</script>' +
            '<iframe src="https://evil.example"></iframe>' +
            '<img src="x" onerror="alert(2)">' +
            '<svg onload="alert(3)"></svg>' +
            '<a href="javascript:alert(4)">Bad link</a>' +
            '<a href="https://docs.verifik.co">Docs</a>';

        const container = document.createElement('div');
        container.replaceChildren(sanitizeHtmlToFragment(document, malicious));
        const output = container.innerHTML;

        expect(output).not.toContain('<script');
        expect(output).not.toContain('<iframe');
        expect(output).not.toContain('<svg');
        expect(output).not.toContain('onclick');
        expect(output).not.toContain('onerror');
        expect(output).not.toContain('javascript:');
        expect(output).toContain('<strong>World</strong>');
        expect(output).toContain('Bad link');

        const docsLink = container.querySelector('a');
        expect(docsLink?.getAttribute('href')).toBe('https://docs.verifik.co');
        expect(docsLink?.getAttribute('target')).toBe('_blank');
        expect(docsLink?.getAttribute('rel')).toBe('noopener noreferrer');
    });

    it('formats simple support markdown safely without interpreting raw HTML tags', () => {
        const md = '**Token Guide**\n- Use `Authorization: Bearer`\n- Avoid <script>x</script>';
        const html = formatSupportMarkdown(md);
        expect(html).toContain('<strong>Token Guide</strong>');
        expect(html).toContain('<code>Authorization: Bearer</code>');
        expect(html).not.toContain('<script>');
        expect(html).toContain('&lt;script&gt;');
    });
});

describe('parseSmartAgentRouteContext', () => {
    it('maps Smart Agent routes to contextual categories and bilingual prompt chips', () => {
        const apiKeyCtx = parseSmartAgentRouteContext('/settings/api_key');
        expect(apiKeyCtx.contextKey).toBe('api_keys');
        expect(apiKeyCtx.ticketCategory).toBe('integration');
        expect(apiKeyCtx.suggestedPromptsEn.length).toBeGreaterThanOrEqual(3);
        expect(apiKeyCtx.suggestedPromptsEs.length).toBeGreaterThanOrEqual(3);

        const postmanCtx = parseSmartAgentRouteContext('/postman?feature=co_cedula');
        expect(postmanCtx.contextKey).toBe('smart_check');
        expect(postmanCtx.ticketCategory).toBe('smartCheck');

        const billingCtx = parseSmartAgentRouteContext('/add-credits');
        expect(billingCtx.contextKey).toBe('billing');
        expect(billingCtx.ticketCategory).toBe('billing');
        expect(billingCtx.suggestedPromptsEn.some((p) => /plan/i.test(p))).toBe(true);

        const enrollCtx = parseSmartAgentRouteContext('/smart-enroll/projects');
        expect(enrollCtx.contextKey).toBe('smart_enroll');
        expect(enrollCtx.suggestedPromptsEn.some((p) => /SmartEnroll plans/i.test(p))).toBe(true);

        const teamCtx = parseSmartAgentRouteContext('/settings/team');
        expect(teamCtx.contextKey).toBe('team');
        expect(teamCtx.ticketCategory).toBe('other');

        const fallbackCtx = parseSmartAgentRouteContext('/home');
        expect(fallbackCtx.contextKey).toBe('general');
    });
});

describe('buildGuideCodeSnippet', () => {
    const sampleApi = {
        title: 'Colombia Cédula',
        description: 'Lookup',
        method: 'GET' as const,
        path: '/v2/co/cedula',
        canExecuteLive: true,
        params: [
            { name: 'documentType', label: 'Doc Type', in: 'query' as const, defaultValue: 'CC' },
            { name: 'documentNumber', label: 'Doc Num', in: 'query' as const, defaultValue: '123456' },
        ],
    };

    it('builds safe cURL, JavaScript, and Python snippets using token placeholders (never raw JWTs)', () => {
        const values = { documentType: 'CC', documentNumber: '1020304506' };

        const curl = buildGuideCodeSnippet('curl', sampleApi, values);
        expect(curl).toContain('curl -X GET "https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=1020304506"');
        expect(curl).toContain('<YOUR_VERIFIK_TOKEN>');

        const js = buildGuideCodeSnippet('javascript', sampleApi, values);
        expect(js).toContain("await fetch('https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=1020304506'");
        expect(js).toContain('process.env.VERIFIK_TOKEN');

        const py = buildGuideCodeSnippet('python', sampleApi, values);
        expect(py).toContain('"https://api.verifik.co/v2/co/cedula"');
        expect(py).toContain('"documentNumber": "1020304506"');
    });
});

describe('isSafeHref & protocol-relative URL hardening', () => {
    it('rejects protocol-relative URLs alongside javascript: and data: URIs', () => {
        expect(isSafeHref('//evil.example/steal')).toBe(false);
        expect(isSafeHref('/support/guides/auth')).toBe(true);
        expect(isSafeHref('https://docs.verifik.co')).toBe(true);
    });
});

describe('AttachmentService backend-origin check (Authorization header gate)', () => {
    it('only treats the exact API origin as the backend', () => {
        const api = 'https://api.verifik.co';
        expect(isBackendDownloadUrl('https://api.verifik.co/v2/attachments/signed/abc.def', api)).toBe(true);
        expect(isBackendDownloadUrl('/v2/attachments/signed/abc.def', api)).toBe(true);

        expect(isBackendDownloadUrl('https://api.verifik.co.evil.net/steal', api)).toBe(false);
        expect(isBackendDownloadUrl('https://api.verifikco.evil.net/steal', api)).toBe(false);
        expect(isBackendDownloadUrl('//evil.net/steal', api)).toBe(false);
        expect(isBackendDownloadUrl('https://cdn.verifik.co/pdf/project/logo.png', api)).toBe(false);
        expect(isBackendDownloadUrl('http://api.verifik.co/v2/attachments/signed/x', api)).toBe(false);
    });
});

describe('Support ticket SmartCheck endpoint picker helpers', () => {
    it('resolves localized API display labels with endpoint/country fallback and humanized unknown codes', () => {
        const translations = {
            appFeatures: {
                argentina_api_identity_lookup: {
                    title: 'Argentina Identity Lookup (DNI)',
                },
            },
        };

        expect(resolveSmartCheckApiDisplayLabel(translations, 'argentina_api_identity_lookup')).toBe(
            'Argentina Identity Lookup (DNI)',
        );
        expect(resolveSmartCheckApiDisplayLabel({}, 'argentina_api_identity_lookup')).toBe(
            '/v2/ar/cedula · Argentina',
        );
        expect(resolveSmartCheckApiDisplayLabel({}, 'custom_partner_endpoint')).toBe(
            'Custom Partner Endpoint',
        );
        expect(resolveSmartCheckApiDisplayLabel({}, '')).toBe('');
    });

    it('filters endpoints by query text (country, path, code, localized title) and category type chips', () => {
        const argentinaMatches = filterSmartCheckApis(
            SUPPORT_TICKET_SMARTCHECK_APIS,
            '/v2/ar/cedula',
            [],
        );
        expect(argentinaMatches.some((a) => a.value === 'argentina_api_identity_lookup')).toBe(true);

        const vehicleOnly = filterSmartCheckApis(
            SUPPORT_TICKET_SMARTCHECK_APIS,
            '',
            ['vehicle'],
        );
        expect(vehicleOnly.length).toBeGreaterThan(0);
        expect(vehicleOnly.every((a) => a.type === 'vehicle')).toBe(true);

        const localizedMatch = filterSmartCheckApis(
            SUPPORT_TICKET_SMARTCHECK_APIS,
            'Custom Spanish Name',
            [],
            (a) => (a.value === 'argentina_api_identity_lookup' ? 'Custom Spanish Name' : a.label),
        );
        expect(localizedMatch.map((a) => a.value)).toEqual(['argentina_api_identity_lookup']);
    });

    it('prefills endpoint codes from Ask AI liveEndpoints and exposes SmartScan + API categories', () => {
        expect(
            resolveSupportTicketEndpointPrefill([
                { code: 'argentina_api_identity_lookup', url: 'https://api.verifik.co/v2/ar/cedula' },
            ]),
        ).toBe('argentina_api_identity_lookup');

        expect(
            resolveSupportTicketEndpointPrefill([
                { code: 'unmapped_alias', url: 'https://api.verifik.co/v2/ar/cedula' },
            ]),
        ).toBe('argentina_api_identity_lookup');

        expect(SUPPORT_TICKET_TOPIC_OPTIONS.some((t) => t.id === 'smartScan')).toBe(true);
        expect(ticketCategoryUsesApiPicker('smartCheck')).toBe(true);
        expect(ticketCategoryUsesApiPicker('integration')).toBe(true);
        expect(ticketCategoryUsesApiPicker('billing')).toBe(false);
        expect(ticketSubjectSubtitle({ title: 'Help', subject: 'DNI 404' })).toBe('DNI 404');
        expect(ticketSubjectSubtitle({ title: 'Same', subject: 'Same' })).toBeNull();
    });
});

describe('support escalation eligibility', () => {
    it('treats only an explicit true on a client-facing support response as permission', () => {
        expect(readSupportCanEscalate({ canEscalate: true })).toBe(true);
        expect(readSupportCanEscalate({ data: { _id: 'ticket', canEscalate: true } })).toBe(true);
        expect(readSupportCanEscalate({ canEscalate: false })).toBe(false);
        expect(readSupportCanEscalate({ canEscalate: 'true' })).toBe(false);
        expect(readSupportCanEscalate({ canEscalate: 1 })).toBe(false);
        expect(readSupportCanEscalate({})).toBeUndefined();
        expect(readSupportCanEscalate({ data: [{ canEscalate: true }] })).toBeUndefined();
        expect(readSupportCanEscalate(null)).toBeUndefined();
        expect(readSupportCanEscalate(undefined)).toBeUndefined();
    });

    it('omits priority and urgent on create unless escalation is allowed', () => {
        const base = {
            title: 'API 401',
            category: 'integration' as const,
            priority: 'critical' as const,
            urgent: true,
            threads: [{ message: '<p>Help</p>' }],
        };

        const blocked = withoutClientPriority(base, false);
        expect(blocked).not.toHaveProperty('priority');
        expect(blocked).not.toHaveProperty('urgent');
        expect(blocked.title).toBe('API 401');
        expect(blocked.threads).toEqual(base.threads);
        expect(base.priority).toBe('critical');

        expect(withoutClientPriority(base, true)).toMatchObject({ priority: 'critical', urgent: true });
        expect(clientTicketPriority(false, true)).toEqual({});
        expect(clientTicketPriority(true, true)).toEqual({ priority: 'critical' });
        expect(clientTicketPriority(true, false)).toEqual({ priority: 'normal' });
    });
});
