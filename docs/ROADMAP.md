# 3D Tie & Cloth Simulation Roadmap

## Architecture Baseline
- **Human Base Mesh**: `fem_vroid.vrm` (`Body_00_SKIN`, 7,338 vertices / 10,934 tris, VRM humanoid rig).
- **Collision**: `SkinnedMeshCollider` (`src/sim/meshCollider.ts`) — CPU linear-blend skinning + `MeshBVH` incremental `refit()`, barycentric smooth vertex normals, and per-frame surface displacement for dynamic Coulomb friction.
- **Physics**: Pure-TS XPBD solver (`src/sim/rope.ts`) with substepping, stretch/bend compliance, Coulomb friction, and `BodyView` vertex-level indentation (`src/render/bodyView.ts`).

---

## Stage 1: Rope Path & Binding System (Done)
Goal: Upgrade from single-limb parallel helices to multi-limb, self-locking bindings with segment-level anti-penetration and tension inspection.

1. **Multi-Pattern & Cross-Limb Wrap Generation (`src/sim/wrap.ts`)**
   - `helix`: single-limb spiral wrap.
   - `crisscross`: bidirectional overlapping helix (forward + reverse pass) to counter axial slipping on tapered limbs.
   - `figure8_wrists` / `figure8_thighs`: compact tangent-arc figure-8 binding across paired limbs (`forearmL` + `forearmR`, `thighL` + `thighR`), with per-endpoint `BodyPart` attachment.
   - `torso_harness` / `arms_torso`: elliptical torso cross-wrapping and multi-part torso+arms harness.
2. **Segment Midpoint Contact, Rope Friction & Cinching (`src/sim/rope.ts`)**
   - Project segment midpoints `0.5 * (p_i + p_{i+1})` against `BodyCollider` to eliminate chord penetration across curved torsos and joints.
   - Tangential Coulomb friction during non-adjacent rope self-collision, sustained normal support under soft-skin compliance, and 0.6s progressive cinching.
   - Expose per-edge normalized tension (`edgeTensions()`) for debugging and pressure analysis.
3. **Multi-Rope UI, Tension Heatmap & Pose Presets (`src/render/ropeTube.ts`, `src/ui/panel.ts`)**
   - Optional vertex-color tension visualization on `RopeTube`.
   - Multi-rope management (`add rope`, `rebuild rope`, `clear all ropes`), pattern selector, and paired-limb pose presets.

---

## Stage 2: Anatomical Soft-Tissue Zoning & Indentation Polish (Done)
Goal: Differentiate soft vs. bony regions and improve crease visual fidelity.

1. **Per-Region Softness Mask (`src/body/skinnedBody.ts`, `src/sim/meshCollider.ts`)**
   - Derive per-vertex compliance & max indentation limits from VRM bone weights (e.g., softer abdomen/thighs/chest vs. stiffer wrists/shins/hands/feet) and return them via barycentric interpolation in `ContactHit`.
2. **Volume-Preserving Bulge & Normal Recomputation (`src/render/bodyView.ts`)**
   - Combine indentations across all active ropes, add flanking tissue bulge (~22% of depth), and recompute smooth vertex normals for affected triangles.

---

## Stage 3: Unified XPBD Cloth & Rope-Cloth Coupling (Done)
Goal: Simulate garments/straps in the same XPBD + `SkinnedMeshCollider` pipeline and couple them with ropes.

1. **XPBD Cloth Solver (`src/sim/cloth.ts`, `src/render/clothView.ts`)**
   - Triangle mesh stretch, shear, and bending constraints sharing `SkinnedMeshCollider` contact (with BVH plane caching) & moving-surface friction (`corset_band`, `skirt_wrap`).
2. **Bidirectional Rope–Cloth Contact (`src/sim/coupling.ts`)**
   - Particle projection between ropes and cloth so cinched ropes compress cloth against the body and form realistic folds.

---

## Stage 4: Interaction Tooling & Performance Regression
1. **Multi-Rope & Scene Management**: simultaneous ropes/cloth pieces, camera & pose presets.
2. **Headless Benchmarks**: automated regression tests for CPU skinning + BVH `refit()` + XPBD substeps within a real-time 60 fps budget.
