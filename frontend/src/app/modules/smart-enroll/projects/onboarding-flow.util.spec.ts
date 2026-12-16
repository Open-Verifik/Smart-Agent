import '@angular/compiler';
import 'zone.js';
import { describe, expect, it } from 'vitest';
import humanAuthnRoutes from '../../human-authn/human-authn.routes';
import smartAccessRoutes from '../../smart-access/smart-access.routes';
import smartEnrollRoutes from '../smart-enroll.routes';
import smartEnrollProjectsRoutes from './smart-enroll-projects.routes';
import {
    isActiveUserHumanId,
    matchesEnrollModeFilter,
    pickPrimaryEnrollFlow,
    projectHasOnboardingFlow,
    resolveEnrollModeBadge,
} from './onboarding-flow.util';
import type { EnrollProject } from './smart-enroll-projects.types';

describe('Unified SmartEnroll onboarding-flow helpers & consolidated routes', () => {
    const fullKycProject: EnrollProject = {
        _id: 'p1',
        target: 'personal',
        projectFlows: [
            {
                _id: 'f1',
                type: 'onboarding',
                status: 'active',
                steps: { document: 'mandatory', liveness: 'mandatory' },
            },
        ],
    };

    const kycHumanIdProject: EnrollProject = {
        _id: 'p2',
        target: 'personal',
        projectFlows: [
            {
                _id: 'f2',
                type: 'onboarding',
                status: 'active',
                steps: { document: 'mandatory', liveness: 'mandatory' },
                humanAuthn: { enabled: true, mode: 'active_user' },
            },
        ],
    };

    const biometricOnlyProject: EnrollProject = {
        _id: 'p3',
        target: 'personal',
        projectFlows: [
            {
                _id: 'f3',
                type: 'onboarding',
                status: 'draft',
                steps: { document: 'skip', liveness: 'mandatory' },
                humanAuthn: { enabled: true, mode: 'standard' },
            },
        ],
    };

    const legacyHumanAuthnProject: EnrollProject = {
        _id: 'p4',
        target: 'personal',
        projectFlows: [
            {
                _id: 'f4',
                type: 'humanAuthn',
                status: 'active',
                steps: { document: 'skip', humanAuthn: 'mandatory' },
                humanAuthn: { mode: 'standard' },
            },
        ],
    };

    const kybProject: EnrollProject = {
        _id: 'p5',
        target: 'business',
        projectFlows: [{ _id: 'f5', type: 'onboarding', target: 'business' }],
    };

    it('includes both onboarding and legacy humanAuthn flows while excluding business KYB', () => {
        expect(projectHasOnboardingFlow(fullKycProject)).toBe(true);
        expect(projectHasOnboardingFlow(kycHumanIdProject)).toBe(true);
        expect(projectHasOnboardingFlow(biometricOnlyProject)).toBe(true);
        expect(projectHasOnboardingFlow(legacyHumanAuthnProject)).toBe(true);
        expect(projectHasOnboardingFlow(kybProject)).toBe(false);
    });

    it('classifies mode badges, active_user indicator, and filter pills accurately', () => {
        expect(resolveEnrollModeBadge(fullKycProject)).toBe('full_kyc');
        expect(resolveEnrollModeBadge(kycHumanIdProject)).toBe('kyc_human_id');
        expect(resolveEnrollModeBadge(biometricOnlyProject)).toBe('biometric_only');
        expect(resolveEnrollModeBadge(legacyHumanAuthnProject)).toBe('legacy_human_id');

        expect(isActiveUserHumanId(kycHumanIdProject)).toBe(true);
        expect(isActiveUserHumanId(fullKycProject)).toBe(false);
        expect(pickPrimaryEnrollFlow(legacyHumanAuthnProject)?.type).toBe('humanAuthn');

        expect(matchesEnrollModeFilter(fullKycProject, 'full_kyc')).toBe(true);
        expect(matchesEnrollModeFilter(kycHumanIdProject, 'full_kyc')).toBe(true);
        expect(matchesEnrollModeFilter(biometricOnlyProject, 'full_kyc')).toBe(false);
        expect(matchesEnrollModeFilter(legacyHumanAuthnProject, 'full_kyc')).toBe(false);

        expect(matchesEnrollModeFilter(fullKycProject, 'human_id')).toBe(false);
        expect(matchesEnrollModeFilter(kycHumanIdProject, 'human_id')).toBe(true);
        expect(matchesEnrollModeFilter(biometricOnlyProject, 'human_id')).toBe(true);
        expect(matchesEnrollModeFilter(legacyHumanAuthnProject, 'human_id')).toBe(true);
    });

    it('removes all legacy /plans routes and redirects /human-authn/* cleanly to /smart-enroll/*', () => {
        expect(humanAuthnRoutes.some((r) => r.path === 'plans')).toBe(false);
        expect(smartEnrollRoutes.some((r) => r.path === 'plans')).toBe(false);
        expect(smartAccessRoutes.some((r) => r.path === 'plans')).toBe(false);

        const byPath = new Map(humanAuthnRoutes.map((r) => [r.path, r.redirectTo]));
        expect(byPath.get('projects/:projectId/setup/:step')).toBe(
            '/smart-enroll/projects/:projectId/setup/:step'
        );
        expect(byPath.get('projects/:projectId/setup')).toBe('/smart-enroll/projects/:projectId/setup');
        expect(byPath.get('projects/:projectId/records')).toBe(
            '/smart-enroll/projects/:projectId/records'
        );
        expect(byPath.get('projects/:projectId')).toBe('/smart-enroll/projects/:projectId');
        expect(byPath.get('projects')).toBe('/smart-enroll/projects');
        expect(byPath.get('api')).toBe('/smart-enroll/api');
        expect(byPath.get('demos')).toBe('/smart-enroll/demos');
        expect(byPath.get('history')).toBe('/smart-enroll/usage-history');
        expect(byPath.get('')).toBe('/smart-enroll/projects');

        const listRoute = smartEnrollProjectsRoutes.find((r) => r.path === '');
        expect(listRoute?.data?.['permission']?.['any']).toContainEqual(['humanAuthn', 'read']);
    });
});
