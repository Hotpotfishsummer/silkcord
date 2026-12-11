import type { Cloth } from './cloth';
import type { Rope } from './rope';

/**
 * Resolves bidirectional contact between XPBD ropes and cloth vertices.
 * Ropes press the cloth inward against the body while the cloth keeps ropes
 * outside the fabric surface, producing realistic cinch folds.
 */
export function coupleRopesAndCloth(
  ropes: readonly Rope[],
  cloth: Cloth,
  iterations = 2,
  damage?: { dt: number; strength: number },
): void {
  const cPos = cloth.pos;
  const cInvM = cloth.invMass;
  const cCount = cloth.vertexCount;
  if (cCount === 0 || ropes.length === 0) return;

  for (let iter = 0; iter < iterations; iter++) {
    for (const rope of ropes) {
      const rPos = rope.positions();
      const rInvM = rope.invMasses();
      const rCount = rope.particleCount;
      const minDist = rope.radius + cloth.thickness;
      const minDistSq = minDist * minDist;

      // Compute rope AABB for fast culling of distant cloth vertices.
      let minX = Infinity, minY = Infinity, minZ = Infinity;
      let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
      for (let r = 0; r < rCount; r++) {
        const x = rPos[r * 3];
        const y = rPos[r * 3 + 1];
        const z = rPos[r * 3 + 2];
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (z < minZ) minZ = z;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
        if (z > maxZ) maxZ = z;
      }
      minX -= minDist; minY -= minDist; minZ -= minDist;
      maxX += minDist; maxY += minDist; maxZ += minDist;

      for (let c = 0; c < cCount; c++) {
        const wc = cInvM[c];
        if (wc === 0) continue;
        const c3 = c * 3;
        const cx = cPos[c3];
        const cy = cPos[c3 + 1];
        const cz = cPos[c3 + 2];
        if (cx < minX || cx > maxX || cy < minY || cy > maxY || cz < minZ || cz > maxZ) continue;

        for (let r = 0; r < rCount; r++) {
          const wr = rInvM[r];
          const wSum = wc + wr;
          if (wSum === 0) continue;

          const r3 = r * 3;
          const dx = rPos[r3] - cx;
          const dy = rPos[r3 + 1] - cy;
          const dz = rPos[r3 + 2] - cz;
          const dSq = dx * dx + dy * dy + dz * dz;
          if (dSq >= minDistSq || dSq < 1e-12) continue;

          const d = Math.sqrt(dSq);
          const corr = (minDist - d) / (d * wSum);
          if (damage && iter === 0) {
            // Rope-driven garment wear: contact depth (pressure proxy)
            // accumulated over time, divided by fabric tear resistance.
            // A cinched rope at ~2mm sustained depth visibly runs 40D
            // stockings in tens of seconds; 20D roughly twice as fast.
            cloth.damage[c] = Math.min(
              2,
              cloth.damage[c] +
                ((minDist - d) * 3 * damage.strength * damage.dt) / cloth.damageResistance,
            );
          }
          cPos[c3] -= dx * corr * wc;
          cPos[c3 + 1] -= dy * corr * wc;
          cPos[c3 + 2] -= dz * corr * wc;
          if (wr > 0) {
            rPos[r3] += dx * corr * wr;
            rPos[r3 + 1] += dy * corr * wr;
            rPos[r3 + 2] += dz * corr * wr;
          }
        }
      }
    }
  }
}
