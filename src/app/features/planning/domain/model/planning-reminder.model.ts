import type { CampaignKind } from './planning-campaign.model';

/** Look-ahead windows the screen offers; the API accepts 1 to 30 days, but the selector keeps to these. */
export const REMINDER_LEAD_DAYS = [1, 3, 7, 14] as const;
export type ReminderLeadDays = (typeof REMINDER_LEAD_DAYS)[number];
export const DEFAULT_REMINDER_LEAD_DAYS: ReminderLeadDays = 3;

/** An activity due inside the look-ahead window whose animals are not all recorded as applied yet. */
export interface PlanningReminder {
  readonly activityId: string;
  readonly title: string;
  readonly campaignId: string | null;
  readonly campaignKind: CampaignKind | null;
  readonly scheduledAt: string;
  readonly pendingCattleCount: number;
}

/** Guards values read from storage, which may be stale or edited by hand. */
export function isReminderLeadDays(value: unknown): value is ReminderLeadDays {
  return (REMINDER_LEAD_DAYS as readonly unknown[]).includes(value);
}
