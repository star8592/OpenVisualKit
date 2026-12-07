# AI-first game supply architecture / AI 原生游戏供给系统

Human input: genre, artistic direction, mechanics choices, quality and target device. Agent output: a version-locked, validated game composition; human reviews actual play. The supply layer continuously studies excellent game implementations and provides composable capabilities to coding agents.

## Interfaces now implemented
- JSON: catalog/registry.json (stable IDs, source, license, maturity, runtime, entry, evidence).
- CLI: node agent/cli.mjs list / search JSON / get ID / plan JSON.
- MCP: stdio server via node agent/mcp.mjs. Four read-only tools: list_choices, search_components, get_component, recommend_game_plan.
- Local rules core: src/gameplay/collect-extract.js (original deterministic prototype).
- External GFC provider: pinned to 82456d8286cd4343f08f5f9261161a0b072517d6, external browser evidence, not yet integrated.

For any MCP client that supports local stdio servers, configure command node, args ["/absolute/path/OpenVisualKit/agent/mcp.mjs"]. Run npm ci first. Example mcpServers format (individual client configuration differs):

```json
{"mcpServers":{"open-visual-kit":{"command":"node","args":["/absolute/path/OpenVisualKit/agent/mcp.mjs"]}}}
```

For agents without MCP use the CLI or read JSON; no client-specific integration is necessary for reading these. No public hosted MCP or npm publication yet. Compatibility with individual vendor clients remains untested.

```sh
node agent/cli.mjs search '{"capability":"water"}'
node agent/cli.mjs plan '{"genre":"adventure","style":"style.cinematic-coast","runtime":"gfc-webgl2"}'
npm test
```

## Growth contract

The catalog expands beyond rendering: genre frameworks, mechanics (combat, movement, progression, economy, AI opponents), systems (input, networking, saves, physics), style recipes (palette, shapes, materials, lighting, camera, movement and sound), reusable original or licensed assets, and executable integration recipes. Metadata must carry capabilities, requirements, compatibility, provenance, licensing, quality, evidence and lifecycle. Record missing capabilities instead of inventing matches.

Pipeline: discover → source/rights review → decompose → isolate → reuse/independently implement → actual runnable demo → measure → register → compose → playtest → publish. Classify draft, prototype, experimental, external verified, integrated verified, production. Future recommendation should use evidence, compatibility, performance budget, aesthetic consistency and user preferences, not just tags.

Next: schema validation, executable style presets and actual framework previews, automated intake of gameplay from documented sources, real integration of provider bundles (separate renderers until compatible), version lock + scaffold generator and end-to-end game build/playtest. Later: HTTP MCP/JSON API, hosted discovery and a visual selection studio. Not implemented yet.

## Current limitations

Two sky adapters, one external environment bundle, two style recipe drafts, two framework entries (one deterministic rules prototype, one design only). No full generated game, no advanced visual matching, no automated commercial-game reverse engineering. Existing planner deliberately returns incomplete and reports missing requirements. Existing rendering tests cover software fallback, not native GPU performance.
