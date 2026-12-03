import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { PlanningContextFacade } from '../../application/acl/planning-context.facade';
import { NutritionPlanRepository } from '../../domain/repositories/nutrition-plan.repository';
import { PlanningCampaignRepository } from '../../domain/repositories/planning-campaign.repository';
import { PlanningReminderRepository } from '../../domain/repositories/planning-reminder.repository';
import { PlannedActivityRepository } from '../../domain/repositories/planned-activity.repository';
import { WithdrawalPeriodRepository } from '../../domain/repositories/withdrawal-period.repository';
import { RestNutritionPlanRepository } from '../repositories/rest-nutrition-plan.repository';
import { RestPlanningCampaignRepository } from '../repositories/rest-planning-campaign.repository';
import { RestPlanningReminderRepository } from '../repositories/rest-planning-reminder.repository';
import { RestPlannedActivityRepository } from '../repositories/rest-planned-activity.repository';
import { RestWithdrawalPeriodRepository } from '../repositories/rest-withdrawal-period.repository';

/** Composes the REST adapters of the planning context and the ACL facade that other contexts may inject. */
export function providePlanning(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RestPlanningCampaignRepository,
    { provide: PlanningCampaignRepository, useExisting: RestPlanningCampaignRepository },
    RestPlanningReminderRepository,
    { provide: PlanningReminderRepository, useExisting: RestPlanningReminderRepository },
    RestPlannedActivityRepository,
    { provide: PlannedActivityRepository, useExisting: RestPlannedActivityRepository },
    RestWithdrawalPeriodRepository,
    { provide: WithdrawalPeriodRepository, useExisting: RestWithdrawalPeriodRepository },
    RestNutritionPlanRepository,
    { provide: NutritionPlanRepository, useExisting: RestNutritionPlanRepository },
    PlanningContextFacade,
  ]);
}
