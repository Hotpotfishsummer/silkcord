/**
 * Contact-pressure interpretation bands.
 *
 * There is no rope-specific pressure-threshold study in the literature (see
 * the 2026-12-08 research report). These bands are extrapolated from garment
 * pressure research (comfort 1.96-3.92 kPa, discomfort 5.88-9.8 kPa, per a
 * Polymers 2018 review) and the commonly cited capillary closing pressure of
 * ~32 mmHg (4.27 kPa). They are informational bands for comparing bindings,
 * NOT a safety verdict: real risk depends on duration, anatomy (nerve
 * proximity), and the individual.
 */

export const PA_PER_MMHG = 133.322;

export function paToMmHg(pa: number): number {
  return pa / PA_PER_MMHG;
}

export function mmHgToPa(mmHg: number): number {
  return mmHg * PA_PER_MMHG;
}

export type PressureBandId = 'light' | 'comfort' | 'above-comfort' | 'discomfort' | 'high';

export interface PressureBand {
  id: PressureBandId;
  /** Upper edge of the band in Pa (Infinity for the top band). */
  maxPa: number;
}

export const PRESSURE_BANDS: readonly PressureBand[] = [
  { id: 'light', maxPa: 1960 },
  { id: 'comfort', maxPa: 3920 },
  { id: 'above-comfort', maxPa: 5880 },
  { id: 'discomfort', maxPa: 9800 },
  { id: 'high', maxPa: Number.POSITIVE_INFINITY },
];

export function pressureBand(pa: number): PressureBandId {
  for (const band of PRESSURE_BANDS) {
    if (pa <= band.maxPa) return band.id;
  }
  return 'high';
}

/** Laplace law for a rope pressed on a cylinder: P = T / (R * w). Cross-check route for the lambda-based pressure. */
export function laplacePressure(tensionN: number, radiusM: number, widthM: number): number {
  return tensionN / (radiusM * widthM);
}
