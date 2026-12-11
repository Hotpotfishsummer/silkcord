import type { ProceduralMeshData } from '../body/proceduralTorso';
import type { GpuAdapterLike, GpuBufferLike, GpuDeviceLike, GpuNavigator } from '../render/gpuContext';
import type { SoftTissueConfig, TissueRopeSource } from './softTissue';

const USAGE_MAP_READ = 0x0001;
const USAGE_COPY_SRC = 0x0004;
const USAGE_COPY_DST = 0x0008;
const USAGE_UNIFORM = 0x0040;
const USAGE_STORAGE = 0x0080;
const MAP_READ = 0x0001;

const MAX_GPU_ROPE_CONTACTS = 1024;

// Strictly 7 storage buffers (<= WebGPU baseline maxStorageBuffersPerShaderStage = 8):
//   0: uniform params
//   1: read-only storage restData   (2 * vertCount vec4s: [2*i]=pos+thickness, [2*i+1]=norm+softness)
//   2: read_write storage pos       (xyz, w=creep)
//   3: read_write storage vel       (xyz, w=activeComp)
//   4: read_write storage posScratch(xyz, w=creep)
//   5: read_write storage outMetrics(comp, bulge, creep, softness)
//   6: read-only storage ropeContacts (xyz, w=depth)
//   7: read-only storage nbrData    ([0..vertCount]=offsets, [vertCount+1..]=neighbor indices)
const WGSL_SOFT_TISSUE_PIPELINE = /* wgsl */ `
struct Params {
  vertCount: u32,
  substeps: u32,
  toolMode: u32,        // 0 = none, 1 = drag, 2 = poke
  hasImpulse: u32,
  ropeContactCount: u32,
  nbrBaseOffset: u32,   // = vertCount + 1
  pad1: u32,
  pad2: u32,
  dt: f32,
  stiffness: f32,
  damping: f32,
  gravityScale: f32,
  bulgeStrength: f32,
  creepRate: f32,
  creepRecoverySec: f32,
  toolRadius: f32,
  toolAnchor: vec4<f32>,  // xyz = anchor, w = strength/pressure
  toolTarget: vec4<f32>,  // xyz = target (drag) or normal (poke), w = ropeCoreRadius
  impulse: vec4<f32>,     // xyz = impulse velocity, w = unused
  ropeMin: vec4<f32>,     // xyz = rope contact AABB min
  ropeMax: vec4<f32>,     // xyz = rope contact AABB max
};

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> restData: array<vec4<f32>>;
@group(0) @binding(2) var<storage, read_write> pos: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> vel: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> posScratch: array<vec4<f32>>;
@group(0) @binding(5) var<storage, read_write> outMetrics: array<vec4<f32>>;
@group(0) @binding(6) var<storage, read> ropeContacts: array<vec4<f32>>;
@group(0) @binding(7) var<storage, read> nbrData: array<u32>;

@compute @workgroup_size(64)
fn pass_integrate(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  if (i >= params.vertCount) { return; }

  let rp = restData[i * 2u];
  let rn = restData[i * 2u + 1u];
  let thickness = rp.w;
  let softness = rn.w;

  if (softness <= 0.01) {
    posScratch[i] = vec4<f32>(rp.xyz, 0.0);
    vel[i] = vec4<f32>(0.0, 0.0, 0.0, 0.0);
    outMetrics[i] = vec4<f32>(0.0, 0.0, 0.0, softness);
    return;
  }

  var p = pos[i].xyz;
  var creep = pos[i].w;
  var v = vel[i].xyz;

  if (params.hasImpulse != 0u) {
    let wImp = softness * min(1.5, thickness / 0.018);
    v += params.impulse.xyz * wImp;
  }

  var extF = vec3<f32>(0.0, 0.0, 0.0);

  if (params.toolMode == 1u) {
    let dVec = p - params.toolAnchor.xyz;
    let dist = length(dVec);
    if (dist < params.toolRadius) {
      let q = dist / params.toolRadius;
      let oq = 1.0 - q;
      let w = oq * oq * oq * (1.0 + 3.0 * q);
      let gain = params.toolAnchor.w * w * (0.25 + 0.75 * softness);
      extF += (params.toolTarget.xyz - params.toolAnchor.xyz) * gain;
    }
  } else if (params.toolMode == 2u) {
    let dVec = p - params.toolAnchor.xyz;
    let dist = length(dVec);
    if (dist < params.toolRadius) {
      let q = dist / params.toolRadius;
      let oq = 1.0 - q;
      let w = oq * oq;
      let mag = params.toolAnchor.w * w * (0.3 + 0.7 * softness);
      extF -= params.toolTarget.xyz * mag;
    }
  }

  if (params.ropeContactCount > 0u) {
    let inBox = all(rp.xyz >= params.ropeMin.xyz) && all(rp.xyz <= params.ropeMax.xyz);
    if (inBox) {
      let coreR = params.toolTarget.w;
      let coreRSq = coreR * coreR;
      var maxIndent = 0.0;
      for (var c: u32 = 0u; c < params.ropeContactCount; c = c + 1u) {
        let rc = ropeContacts[c];
        let d = rp.xyz - rc.xyz;
        let dSq = dot(d, d);
        if (dSq < coreRSq) {
          let w = 1.0 - dSq / coreRSq;
          let ind = rc.w * w * w;
          if (ind > maxIndent) {
            maxIndent = ind;
          }
        }
      }
      if (maxIndent > 1e-5) {
        extF -= rn.xyz * (maxIndent * 2400.0 * (0.35 + 0.65 * softness));
      }
    }
  }

  let sub = max(1u, params.substeps);
  let h = params.dt / f32(sub);
  let h2 = h * h;
  let dampFactor = exp(-params.damping * 9.5 * h);
  let gravY = -9.81 * 0.14 * params.gravityScale;
  let gScale = softness * softness * min(1.5, thickness / 0.02);
  let stiffMult = max(0.1, params.stiffness);
  let mob = softness * (0.45 + 0.55 * min(1.4, thickness / 0.02));
  let alphaNorm = (0.0016 * mob * mob) / stiffMult;
  let alphaTang = (0.0010 * mob * mob) / stiffMult;
  let wNorm = 1.0 / (1.0 + alphaNorm / h2);
  let wTang = 1.0 / (1.0 + alphaTang / h2);
  let maxIn = thickness * 0.85;
  let maxDisp = max(0.012, thickness * 2.2);

  for (var s: u32 = 0u; s < sub; s = s + 1u) {
    let prevP = p;
    v = (v + vec3<f32>(extF.x, gravY * gScale + extF.y, extF.z) * h) * dampFactor;
    p = p + v * h;

    // NB: 'target' is a reserved keyword in WGSL — naming this anchorPt.
    // (This exact identifier made the module fail to compile on the
    // user's Intel adapter while looking perfectly valid in review.)
    let anchorPt = rp.xyz - rn.xyz * creep;
    let delta = p - anchorPt;
    let dn = dot(delta, rn.xyz);
    let tang = delta - rn.xyz * dn;
    p = p - rn.xyz * (dn * wNorm) - tang * wTang;

    let dnRest = dot(p - rp.xyz, rn.xyz);
    if (dnRest < -maxIn) {
      p = p + rn.xyz * (-maxIn - dnRest);
    }

    let off = p - rp.xyz;
    let offLen = length(off);
    if (offLen > maxDisp) {
      p = rp.xyz + off * (maxDisp / offLen);
    }

    v = (p - prevP) / h;
  }

  let finalDn = dot(p - rp.xyz, rn.xyz);
  let comp = max(0.0, -finalDn);
  let activeComp = max(0.0, comp - creep);

  if (params.creepRate > 0.0 && softness > 0.05) {
    let loadAlpha = 1.0 - exp(-params.dt * 2.2 * params.creepRate);
    let recoverDecay = exp(-params.dt / max(0.3, params.creepRecoverySec));
    let targetCreep = select(0.0, min(thickness * 0.42, comp * 0.52), activeComp > 0.001);
    if (targetCreep > creep) {
      creep = creep + (targetCreep - creep) * loadAlpha;
    } else {
      creep = creep * recoverDecay;
      if (creep < 1e-6) { creep = 0.0; }
    }
  } else {
    creep = 0.0;
  }

  posScratch[i] = vec4<f32>(p, creep);
  vel[i] = vec4<f32>(v, activeComp);
}

// Pass 2: 1-ring membrane shear coupling + local volume-preserving flanking bulge
@compute @workgroup_size(64)
fn pass_couple(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  if (i >= params.vertCount) { return; }

  let rp = restData[i * 2u];
  let rn = restData[i * 2u + 1u];
  let thickness = rp.w;
  let softness = rn.w;
  let ps = posScratch[i];

  if (softness <= 0.01) {
    pos[i] = vec4<f32>(rp.xyz, 0.0);
    outMetrics[i] = vec4<f32>(0.0, 0.0, 0.0, softness);
    return;
  }

  let start = nbrData[i];
  let end = nbrData[i + 1u];
  let deg = end - start;
  let base = params.nbrBaseOffset;

  var p = ps.xyz;
  if (deg > 0u) {
    var avgDisp = vec3<f32>(0.0, 0.0, 0.0);
    var nbrCompSum = 0.0;
    for (var k: u32 = start; k < end; k = k + 1u) {
      let j = nbrData[base + k];
      avgDisp += (posScratch[j].xyz - restData[j * 2u].xyz);
      nbrCompSum += vel[j].w;
    }
    let invDeg = 1.0 / f32(deg);
    let selfDisp = p - rp.xyz;
    let shearBlend = 0.16 * softness;
    p = rp.xyz + mix(selfDisp, avgDisp * invDeg, shearBlend);

    let selfComp = vel[i].w;
    if (params.bulgeStrength > 0.0 && nbrCompSum > 1e-4 && selfComp < 0.002) {
      let bulgeOut = min(nbrCompSum * invDeg * params.bulgeStrength * 0.58 * softness, thickness * 0.35);
      p += rn.xyz * bulgeOut;
    }
  }

  let dn = dot(p - rp.xyz, rn.xyz);
  let comp = max(0.0, -dn);
  let bulgeVal = max(0.0, dn);

  pos[i] = vec4<f32>(p, ps.w);
  outMetrics[i] = vec4<f32>(comp, bulgeVal, ps.w, softness);
}
`;

