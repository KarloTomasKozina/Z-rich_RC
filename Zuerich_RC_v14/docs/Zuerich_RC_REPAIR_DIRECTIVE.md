# ZÜRICH RC — PRODUCTION REPAIR DIRECTIVE

**Astra 6.3 Low · Existing repository · Completion first · Measured 60 FPS target**

## 00 — Execute, verify, finish

Read this directive first. The existing Zuerich_RC_MASTER_PROMPT.md remains the creative and functional specification. This is a focused repair release for the implementation already present. Read relevant master sections selectively. Follow current repository conventions.

The current version is incomplete. Do not interpret the implementation ledger as proof that its unchecked items work. Audit the real code and rendered game. Reproduce each problem, fix it at the responsible subsystem, test it, and update the ledger with evidence.

The owner accepts the existing rain direction; preserve it. The intended game remains a visually polished, unarmed fictional free-flight experience: sublime landscapes, speed and calm, Swiss precision, racing-inspired instruments, original UI. No combat, actual military operating procedures or real airport access modeling. Do not introduce story, maps as navigation screens, walking, music or reward systems.

Use all tokens necessary to finish correctly. Keep explanations brief. Search symbols, read relevant source files and run focused automated checks. Use a persisted task ledger and resume from it after context compaction. Do not abandon difficult issues merely to save tokens. No arbitrary timeout or token limit. Avoid unnecessary full-file output, tool retries, dependency migrations and parallel duplicate implementations. Complete independent work when a subsystem is genuinely blocked.

## 01 — Use the actual evidence

The supplied ledger reports:

- Existing launch: from RC, `node Start.cjs`; local URL `http://127.0.0.1:48165/`.
- Existing tests: `test.cjs review`, `navigation.cjs`, `library.cjs`, `server-test.cjs`, `view.cjs` from the documented test folder. Verify paths before executing. Reuse Playwright/Chrome and the baseline fixture where available.
- Baseline revision c7c808d. Preserve a comparison baseline without overwriting the current owner's changes.
- The fictional hangar/strip was placed on Lake Zürich for offline convenience. This is a clear design defect for the requested experience.
- Acceptance sample: mean frame time 17.5 ms, P95 17.8 ms, 1% low 8.6 FPS, about 864×486 internal rendering in 960×540 viewport. This does not establish stable 60 FPS.
- Matched night samples are only 20 frames and use clouds 1, shadows off and 600×337 resolution. No meaningful conclusion about full-quality performance can be drawn.
- Missing/incomplete: streaming redesign, close vegetation, landmarks and roof geometry, detailed cockpit, model personalization, gear animation, camera views, UI and accessibility coverage, long memory tests and physical device comparison. Some old selections start in the air, and a TBZ scene remains.
- Owner reports additional concerns: pixelation, ugly shadows, visibly delayed loading, insufficient 3D trees, generic-looking UI/HUD, unrealistic visible gear, missing camera positions and filmic visual direction.

These are reproduction inputs, not verified causes. Inspect the current implementation, its actual screenshots and traces before assigning blame.

## 02 — Fix the hangar and remove obsolete content

Make the hangar the actual opening menu, inside a designed old-school aviation hall with exterior daylight and a connected playable fictional outdoor apron on solid terrain. Relocate it to an airport-inspired land area in the Zürich-region game scenery. No sea or lake placement. Use a fictional scene layout; no exact reconstruction of real airport facilities, access routes, operational procedures or navigational details. Confirm ground support, surface contact, watertight scene joins, door opening, stable camera and lighting. Start stationary within the hangar, not in mid-air.

The first action Fly smoothly moves the view from hangar inspection to a rear camera reveal, then to the player's saved gameplay view (cockpit default). Use the same model and scene, retain immediate control and allow interruption. No compulsory cutscene, teleport or camera passage through a wall. UI and loading state must not restart the simulation.

