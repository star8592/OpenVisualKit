# OpenVisualKit: AI-native game capability supply

## Product principle
**Humans choose and tune. Machines assemble and deliver.** The user chooses game genre, mechanics, artistic direction, quality and platform, then adjusts by natural language. AI agents handle capability discovery, compatibility, integration, builds, tests and delivery. Do not turn the creator into an engine operator.

## Agent workflow
1. Read catalog/registry.json and catalog/adjustment-interfaces.json, or call MCP tools from node agent/mcp.mjs.
2. Present meaningful gameplay/style/quality choices with previews. Label prototype and design-only choices honestly.
3. Generate a plan; inspect selected components, missing capabilities, runtime/backend compatibility, warnings, source and licenses.
4. Every adjustable component must expose bounded typed parameters, defaults, units and an RFC 6902 patch path. Translate natural language into patches, show the intended changes and require preview/approval before applying.
5. Lock exact source revisions and dependencies. An external provider is not an integrated dependency. Do not mix GFC WebGL2 with OpenVisualKit WebGPURenderer blindly.
6. Use actual entrypoints, compose, build, playtest, record screenshot/video and performance evidence on named hardware. Do not call a scene a playable game unless its controls/objectives actually work.
7. Continual intake: study excellent public games using lawfully accessible footage, demos, source and documentation. Decompose mechanics, systems, art direction, assets and feedback separately. Reuse only licensed code/assets with notices; otherwise independently implement functional ideas without copying protected expression.
8. Keep old versions, record provenance, and never silently substitute a lower-quality component or execute arbitrary discovered code.

## Public demo standard
Every milestone should produce a real interactive demo showing choice, natural-language adjustment and playable results. Demos must be reproducible from manifests and clearly label software fallback versus native GPU validation. Prefer making one compelling demo over adding many empty catalog entries.

See docs/PRINCIPLES.md and docs/AI-SUPPLY.md.
