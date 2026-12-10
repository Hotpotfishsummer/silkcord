import * as THREE from 'three';

export interface GpuCapabilities {
  webglRenderer: string;
  webgl2: boolean;
  webgpuAvailable: boolean;
  webgpuAdapter: string;
}

/** Minimal WebGPU type surface so `tsc --noEmit` stays self-contained without @webgpu/types. */
export interface GpuNavigator {
  gpu?: {
    requestAdapter(options?: { powerPreference?: 'high-performance' | 'low-power' }): Promise<GpuAdapterLike | null>;
  };
}

export interface GpuAdapterLike {
  info?: { vendor?: string; architecture?: string; device?: string; description?: string };
  requestDevice(): Promise<GpuDeviceLike>;
}

export interface GpuBufferLike {
  mapAsync(mode: number): Promise<void>;
  getMappedRange(): ArrayBuffer;
  unmap(): void;
  destroy(): void;
}

export interface GpuShaderModuleLike {
  getCompilationInfo?: () => Promise<{
    messages: { type: string; lineNum: number; linePos: number; message: string }[];
  }>;
}

export interface GpuDeviceLike {
  createShaderModule(desc: { code: string }): GpuShaderModuleLike;
  createComputePipeline(desc: unknown): unknown;
  pushErrorScope?: (filter: string) => void;
  popErrorScope?: () => Promise<{ message: string } | null>;
  createBuffer(desc: { size: number; usage: number; mappedAtCreation?: boolean }): GpuBufferLike;
  createBindGroup(desc: unknown): unknown;
  createCommandEncoder(): {
    beginComputePass(): {
      setPipeline(p: unknown): void;
      setBindGroup(idx: number, bg: unknown): void;
      dispatchWorkgroups(x: number, y?: number, z?: number): void;
      end(): void;
    };
    copyBufferToBuffer(src: GpuBufferLike, srcOff: number, dst: GpuBufferLike, dstOff: number, size: number): void;
    finish(): unknown;
  };
  queue: {
    writeBuffer(buf: GpuBufferLike, offset: number, data: ArrayBufferView | ArrayBuffer): void;
    submit(cmds: unknown[]): void;
  };
  destroy(): void;
}

export function createHighPerfWebGLRenderer(): THREE.WebGLRenderer {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    stencil: false,
    depth: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  return renderer;
}

export async function probeGpuCapabilities(renderer: THREE.WebGLRenderer): Promise<GpuCapabilities> {
  const gl = renderer.getContext();
  const webgl2 = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;
  let webglRenderer = 'WebGL';
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  if (dbg) {
    const raw = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
    if (typeof raw === 'string' && raw.length > 0) webglRenderer = raw;
  }

  let webgpuAvailable = false;
  let webgpuAdapter = 'unavailable';
  const nav = navigator as unknown as GpuNavigator;
  if (nav.gpu) {
    try {
      // Same retry chain as SoftTissueGpuAccelerator.create: some drivers
      // return null for 'high-performance' but still offer a fallback.
      let adapter: GpuAdapterLike | null = null;
      for (const opts of [
        { powerPreference: 'high-performance' },
        undefined,
        { powerPreference: 'low-power' },
      ] as ({ powerPreference?: 'high-performance' | 'low-power' } | undefined)[]) {
        adapter = await nav.gpu.requestAdapter(opts);
        if (adapter) break;
      }
      if (adapter) {
        webgpuAvailable = true;
        const info = adapter.info;
        webgpuAdapter =
          info?.description || info?.device || info?.vendor || 'WebGPU High-Performance Adapter';
      }
    } catch {
      webgpuAvailable = false;
    }
  }

  return { webglRenderer, webgl2, webgpuAvailable, webgpuAdapter };
}