Remove TBZ from the available region/scene menu and remove its unused selection paths, stale config and associated assets only after tracing all references and confirming nothing else needs them. Keep other useful regions, user aircraft, save data and settings. Preserve source data outside the runtime build when useful. Never delete unrelated user files. Ensure all remaining start options have a valid ground start or a clear supported selection.

Delete the permanent visible string and overlay such as "Kanton/Luftbilder laden". Keep truthful initial loading, retry and failure handling. Background image/tile loading belongs to a tiny optional diagnostics display or unobtrusive status in exceptional cases. Do not suppress actual errors. Play must not be covered by ongoing background progress text.

## 03 — Find the frame-time killer

60 FPS means a displayed frame every ~16.67 ms on a 60 Hz device. A language change alone cannot guarantee that. This is a browser game with Cesium/JavaScript in the ledger. Keep the existing renderer and Node delivery unless a measured reason demands a narrowly scoped change. Profile before rewriting.

### Benchmark methodology

Use a consistent production-like build, same visual quality, internal resolution, camera path, weather seed and browser. Record cold start, warm cache and long streaming sessions. Remove debug overlay measurement overhead or report it. Use the actual device if available; headless or software-rendered test results are functional evidence only.

Record frame interval distributions (median, p95, p99), 1% low using a documented definition, long stalls and dropped frames; actual CPU, GPU counters where supported, JS heap, estimated texture/mesh residency, draw submissions, triangles, texture pixels/transfers and asset decode/upload timings. Measure network bytes/cache hit rates and queue backlog. Run each repeatable visual scenario for 60–90 s after a short warmup, repeat when practical. Use matched stationary, hangar, forest-heavy, dense-city, weather-heavy, camera-turn and return-to-hangar views. Never claim success from 20 frames or disabling required visuals.

Performance target: stable 60 FPS on specified suitable hardware, with near-16.7 ms median intervals, a provisional p95 ≤20 ms and p99 ≤33.3 ms, and markedly better 1% lows. These are targets, not achieved results. Constrained devices may use an honest stable 30 FPS fallback with an explicit quality trade-off. Measure both.

### Isolate costs

- Check hardware acceleration, actual drawing-buffer resolution, browser refresh rate, duplicate render loops/canvases, inactive preview rendering, device loss/JS errors.
- Capture a Chrome performance trace. Identify long tasks, garbage collection, synchronous parsing, scene traversal, style/layout, repeated HUD updates, expensive render passes and texture uploads.
- Profile terrain/imagery only, then enable building meshes, trees, weather, water, shadows, HUD and post-process one by one. Test internal resolution separately. If halving resolution helps, inspect fill rate, overdraw and expensive pixel shaders. If little changes, inspect CPU scene work, batching and loading.
- Measure shadow draw calls, oversized foliage materials, shader compilation, per-object updates, unbounded queues, texture decode and upload bursts. Use async profiling where possible; avoid per-frame GPU readback.
- Determine the top measured causes; fix them in descending impact. Batch static work into spatial chunks, share immutable resources, cache generated data, bound every queue, use cancellable jobs, avoid allocations in hot loops and dispose unused resources. Move expensive pure preprocessing to build/server or workers when measured beneficial.
- Retain JS/TS for browser glue and Cesium integration. Consider Rust/C++ → WebAssembly or a specialist worker only for an identified CPU-bound, data-oriented kernel whose measured end-to-end improvement outweighs transfer, compilation and build complexity. Wasm does not fix GPU fill rate, draw calls, network or image quality. Do not migrate the whole project to a new language without measured justification.
- A normal webserver can prepare and serve assets, caches and fictional environment state; confirm separately authorized GPU infrastructure before representing interactive video rendering as remote. Keep ordinary hosting viable. Do not invent a cloud rendering capability.

After changes repeat the benchmark at equal quality and report separate quality-tier comparisons.

## 04 — Replace visible loading and coarse world pop-in

