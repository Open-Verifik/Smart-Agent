import { environment } from '../../../../environments/environment';

/** What a project saves when its companies verify at the company file. The six looks stay at `v2`. */
export const COMPANY_FILE_CLIENT = 'v4';

interface SavedFlow {
    onboardingSettings?: { enrollmentClient?: string } | null;
}

/** The company file can only be chosen where its pages are already hosted. */
export const offersCompanyFile = (): boolean => environment.companyFileAvailable;

export const usesCompanyFile = (flow?: SavedFlow | null): boolean =>
    offersCompanyFile() && flow?.onboardingSettings?.enrollmentClient === COMPANY_FILE_CLIENT;

/** The link a project gives to the companies it verifies. */
export const companyLink = (projectId: string | undefined, flow?: SavedFlow | null): string => {
    if (!projectId) return '';

    const base = (environment.kycBaseUrl || 'https://access.verifik.co').replace(/\/+$/, '');

    return `${base}/${usesCompanyFile(flow) ? 'company' : 'verify-business'}/${projectId}`;
};
