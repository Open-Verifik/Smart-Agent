import { demoRoute, getAllDemoEntries } from 'app/modules/smart-enroll/demos/demo-catalog';
import { describe, expect, it } from 'vitest';
import { getQuest, questOfDemoPage } from './quest-catalog';

describe('quest catalog', () => {
    it('has a quest for every demo we show', () => {
        const missing = getAllDemoEntries()
            .map(({ id }) => id)
            .filter((id) => !questOfDemoPage(demoRoute(id)));
        expect(missing).toEqual([]);
    });

    it('opens the demo of the quest', () => {
        expect(getQuest('test_search_crops_demo').link).toBe('/smart-enroll/demos/search-crops');
        expect(questOfDemoPage('/smart-enroll/demos/search-crops')).toBe('test_search_crops_demo');
        expect(questOfDemoPage('/smart-enroll/demos')).toBeUndefined();
    });

    it('still shows a task it does not know', () => {
        expect(getQuest('new_task').titleKey).toBe('home.onboarding.tasks.new_task');
    });
});
