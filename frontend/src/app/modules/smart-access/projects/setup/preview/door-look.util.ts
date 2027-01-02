export interface DoorLook {
    app: string;
    backgroundStyle?: string | null;
    color?: string | null;
    logo: string;
}

/**
 * The projects people sign in to Verifik itself with, in production and in sandbox. The hosted page dresses them as
 * Verifik, whatever their own design says. Keep it equal to `AS_VERIFIK` in web-sdk `door-palette.ts`.
 */
const VERIFIK_PROJECTS = ['6332941ccde4f719d9c00f9e', '6266193db77ccc8111730c90'];
const VERIFIK_LOOK: DoorLook = { app: 'Verifik', backgroundStyle: 'silk', color: '#2642ff', logo: '' };

export const isVerifikProject = (projectId?: string | null): boolean => !!projectId && VERIFIK_PROJECTS.includes(projectId);

export const doorLook = (projectId: string | null | undefined, own: DoorLook): DoorLook => (isVerifikProject(projectId) ? VERIFIK_LOOK : own);
