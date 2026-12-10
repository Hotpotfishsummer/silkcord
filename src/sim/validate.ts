import { pressureBand, type PressureBandId } from './pressure';

/**
 * One-click validation report: turns the simulator's measured state
 * (contact pressure, knot state, penetration, tie residuals,
 * self-collision) into graded findings. Severities are engineering
 * indicators for comparing bindings and spotting infeasible or
 * over-tight configurations — the pressure bands are extrapolated from
 * garment-pressure literature (see pressure.ts) and are NOT a medical
 * safety verdict.
 */

export type Severity = 'ok' | 'note' | 'warn';

export interface KnotReportLike {
  kind: string;
  state: 'locked' | 'friction-held' | 'slipping';
  maxSlipMm: number;
  latchedLocking: number;
  lockingPairs: number;
}

export interface ValidationInput {
  ropes: {
    /**
     * Robust peak contact pressure (Pa): the caller averages the mean
     * of the three highest particle pressures over a sampling window —
     * a single step's single-particle maximum is dominated by lambda
     * spikes and by whether that step happened to load the contact.
     */
    peakPressurePa: number;
    maxDepthMm: number;
    knot: KnotReportLike | null;
  }[];
  ties: { id: string; violationMm: number }[];
  /** Worst self-collision hit, if any (depth in mm). */
  selfCollision: { a: string; b: string; depthMm: number } | null;
  /** Worst historical pressure zone from the PressureMap, when available. */
  pressureZone?: { part: string; peakPa: number; dosePaS: number } | null;
}

export type FindingCode =
  | 'no-ropes'
  | 'pressure'
  | 'pressure-zone'
  | 'knot-none'
  | 'knot-locked'
  | 'knot-friction'
  | 'knot-slipping'
  | 'penetration'
  | 'tie'
  | 'self-collision';

export interface Finding {
  code: FindingCode;
  severity: Severity;
  /** Code-specific measured values, for formatting. */
  values: Record<string, number | string>;
}

const SEVERITY_RANK: Record<Severity, number> = { ok: 0, note: 1, warn: 2 };

export function buildValidationReport(input: ValidationInput): { findings: Finding[]; overall: Severity } {
  const findings: Finding[] = [];
  const push = (code: FindingCode, severity: Severity, values: Record<string, number | string> = {}) =>
    findings.push({ code, severity, values });

  if (input.ropes.length === 0) {
    push('no-ropes', 'note');
    return { findings, overall: 'note' };
  }

  for (const rope of input.ropes) {
    const band: PressureBandId = pressureBand(rope.peakPressurePa);
    const severity: Severity = band === 'light' || band === 'comfort' ? 'ok' : band === 'above-comfort' ? 'note' : 'warn';
    push('pressure', severity, { peakKpa: Math.round(rope.peakPressurePa / 100) / 10, band });

    if (!rope.knot) {
      push('knot-none', 'note');
    } else if (rope.knot.state === 'locked') {
      push('knot-locked', 'ok', {
        kind: rope.knot.kind,
        latched: rope.knot.latchedLocking,
        locking: rope.knot.lockingPairs,
      });
    } else if (rope.knot.state === 'friction-held') {
      push('knot-friction', 'note', { kind: rope.knot.kind, maxSlipMm: rope.knot.maxSlipMm });
    } else {
      push('knot-slipping', 'warn', { kind: rope.knot.kind, maxSlipMm: rope.knot.maxSlipMm });
    }

    const penSeverity: Severity = rope.maxDepthMm <= 4.5 ? 'ok' : rope.maxDepthMm <= 8 ? 'note' : 'warn';
    push('penetration', penSeverity, { maxMm: Math.round(rope.maxDepthMm * 10) / 10 });
  }

  // Historical pressure zone: where pressure has accumulated over the
  // session (peak + dose) per the PressureMap. Complements the
  // instantaneous pressure above, which reads ~0 on a static wrap.
  if (input.pressureZone && input.pressureZone.peakPa > 0) {
    const band: PressureBandId = pressureBand(input.pressureZone.peakPa);
    const severity: Severity = band === 'light' || band === 'comfort' ? 'ok' : band === 'above-comfort' ? 'note' : 'warn';
    push('pressure-zone', severity, {
      part: input.pressureZone.part,
      peakKpa: Math.round(input.pressureZone.peakPa / 100) / 10,
      doseKpaS: Math.round(input.pressureZone.dosePaS / 100) / 10,
    });
  }

  if (input.ties.length > 0) {
    const worst = input.ties.reduce((a, b) => (b.violationMm > a.violationMm ? b : a));
    const severity: Severity = worst.violationMm <= 2 ? 'ok' : worst.violationMm <= 10 ? 'note' : 'warn';
    push('tie', severity, { id: worst.id, worstMm: Math.round(worst.violationMm * 10) / 10, count: input.ties.length });
  }

  if (input.selfCollision) {
    const severity: Severity = input.selfCollision.depthMm <= 4 ? 'ok' : 'warn';
    push('self-collision', severity, {
      a: input.selfCollision.a,
      b: input.selfCollision.b,
      depthMm: Math.round(input.selfCollision.depthMm * 10) / 10,
    });
  }

  const overall = findings.reduce<Severity>(
    (acc, f) => (SEVERITY_RANK[f.severity] > SEVERITY_RANK[acc] ? f.severity : acc),
    'ok',
  );
  return { findings, overall };
}
