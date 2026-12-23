import { describe, expect, it } from 'vitest';
import { summarizeFunnel } from './project-card-stats.util';

describe('summarizeFunnel', () => {
    it('counts both completed statuses and rounds the completion rate', () => {
        const stats = summarizeFunnel({
            total: 9,
            byStatus: [
                { label: 'COMPLETED', count: 4 },
                { label: 'COMPLETED_WITHOUT_KYC', count: 2 },
                { label: 'ONGOING', count: 3 },
            ],
            byCurrentStep: [],
            documentFailures: [],
            livenessFailures: [],
        });
        expect(stats).toEqual({ total: 9, completed: 6, completionRate: 67 });
    });

    it('returns no rate for a project without enrollments or a failed request', () => {
        expect(summarizeFunnel(null)).toEqual({ total: 0, completed: 0, completionRate: null });
    });
});
