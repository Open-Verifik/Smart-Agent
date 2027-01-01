import { describe, expect, it } from 'vitest';
import { openableProject } from './openable-project.util';

describe('openableProject', () => {
    it('keeps a project with an id', () => {
        const project = { _id: 'p1', name: 'Member portal' };
        expect(openableProject(project)).toBe(project);
    });

    it.each([{}, { _id: '' }, null, undefined])('drops %j', (data) => {
        expect(openableProject(data)).toBeNull();
    });
});
