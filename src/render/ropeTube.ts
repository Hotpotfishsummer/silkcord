import * as THREE from 'three';

const RING_SEGMENTS = 8;

/**
 * A tube around a polyline of particles, rebuilt in place every frame. The ring frames
 * are carried along the rope by parallel transport, so the tube never twists or flips
 * when the rope bends.
 */
export class RopeTube {
  readonly mesh: THREE.Mesh;

  private readonly particleCount: number;
  private readonly radius: number;
  private readonly geometry = new THREE.BufferGeometry();
  private readonly positions: Float32Array;
  private readonly normals: Float32Array;
  private readonly colors: Float32Array;
  private readonly tangent = new THREE.Vector3();
  private readonly normal = new THREE.Vector3();
  private readonly binormal = new THREE.Vector3();
  private readonly previousTangent = new THREE.Vector3();
  private readonly rotation = new THREE.Quaternion();

  constructor(particleCount: number, radius: number, material: THREE.Material) {
    this.particleCount = particleCount;
    this.radius = radius;

    const ringVerts = RING_SEGMENTS + 1;
    this.positions = new Float32Array(particleCount * ringVerts * 3);
    this.normals = new Float32Array(particleCount * ringVerts * 3);
    this.colors = new Float32Array(particleCount * ringVerts * 3).fill(1);
    const uvs = new Float32Array(particleCount * ringVerts * 2);
    const indices: number[] = [];

    for (let i = 0; i < particleCount; i++) {
      for (let j = 0; j < ringVerts; j++) {
        uvs[(i * ringVerts + j) * 2] = j / RING_SEGMENTS;
        uvs[(i * ringVerts + j) * 2 + 1] = i;
      }
    }

    for (let i = 0; i + 1 < particleCount; i++) {
      for (let j = 0; j < RING_SEGMENTS; j++) {
        const a = i * ringVerts + j;
        const b = a + 1;
        const c = a + ringVerts;
        const d = c + 1;
        indices.push(a, b, c, b, d, c);
      }
    }

    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('normal', new THREE.BufferAttribute(this.normals, 3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('color', new THREE.BufferAttribute(this.colors, 3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    this.geometry.setIndex(indices);

    this.mesh = new THREE.Mesh(this.geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
  }

  /**
   * @param values Optional per-edge heat values (strain for tension mode, Pa
   * for pressure mode). `valueScale` is the value that maps to the top of the
   * blue -> green -> red ramp (default 0.08 = 8% strain).
   */
  update(points: Float32Array, values?: Float32Array | null, valueScale = 0.08): void {
    const ringVerts = RING_SEGMENTS + 1;
    const n = this.particleCount;

    for (let i = 0; i < n; i++) {
      const prevIdx = Math.max(i - 1, 0) * 3;
      const nextIdx = Math.min(i + 1, n - 1) * 3;
      this.tangent.set(
        points[nextIdx] - points[prevIdx],
        points[nextIdx + 1] - points[prevIdx + 1],
        points[nextIdx + 2] - points[prevIdx + 2],
      );
      if (this.tangent.lengthSq() < 1e-10) {
        const altA = i > 0 ? (i - 1) * 3 : i * 3;
        const altB = i + 1 < n ? (i + 1) * 3 : i * 3;
        this.tangent.set(points[altB] - points[altA], points[altB + 1] - points[altA + 1], points[altB + 2] - points[altA + 2]);
      }
      if (this.tangent.lengthSq() < 1e-10) {
        this.tangent.copy(i > 0 ? this.previousTangent : this.tangent.set(0, 1, 0));
      } else {
        this.tangent.normalize();
      }

      if (i === 0) {
        this.normal.set(1, 0, 0);
        if (Math.abs(this.tangent.x) > 0.9) this.normal.set(0, 1, 0);
        this.normal.addScaledVector(this.tangent, -this.normal.dot(this.tangent)).normalize();
      } else {
        this.rotation.setFromUnitVectors(this.previousTangent, this.tangent);
        this.normal.applyQuaternion(this.rotation);
        this.normal.addScaledVector(this.tangent, -this.normal.dot(this.tangent));
        if (this.normal.lengthSq() < 1e-10) {
          this.normal.set(1, 0, 0);
          if (Math.abs(this.tangent.x) > 0.9) this.normal.set(0, 1, 0);
          this.normal.addScaledVector(this.tangent, -this.normal.dot(this.tangent));
        }
        this.normal.normalize();
      }
      this.previousTangent.copy(this.tangent);
      this.binormal.crossVectors(this.tangent, this.normal);

      const px = points[i * 3];
      const py = points[i * 3 + 1];
      const pz = points[i * 3 + 2];

      let cr = 1, cg = 1, cb = 1;
      if (values) {
        const tLeft = i > 0 ? values[i - 1] : values[0] ?? 0;
        const tRight = i < values.length ? values[i] : values[values.length - 1] ?? 0;
        // Map 0..valueScale to blue -> green -> red.
        const norm = Math.min(1, Math.max(0, 0.5 * (tLeft + tRight) / valueScale));
        if (norm < 0.5) {
          const u = norm * 2;
          cr = 0.2 * (1 - u) + 0.3 * u;
          cg = 0.5 * (1 - u) + 0.95 * u;
          cb = 1.0 * (1 - u) + 0.25 * u;
        } else {
          const u = (norm - 0.5) * 2;
          cr = 0.3 * (1 - u) + 1.0 * u;
          cg = 0.95 * (1 - u) + 0.2 * u;
          cb = 0.25 * (1 - u) + 0.1 * u;
        }
      }

      for (let j = 0; j < ringVerts; j++) {
        const angle = (j / RING_SEGMENTS) * Math.PI * 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const nx = cos * this.normal.x + sin * this.binormal.x;
        const ny = cos * this.normal.y + sin * this.binormal.y;
        const nz = cos * this.normal.z + sin * this.binormal.z;

        const o = (i * ringVerts + j) * 3;
        this.normals[o] = nx;
        this.normals[o + 1] = ny;
        this.normals[o + 2] = nz;
        this.positions[o] = px + nx * this.radius;
        this.positions[o + 1] = py + ny * this.radius;
        this.positions[o + 2] = pz + nz * this.radius;
        this.colors[o] = cr;
        this.colors[o + 1] = cg;
        this.colors[o + 2] = cb;
      }
    }

    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.normal.needsUpdate = true;
    this.geometry.attributes.color.needsUpdate = true;
  }

  dispose(): void {
    this.geometry.dispose();
  }
}
