# Game supply evolution

## Product contract
Human actions: **choose** and **tune**. The person chooses game type, mechanics, art style, quality and target platform, then adjusts by natural language. AI agents handle compatibility, assembly, code, assets, builds, tests and delivery. Each part must expose an open, bounded adjustment interface. Prefer MCP, JSON Schema, RFC 6902 JSON Patch, glTF 2.0 and standard Three.js/WebGPU/WebGL APIs; invent a new interface only where measured requirements demand it.

## Priority
1. A compelling choice → language adjustment → playable game demo.
2. Gameplay frameworks and mechanics: adventure, duel, platformer, racing, tower defense, survival, cards, simulation, puzzle.
3. Adjustable art recipes: palette, silhouettes, material response, lighting, camera, motion, sound, atmosphere.
4. Environment components: sky, clouds, water, terrain, rocks, vegetation, weather, particles.
5. Character, animation, physics, combat, AI opponents, inventory, progression, save, networking and feedback systems.
6. Agent integration, versioned composition plans, reproducible game scaffolding, automated playtests and exports.

## Quality gate
Every candidate records source/revision, code and asset licenses, dependencies, renderer/backend constraints, stable ID/version, parameter schema, preview, screenshot/video, measured frame time/FPS and memory on named hardware, trade-offs and maturity. Candidate → experimental → verified → production. Build success alone is not visual approval.

## Operating cycle
Discover → rights review → decompose → isolate → reuse licensed code or independently implement public functional ideas → standardize interfaces → add bounded language-adjustable parameters → compose → preview → compare → playtest → record evidence → publish. Keep incompatible runtimes isolated until an adapter is proven. Do not count a source link or design description as a runnable component.

## Immediate work
- Harden Crystal Coast: objective rules shared with the game loop, more styles, better assets and stronger visual polish.
- Build a second genuinely playable framework (arena duel) rather than merely adding a design entry.
- Add language adjustment coverage and schema validation for every component.
- Verify native WebGPU on RTX 5070 Ti hardware separately from software WebGL2 fallback.
- Create a sequence of short, truthful videos for PlayMoru distribution.

## Research sources
Three.js, PMNDRS, procedural terrain/water projects, developer demos, public game source and technical documentation. Research and reuse must respect each source's code and asset license. Do not publish private game assets or proprietary expression.
