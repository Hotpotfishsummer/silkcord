// @ts-nocheck -- headless verification tool; runs under tsx, verified by execution.
/**
 * Garment damage-field verification (hybrid tearing, phase 1): a shin
 * helix rope cinched over stockings accumulates rope-driven damage in
 * the contact band; thinner denier damages faster; damage stays
 * localized; with damage tracking off the field stays exactly zero.
 * Run: npm run poe:damage
 */
import { PlaceholderBody } from '../src/body/placeholder';
import { BodyContactCollider } from '../src/sim/capsuleContact';
import { Cloth } from '../src/sim/cloth';
import { coupleRopesAndCloth } from '../src/sim/coupling';
import { Rope } from '../src/sim/rope';

let failures = 0;
function check(name, ok, detail) {
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures++;
}

const REST = { shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0, spine: 0 };

function run(denier, steps, damageOn) {
  const body = new PlaceholderBody();
  body.setPose({ ...REST });
  body.update();
  const cloth = new Cloth(new BodyContactCollider(body.parts), body.parts, {
    preset: 'stockings', denier,
  });
  const rope = new Rope(body.parts, body.parts, {
    part: 'shinL', pattern: 'helix', turns: 3, from: 0.25, to: 0.75, interference: 0.002,
  }, {
    radius: 0.005, segmentLength: 0.01, friction: 0.5, particleMass: 0.002,
    tightness: 0.92, cinchDuration: 0.6, pinEnds: true, bindAnchors: true,
  });
  for (let s = 0; s < steps; s++) {
    cloth.step(1 / 60);
    rope.step(1 / 60);
    coupleRopesAndCloth([rope], cloth, 2, damageOn ? { dt: 1 / 60, strength: 1 } : undefined);
    if (damageOn) {
      cloth.computeStrain();
      cloth.accumulateStrainDamage(1 / 60, 1);
    }
  }
  return cloth.damageStats();
}

const d20 = run(20, 900, true);
console.log(`20D 15s: max=${d20.max.toFixed(3)} damaged=${d20.damagedPct.toFixed(1)}% hole=${d20.holePct.toFixed(1)}%`);
const d120 = run(120, 900, true);
console.log(`120D 15s: max=${d120.max.toFixed(3)} damaged=${d120.damagedPct.toFixed(1)}% hole=${d120.holePct.toFixed(1)}%`);
const dOff = run(20, 180, false);
console.log(`20D damage-off 3s: max=${dOff.max}`);

check('rope contact accumulates damage (20D)', d20.max > 0.05, `max ${d20.max.toFixed(3)}`);
check('thinner denier damages faster', d20.max > d120.max * 1.3,
  `20D ${d20.max.toFixed(3)} vs 120D ${d120.max.toFixed(3)}`);
check('damage stays localized', d20.damagedPct < 30, `damaged ${d20.damagedPct.toFixed(1)}% of verts`);
check('damage off is exactly zero', dOff.max === 0, `max ${dOff.max}`);

console.log(failures === 0 ? 'damage checks passed' : 'damage checks FAILED');
process.exit(failures === 0 ? 0 : 1);
