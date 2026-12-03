import type { HeatIndicator } from '../model/heat-indicator.model';

/** Reads the possible-heat indicator of one animal of a ranch. */
export abstract class HeatIndicatorRepository {
  abstract get(ranchId: string, cattleId: string): Promise<HeatIndicator>;
}
