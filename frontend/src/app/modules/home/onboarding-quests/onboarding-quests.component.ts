import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    input,
    output,
    signal,
    ViewEncapsulation,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import type { Onboarding, OnboardingTask, QuestRewards } from 'app/core/services/onboarding.service';
import type { OnboardingExplanationData } from '../onboarding-explanation-modal/onboarding-explanation-modal.component';
import { FACE_STORAGE_LINK, getQuest, type Quest } from './quest-catalog';
import { getRewardState } from './quest-rewards.util';

/** A task with what the page shows about it. */
interface QuestRow extends OnboardingTask {
    quest: Quest;
    /** It can't be done until the account turns Face Storage on. */
    blocked: boolean;
}

/** Number of open quests surfaced in the "next up" section before the rest are folded away. */
const NEXT_UP_LIMIT = 3;

/** Circumference of the SVG progress ring (r = 34). */
const RING_CIRCUMFERENCE = 2 * Math.PI * 34;

const MILESTONES = [25, 50, 75, 100] as const;

@Component({
    selector: 'app-onboarding-quests',
    standalone: true,
    imports: [
        CommonModule,
        MatIconModule,
        RouterLink,
        TranslocoModule,
    ],
    templateUrl: './onboarding-quests.component.html',
    styleUrl: './onboarding-quests.component.scss',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnboardingQuestsComponent {
    readonly onboarding = input<Onboarding | null>(null);
    /** Whether the demos that store faces run on this account. */
    readonly faceStorage = input(true);
    readonly rewards = input<QuestRewards | undefined>(undefined);

    readonly openExplanation = output<OnboardingExplanationData>();
    readonly startKyc = output<void>();

    readonly ringCircumference = RING_CIRCUMFERENCE;
    readonly milestones = MILESTONES;
    readonly faceStorageLink = FACE_STORAGE_LINK;

    /** Completed list stays folded until the user asks for it. */
    readonly completedExpanded = signal(false);

    /** Every open quest, or only the next ones. */
    readonly allExpanded = signal(false);

    readonly tasks = computed<QuestRow[]>(() =>
        (this.onboarding()?.tasks ?? []).map((task) => {
            const quest = getQuest(task.taskId);
            return {
                ...task,
                quest,
                blocked: Boolean(quest.needsFaceStorage) && !this.faceStorage(),
            };
        })
    );

    readonly completedQuests = computed(() =>
        this.tasks().filter((task) => task.status === 'COMPLETED')
    );

    /** What can be done right away comes first. */
    readonly openQuests = computed(() =>
        this.tasks()
            .filter((task) => task.status !== 'COMPLETED')
            .sort((a, b) => Number(a.blocked) - Number(b.blocked))
    );

    readonly nextQuests = computed(() =>
        this.allExpanded() ? this.openQuests() : this.openQuests().slice(0, NEXT_UP_LIMIT)
    );

    readonly hiddenQuestCount = computed(() =>
        Math.max(0, this.openQuests().length - NEXT_UP_LIMIT)
    );

    readonly completedCount = computed(() => this.completedQuests().length);

    readonly totalCount = computed(() => this.tasks().length);

    readonly progressPercentage = computed(() => {
        const total = this.totalCount();
        if (!total) return 0;
        return (this.completedCount() / total) * 100;
    });

    readonly allQuestsComplete = computed(
        () => this.totalCount() > 0 && this.openQuests().length === 0
    );

    readonly totalRewarded = computed(() => this.onboarding()?.totalRewardedAmount ?? 0);

    readonly rewardState = computed(() => getRewardState(this.rewards(), this.totalRewarded()));

    /**
     * Dash offset that draws the ring arc for the current completion percentage.
     */
    readonly ringOffset = computed(
        () => RING_CIRCUMFERENCE - (this.progressPercentage() / 100) * RING_CIRCUMFERENCE
    );

    /**
     * True once the checklist has passed the given milestone percentage.
     */
    isMilestoneReached(milestone: number): boolean {
        return this.progressPercentage() >= milestone;
    }

    toggleAll(): void {
        this.allExpanded.update((expanded) => !expanded);
    }

    toggleCompleted(): void {
        this.completedExpanded.update((expanded) => !expanded);
    }

    onOpenExplanation(task: QuestRow): void {
        this.openExplanation.emit({
            taskId: task.taskId,
            status: task.status,
            ...(task.blocked && { link: FACE_STORAGE_LINK }),
        });
    }

    onStartKyc(): void {
        this.startKyc.emit();
    }
}
