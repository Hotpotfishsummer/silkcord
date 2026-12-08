export interface ContactHit {
  /** Signed distance from the rope centre to the skin surface minus ropeRadius (negative = penetrating). */
  distance: number;
  /** Outward unit normal in world space. */
  nx: number;
  ny: number;
  nz: number;
  /** World-space displacement of the contacted surface point since the previous step. */
  vx: number;
  vy: number;
  vz: number;
  /** Anatomical softness multiplier (e.g. 0.25 = bony wrist, 1.4 = soft thigh/abdomen). */
  softness?: number;
  /** Anatomical max indentation depth in metres at the contact point. */
  maxIndent?: number;
}

export interface BodyCollider {
  beginStep(): void;
  endStep(): void;
  query(x: number, y: number, z: number, ropeRadius: number, maxDist: number, out: ContactHit): boolean;
}
