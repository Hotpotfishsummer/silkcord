/**
 * Historical pressure accumulation — the "risk-zone map".
 *
 * Filament keeps a persistent UV-space canvas of fabric damage; the
 * silkcord analogue keeps, per body part, a cylindrical (axial × angular)
 * grid of contact-pressure history in the part-local frame the whole
 * project already uses:
 *   - peak: the highest pressure ever recorded in the bin (Pa)
 *   - dose: pressure × time accumulated in the bin (Pa·s)
 *
 * The validation report reads the worst zone from here: unlike the
 * instantaneous per-step pressure (a lambda correction rate that reads ~0
 * on a static wrap), the accumulated map answers "where has this binding
 * been pressing, how hard, and for how long" — the quantities a rigger
 * actually worries about (nerve compression is peak × duration).
 */

export interface PressureZone {
  part: string;
  /** Bin centre, axial fraction 0..1 along the part. */
  t: number;
  /** Bin centre, angle in degrees 0..360 in the part-local frame. */
  thetaDeg: number;
  peakPa: number;
  dosePaS: number;
}

const AXIAL_BINS = 16;
const ANGULAR_BINS = 24;
const BIN_COUNT = AXIAL_BINS * ANGULAR_BINS;

/** Grid dimensions of every part's accumulation grid (for renderers). */
export const PRESSURE_MAP_AXIAL_BINS = AXIAL_BINS;
export const PRESSURE_MAP_ANGULAR_BINS = ANGULAR_BINS;

interface PartGrid {
  peak: Float32Array;
  dose: Float32Array;
}

export class PressureMap {
  private readonly grids = new Map<string, PartGrid>();

  /** Splat one contact sample: pressure (Pa) sustained for dtSeconds. */
  record(part: string, t: number, theta: number, pressurePa: number, dtSeconds: number): void {
    if (!(pressurePa > 0) || !(dtSeconds > 0)) return;
    let grid = this.grids.get(part);
    if (!grid) {
      grid = { peak: new Float32Array(BIN_COUNT), dose: new Float32Array(BIN_COUNT) };
      this.grids.set(part, grid);
    }
    const ai = Math.min(AXIAL_BINS - 1, Math.max(0, Math.floor(t * AXIAL_BINS)));
    const frac = ((theta / (Math.PI * 2)) % 1 + 1) % 1;
    const gi = Math.floor(frac * ANGULAR_BINS) % ANGULAR_BINS;
    const idx = ai * ANGULAR_BINS + gi;
    if (pressurePa > grid.peak[idx]) grid.peak[idx] = pressurePa;
    grid.dose[idx] += pressurePa * dtSeconds;
  }

  private zoneAt(part: string, idx: number, grid: PartGrid): PressureZone {
    const ai = Math.floor(idx / ANGULAR_BINS);
    const gi = idx % ANGULAR_BINS;
    return {
      part,
      t: (ai + 0.5) / AXIAL_BINS,
      thetaDeg: ((gi + 0.5) / ANGULAR_BINS) * 360,
      peakPa: grid.peak[idx],
      dosePaS: grid.dose[idx],
    };
  }

  /** The single highest-peak bin across all parts, or null when empty. */
  worst(): PressureZone | null {
    let best: PressureZone | null = null;
    for (const [part, grid] of this.grids) {
      for (let i = 0; i < BIN_COUNT; i++) {
        if (grid.peak[i] > 0 && (best === null || grid.peak[i] > best.peakPa)) {
          best = this.zoneAt(part, i, grid);
        }
      }
    }
    return best;
  }

  /** Top-n bins by peak pressure (dose breaks ties), across all parts. */
  topZones(n = 5): PressureZone[] {
    const zones: PressureZone[] = [];
    for (const [part, grid] of this.grids) {
      for (let i = 0; i < BIN_COUNT; i++) {
        if (grid.peak[i] > 0) zones.push(this.zoneAt(part, i, grid));
      }
    }
    zones.sort((a, b) => b.peakPa - a.peakPa || b.dosePaS - a.dosePaS);
    return zones.slice(0, n);
  }

  /** Highest peak recorded on one part (Pa), 0 when nothing recorded. */
  partPeak(part: string): number {
    const grid = this.grids.get(part);
    if (!grid) return 0;
    let max = 0;
    for (let i = 0; i < BIN_COUNT; i++) if (grid.peak[i] > max) max = grid.peak[i];
    return max;
  }

  reset(): void {
    this.grids.clear();
  }

  /** Raw accumulation grid for one part (row-major axial × angular), or null. */
  gridFor(part: string): { peak: Float32Array; dose: Float32Array } | null {
    return this.grids.get(part) ?? null;
  }

  /** Largest dose (Pa·s) in any bin, for normalizing dose rendering. */
  maxDose(): number {
    let max = 0;
    for (const grid of this.grids.values()) {
      for (let i = 0; i < BIN_COUNT; i++) if (grid.dose[i] > max) max = grid.dose[i];
    }
    return max;
  }
}
