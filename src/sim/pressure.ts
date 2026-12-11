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

/**
 * Garment pressure attenuation: a rope pressing on fabric spreads its
 * load through the garment thickness before reaching skin. First-order
 * load-spread model — the contact patch widens by t*tan(spread) on each
 * side (spread ~45 deg through soft fabric), so skin pressure scales by
 * w / (w + 2*t*tan(spread)) with w the rope contact width (~diameter).
 * Engineering estimate for comparing configurations, not a measurement:
 * real attenuation also depends on fabric stiffness, weave, and how
 * much the garment itself is tensioned. Returns a factor in (0, 1].
 */
export function garmentAttenuation(
  ropeDiameterM: number,
  garmentThicknessM: number,
  spreadDeg = 45,
): number {
  if (garmentThicknessM <= 0 || ropeDiameterM <= 0) return 1;
  const widen = 2 * garmentThicknessM * Math.tan((spreadDeg * Math.PI) / 180);
  return ropeDiameterM / (ropeDiameterM + widen);
}

/** Laplace law for a rope pressed on a cylinder: P = T / (R * w). Cross-check route for the lambda-based pressure. */
export function laplacePressure(tensionN: number, radiusM: number, widthM: number): number {
  return tensionN / (radiusM * widthM);
}