export interface GpuToolState {
  mode: 0 | 1 | 2;
  anchorX: number;
  anchorY: number;
  anchorZ: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  radius: number;
  strength: number;
}

/**
 * 2-pass WebGPU compute accelerator for `SoftTissueSim` (uses 7 storage buffers,
 * strictly within the WebGPU baseline limit of 8 storage buffers per shader stage).
 */
export class SoftTissueGpuAccelerator {
  readonly vertCount: number;
  readonly adapterName: string;

  private readonly device: GpuDeviceLike;
  private readonly integratePipeline: unknown;
  private readonly couplePipeline: unknown;
  private readonly bindGroup: unknown;

  private readonly uniformBuf: GpuBufferLike;
  private readonly restDataBuf: GpuBufferLike;
  private readonly posBuf: GpuBufferLike;
  private readonly velBuf: GpuBufferLike;
  private readonly posScratchBuf: GpuBufferLike;
  private readonly metricsBuf: GpuBufferLike;
  private readonly ropeContactBuf: GpuBufferLike;
  private readonly nbrDataBuf: GpuBufferLike;
  // Readback ring: 3 slots so a new copy can start while earlier maps
  // are still in flight. With a single slot, delivery rate = 1/mapAsync
  // round-trip; measured on the user's Arc A770 that collapsed to ~7/s
  // under main-thread load, starving cloth contact of a fresh collider.
  private readonly readSlots: {
    posBuf: GpuBufferLike;
    metBuf: GpuBufferLike;
    busy: boolean;
    seq: number;
  }[];

