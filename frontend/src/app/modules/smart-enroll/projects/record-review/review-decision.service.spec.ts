import '@angular/compiler';
import { ApplicationRef, EnvironmentInjector, Injector, runInInjectionContext } from '@angular/core';
import { of, throwError } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SmartEnrollProjectsService } from '../smart-enroll-projects.service';
import { REVIEW_UNDO_MS, ReviewDecisionService, type ReviewDecision } from './review-decision.service';

vi.mock('./review-decision-toast.component', () => ({ ReviewDecisionToastComponent: class {} }));

describe('ReviewDecisionService', () => {
    const save = vi.fn();
    let service: ReviewDecisionService;
    let page: EventTarget & { visibilityState: string };

    const decision = (recordId: string, extra: Partial<ReviewDecision> = {}): ReviewDecision => ({
        recordId,
        name: 'Ana',
        status: 'COMPLETED',
        reopen: vi.fn(),
        ...extra,
    });

    beforeEach(() => {
        vi.useFakeTimers();
        page = Object.assign(new EventTarget(), { visibilityState: 'visible' });
        vi.stubGlobal('document', page);
        vi.stubGlobal('window', new EventTarget());
        save.mockReset().mockReturnValue(of({ data: {} }));
        const injector = Injector.create({
            providers: [
                { provide: SmartEnrollProjectsService, useValue: { overrideAppRegistrationStatus: save } },
                { provide: ApplicationRef, useValue: {} },
                { provide: EnvironmentInjector, useValue: {} },
            ],
        });
        service = runInInjectionContext(injector, () => new ReviewDecisionService());
        vi.spyOn(service as never as { _showToast: () => void }, '_showToast').mockImplementation(() => undefined);
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    it('sends nothing until the ten seconds are over', () => {
        const saved = vi.fn();
        service.saved$.subscribe(saved);
        service.decide(decision('a'));

        vi.advanceTimersByTime(REVIEW_UNDO_MS - 1);
        expect(save).not.toHaveBeenCalled();
        expect(service.decidedIds().has('a')).toBe(true);

        vi.advanceTimersByTime(1);
        expect(save).toHaveBeenCalledExactlyOnceWith('a', 'COMPLETED');
        expect(saved).toHaveBeenCalledOnce();
        expect(service.decidedIds().size).toBe(0);
    });

    it('never sends an undone decision, and goes back to the sign-up', () => {
        const undone = decision('a');
        service.decide(undone);
        service.undo();
        vi.advanceTimersByTime(REVIEW_UNDO_MS * 2);

        expect(save).not.toHaveBeenCalled();
        expect(undone.reopen).toHaveBeenCalledOnce();
    });

    it('sends the first decision when a second one is taken', () => {
        service.decide(decision('a'));
        service.decide(decision('b', { status: 'FAILED' }));

        expect(save).toHaveBeenCalledExactlyOnceWith('a', 'COMPLETED');
        vi.advanceTimersByTime(REVIEW_UNDO_MS);
        expect(save).toHaveBeenLastCalledWith('b', 'FAILED');
        expect(save).toHaveBeenCalledTimes(2);
    });

    it('ignores a second tap on the same sign-up', () => {
        service.decide(decision('a'));
        service.decide(decision('a', { status: 'FAILED' }));
        vi.advanceTimersByTime(REVIEW_UNDO_MS);

        expect(save).toHaveBeenCalledExactlyOnceWith('a', 'COMPLETED');
    });

    it('sends at once when the page goes out of sight, because a phone may stop the timer', () => {
        service.decide(decision('a'));
        page.visibilityState = 'hidden';
        page.dispatchEvent(new Event('visibilitychange'));

        expect(save).toHaveBeenCalledExactlyOnceWith('a', 'COMPLETED');
        vi.advanceTimersByTime(REVIEW_UNDO_MS);
        expect(save).toHaveBeenCalledOnce();
    });

    it('frees the sign-up again when the server refuses', () => {
        const saved = vi.fn();
        service.saved$.subscribe(saved);
        save.mockReturnValue(throwError(() => new Error('500')));
        service.decide(decision('a'));
        vi.advanceTimersByTime(REVIEW_UNDO_MS);

        expect(saved).not.toHaveBeenCalled();
        expect(service.find('a')).toBeNull();
    });

    it('drops only the decision of the sign-up that is decided again', () => {
        service.decide(decision('a'));
        service.cancel('b');
        expect(service.find('a')).not.toBeNull();
        service.cancel('a');
        vi.advanceTimersByTime(REVIEW_UNDO_MS);
        expect(save).not.toHaveBeenCalled();
    });
});
