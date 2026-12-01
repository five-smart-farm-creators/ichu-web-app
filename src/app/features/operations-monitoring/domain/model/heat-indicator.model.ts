/** A hypothesis for a professional to assess, never a diagnosis; the API decides the status. */
export type HeatIndicatorStatus = 'NotEligible' | 'InsufficientBaseline' | 'NoDeviation' | 'PossibleHeat';

/** The thresholds the API applied, so the screen can state the rule it followed. */
export interface HeatCriterion {
  readonly activitySigma: number;
  readonly temperatureRiseC: number;
  readonly minReadingsPerDay: number;
}

/** Means over the days before the last 24 hours; null when the baseline is not computed. */
export interface HeatBaseline {
  readonly activityMean: number;
  readonly activityStdDev: number;
  readonly temperatureMean: number;
  readonly days: number;
}

/** Means over the last 24 hours; null when the animal has no readings in that window. */
export interface HeatRecent {
  readonly activityMean: number;
  readonly temperatureMean: number;
  readonly readingCount: number;
}

export interface HeatSupportingReading {
  readonly recordedAt: string;
  readonly activityIndex: number;
  readonly bodyTemperature: number;
}

export interface HeatIndicator {
  readonly status: HeatIndicatorStatus;
  readonly estimatedOnsetAt: string | null;
  readonly criterion: HeatCriterion;
  readonly baseline: HeatBaseline | null;
  readonly recent: HeatRecent | null;
  readonly supportingReadings: readonly HeatSupportingReading[];
}
