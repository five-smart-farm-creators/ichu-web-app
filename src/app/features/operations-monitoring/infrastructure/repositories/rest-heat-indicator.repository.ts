import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RUNTIME_CONFIG } from '../../../../core/config/runtime-config';
import { API_REQUEST_TIMEOUT_MS, apiEndpoint } from '../../../../shared/infrastructure/http/api-endpoint';
import type { HeatIndicator } from '../../domain/model/heat-indicator.model';
import { HeatIndicatorRepository } from '../../domain/repositories/heat-indicator.repository';
import { firstMonitoringResponse } from '../http/monitoring-http';

/** Calls the heat indicator endpoint, which the API derives from the telemetry of the animal. */
@Injectable()
export class RestHeatIndicatorRepository extends HeatIndicatorRepository {
  private readonly http = inject(HttpClient);
  private readonly config = inject(RUNTIME_CONFIG);

  override get(ranchId: string, cattleId: string): Promise<HeatIndicator> {
    const path = `ranches/${encodeURIComponent(ranchId)}/cattle/${encodeURIComponent(cattleId)}/heat-indicator`;
    return firstMonitoringResponse(this.http.get<HeatIndicator>(apiEndpoint(this.config.apiBaseUrl, path), {
      timeout: API_REQUEST_TIMEOUT_MS,
    }));
  }
}
