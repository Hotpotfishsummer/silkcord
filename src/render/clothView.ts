import * as THREE from 'three';
import type { Cloth } from '../sim/cloth';

/** Renders a simulated `Cloth` mesh in place, sharing its position and normal buffers. */
export class ClothView {
  readonly mesh: THREE.Mesh;
  private readonly cloth: Cloth;
  private readonly geometry = new THREE.BufferGeometry();

  constructor(cloth: Cloth, material: THREE.Material) {
    this.cloth = cloth;
    this.geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(cloth.pos, 3).setUsage(THREE.DynamicDrawUsage),
    );
    this.geometry.setAttribute(
      'normal',
      new THREE.BufferAttribute(cloth.norm, 3).setUsage(THREE.DynamicDrawUsage),
    );
    this.geometry.setAttribute('uv', new THREE.BufferAttribute(cloth.uvs, 2));
    this.geometry.setAttribute(
      'aStrain',
      new THREE.BufferAttribute(cloth.strain, 1).setUsage(THREE.DynamicDrawUsage),
    );
    this.geometry.setAttribute(
      'aDamage',
      new THREE.BufferAttribute(cloth.damage, 1).setUsage(THREE.DynamicDrawUsage),
    );
    this.geometry.setIndex(new THREE.BufferAttribute(cloth.indices, 1));

    this.mesh = new THREE.Mesh(this.geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
  }

  update(): void {
    this.cloth.recomputeNormals();
    this.cloth.computeStrain();
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.normal.needsUpdate = true;
    this.geometry.attributes.aStrain.needsUpdate = true;
    this.geometry.attributes.aDamage.needsUpdate = true;
  }

  dispose(): void {
    this.geometry.dispose();
  }
}
