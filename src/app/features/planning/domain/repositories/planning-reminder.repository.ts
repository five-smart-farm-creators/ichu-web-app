import type { PlanningReminder } from '../model/planning-reminder.model';

/** Lists the upcoming reminders of one ranch for a look-ahead window in days. */
export abstract class PlanningReminderRepository {
  abstract list(ranchId: string, leadDays: number): Promise<readonly PlanningReminder[]>;
}
