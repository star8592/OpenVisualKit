# Component factory

Priority: sky / clouds / fog → water → terrain / rock → vegetation → lighting / shadows → weather / particles → materials → animation / interactions.

Every candidate records source, upstream version or commit, code and asset licenses, dependency and backend constraints, composable API, test scene, screenshot, measured FPS and frame time on specified GPU/resolution, memory where measurable, trade-offs, and status. Candidate → experimental → verified → production. No visual approval by build success alone.

Daily cycle: discover upstream changes and existing internal techniques; deduplicate by source+revision+technique; test original demo; extract minimal compatible dependency or independent implementation; add component and comparison; record evidence; publish tested changes without replacing known-good variants. No scraping or redistribution of restricted source/assets; preserve attribution. Research-only leads remain separate.

Sources to evaluate: mrdoob/three.js, pmndrs/sky, pmndrs/gi, pmndrs/drei-vanilla, pmndrs/react-three-examples, oneilltomhq/lib3, ZyFou/ProceduralTerrains, baditaflorin/threejs-water-free, pmndrs/postprocessing. Listing is not a license or acceptance decision.
