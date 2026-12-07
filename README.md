# OpenVisualKit

**Choose. Tune. Play.** An open, AI-native supply of game capabilities.

People choose the genre, mechanics, artistic direction and quality. They adjust the result in natural language. AI agents assemble compatible, versioned components, build the game and verify it. The project is not another engine and not a collection of links.

## See the idea working

- **[Open the live playable creator demo](https://star8592.github.io/OpenVisualKit/studio.html)**
- **[Watch the 9-second Choose → Tune → Play demo](https://star8592.github.io/OpenVisualKit/demo/openvisualkit-demo.mp4)**
- [Read the design principles](docs/PRINCIPLES.md)
- [Read the AI supply / MCP contract](docs/AI-SUPPLY.md)
- [Machine-readable component catalog](catalog/registry.json)

Demo 01, Crystal Coast: choose one of three art directions, adjust component parameters with sliders or natural-language commands, and play the 3D exploration prototype. The Chinese demo interpreter currently supports a defined set of adjustments and emits standard RFC 6902 patches. The MCP interface exposes six discovery, recommendation and adjustment tools. This is a working prototype, not a claim that any arbitrary AAA game can already be generated automatically.

## Run locally

~~~sh
npm ci
npm test
npm run dev
~~~

Open /studio.html. For a recorded demonstration run npm run demo:video (requires Chrome and ffmpeg).

## AI agent integration

MCP stdio: node agent/mcp.mjs. CLI: node agent/cli.mjs list. Read AGENTS.md and docs/AI-SUPPLY.md. Six tools expose choices, search, component details, adjustment schemas, natural-language-to-JSON-Patch interpretation and game-plan recommendations.

## Continuous evolution

Discover excellent public games and techniques → review rights → decompose → reuse licensed code or independently implement public functional ideas → standardize interfaces → expose adjustable parameters → run a real preview → compare → record evidence → publish. Each component carries source, license, version, compatibility, maturity and evidence. See ROADMAP.md.

## Current evidence and limitations

The live creator smoke test used Chrome with a software WebGL2 backend: style selection, four natural-language changes, and player movement all passed without page errors. This does not establish native GPU performance. Native WebGPU hardware benchmarking, complete arena combat, production-quality assets and end-to-end generation of arbitrary games remain unfinished.

## License

Original project code: MIT. Third-party code and assets retain their own licenses; see THIRD_PARTY_NOTICES.md.
