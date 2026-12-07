# Design principles / 设计原则

## Human: choose and adjust. Machine: assemble and deliver.
People should not need to learn engine internals, shader programming, rigging, or build systems to make a good game. Their primary actions are:
1. **Choose** — choose genre, mechanics, art direction, components, quality target and platform from understandable options.
2. **Adjust** — describe changes in natural language; the agent translates intent into typed, bounded, previewable parameter patches. Direct sliders are optional precision controls, not a prerequisite.

The factory owns compatibility, integration, dependencies, resource lifecycle, build, testing, optimization and delivery. The creator owns taste, intent, final approval and playtesting.

## Component contract
Every component must expose:
- stable ID, semantic version, source/provenance, code and asset license, runtime/backend constraints;
- JSON Schema for parameters, defaults, ranges, units, constraints and dependencies;
- common lifecycle: create, apply/update, dispose; declarative requirements and provided capabilities;
- preview and reproducible evidence; quality maturity and known trade-offs;
- a language-adjustable parameter surface, including examples of supported intent and the typed patch it produces.

Prefer open, existing standards: MCP for agent tool discovery; JSON Schema for data contracts; RFC 6902 JSON Patch for edits; glTF 2.0 for interoperable 3D assets; standard Three.js/WebGPU/WebGL APIs for rendering. Add a new interface only when existing standards fail a measured requirement. Never lock the catalog to one AI vendor or one game engine.

## Compatibility is explicit
A shared manifest does not make different runtimes compatible. Each adapter must state renderer, backend, engine version, asset format, dependencies and tested target. The factory may recommend an alternative but must never silently mix incompatible renderers or silently lower quality.

## Originality and rights
Study successful games to understand publicly observable mechanics and technical methods. Reuse source code and assets only when their specific licenses permit it and retain all notices. Otherwise implement independently from functional ideas and public technical knowledge; do not copy protected code, art, characters, levels, music or distinctive expression. Record provenance and rights for every component.

## Product proof
A demo is not a mockup. Each public demo must be playable, adjustable, reproducible from a manifest, and show the exact choices and patches that produced it. Show what is implemented, what is experimental, and what is still missing.