Inspect the present district files, blocks.js, Cesium version, tile pipeline, browser cache and coordinate conventions. The problem is continuous visual coverage and hitch-free display, not merely loading more at once. Maintain a deterministic hierarchy of renderable scenic chunks with known bounds and geometric error. Use coarse terrain/building silhouettes as a complete continuous fallback before optional refinement.

### Building visual levels

| Level | Intended view | Mesh direction |
|---|---|---|
| Far | Wide landscape | Compact simple block silhouettes, broad roof shapes, shared colour/materials |
| Mid | Regional view | Recognizable individual building masses, roof silhouettes, restrained facade patterns |
| Near | Close visual inspection | Distinct roof planes, dormers/eaves where appropriate, wall recesses, varying bays, compatible coarse collision representation for ordinary game scenery |

Keep building identities, positions, colour and silhouette stable between levels. No sudden gaps, duplicate overlaid surfaces, flashing textures, detached roofs or entire district loading in one frame. Refine by projected visual importance and bounded memory, retain fallback coverage until replacement is ready, use hysteresis to reduce oscillation and a compatible short visually stable transition. Inspect render output, not only request completion.

Use spatially bounded background preparation and cache of nearby scenery. Bound request, decode, GPU upload and eviction work separately. Deduplicate pending requests, ignore stale results, cap concurrency, release unused assets. Avoid one enormous world mesh or thousands of separate scene objects. Prepare essential menu/ground scene first. Do not make the player wait for all detailed scenery. For Cesium tilesets use only options supported by the installed version; inspect screen-space detail, memory pressure and existing engine LOD behaviour before implementing redundant custom mechanisms. When detailed local data is unavailable, retain plausible fictional scenery rather than blank or floating meshes.

Do not arbitrarily rescale the whole geographic world or aircraft. Verify unit conventions and art scale. The owner's proposal to make the environment appear larger and the aircraft smaller expresses a scale/perceived-distance problem. Adjust camera composition and coherent relative proportions first. Maintain believable visual parallax and consistent scene dimensions. Never use scale hacks to fake performance.

## 05 — Vegetation: real 3D closer, spatial forest meshes farther

Current trees load too visibly and look artificial. Rebuild the scenery vegetation budget around coherent Swiss-inspired forest families and original low-cost 3D assets. Near trees use distinct trunk/branch geometry and layered crown meshes with efficient leaf clusters. Vary species silhouette, scale, colour and wind phase using stable seeds. Anchor trunks to the ground. Correct normals, material response, contact shade and seasonal appearance. Avoid random green cones, identical tree repetition and fully transparent forest billboards nearby.

Use clustered forest sectors. A sector is a spatially bounded render group, not a single unbounded world forest. Share a small number of materials and archetypes. For near/mid vegetation, instance repeated real mesh geometry when supported. For farther vegetation, create simplified clustered canopy meshes representing a whole woodland patch. These should read as three-dimensional vegetation mass, with stable edge silhouettes and coherent lighting. Use distant impostors only if appropriate to low budgets and if they preserve a consistent silhouette. No individually expensive distant leaf geometry.

Author levels that match apparent density and height. Use ordinary view-dependent visual refinement, stable thresholds, bounded caches and coarse canopy continuity. Avoid all-or-nothing tree visibility, large upload spikes, synchronized swaying or trees suddenly appearing at the camera. Use opaque or efficient cutout materials where appropriate; profile alpha overdraw. Keep shadow budgets separate from geometry budgets. Adjust vegetation density and range through the real settings system. Compare near/mid/far, different light, seasonal and weak-hardware cases. Measure draw calls, triangles, GPU frame time and resource residency with forest enabled vs disabled.

## 06 — Shadows, pixelation and cinematic image

The image is overly pixelated. Identify whether the cause is low physical render scale, adaptive scaling, CSS enlargement, low texture mips, texture filtering, coarse meshes, aliasing, screen-space postpasses or capture quality. Record actual render pixels. Keep HUD full-resolution independent of world rendering. Improve scale and filtering only within measured hardware limits. Use supported anti-aliasing with a sensible fallback; preserve stable texture detail and reduce shimmer. Do not apply excessive sharpening to hide low resolution. Stabilize adaptive quality; never destroy image quality with continuous oscillation.