  private readonly uniformData = new ArrayBuffer(144);
  private readonly uniformU32 = new Uint32Array(this.uniformData);
  private readonly uniformF32 = new Float32Array(this.uniformData);
  private readonly restDataPacked: Float32Array;
  private readonly posInitPacked: Float32Array;
  private readonly ropePacked = new Float32Array(MAX_GPU_ROPE_CONTACTS * 4);

  private readSeq = 0;
  private latestSeq = 0;
  private destroyed = false;
  private failed = false;
  private failReason = '';
  private pendingImpulse: [number, number, number] | null = null;
  private latestPosVec4: Float32Array | null = null;
  private latestMetricsVec4: Float32Array | null = null;
  private hasFreshData = false;

  get isHealthy(): boolean {
    return !this.destroyed && !this.failed;
  }

  get errorReason(): string {
    return this.failReason;
  }

  private constructor(
    device: GpuDeviceLike,
    adapterName: string,
    data: ProceduralMeshData,
    initialRestPos: Float32Array,
    initialRestNorm: Float32Array,
  ) {
    this.device = device;
    this.adapterName = adapterName;
    this.vertCount = data.restPositions.length / 3;

    const vec4Bytes = this.vertCount * 4 * 4;
    this.restDataPacked = new Float32Array(this.vertCount * 8);
    this.posInitPacked = new Float32Array(this.vertCount * 4);

    this.packRest(data, initialRestPos, initialRestNorm);
    for (let i = 0; i < this.vertCount; i++) {
      this.posInitPacked[i * 4] = initialRestPos[i * 3];
      this.posInitPacked[i * 4 + 1] = initialRestPos[i * 3 + 1];
      this.posInitPacked[i * 4 + 2] = initialRestPos[i * 3 + 2];
      this.posInitPacked[i * 4 + 3] = 0;
    }

    const nbrPacked = new Uint32Array(data.neighborOffsets.length + data.neighbors.length);
    nbrPacked.set(data.neighborOffsets, 0);
    nbrPacked.set(data.neighbors, data.neighborOffsets.length);

    this.uniformBuf = device.createBuffer({ size: 144, usage: USAGE_UNIFORM | USAGE_COPY_DST });
    this.restDataBuf = device.createBuffer({ size: vec4Bytes * 2, usage: USAGE_STORAGE | USAGE_COPY_DST });
    this.posBuf = device.createBuffer({
      size: vec4Bytes,
      usage: USAGE_STORAGE | USAGE_COPY_SRC | USAGE_COPY_DST,
    });
    this.velBuf = device.createBuffer({ size: vec4Bytes, usage: USAGE_STORAGE | USAGE_COPY_DST });
    this.posScratchBuf = device.createBuffer({ size: vec4Bytes, usage: USAGE_STORAGE | USAGE_COPY_DST });
    this.metricsBuf = device.createBuffer({
      size: vec4Bytes,
      usage: USAGE_STORAGE | USAGE_COPY_SRC | USAGE_COPY_DST,
    });
    this.ropeContactBuf = device.createBuffer({
      size: MAX_GPU_ROPE_CONTACTS * 4 * 4,
      usage: USAGE_STORAGE | USAGE_COPY_DST,
    });
    this.nbrDataBuf = device.createBuffer({
      size: Math.max(4, nbrPacked.byteLength),
      usage: USAGE_STORAGE | USAGE_COPY_DST,
    });
    this.readSlots = [0, 1, 2].map(() => ({
      posBuf: device.createBuffer({ size: vec4Bytes, usage: USAGE_MAP_READ | USAGE_COPY_DST }),
      metBuf: device.createBuffer({ size: vec4Bytes, usage: USAGE_MAP_READ | USAGE_COPY_DST }),
      busy: false,
      seq: 0,
    }));

    device.queue.writeBuffer(this.restDataBuf, 0, this.restDataPacked);
    device.queue.writeBuffer(this.posBuf, 0, this.posInitPacked);
    device.queue.writeBuffer(this.posScratchBuf, 0, this.posInitPacked);
    device.queue.writeBuffer(this.velBuf, 0, new Float32Array(this.vertCount * 4));
    device.queue.writeBuffer(this.nbrDataBuf, 0, nbrPacked);

    const module = device.createShaderModule({ code: WGSL_SOFT_TISSUE_PIPELINE });
    // Surface the REAL shader compile error. Without this, a WGSL compile
    // failure on some driver only shows up downstream as the cascade
    // "[Invalid ShaderModule] is invalid due to a previous error" in
    // uncapturederror, with the actual line/message nowhere in the UI.
    // Compilation info resolves async; when it reports errors it wins
    // over any cascade message already recorded (see handler below).
    module.getCompilationInfo?.().then((info) => {
      const errors = info.messages.filter((m) => m.type === 'error');
      if (errors.length > 0) {
        this.failed = true;
        this.failReason = `WGSL compile error L${errors[0].lineNum}: ${errors[0].message}`;
        console.error(
          `[SoftTissueGpuAccelerator] WGSL compilation failed on ${adapterName}:`,
          info.messages.map((m) => `${m.type} L${m.lineNum}:${m.linePos} ${m.message}`).join('\n'),
        );
      }
    }).catch(() => { /* compilation info unavailable; uncapturederror still covers us */ });
    device.pushErrorScope?.('validation');
    const devWithLayout = device as unknown as {
      createBindGroupLayout(desc: unknown): unknown;
      createPipelineLayout(desc: unknown): unknown;
    };
    const bgl = devWithLayout.createBindGroupLayout({
      entries: [
        { binding: 0, visibility: 4, buffer: { type: 'uniform' } },
        { binding: 1, visibility: 4, buffer: { type: 'read-only-storage' } },
        { binding: 2, visibility: 4, buffer: { type: 'storage' } },
        { binding: 3, visibility: 4, buffer: { type: 'storage' } },
        { binding: 4, visibility: 4, buffer: { type: 'storage' } },
        { binding: 5, visibility: 4, buffer: { type: 'storage' } },
        { binding: 6, visibility: 4, buffer: { type: 'read-only-storage' } },
        { binding: 7, visibility: 4, buffer: { type: 'read-only-storage' } },
      ],
    });
    const layout = devWithLayout.createPipelineLayout({ bindGroupLayouts: [bgl] });

    this.integratePipeline = device.createComputePipeline({
      layout,
      compute: { module, entryPoint: 'pass_integrate' },
    });
    this.couplePipeline = device.createComputePipeline({
      layout,
      compute: { module, entryPoint: 'pass_couple' },
    });
    device.popErrorScope?.().then((err) => {
      if (err && !this.failReason.startsWith('WGSL compile')) {
        this.failed = true;
        this.failReason = err.message;
        console.error('[SoftTissueGpuAccelerator] pipeline validation error:', err.message);
      }
    }).catch(() => { /* error scope unavailable */ });

    this.bindGroup = device.createBindGroup({
      layout: bgl,
      entries: [
        { binding: 0, resource: { buffer: this.uniformBuf } },
        { binding: 1, resource: { buffer: this.restDataBuf } },
        { binding: 2, resource: { buffer: this.posBuf } },
        { binding: 3, resource: { buffer: this.velBuf } },
        { binding: 4, resource: { buffer: this.posScratchBuf } },
        { binding: 5, resource: { buffer: this.metricsBuf } },
        { binding: 6, resource: { buffer: this.ropeContactBuf } },
        { binding: 7, resource: { buffer: this.nbrDataBuf } },
      ],
    });

    const devEvents = device as unknown as {
      addEventListener?: (type: string, cb: (e: { error?: { message?: string } }) => void) => void;
    };
    devEvents.addEventListener?.('uncapturederror', (ev) => {
      this.failed = true;
      // Keep the root-cause WGSL compile message if we already have it;
      // the uncaptured cascade ("Invalid ShaderModule ... previous
      // error") only repeats that something earlier went wrong.
      if (!this.failReason.startsWith('WGSL compile')) {
        this.failReason = ev?.error?.message ?? 'WebGPU uncapturederror';
      }
      console.error('[SoftTissueGpuAccelerator] WebGPU error, falling back to CPU:', this.failReason);
    });
  }

