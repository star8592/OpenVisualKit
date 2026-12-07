# AI-first game supply architecture / AI 原生游戏供给系统

**Human: choose and tune. Machine: assemble and deliver.**

The creator should not need to understand renderers, shader code, rigging, physics or dependency graphs. They choose game genre, mechanics, art direction, quality and target device; then adjust by natural language. AI agents match, configure, compose, implement, test, optimize and deliver.

## Interfaces implemented
- JSON: catalog/registry.json — stable IDs, provenance, license, maturity, runtime, entrypoint, adjustment interface and evidence.
- CLI: node agent/cli.mjs list / search JSON / get ID / plan JSON.
- MCP stdio: node agent/mcp.mjs. Six read-only tools: list_choices, search_components, get_component, get_adjustment_interface, interpret_adjustment, recommend_game_plan.
- Adjustment contract: JSON Schema for bounded component parameters; RFC 6902 JSON Patch for proposed changes. The demo's local Chinese command interpreter supports a defined set of phrases; a connected LLM can interpret broader language into the same typed patch.
- Local deterministic rules core: src/gameplay/collect-extract.js.
- Live playable browser prototype: studio.html; manifest demos/island-atelier/manifest.json.
- External GFC provider: pinned to 82456d8286cd4343f08f5f9261161a0b072517d6, external browser evidence, not yet integrated.

## Connect an agent
For an MCP client that supports local stdio servers, configure command node and args ["/absolute/path/OpenVisualKit/agent/mcp.mjs"]. Run npm ci first. Client-specific config differs. For agents without MCP, use CLI or JSON.

~~~json
{"mcpServers":{"open-visual-kit":{"command":"node","args":["/absolute/path/OpenVisualKit/agent/mcp.mjs"]}}}
~~~

~~~sh
node agent/cli.mjs search '{"capability":"water"}'
node agent/cli.mjs plan '{"genre":"adventure","style":"style.cinematic-coast","runtime":"three-webgpu-renderer"}'
npm test
npm run build
~~~

No public hosted MCP, npm package or vendor-specific integration is claimed yet.

## Component contract
Every component exposes stable ID/version, source and license, runtime/backend compatibility, JSON parameter schema with defaults/ranges/units, natural-language adjustment surface, lifecycle, preview and test evidence. Prefer MCP, JSON Schema, RFC 6902, glTF 2.0 and standard renderer APIs. Do not invent a new interface unless a measured requirement cannot be met by an existing standard.

## Product proof
Demo 01 is a real, playable island exploration prototype. It demonstrates three selectable art recipes, per-component sliders, Chinese natural-language adjustments translated into JSON Patch, WASD movement and collectible objectives. Its WebGL2 software browser smoke test verifies style changes, parameter changes and player movement. It is not a complete commercial game, and the language parser is not a hosted LLM.

## Maturity and rights
Classify draft, prototype, experimental, external verified, integrated verified and production. A source link or design description is not a runnable component. Reuse code/assets only when their specific licenses permit it and preserve notices; otherwise independently implement public functional ideas without copying protected expression. Do not execute arbitrary discovered repositories. Keep incompatible renderers separate until a tested adapter exists.

## Current limitations
The first demo contains two sky adapters, an original island terrain, animated water, procedural vegetation, an original explorer character and a deterministic collect/extract rules prototype. The physical Hillaire sky still needs native WebGPU hardware validation. The arena duel framework is design-only. Missing input/objective/feedback adapters remain explicitly listed by the planner. No full automatic production-game generator, hosted service or public AI vendor integration yet.
