import * as THREE from 'three';
import type { ProceduralMeshData } from '../body/proceduralTorso';
import type { SoftTissueSim } from '../sim/softTissue';

export type TissueVisualMode = 'clay' | 'softness' | 'crease';

const MODE_ID: Record<TissueVisualMode, number> = {
  clay: 0,
  softness: 1,
  crease: 2,
};

/**
 * GPU-accelerated renderer for the procedural soft-tissue mesh.
 * Uploads compact per-vertex tissue metrics (`vec4(compression, bulge, creep, softness)`)
 * and evaluates Contact AO, viscoelastic crease redness, taut-skin roughness modulation,
 * and diagnostic heatmaps directly in the fragment shader (`onBeforeCompile`).
 */
export class SoftTissueView {
  readonly mesh: THREE.Mesh;

  private readonly sim: SoftTissueSim;
  private readonly data: ProceduralMeshData;
  private readonly geometry = new THREE.BufferGeometry();
  private readonly tissueAttr: Float32Array;
  private readonly vertCount: number;
  private readonly modeUniform = { value: 0 };

  constructor(sim: SoftTissueSim, data: ProceduralMeshData) {
    this.sim = sim;
    this.data = data;
    this.vertCount = sim.renderMesh.positions.length / 3;
    this.tissueAttr = new Float32Array(this.vertCount * 4);

    this.geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(sim.renderMesh.positions, 3).setUsage(THREE.DynamicDrawUsage),
    );
    this.geometry.setAttribute(
      'normal',
      new THREE.BufferAttribute(sim.renderMesh.normals, 3).setUsage(THREE.DynamicDrawUsage),
    );
    this.geometry.setAttribute(
      'aTissue',
      new THREE.BufferAttribute(this.tissueAttr, 4).setUsage(THREE.DynamicDrawUsage),
    );
    this.geometry.setIndex(new THREE.BufferAttribute(sim.renderMesh.indices, 1));

    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.52,
      metalness: 0.02,
    });

    const modeUniform = this.modeUniform;
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uTissueMode = modeUniform;

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
attribute vec4 aTissue;
varying vec4 vTissue;`,
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
vTissue = aTissue;`,
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
uniform float uTissueMode;
varying vec4 vTissue;`,
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
float tComp = vTissue.x;
float tBulge = vTissue.y;
float tCreep = vTissue.z;
float tSoft = vTissue.w;

if (uTissueMode > 1.5) {
  // Diagnostic crease (red) vs flanking bulge (cyan)
  float c = clamp((tComp + tCreep * 0.9) / 0.012, 0.0, 1.0);
  float b = clamp(tBulge / 0.008, 0.0, 1.0);
  diffuseColor.rgb = vec3(
    0.72 + 0.28 * c - 0.35 * b,
    0.72 - 0.52 * c + 0.16 * b,
    0.72 - 0.56 * c + 0.26 * b
  );
} else if (uTissueMode > 0.5) {
  // Subcutaneous softness heatmap (blue=bony -> peach=soft)
  diffuseColor.rgb = vec3(
    0.25 + 0.72 * tSoft,
    0.38 + 0.44 * (1.0 - abs(tSoft - 0.5) * 1.4),
    0.65 - 0.42 * tSoft
  );
} else {
  // Clay mannequin skin + GPU Contact AO + warm viscoelastic crease tint
  float cInst = clamp(tComp / 0.011, 0.0, 1.0);
  float cCreep = clamp(tCreep / 0.007, 0.0, 1.0);
  float bAmt = clamp(tBulge / 0.008, 0.0, 1.0);
  float ao = 1.0 - 0.28 * cInst - 0.14 * cCreep;
  float redness = clamp(cInst * 0.55 + cCreep * 0.85, 0.0, 1.0);
  float highlight = 1.0 + 0.05 * bAmt;
  diffuseColor.rgb = clamp(vec3(
    (0.91 * ao + 0.09 * redness) * highlight,
    (0.875 * ao - 0.15 * redness) * highlight,
    (0.843 * ao - 0.17 * redness) * highlight
  ), 0.0, 1.0);
}`,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
if (uTissueMode < 0.5) {
  float cR = clamp((vTissue.x + vTissue.z * 0.5) / 0.012, 0.0, 1.0);
  float bR = clamp(vTissue.y / 0.008, 0.0, 1.0);
  roughnessFactor = clamp(roughnessFactor + 0.14 * cR - 0.10 * bR, 0.25, 0.85);
}`,
        );
    };
    material.customProgramCacheKey = () => 'silkcord-soft-tissue-gpu-v1';

    this.mesh = new THREE.Mesh(this.geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.packAttributes();
  }

  setMode(mode: TissueVisualMode): void {
    this.modeUniform.value = MODE_ID[mode];
  }

  update(): void {
    this.packAttributes();
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.normal.needsUpdate = true;
    this.geometry.attributes.aTissue.needsUpdate = true;
  }

  private packAttributes(): void {
    const attr = this.tissueAttr;
    const comp = this.sim.compression;
    const bulge = this.sim.bulge;
    const creep = this.sim.creep;
    const soft = this.data.softness;
    const n = this.vertCount;
    for (let i = 0; i < n; i++) {
      const i4 = i * 4;
      attr[i4] = comp[i];
      attr[i4 + 1] = bulge[i];
      attr[i4 + 2] = creep[i];
      attr[i4 + 3] = soft[i];
    }
  }

  dispose(): void {
    this.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
  }
}
