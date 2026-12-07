# OpenVisualKit

An evolving open-source collection of composable, previewable visual components for browser-based games and 3D experiences. WebGPU-first, Three.js/TSL, verified WebGL2 fallback where possible. Not a new engine or a link collection.

## Start

```sh
npm ci
npm test
npm run dev
```

Sky Lab includes two experimental adapters: Three.js SkyMesh (analytic sky with procedural clouds) and PMNDRS Sky (physical atmosphere). Both expose a common createSky/setSun/update/dispose interface. The comparison scene deliberately uses simple calibration geometry, not finished game art. Backend, browser, image quality and performance acceptance must be recorded separately. No production-quality claim yet.

## Evolution

Discover upstream demos and libraries; identify independent visual techniques; pin upstream revisions and separate code/asset rights; reuse compatible licensed implementations or independently implement public techniques; normalize API; build real runnable previews; compare in identical scenes; benchmark actual frame times and memory; promote only verified improvements. Preserve alternatives rather than replace all with a universal winner. See ROADMAP.md.

## License

Original adapters and tooling: MIT. Third-party packages retain their own licenses; see THIRD_PARTY_NOTICES.md. No private game code or assets included.

## Browser evidence (2026-12-07)

Chrome headless, forced WebGL2 backend using SwiftShader, 1440×900: both initial adapters rendered three frames without uncaught page errors. These are functional smoke tests only, not hardware performance or artistic acceptance.

| Analytic | Physical |
|---|---|
| ![Analytic sky](evidence/preetham.png) | ![Physical sky](evidence/hillaire.png) |

Reproduce after build: npm run test:browser (requires Chrome at /usr/bin/google-chrome). See evidence/browser-smoke.json.