Fix shadow fundamentals first. Check shared sun orientation, scene linear/tone mapping pipeline, ground and object contact, shadow projection stability, near/far coverage, bias and filtering. Remove dark floating patches, detached shadows, excessive acne, hard jagged stair steps and light leaks. Inspect day, golden hour, overcast and night at matches. Optimize shadow casters by visual significance and distance. Do not make every distant tree or window cast an expensive dynamic shadow. Preserve rain and existing useful weather; tune clouds and atmosphere without introducing unnecessary duplicate passes.

### Film direction

Introduce a restrained optional cinematic colour-grade mode as a real selectable setting. The preferred feeling is the sublime: warm sunlight through clouds, cool atmospheric shadows, believable green foliage, crisp silhouettes, natural contrast and gentle analogue character.

- Fix lighting and colour-space errors before grading.
- Establish distinct looks for noon, golden hour, dusk, blue hour, night and overcast using a common coherent pipeline.
- Add controlled highlight roll-off, subtle contrast, restrained colour separation and fine optional film grain/vignette. Grain and vignette must be disabled by default or restrained; no permanent heavy filter, exaggerated chromatic aberration, crushed shadows, clipped highlights, aggressive sharpening or decorative glare.
- Preserve readable unprocessed UI. Expose film grade amount, exposure, contrast, saturation and optional motion blur separately. Keep reduced motion and no-post fallback.
- Use one lightweight post process where practical, mind fill rate and render targets. Measure each pass separately before keeping it. Cinematic art direction may use stronger compositions and distinctive materials; do not accept generic AI-looking aesthetic choices simply because they are easy.

Compare actual running game screenshots with same-scene baseline and a few alternative grades. Pick the most coherent original look rather than stacking all effects. Review actual moving footage and frame pacing.

## 07 — Visual aircraft parts, gear animation and camera completeness

The visible gear currently looks wrong and the speed of the animation is unpleasant. Inspect existing model groups, generic wheel meshes, rig pivots, authored visual clips, transform inheritance and animation interpolation. Replace floating or mismatched wheels with coherent original cosmetic assets. Make visible gear and doors use an authored reversible game animation: smooth transition, consistent model attachment, believable visual settling and persistent neutral pose. Use a fictional normalized game state and artistic timing. Do not reproduce actual MiG-21 operating limits, mechanism specifications or real procedures. Preserve the unarmed visual nature of imported aircraft.

Inspect visual flaps, movable cosmetic surfaces, exhaust and cockpit elements. If a GLB has no correct group structure, document the limitation, use a compatible cosmetic fallback when appropriate and provide preview calibration rather than falsely claim an animation exists. Verify at different display frequencies, repeated activation, reversing midway, pause, resume, model switching and reset. Gear timing must be driven by elapsed game presentation time, not frame count. No detached clipping, pop, snap or animation restart when switching camera.

Implement missing promised camera views and real view controls: cockpit first-person, rear follow, orbit, wing-style visual attachment if the model supports it, free look and hangar inspection. Provide configurable position, distance, height, orbit sensitivity, FOV, damping, recenter and motion comfort. Preserve independent camera and game state. Check full-angle wrapping, view cycling, transition interruption, viewport resizing and fallback for models without cockpit. Provide smooth animation into the initial view and no unwanted camera cuts. Keep control immediate. No separate photo mode.

## 08 — Replace the generic UI and HUD

The prior UI acceptance screenshots and basic navigation are insufficient. Re-evaluate the entire running interface. The desired identity: original Swiss mechanical-watch precision, modern motorsport graphic restraint, cinematic aviation atmosphere, textured graphite, controlled vermilion, off-white, refined edge detail, confident readable typography and purposeful asymmetry. Use the golden-section composition where it benefits layout. No direct copies of existing proprietary games.

