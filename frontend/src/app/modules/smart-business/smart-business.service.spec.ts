import '@angular/compiler';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { firstValueFrom, of, throwError } from 'rxjs';
import { SmartBusinessService } from './smart-business.service';
import type { BusinessProject } from './smart-business.types';

describe('SmartBusinessService', () => {
    let service: SmartBusinessService;
    let httpClientMock: any;

    beforeEach(() => {
        httpClientMock = {
            get: vi.fn(),
            post: vi.fn(),
            patch: vi.fn(),
        };
        service = new SmartBusinessService(httpClientMock);
    });

    it('filters projects to only return those with target business', async () => {
        const mockProjects: BusinessProject[] = [
            {
                _id: 'proj_biz_1',
                name: 'KYB Empresa A',
                target: 'business',
                status: 'active',
                allowedCountries: ['CO'],
                defaultLanguage: 'es',
                contactEmail: 'a@biz.com',
                privacyUrl: 'https://a.com/priv',
                termsAndConditionsUrl: 'https://a.com/terms',
                dataProtection: {} as any,
                branding: {} as any,
            },
            {
                _id: 'proj_personal_2',
                name: 'KYC Personal B',
                target: 'personal' as any,
                status: 'active',
                allowedCountries: ['CO'],
                defaultLanguage: 'es',
                contactEmail: 'b@personal.com',
                privacyUrl: 'https://b.com/priv',
                termsAndConditionsUrl: 'https://b.com/terms',
                dataProtection: {} as any,
                branding: {} as any,
            },
        ];

        httpClientMock.get.mockReturnValue(of({ data: mockProjects }));

        const projects = await firstValueFrom(service.listProjects());
        expect(projects.length).toBe(1);
        expect(projects[0]._id).toBe('proj_biz_1');
        expect(projects[0].target).toBe('business');
    });

    it('asks for the KYB demo project and marks only demo companies as demo', async () => {
        httpClientMock.get.mockReturnValue(of({ data: [] }));
        await firstValueFrom(service.listProjects('team_1'));
        expect(httpClientMock.get.mock.calls.at(-1)?.[1]?.params).toMatchObject({ includeKybDemo: 'true', team: 'team_1' });

        httpClientMock.get.mockReturnValue(of({ data: [{ _id: 'sample', isDemo: true }, { _id: 'real' }] }));
        const records = await firstValueFrom(service.getCompanyRecords('p1'));
        expect(records.find((r) => r._id === 'sample')?.isDemo).toBe(true);
        expect(records.find((r) => r._id === 'real')?.isDemo).toBe(false);
    });

    it('retrieves company dossiers for a project with OCR data and member KYC records', async () => {
        httpClientMock.get.mockReturnValue(of({ data: null })); // triggers fallback to mock dossiers

        const records = await firstValueFrom(service.getCompanyRecords('test_proj_1'));
        expect(records.length).toBeGreaterThan(0);
        const first = records[0];
        expect(first.company.legalName).toBe('Andina Logistics SAS');
        expect(first.company.taxId).toBe('901458921');
        expect(first.documents.length).toBe(2);
        expect(first.documents[0].ocrData?.confidenceScore).toBeGreaterThan(0.9);
        expect(first.representatives.length).toBe(2);
        expect(first.representatives[0].kycStatus).toBe('COMPLETED');
        expect(first.officialRegistryChecks.dianStatus).toBe('ACTIVE');
        expect(first.officialRegistryChecks.ruesStatus).toBe('ACTIVE');
        expect(first.officialRegistryChecks.sanctionsScreening?.status).toBe('CLEAN');
    });

    it('updates company record status and handles status transition', async () => {
        httpClientMock.patch.mockReturnValue(of({ data: { status: 'COMPLETED', notes: 'Approved by auditor' } }));

        const res = await firstValueFrom(service.updateCompanyRecordStatus('biz_reg_01', 'COMPLETED', 'Approved by auditor'));
        expect(res.data.status).toBe('COMPLETED');
        expect(res.data.notes).toBe('Approved by auditor');
    });

    it('dispatches representative invite via WhatsApp/Email', async () => {
        httpClientMock.post.mockReturnValue(of({ success: true, message: 'Invite dispatched' }));

        const res = await firstValueFrom(service.resendRepresentativeInvite('biz_reg_01', 'rep_01'));
        expect(res.success).toBe(true);
    });

    it('normalizes raw backend BusinessRegistration records (companyInfo, corporateDocuments, companyMembers)', async () => {
        httpClientMock.get.mockReturnValue(
            of({
                data: [
                    {
                        _id: '6af235bfe1a9fe457c28a1f2',
                        project: '6aef00000000000000000001',
                        status: 'ONGOING',
                        companyInfo: {
                            legalName: 'Acme Corp SAS',
                            taxId: '900123456',
                            checkDigit: '7',
                            country: 'Colombia',
                            entityType: 'SAS',
                            email: 'legal@acme.co',
                        },
                        corporateDocuments: [
                            {
                                _id: 'doc_1',
                                category: 'business_document',
                                fileName: 'camara.pdf',
                                url: 'https://cdn.verifik.co/kyb/camara.pdf',
                                status: 'APPROVED',
                            },
                        ],
                        companyMembers: [
                            {
                                _id: 'mem_1',
                                fullName: 'Juan Perez',
                                role: 'legal_representative',
                                documentType: 'CC',
                                documentNumber: '10203040',
                                kycStatus: 'NOT_INVITED',
                            },
                        ],
                    },
                ],
            })
        );

        const records = await firstValueFrom(service.getCompanyRecords('6aef00000000000000000001'));
        expect(records.length).toBe(1);
        expect(records[0].company.legalName).toBe('Acme Corp SAS');
        expect(records[0].documents[0].filename).toBe('camara.pdf');
        expect(records[0].representatives[0].firstName).toBe('Juan');
        expect(records[0].representatives[0].lastName).toBe('Perez');
    });

    const load = (raw: Record<string, unknown>) => {
        httpClientMock.get.mockReturnValue(of({ data: { _id: 'real_1', project: 'p1', status: 'COMPLETED', ...raw } }));
        return firstValueFrom(service.getCompanyRecord('real_1'));
    };

    it('never shows a check that did not run as passed', async () => {
        const record = await load({
            officialRegistryVerification: { status: 'MANUAL_CHECK_REQUIRED' },
            screening: { status: 'MANUAL_CHECK_REQUIRED', redFlags: 0 },
        });
        expect(record.officialRegistryChecks.dianStatus).toBe('NOT_CHECKED');
        expect(record.officialRegistryChecks.sanctionsScreening?.status).toBe('NOT_CHECKED');
        expect(record.officialRegistryChecks.sanctionsScreening?.pepMatches).toBeNull();
        expect(record.officialRegistryChecks.checkedAt).toBeNull();
        expect(record.riskAssessment?.score).toBeNull();
    });

    it('shows the real result of the checks that ran', async () => {
        const clean = await load({ officialRegistryVerification: { status: 'VERIFIED' }, screening: { status: 'CLEAN' } });
        expect(clean.officialRegistryChecks.dianStatus).toBe('ACTIVE');
        expect(clean.riskAssessment?.score).toBe('LOW');

        const hit = await load({
            officialRegistryVerification: { status: 'VERIFIED' },
            screening: { status: 'HIT', redFlags: 2, redFlagsDetails: [{ reason: 'On a list' }] },
        });
        expect(hit.officialRegistryChecks.sanctionsScreening?.status).toBe('FLAGGED');
        expect(hit.riskAssessment).toMatchObject({ score: 'HIGH', reasons: ['On a list'] });
    });

    it('counts the live checks without an answer, and asks for them again', async () => {
        const row = {
            _id: 'biz_9',
            officialRegistryVerification: { details: { reason: 'registry_did_not_answer' }, status: 'MANUAL_CHECK_REQUIRED' },
            screening: { criminalData: { unanswered: 2 }, status: 'MANUAL_CHECK_REQUIRED' },
        };
        httpClientMock.get.mockReturnValue(of({ data: { ...row, usesLiveChecks: true } }));
        expect((await firstValueFrom(service.getCompanyRecord('biz_9'))).unansweredChecks).toBe(3);

        httpClientMock.get.mockReturnValue(of({ data: row }));
        expect((await firstValueFrom(service.getCompanyRecord('biz_9'))).unansweredChecks).toBe(0);

        httpClientMock.post.mockReturnValue(of({ data: { _id: 'biz_9', usesLiveChecks: true, screening: { status: 'CLEAN' } } }));
        expect((await firstValueFrom(service.askChecksAgain('biz_9'))).unansweredChecks).toBe(0);
        expect(httpClientMock.post.mock.lastCall[0]).toMatch(/business-registrations\/biz_9\/checks$/);
    });

    it('puts an application with missing documents in manual review', async () => {
        expect((await load({ status: 'SUBMITTED_PARTIAL' })).status).toBe('NEEDS_MANUAL_REVIEW');
    });

    it('reports failures instead of a sample company or a false success', async () => {
        const down = throwError(() => new Error('down'));
        httpClientMock.get.mockReturnValue(down);
        httpClientMock.patch.mockReturnValue(down);
        httpClientMock.post.mockReturnValue(down);

        await expect(firstValueFrom(service.getCompanyRecord('real_1'))).rejects.toThrow('down');
        await expect(firstValueFrom(service.updateCompanyRecordStatus('real_1', 'COMPLETED'))).rejects.toThrow('down');
        await expect(firstValueFrom(service.resendRepresentativeInvite('real_1', 'rep'))).rejects.toThrow('down');
    });

    it('still opens the sample companies', async () => {
        httpClientMock.get.mockReturnValue(throwError(() => new Error('404')));
        expect((await firstValueFrom(service.getCompanyRecord('biz_reg_02'))).company.legalName).toBe('BioTech Solutions S.A.');
    });

    it('only offers a representative link when the server sent one', async () => {
        const member = { _id: 'm1', fullName: 'Ana Ruiz' };
        expect((await load({ companyMembers: [member] })).representatives[0].inviteUrl).toBeUndefined();
        expect((await load({ companyMembers: [{ ...member, kycToken: 'tok' }] })).representatives[0].inviteUrl).toContain('token=tok');
    });
});
