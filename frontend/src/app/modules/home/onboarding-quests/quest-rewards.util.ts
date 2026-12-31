import type { QuestRewards } from 'app/core/services/onboarding.service';

/** `locked`: waits for a paid purchase or paid plan. `review`: waits for our team. `inBalance`: already added. */
export type RewardState = 'locked' | 'review' | 'inBalance';

/**
 * What the quest card says about the rewards. `Onboarding.isActivated` doesn't tell it: that only means
 * that the account was approved.
 */
export function getRewardState(rewards: QuestRewards | undefined, earned: number): RewardState {
    if (!rewards) return 'locked';
    if (rewards.pending) return rewards.needsPurchase ? 'locked' : 'review';
    return rewards.needsPurchase && earned === 0 ? 'locked' : 'inBalance';
}
