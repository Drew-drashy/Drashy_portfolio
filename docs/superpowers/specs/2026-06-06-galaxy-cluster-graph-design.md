# Galaxy Cluster Graph — Hero Scene Redesign

**Date:** 2026-06-06  
**Status:** Approved

## Summary

Replace the existing glass icosahedron crystals in `HeroScene.tsx` with a 3D galaxy cluster network graph — abstract nodes grouped into tight clusters with dense intra-cluster edges and sparse long-range bridge connections between clusters. Keeps the existing `Particles` background and color palette.

## Architecture

A single file change: `src/components/HeroScene.tsx`. No new dependencies needed beyond what's already installed (`@react-three/fiber`, `@react-three/drei`, `three`).

## Components

### `ClusterNode`
- A small emissive sphere (`sphereGeometry`, radius ~0.12)
- One "hub" node per cluster at 2× scale with higher emissive intensity
- Props: `position`, `color`, `isHub`
- Gentle independent float via `useFrame` with a per-node random phase offset

### `ClusterEdges`
- Renders intra-cluster edges using `<Line>` from `@react-three/drei`
- ~70% of possible intra-cluster node pairs are connected (deterministic based on seed)
- Color matches the cluster accent color, opacity 0.35

### `BridgeEdges`
- 2–3 edges connecting hub nodes between clusters
- White/grey color (`#c4b5fd`), thickness 0.5 (thinner than cluster edges)
- Opacity pulses between 0.15 and 0.45 using `useFrame` sin wave

### `GalaxyGraph` (main scene object)
- Defines 4 clusters, each with a center position, accent color, and 7–9 node positions scattered within radius 1.2 of the center
- Cluster centers placed at roughly: `[-2, 0.5, -1]`, `[1.8, 1, 0]`, `[0.3, -1.5, -0.5]`, `[2.2, -0.8, 1]`
- Cluster colors: indigo `#6366f1`, cyan `#06b6d4`, violet `#8b5cf6`, soft pink `#f0abfc`
- Wraps everything in a `<group>` that rotates slowly on Y (~0.04 rad/s) via `useFrame`

### `Particles` (unchanged)
- Keep existing ambient particle field from current `HeroScene.tsx`

## Animation

| Element | Behavior |
|---|---|
| Graph group | Constant slow Y-axis rotation, ~0.04 rad/s |
| Individual nodes | Small float offset using `sin(time + phase)` on Y, amplitude 0.08 |
| Bridge edges | Opacity pulses: `0.15 + 0.3 * (sin(time * 1.2) * 0.5 + 0.5)` |

## Color Palette

Unchanged from current portfolio: indigo, cyan, violet, soft pink — all matching the existing nav/text accent colors.

## Lighting

Reuse existing lights from `HeroScene.tsx` (ambient + directional + 3 point lights). No changes needed.

## Out of Scope

- Physics simulation or force-directed layout
- Labeled nodes
- Click/hover interactivity
- Any changes outside `HeroScene.tsx`
