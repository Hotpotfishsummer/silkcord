# Model Attribution & Sources

## `fem_vroid.vrm`
- **Source repository**: [madjin/vrm-samples](https://github.com/madjin/vrm-samples) (`vroid/fem_vroid.vrm`)
- **Download URL**: `https://cdn.jsdelivr.net/gh/madjin/vrm-samples@master/vroid/fem_vroid.vrm`
- **Format**: VRM 0.x (glTF 2.0 / GLB container)
- **Usage**: Loaded in `SkinnedBody` (`src/body/skinnedBody.ts`) with `N00_000_00_Body_00_SKIN` extracted as the primary continuous female base mesh for CPU skinning, `MeshBVH` surface collision, and vertex-level rope indentation; `HairBack_00_HAIR` is hidden and white-clay materials are applied at runtime.
