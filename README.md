# silkcord

Real-time 3D rope & cloth XPBD physics simulation on a skinned VRM human mesh using Three.js, `three-mesh-bvh`, and TypeScript.

## Features

- **Skinned Mesh Collision**: CPU linear-blend skinning with `three-mesh-bvh` incremental `refit()`, smooth barycentric normals, and moving-surface Coulomb friction (`src/sim/meshCollider.ts`).
- **XPBD Rope Solver**: Substepped XPBD solver with stretch/bend compliance, segment midpoint anti-penetration, rope-on-rope friction, progressive cinching, and per-edge tension inspection (`src/sim/rope.ts`).
- **Wrap Patterns**: Single-limb `helix`, `crisscross`, `figure8_wrists`, `figure8_thighs`, `torso_harness`, and `arms_torso` (`src/sim/wrap.ts`).
- **Soft-Tissue Indentation**: Per-region softness mask derived from VRM bone weights with volume-preserving bulge and local normal recomputation (`src/render/bodyView.ts`).
- **XPBD Cloth & Coupling**: Cloth simulation (`corset_band`, `skirt_wrap`) with bidirectional rope-cloth contact (`src/sim/cloth.ts`, `src/sim/coupling.ts`).

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Type-check (`tsc --noEmit`) and build production bundle
- `npm run typecheck` — Run TypeScript type checking
- `npm run poe:capstan` — Run capstan friction verification script (Rapier placeholder rope)
- `npm run poe:capstan-xpbd` — Run capstan friction verification for the main XPBD rope (`src/sim/rope.ts`)
- `npm run poe:pressure` — Cross-check lambda-based contact pressure against the Laplace law `P = T / (R * w)`
- `npm run poe:self-collision` — Verify capsule self-collision detection (segment-segment closest distance, three-state pair table)
- `npm run poe:pose-solve` — Verify the joint-space projection solver (rope ties as unilateral max-distance constraints + self-collision projection)
- `npm run poe:futomomo` — Verify the futomomo bundle wrap (folded shin+thigh) and its knee-lock tie
- `npm run poe:hogtie` — Verify the hogtie closed-chain tie set (wrist/ankle columns + connectors block knee extension)
- `npm run poe:shinju` — Verify the shinju chest harness structure (two bands + front stem) and settle
- `npm run poe:patterns2` — Verify hishi / mermaid generators and takatekote / ebi tie blocking
- `npm run poe:rom` — Verify remaining range-of-motion measurement (per-joint sweep against ties and self-collision)
- `npm run poe:perf` — Run performance benchmark script

## Attribution

See [public/models/ATTRIBUTION.md](public/models/ATTRIBUTION.md) for base mesh (`fem_vroid.vrm`) attribution.
