import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RUNTIME_CONFIG } from '../../../../core/config/runtime-config';
import { API_REQUEST_TIMEOUT_MS, apiEndpoint } from '../../../../shared/infrastructure/http/api-endpoint';
import type { PlanningReminder } from '../../domain/model/planning-reminder.model';
import { PlanningReminderRepository } from '../../domain/repositories/planning-reminder.repository';
import { firstPlanningResponse } from '../http/planning-http';

/** Calls the planning reminder endpoint of one ranch. */
@Injectable()
export class RestPlanningReminderRepository extends PlanningReminderRepository {
  private readonly http = inject(HttpClient);
  private readonly config = inject(RUNTIME_CONFIG);

  override list(ranchId: string, leadDays: number): Promise<readonly PlanningReminder[]> {
    const params = new HttpParams().set('leadDays', leadDays);
    return firstPlanningResponse(this.http.get<readonly PlanningReminder[]>(
      apiEndpoint(this.config.apiBaseUrl, `ranches/${encodeURIComponent(ranchId)}/planning-reminders`),
      { params, timeout: API_REQUEST_TIMEOUT_MS },
    ));
  }
}