  static async create(
    data: ProceduralMeshData,
    initialRestPos: Float32Array,
    initialRestNorm: Float32Array,
  ): Promise<SoftTissueGpuAccelerator | null> {
    const nav = typeof navigator !== 'undefined' ? (navigator as unknown as GpuNavigator) : null;
    if (!nav?.gpu) return null;
    try {
      // Some drivers return null for 'high-performance' when the discrete
      // GPU is blocklisted/disabled even though a fallback adapter exists —
      // retry without a preference (and then low-power) before giving up.
      let adapter: GpuAdapterLike | null = null;
      for (const opts of [
        { powerPreference: 'high-performance' },
        undefined,
        { powerPreference: 'low-power' },
      ] as ({ powerPreference?: 'high-performance' | 'low-power' } | undefined)[]) {
        adapter = await nav.gpu.requestAdapter(opts);
        if (adapter) break;
      }
      if (!adapter) return null;
      const device = await adapter.requestDevice();
      const info = adapter.info;
      const name = info?.description || info?.device || info?.vendor || 'WebGPU GPU';
      return new SoftTissueGpuAccelerator(device, name, data, initialRestPos, initialRestNorm);
    } catch {
      return null;
    }
  }

  private packRest(
    data: ProceduralMeshData,
    posedPositions: Float32Array,
    posedNormals: Float32Array,
  ): void {
    const n = this.vertCount;
    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      const i8 = i * 8;
      this.restDataPacked[i8] = posedPositions[i3];
      this.restDataPacked[i8 + 1] = posedPositions[i3 + 1];
      this.restDataPacked[i8 + 2] = posedPositions[i3 + 2];
      this.restDataPacked[i8 + 3] = data.thickness[i];

      this.restDataPacked[i8 + 4] = posedNormals[i3];
      this.restDataPacked[i8 + 5] = posedNormals[i3 + 1];
      this.restDataPacked[i8 + 6] = posedNormals[i3 + 2];
      this.restDataPacked[i8 + 7] = data.softness[i];
    }
  }

  syncRestSurface(
    data: ProceduralMeshData,
    posedPositions: Float32Array,
    posedNormals: Float32Array,
  ): void {
    if (this.destroyed) return;
    this.packRest(data, posedPositions, posedNormals);
    this.device.queue.writeBuffer(this.restDataBuf, 0, this.restDataPacked);
  }

  reset(posedPositions: Float32Array): void {
    if (this.destroyed) return;
    for (let i = 0; i < this.vertCount; i++) {
      const i3 = i * 3;
      const i4 = i * 4;
      this.posInitPacked[i4] = posedPositions[i3];
      this.posInitPacked[i4 + 1] = posedPositions[i3 + 1];
      this.posInitPacked[i4 + 2] = posedPositions[i3 + 2];
      this.posInitPacked[i4 + 3] = 0;
    }
    this.device.queue.writeBuffer(this.posBuf, 0, this.posInitPacked);
    this.device.queue.writeBuffer(this.posScratchBuf, 0, this.posInitPacked);
    this.device.queue.writeBuffer(this.velBuf, 0, new Float32Array(this.vertCount * 4));
    this.pendingImpulse = null;
  }

  queueImpulse(vx: number, vy: number, vz: number): void {
    this.pendingImpulse = [vx, vy, vz];
  }

  dispatchStep(
    dt: number,
    config: SoftTissueConfig,
    tool: GpuToolState,
    ropes: readonly TissueRopeSource[] = [],
  ): void {
    if (this.destroyed) return;

    let contactCount = 0;
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    let coreR = 0.012;

    for (const rope of ropes) {
      const depths = rope.contactDepths();
      const rPos = rope.positions();
      const rCore = rope.radius * 2.2;
      if (rCore > coreR) coreR = rCore;
      for (let i = 0; i < depths.length && contactCount < MAX_GPU_ROPE_CONTACTS; i++) {
        const d = depths[i];
        if (d <= 1e-5) continue;
        const x = rPos[i * 3];
        const y = rPos[i * 3 + 1];
        const z = rPos[i * 3 + 2];
        const off = contactCount * 4;
        this.ropePacked[off] = x;
        this.ropePacked[off + 1] = y;
        this.ropePacked[off + 2] = z;
        this.ropePacked[off + 3] = d;
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (z < minZ) minZ = z;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
        if (z > maxZ) maxZ = z;
        contactCount++;
      }
    }

    if (contactCount > 0) {
      minX -= coreR; minY -= coreR; minZ -= coreR;
      maxX += coreR; maxY += coreR; maxZ += coreR;
      this.device.queue.writeBuffer(
        this.ropeContactBuf,
        0,
        this.ropePacked.subarray(0, contactCount * 4),
      );
    }

    this.uniformU32[0] = this.vertCount;
    this.uniformU32[1] = Math.max(1, config.substeps);
    this.uniformU32[2] = tool.mode;
    this.uniformU32[3] = this.pendingImpulse ? 1 : 0;
    this.uniformU32[4] = contactCount;
    this.uniformU32[5] = this.vertCount + 1;
    this.uniformU32[6] = 0;
    this.uniformU32[7] = 0;

    this.uniformF32[8] = dt;
    this.uniformF32[9] = config.stiffness;
    this.uniformF32[10] = config.damping;
    this.uniformF32[11] = config.gravityScale;
    this.uniformF32[12] = config.bulgeStrength;
    this.uniformF32[13] = config.creepRate;
    this.uniformF32[14] = config.creepRecoverySec;
    this.uniformF32[15] = tool.radius;

    this.uniformF32[16] = tool.anchorX;
    this.uniformF32[17] = tool.anchorY;
    this.uniformF32[18] = tool.anchorZ;
    this.uniformF32[19] = tool.strength;

    this.uniformF32[20] = tool.targetX;
    this.uniformF32[21] = tool.targetY;
    this.uniformF32[22] = tool.targetZ;
    this.uniformF32[23] = coreR;

    if (this.pendingImpulse) {
      this.uniformF32[24] = this.pendingImpulse[0];
      this.uniformF32[25] = this.pendingImpulse[1];
      this.uniformF32[26] = this.pendingImpulse[2];
      this.uniformF32[27] = 0;
      this.pendingImpulse = null;
    } else {
      this.uniformF32[24] = 0;
      this.uniformF32[25] = 0;
      this.uniformF32[26] = 0;
      this.uniformF32[27] = 0;
    }

    this.uniformF32[28] = contactCount > 0 ? minX : 0;
    this.uniformF32[29] = contactCount > 0 ? minY : 0;
    this.uniformF32[30] = contactCount > 0 ? minZ : 0;
    this.uniformF32[31] = 0;
    this.uniformF32[32] = contactCount > 0 ? maxX : 0;
    this.uniformF32[33] = contactCount > 0 ? maxY : 0;
    this.uniformF32[34] = contactCount > 0 ? maxZ : 0;
    this.uniformF32[35] = 0;

    this.device.queue.writeBuffer(this.uniformBuf, 0, this.uniformData);

    const wg = Math.ceil(this.vertCount / 64);
    const enc = this.device.createCommandEncoder();

    const p1 = enc.beginComputePass();
    p1.setPipeline(this.integratePipeline);
    p1.setBindGroup(0, this.bindGroup);
    p1.dispatchWorkgroups(wg);
    p1.end();

    const p2 = enc.beginComputePass();
    p2.setPipeline(this.couplePipeline);
    p2.setBindGroup(0, this.bindGroup);
    p2.dispatchWorkgroups(wg);
    p2.end();

    const slot = this.readSlots.find((sl) => !sl.busy);
    const vec4Bytes = this.vertCount * 4 * 4;
    if (slot) {
      slot.busy = true;
      slot.seq = ++this.readSeq;
      enc.copyBufferToBuffer(this.posBuf, 0, slot.posBuf, 0, vec4Bytes);
      enc.copyBufferToBuffer(this.metricsBuf, 0, slot.metBuf, 0, vec4Bytes);
    }

    this.device.queue.submit([enc.finish()]);

    if (slot) {
      Promise.all([slot.posBuf.mapAsync(MAP_READ), slot.metBuf.mapAsync(MAP_READ)])
        .then(() => {
          if (this.destroyed) return;
          // Publish only if newer than what we already have: with the
          // ring, an older slot can resolve after a newer one.
          if (slot.seq > this.latestSeq) {
            const posView = new Float32Array(slot.posBuf.getMappedRange());
            const metView = new Float32Array(slot.metBuf.getMappedRange());
            if (!this.latestPosVec4) this.latestPosVec4 = new Float32Array(posView.length);
            if (!this.latestMetricsVec4) this.latestMetricsVec4 = new Float32Array(metView.length);
            this.latestPosVec4.set(posView);
            this.latestMetricsVec4.set(metView);
            this.latestSeq = slot.seq;
            this.hasFreshData = true;
          }
          slot.posBuf.unmap();
          slot.metBuf.unmap();
          slot.busy = false;
        })
        .catch((err) => {
          this.failed = true;
          this.failReason = err instanceof Error ? err.message : String(err);
          console.error('[SoftTissueGpuAccelerator] Readback failed, falling back to CPU:', this.failReason);
          slot.busy = false;
        });
    }
  }

  /**
   * Consumes the latest completed GPU readback.
   * Rejects degenerate (all-zero or NaN) readbacks so the body can never disappear.
   */
  consumeLatest(
    outPositions: Float32Array,
    outCompression: Float32Array,
    outBulge: Float32Array,
    outCreep: Float32Array,
  ): boolean {
    if (!this.hasFreshData || !this.latestPosVec4 || !this.latestMetricsVec4) return false;
    this.hasFreshData = false;
    const p4 = this.latestPosVec4;
    const m4 = this.latestMetricsVec4;
    const n = this.vertCount;

    // Sanity check sample vertices to guard against zero/NaN GPU readback
    const s0 = p4[1];
    const sMid = p4[Math.floor(n / 2) * 4 + 1];
    if (!Number.isFinite(s0) || !Number.isFinite(sMid) || (Math.abs(s0) < 1e-4 && Math.abs(sMid) < 1e-4)) {
      return false;
    }

    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      const i4 = i * 4;
      outPositions[i3] = p4[i4];
      outPositions[i3 + 1] = p4[i4 + 1];
      outPositions[i3 + 2] = p4[i4 + 2];
      outCompression[i] = m4[i4];
      outBulge[i] = m4[i4 + 1];
      outCreep[i] = m4[i4 + 2];
    }
    return true;
  }

  dispose(): void {
    this.destroyed = true;
    this.uniformBuf.destroy();
    this.restDataBuf.destroy();
    this.posBuf.destroy();
    this.velBuf.destroy();
    this.posScratchBuf.destroy();
    this.metricsBuf.destroy();
    this.ropeContactBuf.destroy();
    this.nbrDataBuf.destroy();
    for (const slot of this.readSlots) {
      slot.posBuf.destroy();
      slot.metBuf.destroy();
    }
    this.device.destroy();
  }
}