Redesign main hangar, aircraft collection, settings, help, loading, pause, errors, flight rail and HUD as one consistent game interface. Reuse the actual hangar scene efficiently. Top navigation, clear primary action, spacious aircraft framing and a restrained original icon set. Remove generic cards, random neon, decorative badges, oversized rounded panels, default Tailwind styling, arbitrary gradients, filler labels and duplicate menus. Replace synthetic placeholder data with real game-state readouts.

HUD: original watch-inspired circular dials with clean major/minor marks, articulate tabular numerals, restrained needles and clear state indicators. Do not copy the actual scales or systems of a military cockpit. Use only supported fictional game data. Keep exterior/cockpit layouts deliberately distinct when useful; preserve the unobstructed centre and full-screen view. Minimal, Standard, Technical and hidden Cinematic modes must work. Use small readable tool icons, captions and focus. Make actual settings persistent: gauge visibility, UI scale, theme, contrast, camera, graphics, weather, controls and sound.

Fix real bugs: duplicate overlays, incorrect gauge readings, input ownership, hotkeys firing through menus, mouse/pointer lock, inconsistent focus, broken controller navigation, incorrect aspect ratio or clipping, stale model/UI state, animations restarting when values update, and nonfunctional sliders. Identify which are present rather than guessing. Give reliable hover/pressed/selected states, continuous motion and interruptible transitions. Decouple expensive view rendering and HUD state updates from per-frame layout. Render decorative previews only while visible. Keep all animations responsive with reduced-motion support.

Verify against master sections 03–05, 11, 18–20. Audit every requested view/component/settings control for actual functionality. Do not mark it done solely because a button is visible.

## 09 — Completion gates

1. Fresh site → land-based airport-inspired hangar main menu → Fly → smooth rear reveal → saved camera/ground gameplay; pause, return to same menu and reselect aircraft. No TBZ option and no persistent imagery-loading label. No data loss.
2. Continuous scenery at all visual detail levels, coherent roof silhouettes, 3D near trees and efficient grouped forest canopy meshes. No distracting gaps, sudden whole-district appearance or excessive resource growth.
3. Better shadow contact and stability, native-readable HUD, clear scenery, restrained optional cinematic grade. Preserve rain quality.
4. Cosmetic gear and supported parts visually coherent at different frame rates; all promised cameras/configurations accessible and persistent. No fake controls.
5. Complete interface audit: pointer, keyboard, controller where available, mobile/desktop viewport, focus, cancel, reset, error states, session transitions. Record untested hardware.
6. Re-run existing test suite and add targeted regressions. Capture matched visual before/after and long enough performance traces. Identify top measured frame-time causes, fix them and quantify outcomes at equal settings. Document any remaining targets not met.
7. Review every outstanding applicable ledger item, including cockpit, import, personalization, seasonal appearance, controls, camera and accessibility, and update verified status. Do not erase failures. Defer only when a concrete unavailable dependency or out-of-scope condition warrants it; continue independent work.

Return concise results: actual changed files/paths, observed improvements, tested flows, frame-time comparisons with device/quality, pending blockers. Do not describe a planned feature as implemented. Never report stable 60 FPS without evidence. If an actual device is unavailable, name the limitation and leave repeatable test commands.

## Technical references

Read only relevant sections and verify against the installed version:
- [Cesium3DTileset API](https://cesium.com/learn/cesiumjs/ref-doc/Cesium3DTileset.html) — visual screen-space refinement and resource budgets.
- [Chrome DevTools runtime performance](https://developer.chrome.com/docs/devtools/performance) — identify frame stalls and CPU workload.
- [MDN WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) — resource and render workload discipline.

**Start by reproducing the current game and the frame-time stalls. Then repair the hangar, actual world/detail loading and measured bottlenecks. Finish the visuals, aircraft presentation and entire UI/HUD. Continue until the acceptance gates have evidence.**
