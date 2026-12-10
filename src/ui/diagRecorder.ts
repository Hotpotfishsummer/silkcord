/**
 * Diagnostic log recorder: the user flips a panel toggle, reproduces an
 * issue (low fps, cloth artifact, GPU fallback...), flips it off, and
 * the browser downloads a JSON file they can hand back for analysis.
 *
 * It records what headless testing cannot see: the real GPU/adapter,
 * per-phase frame costs on the user's machine, GPU readback delivery
 * lag, long tasks, JS heap, pose/settings context, errors, and user
 * "mark" moments dropped when they spot an artifact.
 */

export interface DiagEvent {
  /** Seconds since recording start. */
  t: number;
  kind: string;
  data?: Record<string, unknown>;
}

export interface DiagSample {
  t: number;
  [key: string]: unknown;
}

const MAX_SAMPLES = 7200; // 1 hour at 2 samples/s
const MAX_EVENTS = 2000;

export class DiagRecorder {
  recording = false;
  private startedAtMs = 0;
  private meta: Record<string, unknown> = {};
  private samples: DiagSample[] = [];
  private events: DiagEvent[] = [];
  private truncated = false;

  start(meta: Record<string, unknown>): void {
    this.recording = true;
    this.startedAtMs = performance.now();
    this.meta = { ...meta, startedAt: new Date().toISOString() };
    this.samples = [];
    this.events = [];
    this.truncated = false;
    this.event('record-start');
  }

  private now(): number {
    return Math.round((performance.now() - this.startedAtMs) / 10) / 100;
  }

  sample(data: Record<string, unknown>): void {
    if (!this.recording) return;
    if (this.samples.length >= MAX_SAMPLES) {
      this.truncated = true;
      return;
    }
    this.samples.push({ t: this.now(), ...data });
  }

  event(kind: string, data?: Record<string, unknown>): void {
    if (!this.recording) return;
    if (this.events.length >= MAX_EVENTS) {
      this.truncated = true;
      return;
    }
    this.events.push({ t: this.now(), kind, ...(data ? { data } : {}) });
  }

  /** User-dropped marker: "the artifact is visible NOW". */
  mark(): void {
    this.event('mark');
  }

  /** Stop recording and trigger a JSON file download. Returns filename. */
  stopAndDownload(): string {
    this.event('record-stop');
    this.recording = false;
    const fpsValues = this.samples
      .map((s) => s.fps)
      .filter((v): v is number => typeof v === 'number')
      .sort((a, b) => a - b);
    const summary: Record<string, unknown> = {
      durationSec: this.now(),
      sampleCount: this.samples.length,
      eventCount: this.events.length,
      truncated: this.truncated,
    };
    if (fpsValues.length > 0) {
      summary.fpsMin = fpsValues[0];
      summary.fpsP5 = fpsValues[Math.floor(fpsValues.length * 0.05)];
      summary.fpsMedian = fpsValues[Math.floor(fpsValues.length / 2)];
    }
    const payload = {
      format: 'silkcord-diag/1',
      meta: this.meta,
      summary,
      events: this.events,
      samples: this.samples,
    };
    const stamp = new Date()
      .toISOString()
      .replace(/[-:]/g, '')
      .replace('T', '-')
      .slice(0, 15);
    const filename = `silkcord-diag-${stamp}.json`;
    const blob = new Blob([JSON.stringify(payload, null, 1)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    return filename;
  }
}
