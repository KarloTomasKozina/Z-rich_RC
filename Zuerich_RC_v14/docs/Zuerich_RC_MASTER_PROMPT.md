# Zürich RC — Into the Sunset

**Master prompt · Browser flight game · Complete implementation brief**

## 00 · Start here

You are the coding agent responsible for the existing web flight game. Implement the requested changes in the repository, run the real website, inspect the result, fix regressions and report evidence. Preserve the current game name, saved aircraft, controls, map, start command and supported browsers unless the owner explicitly changes them. This brief defines intended outcomes. Verify the current implementation before assigning causes.

**The entire premise is one verb — fly.** Open the website directly into the cinematic, interactive hangar main menu. Choose Fly from there. Move seamlessly from the inspection camera to the rear chase camera after readiness. Begin stationary inside a fictional, historically inspired Zürich airport hangar, with a continuous game-space exit into the outdoor scene. Begin with the aircraft resting on the ground in the visually faithful, unarmed MiG‑21 game model with wheels down, a running engine and immediate control. Roll, lift away, retract the animated wheels and explore the whole available map in any direction. Land, roll again or simply keep going as the sun sets. No briefing, storyline, unlocks, compulsory route, waypoint trail, timed challenge, login, radio script, daily rewards or completion screen. A beautiful sunset must be reachable in ordinary play. Never force a camera cut.

**Creative test.** Fly along the lake at the end of a wet afternoon. The sun comes through moving cloud. A row of roofs catches the light in sequence. You bank toward the city, see a tram cross a bridge, hear the air rise against the canopy, then glance sideways without changing course. At blue hour one kitchen is warm behind a half-drawn blind. The next flat is dark and reflects the sky. Turn back and those rooms still belong to the same houses. This is the standard for the whole game.

**First visible priority** — a complete Hangar Main Menu → Fly → Seamless camera handoff → Ground Start journey. Carry this design through pause, dialogs, loading, controls and HUD. **First technical priority** — capture a baseline, then make one representative flight work end to end through the website. Keep control latency and frame pacing visible throughout. Finish all requested systems after that first slice. Aim for 60 FPS on declared reference hardware. No unmeasured promises.

### Owner's creative decisions — authoritative

The emotional target is the sublime: a vast landscape, strong sense of height and perceived speed, freedom, peacefulness and occasional exhilarating moments. The world should also feel welcoming, hopeful and lightly alive. Let quiet moments and striking environmental changes create contrast. Use cinematic realism as the main rendering direction; combine historic industrial architecture, authentic workshop character and atmospheric light in the hangar. Retain the Swiss-watch and motorsport design language from earlier sections.

Use Steep as the strongest experiential inspiration for mountain scale, flow, peaceful discovery and the pleasure of moving through a landscape. Treat Call of Duty as a reference for presentation polish, sensory impact and local environmental art; War Thunder as a reference for aircraft visual presence and readable game feedback; Microsoft Flight Simulator as a reference for environmental atmosphere and accessible configuration. Extract those qualities without replicating proprietary interfaces, assets, game levels, gameplay systems or combat. This remains an original unarmed free-flight exploration game.

The player chooses fictional difficulty/assistance independently of graphics settings and remaps controls. Preserve optional assists, adjustable input sensitivity and independent camera preferences. Weather supports manually selected conditions, automatic time/weather evolution and a player-controlled combination. Provide real-time, accelerated, custom-rate and held-time options, including a held sunset; allow manual or automatic fictional seasonal appearance. Rain may be calm and misty or dramatic based on the chosen or evolving weather state. Do not impose storms. The hangar is aircraft inspection and flight entry only: no walking mode, character controller, on-foot systems or first-person avatar. Do not add a dedicated photo mode, interactive world map, flight journal, discovery log or collection system. Preserve existing free look and Cinematic HUD mode. Orientation comes from the environment and optional game instruments; location settings use a simple available-region selector or preview without adding a map screen. Keyboard and controller are the primary supported control devices. No walking or avatar system.

No music system or automatic soundtrack is required. Use engine ambience, air, weather and believable sounds of the environment. At low game-camera heights, sparse distant cars, birds, water and foliage can be heard where appropriate to the fictional surroundings. Let them naturally recede and become less perceptible higher up. The game must remain calm; avoid constant birdsong or background noise at altitude. Keep silence and independent volume controls. No forced dialogue.

The owner has an ordinary webserver; no dedicated remote GPU has been confirmed. An ordinary office laptop should have a usable performance path. Prioritize lightweight browser rendering and caching/preprocessing on the existing server or available build infrastructure. Implement full remote GPU rendering only if suitable separately available infrastructure is actually verified and authorized. A basic web host serving assets cannot render the interactive world remotely by itself. Keep advanced graphics available independently for stronger devices. Do not promise remote rendering or 60 FPS on unspecified hardware.

### Implementation mandate

This single document supersedes the earlier project prompts. No companion prompt, reference video or chat history is required. Use supplied project assets when available. Do not wait for missing inspiration clips. Never claim to have inspected an unavailable asset. Treat everything below as instructions for the coding agent working inside the actual game repository.

Own the job across art direction, interaction design, graphics, sound, simulation, browser delivery, security and testing. Make changes in the project. Do not return a speculative design document instead of a working implementation. Review decisions from each discipline without generating separate role-play transcripts.

When goals compete, protect working saves, safe asset handling and the player's ability to fly. Prioritize responsive input and uninterrupted scenery. Then spend the remaining budget on lighting, detail, weather and cinematic effects. Keep the interface redesign in scope even if the renderer already looks good. A working low preset and an ambitious high preset may use different techniques while sharing the same identity.

### One-line invocation for the owner

> Read section 00 of Zuerich_RC_MASTER_PROMPT.md first. Execute the whole applicable overhaul, implement each requirement, verify and fix it, and continue until completion. Use concise context and incremental section reads, but spend all tokens necessary for correctness. For a narrower request, follow its route and shared checks.

### Execution policy — Astra 6.3 Low, completion first

Owner uses Astra 6.3 with low reasoning effort. Treat that as the preferred economical default, not permission to reduce scope or bypass checks. Quality and completeness take precedence over saving tokens. Use all necessary context, reasoning, research and tool calls to implement and verify the complete applicable master directive. No artificial token cap, fixed number of edits, mandated short implementation or early stop. If difficult bugs, architecture decisions, rendering defects, security checks or tests require more effort, spend it. Do not claim the prompt can set a model's internal reasoning level or guarantee token consumption.

Be economical with repetition and irrelevant context. Plan a small coherent implementation phase, inspect only relevant paths and dependencies, make changes, run focused checks, interpret failures, fix them and continue to the next phase. Use repository search to find symbols before reading full files; read full files when necessary for correctness. Reuse verified knowledge. Ask only when a genuine missing decision or authorization blocks progress. Continue independent work in parallel where the environment permits. Do not generate long plans, roleplay, repetitive narration or unnecessary code dumps. Do not trade a strong solution for a cheap superficial patch. Prefer actual evidence to lengthy speculative analysis.

Maintain a durable short implementation ledger under the project's documentation or designated working location. Track all applicable requirements by section ID and subtopic, status (pending / in progress / implemented / verified / blocked / not applicable), affected paths, relevant test or evidence and next action. Group related work. Read this ledger after a context reset and only reload the needed sections, current files and failures. Keep a truthful separate record of implemented versus verified; do not mark unavailable hardware tests passed. When the ledger has unresolved work within scope, continue. For a real blocker, document its exact cause and complete every independent applicable task. Close only after the full requested scope has been implemented and relevant verification performed, or after reporting specific unavoidable blockers. The final report should be compact; include changed systems, verification results and concrete limitations.

Never substitute token economy for completeness. Balance effort by risk and complexity: obvious mechanical edits need little discussion, hard bugs and consequential changes warrant deeper investigation. Measure and optimize the actual game, not the length of the response. Use the user's previous decisions as authoritative and avoid re-asking them.

### Context discipline

Store this file as a reference in the project, for example under docs/. Keep only the invocation in any always-loaded project instructions. If the file is pasted into chat or automatically injected, its entire input already counts. Section routing saves context only when you read the file selectively.

Read the index with `rg -n '^## ' docs/Zuerich_RC_MASTER_PROMPT.md`. Adjust the path to its actual location. Read one section with `awk '/^## /{show=($2=="06")} show' docs/Zuerich_RC_MASTER_PROMPT.md`. If shell tools are unavailable use headings and bounded file reads. The shared contract is this section plus 15. For the full job complete every applicable route. Read 17 first for execution order. Section 16 is an optional bibliography. Finish with 15 and 20. For a targeted change limit edits to its dependencies.

| Route | Read in sequence | Evidence to keep |
|---|---|---|
| Baseline and first playable flight | 01, 02, 03, 04, 11, 13 | URL, trace, matched views |
| All menus and HUD | 03, 04, 05 | Input walkthrough, screenshots |
| Website and low-end devices | 02, 06, 13, 14 | Network waterfall, frame times |
| Wrong colour, sun, sky or shading | 07, 08, 09 | Fixed-exposure A/B, moving clip |
| Architecture and living map | 06, 09, 10 | Near, far, revisit and night views |
| MiG‑21, wheels, flaps, camera and sound | 05, 11, 12 | Repeatable input and sound comparison |
| Cross-system implementation | 17, 18, 19 | End-to-end behaviour and asset checks |
| Completion | 14, 15, 20 | Failures fixed, residual risks |
| Technical references | 16 as needed | Check installed version first |

Keep a short working checkpoint of completed sections, changed paths, failing checks, next action and measurement location. Update it at phase boundaries, not after every edit. Search symbols before opening entire files. Never dump lockfiles, generated bundles, binary assets, full traces or base64 into chat. Read the first relevant error and nearby context. Inspect images at useful sizes. Reuse baseline fixtures. Avoid repeating this brief, role lists, plans and diff contents. Spend tokens on implementation, visual comparison and diagnosis. Never skip verification to shorten a response.

## 01 · Audit and first playable flight

1. Find the actual npm scripts, server entry, static root, build output, route prefixes, environment variables and deployment configuration. Identify engine, version, renderer, post stack, loaders, physics clock, audio graph, input mapping, saved state and world sources. Trace one request from browser navigation through the first controllable frame.
2. Record what works. Identify duplicate update loops, stale menus, synchronous map parsing, per-object callbacks, accidental full-world queries, large textures, full-resolution post passes, compilation stalls and UI updates tied to every frame. Confirm with profiling. Treat the reported roughly 0.6 FPS on another PC as a severe symptom with unknown cause.
3. Save matching baseline captures at noon, dusk and night. Include a roofline, a bridge, a tree edge, water and a cockpit frame. Record pose, sun, weather, seed, physical render size, device pixel ratio, quality and build. Include the old menu and HUD. Keep captures outside shipped assets.
4. Choose one existing Zürich waterfront district with varied building heights and greenery. If the exact scene is unavailable, choose an equivalent real project location and say which. Build one continuous loop from the top menu through aircraft selection, launch, low pass, climb, camera change, pause and return.
5. Use that loop to prove corrected colour, one excellent residential block, a coherent tree line, working cloud shadow, cockpit sound and streaming continuity. Generalize the underlying systems to the full playable map. Never deliver a showcase-only street with broken surroundings.

Preserve user modifications. Prefer replacing one subsystem behind its existing interface. Remove old event listeners, styles and render passes only after the replacement works. Keep a single owner for simulation, scene, input focus, audio, asset lifetime and settings respectively. Avoid a framework or engine migration without measured justification.

### Code structure and subtraction pass

Choose the smallest change that gives each concern a single owner. Prefer a modular browser client, a separate asset build step and a thin static delivery server for the current single-player scope. Treat these names as responsibilities, not a demand to move files. Map them onto existing code first.

| Owner | Input and output | Must never do |
|---|---|---|
| App session | boot, home, loading, playing, paused, recovering | Run multiple copies of the frame loop |
| Input | devices and focus → one intent snapshot | Change scene nodes directly |
| Simulation | intent, fixed game step, local surface → previous/current pose and events | Wait for a network call, audio or post effect |
| Aircraft presentation | game snapshot → animated mesh transforms | Mutate gameplay on camera change |
| World | region request → resident geometry and ground readiness | Remove the only support surface during refinement |
| Atmosphere | time, wind, humidity, cloud state → shared sun, density and weather parameters | Run conflicting weather clocks per effect |
| View and audio | interpolated state, active camera and one-shot events → image and sound | Emit a landing thump once per frame |
| UI | intent dispatch, sampled state and settings | Rebuild the aircraft when a panel opens |

One animation-frame owner samples input, advances bounded fixed updates, interpolates a render snapshot, updates the listener and scene, then presents once. Consume each transient event once even when three simulation steps land inside one display frame. Workers return versioned data through a bounded queue. Keep the old rendering backend unless measurements justify a change.

Before removing code, trace imports, lazy loaders, shader references, event registration, stored preferences and build-time asset globs. Capture existing behaviours. Prefer deleting duplicate menu trees, dormant sample scenes, stale listeners, unused post passes, redundant rendering loops and placeholder controls. Verify each removal with production build, cold load, model change and reset. Do not confuse a dynamically referenced asset with unused code. Keep user assets, licences, working saves and unrelated features safe. Avoid a generic plugin system, a second state store or new microservices for a single-player game.

## 02 · One website, explicit division of work

The player opens one URL, chooses an aircraft and flies. No local npm, model conversion, manual file copying, additional app, open developer console or second server address for the player. Preserve the project's Node/npm workflow for developers if present. Serve the actual game and assets, not a promotional shell.

| Place | Work it owns | Critical constraint |
|---|---|---|
| Offline build or server job | Validate permitted source data, simplify footprints, triangulate terrain, generate roof meshes and LODs, bake reusable detail, pack textures and collision chunks | Build once per data version, never repeat city generation per visitor |
| Web host and cache | HTML, hashed JS/CSS, shaders, fonts, decoders, sound, aircraft, terrain manifest and requested chunks | Use the same public origin or a configured asset origin behind the site |
| Browser main thread | Input, menu focus, local game state, camera and frame submission | No blocking network wait inside movement |
| Bounded worker pool | Decode, validate and prepare requested data, where compatible with the engine | Transfer buffers with explicit ownership, avoid cloning large arrays |
| Player GPU | Visible mesh rendering, shading, scalable clouds, compositing | Bound allocations and physical pixel count |
| Optional remote GPU | A separate interactive game session rendered and encoded remotely | Measure latency and cost before adopting |

### Delivery contract

- Use a configured base URL. Resolve nested assets, worker modules, WASM and texture transcoders correctly at root and under a path prefix. Eliminate hardcoded localhost, drive letters and accidental development endpoints. Test a clean second browser over the served URL.
- Keep HTML and the active version manifest revalidatable. Give content-hashed immutable assets long cache lifetimes. Publish dependencies before swapping the manifest. Keep previous dependencies available during transition. Avoid mixing generations across cached tabs.
- Serve correct MIME types, compression for suitable text and binary formats, and real 404s for missing assets. Never return the SPA shell in place of a missing GLB. Verify case sensitivity on a production-like file system.
- Start with the menu shell, selected aircraft preview, minimum sky, spawn terrain and reliable local collision data. Defer unselected models, distant neighbourhoods, high mips where independently available, unused audio and optional effects. Before launch, show actual stages such as “Preparing terrain” and “Loading aircraft”. Use percentages only when a denominator is known.
- Provide retry and back actions. Cancel obsolete requests when switching world. Limit per-origin concurrency and queue growth. Avoid a service worker until its cache invalidation and recovery are tested. Respect provider licences, attribution, quotas and cache restrictions.
- Package launch instructions and a production build check. Use existing deployment authorization only. Never provision paid services, expose credentials or publish a private build without permission.

### Server-first world services and computation budget

Use the server for reusable, expensive world work whenever measured benefit justifies it. The site must remain a coherent single product. Keep real-time presentation and immediate control on the browser, or use the separately evaluated remote GPU option. Never send a network request for each frame or each visible object.

| Subsystem | Server / offline responsibility | Browser responsibility |
|---|---|---|
| Terrain and architecture | Validate permitted map assets, simplify and tile meshes, prepare LODs, bake static material detail | Stream nearby visible tiles, select detail and draw |
| Environment | Generate and version fictional weather presets, atmospheric appearance curves, regional wind direction, time-of-day and precipitation state | Smooth visible transitions, shade, animate foliage/clouds and blend audio |
| Game state | Optional authoritative abstract session state, persistence, asset manifests and bounded validation | Immediate input acknowledgement and presentation from the current valid game snapshot |
| Aircraft assets | Preprocess trusted models and preview textures once, retain content hashes | Load selected model, animate cosmetic parts and dispose replaced resources |
| Diagnostics | Aggregate opt-in performance data where needed | Collect bounded frame, decode, network and resource statistics |

Keep the fictional, entertainment-only controller separate from weather generation, geographic data and visual asset detail. The server may validate and synchronize abstract game values without reproducing the real aircraft's performance or control systems. Never calculate real military flight trajectories, operating envelopes, targeting, weapons, evasion or mission capabilities. Use authored non-operational game parameters. A high-quality world and precise instrument presentation do not require implementation of a real military flight model.

If an existing remote session architecture is suitable, validate transport and session isolation, update messages and stale-state handling. Use compact versioned messages carrying only required state, not scene trees or textures. Bound queued work, validate message size and type, reject invalid values and stop obsolete subscriptions. Prefer caching repeated environment data and updating it at its natural change frequency. Slow weather data can change far less often than a visual frame. Do not give a slow service control over active player input. Test disconnection, latency, hidden tabs and rapid scene changes. Keep a usable local fictional game fallback when the server is unavailable.

Resource selection rule: classify every computation or asset as required now, required soon, optional or unused. Load required now; prefetch required soon within budgets; defer optional; remove truly unused only after tracing dynamic dependencies and testing. Avoid per-frame regeneration of static terrain or building meshes, repeated network decoding, duplicate simulation owners, full-world searches and permanent inactive render loops. Estimate resource savings using before/after measurements. Server work also costs time, memory, electricity and bandwidth; offloading must improve the player experience instead of moving a bottleneck elsewhere.

Technical reference: [MDN WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) — ordinary WebSocket does not provide automatic receive-side backpressure. Bound message ingestion and choose transport based on the existing architecture and measured needs. [MDN requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) — presentation follows the display clock and can pause in background tabs.

### Remote rendering decision

Hosting files on a server does not move WebGL draw calls there. A worker still consumes client CPU. Server preprocessing and visibility-based delivery are the default. Keep input and immediate feedback local for this mode. Never send individual draw commands over HTTP.

If suitable GPU infrastructure already exists, evaluate an optional cloud session through the same website. Run a separate game instance with hardware encoding, browser video/audio playback over WebRTC and a return channel for input. Include session authentication, transport negotiation, network traversal, disconnect cleanup, idle timeout and bounded concurrency. No cross-user state. Do not port engines merely to use a streaming product.

Compare identical turns locally and remotely. Record input-to-visible-response, encode/decode time where available, bitrate, jitter, dropped frames, image smearing around foliage, reconnect behaviour and cost per session. Test weak Wi-Fi. Prefer local rendering when remote latency hurts control. Provide an explicit local fallback. If infrastructure is absent, deliver the complete local path and name the missing dependency. No fake cloud toggle.

## 03 · Visual identity and top navigation

Build the interface around Swiss railway typography, Zürich industrial structures, a worn camera body, early digital motorsport broadcasts and the sparse layouts of a printed alpine field guide. The world supplies the photograph. The interface supplies the crop, the typography and a few tactile controls. Serious, slightly weathered, contemporary in interaction, with the confidence of older equipment.

Use the new reference clips as design direction. The UI comparison clip argues for naming actual materials. The dense city footage shows activity at several distances. The dark street sequence puts small warm practical lights against cool concrete, a damp ground plane and deep entrances. The checklist and terrain clips suggest testing complete interactions and building scalable worlds. Translate those qualities into Zürich. Do not reproduce another game's layout, logos, characters, signage, video overlays or advertising. Treat these as observations from sampled visuals. The sound direction below is an original proposal.

### Composition at 1440 × 900

- Start with a 56–68 px high top rail and 40–56 px side margins, adjusted for text scaling. Put the existing wordmark left, Hangar / World / Settings / Controls across the top and a compact context action right. Align active text with a short vermilion registration line or cut tab. Pair colour with shape and focus.
- Leave most of the viewport to a full-bleed hangar or exterior preview. Place the aircraft to the right with space ahead of its nose. Use a composition aligned to the golden-section grid. The left side carries the current location and aircraft name in condensed type. The primary action in the hangar main menu is Fly (start flight). An unobtrusive lower edge carries actual conditions and relevant input hints.
- When Aircraft opens, the selected plane stays in place while the camera moves into the hangar composition. When World opens, the scene widens. Settings brings down an opaque graphite work surface from the rail. Maintain navigation continuity and keep the same lighting direction.
- Use a deliberate single stepped corner, shallow bevel or pressed edge on active controls. Give graphite a faint powder-coated texture at close inspection, occasional edge wear and fine engraved separators. Distinguish painted metal, frosted instrument glass and paper-white lettering. Keep text and focus rings perfectly clean. Use one small reusable texture or CSS treatment. Avoid full-screen animated noise.
- On narrow screens retain top navigation through a compact labelled selector, place the primary action within thumb reach and respect safe areas. Keep keyboard focus visible when the list scrolls. Test 16:9, 16:10, 21:9, narrow portrait and landscape. Never scale an entire desktop screenshot.

### Golden ratio, composition and visual rules

Use the golden ratio as an art-direction grid, not as a rigid sizing algorithm. φ=(1+sqrt(5))/2≈1.618; complementary shares are 38.2% and 61.8%. At 1440×900 the vertical anchors are x≈550 and 890 px, horizontal anchors y≈344 and 556 px. Apply these within the usable content area after accounting for safe margins and the top rail. Use the grid in the title screen, hangar hero, environment preview and loading composition. Place the main visual focus near a golden-section intersection, reserve supporting text and controls in the smaller region, and align the horizon or large silhouette with another anchor. Design for the actual image, aspect ratio and aircraft shape; do not distort the model or crop essential controls to force a ratio. Inspect thumbnails, grayscale and actual viewport captures. On narrow displays use intentional stacking; retain hierarchy, reading order and focus.

- Alignment: shared baseline, optical margins, consistent spacing scale, deliberate grouping. Use a single dominant action per screen, legible secondary actions and minimal decoration.
- Colour: near-black, graphite and off-white as foundation; one controlled vermilion accent. Use greens and blues naturally in the world; avoid green text on blue or similarly low-contrast UI combinations. Test luminance contrast rather than banning hues categorically. No colour-only state indicators. Check red/green distinction, bright-sky HUD and dark hangar.
- Contrast: WCAG AA target 4.5:1 normal text, 3:1 large text and relevant non-text control boundaries/focus. Measure actual composited backgrounds. Give text a subtle local backing where rendered scenery varies. Respect focus order, keyboard access, text scaling, controller navigation and reduced motion.
- Form: narrow bevels and fine texture; no arbitrary glowing outlines. Keep typography and numerical readouts consistent. Use safe readable line lengths and real labels. Do not turn the golden ratio, 8px grid or accent rules into decorative visible numbers.
- Verify at 1440×900, 1920×1080, ultrawide and supported narrow viewports. Check text at 200% zoom, focus, clipping, disabled states, fast transitions and actual readability over day/night scenery.

### Palette and type

| Role | Starting value | Treatment |
|---|---|---|
| Black and recess | #08090B / #101216 | Near-black with separation |
| Painted panel and cut edge | #191C21 / #343941 | Matte, narrow highlights |
| Primary and secondary type | #F2F3F5 / #90969F | Verify on the actual backdrop |
| Vermilion and pressed red | #E5232D / #8C1820 | Selection, action, exceptional attention |

Use a condensed grotesque for large location names, a legible sans for controls and tabular digits for live data. Prefer a family with suitable widths and numerals. Bundle licensed fonts, subset carefully for Zürich, German and existing languages. Keep mixed-case sentences in dialogue. Use uppercase sparingly for short commands. Start with 14–17 px control text, 12–14 px secondary data and fluid display sizes. Preserve readable focus at 200% zoom. Check normal text for 4.5:1 contrast and large text for 3:1. Do not assume white on the chosen red passes for small labels.

Reject the generic dashboard look. No compulsory cards, three-column feature grids, gradient blobs, glowing dots, sparkle icons, numbered marketing panels, fake telemetry, decorative coordinates, random italics, pill labels, giant centred modal menus, gratuitous arrows or scroll reveals. Use a rule, edge or texture only when it separates information, indicates state or explains a material.

## 04 · Screen behaviour and interaction

| Screen | What the player does | Completion check |
|---|---|---|
| Main menu | Open directly into the interactive Hangar, with title and Fly action | No separate title screen or automatic flight; cold and returning visits preserve choice |
| Hangar | Rotate, zoom, inspect, choose livery, import or remove local model, configure world and press Fly | Selection survives reload; one Fly action starts loading |
| World | Move between real available regions, change weather and light, preview | Preview and launched world agree |
| Controls | Remap, invert axes, set sensitivity and dead zones, resolve conflicts | Keyboard-only and gamepad-only round trips |
| Settings | Full player-owned configuration console with Basic/Advanced, search, profiles, graphics, performance, camera, world, gameplay, controls, interface, audio and accessibility | Every option has a verified effect; Apply, cancel, reset, save and restore are distinct |
| Loading | See truthful stages, cancel or retry a failed tile | No stuck overlay or duplicate flight |
| Pause | Resume, restart, change aircraft, open settings or return to hangar | Flight input remains suspended while navigating |
| Recovery | Understand what failed, retry or return safely | No lost imports or permanently captured pointer |

Use a real navigation state machine. Escape closes the innermost layer and restores the invoking focus. Release pointer lock on pause. Reacquire it only through an appropriate user gesture. Suppress stale held keys after tab loss or controller disconnect. Never let one press activate two screens. Offer Exit only in a platform that can actually close the game.

Design default, hover, focus, pressed, selected, disabled, empty, busy, offline, denied, interrupted, error and recovery states. All controls must have an effect. Use semantic browser controls when practical. Preserve accessible names, visible selection, controller focus order, reduced motion, readable subtitles and independent volume sliders.

Use immediate pressed feedback, 100–180 ms selection changes, 180–300 ms panel transitions and up to 500 ms for a meaningful scene move. Let rapid navigation retarget a transition from its current position. Never queue five moves behind a fast player. Under reduced motion use cuts or short fades. Limit idle menu rendering and suspend duplicate world updates.

### Player-owned settings console

Build a substantial, dedicated configuration console accessible from the hangar and pause. Keep the game-specific typography, precision dials, material textures and top navigation. Use a clearly ordered category rail with a responsive detail pane, current value, readable description, default marker and inline preview when useful. Place Apply, Cancel and reset at a consistent edge. Offer Basic and Advanced views, instant search, keyboard/controller focus and a clear way back. No decorative controls with no effect.

Every setting must be registered centrally with a typed identifier, category, label, description, supported values or bounds, default, dependency/capability constraints, cost classification, apply policy, persistence and reset behaviour. The registry drives the UI, import/export and validation. Use the existing state owner to avoid parallel settings implementations. Show unsupported controls as unavailable with a concise explanation or omit them where irrelevant. Never silently accept a setting the renderer ignores.

| Category | Options to implement wherever supported |
|---|---|
| Display | Window/fullscreen, native output resolution readout, internal render scale, device pixel ratio cap, FPS cap, UI scale, aspect-ratio handling, safe-area margins |
| Geometry | Terrain detail, building mesh detail, roof geometry detail, vegetation mesh detail, aircraft mesh/detail cap, world draw distance, mesh LOD bias |
| Materials | Texture quality, anisotropic filtering, mip bias within safe bounds, normal map detail, surface roughness detail, close facade and cosmetic interior detail |
| Lighting | Sun shadow quality, shadow range, contact shadows, indirect appearance quality, ambient occlusion, reflection quality and range, sky lighting quality |
| Atmosphere | Cloud quality, volumetric fog quality, sun shafts, cloud shadows, rain appearance, visibility of atmospheric effects, water surface and reflections |
| Vegetation | Density, far canopy coverage, tree detail, ground foliage, wind animation quality, vegetation shadow quality |
| Image | Anti-aliasing method where supported, sharpening, exposure bias, contrast, saturation, tone mapping where supported, bloom, motion blur, heat distortion, optional vignette |
| Performance | Preset, target FPS, adaptive quality, minimum resolution, individual adaptive locks, streaming distance/detail, memory budget preset, upload scheduling preset, diagnostic overlay |
| Camera | Cockpit/chase/wing/free-view preferences, independent field of view, follow distance, orbit sensitivity, damping, horizon comfort, camera sway, shake, motion blur, opening transition intensity, recenter behaviour |
| Controls | Keyboard and gamepad action bindings, axis inversion, sensitivity, dead zones, response curve preview, modifier conflicts, reset individual bindings, device reconnect |
| Gameplay | Fictional game response presets, optional assists, game hints, pause-on-focus-loss, preferred starting view, reset behaviour, cosmetic animation preferences |
| World | Available fictional scenic regions, daylight and sunset presets, time hold, weather presets, cloud coverage, visual fog/rain intensity, optional authored ambient wind cues |
| Interface | HUD mode, individual instrument visibility, dial scaling, number formatting, units, tool rail visibility, tooltip delay, captions, notification quiet mode |
| Audio | Master, engine ambience, wind, environment, mechanical, UI and optional music levels, dynamic range, output mute, pause audio policy |
| Accessibility | Reduced motion, reduced flashes, text scale, high-contrast controls, non-colour state cues, readable focus, captions, comfortable camera options |
| Data and diagnostics | Saved profiles, versioned settings export/import, reset category, reset all settings with warning, clear only selected disposable caches, actual quality/runtime status and test results |

Keep all gameplay values fictional, and distinguish visual settings from controls/game state. Quality toggles must not silently change game movement or player control. Do not expose real aircraft operational parameters, actual airport procedures or performance tables. No unbounded arbitrary numeric inputs or debug controls that bypass validation.

### Advanced graphics menu and performance workshop

Organize graphics into General, Geometry, Lighting, Atmosphere, Vegetation, Post-processing and Performance. Presets are coherent tested combinations. Start with Automatic, Potato, Low, Medium, High, Ultra and Custom. Add optional Cinematic for visual capture, clearly marked as potentially expensive. Expose FPS and physical render-size readouts. Mark individual modifications as Custom. Preserve manually locked values during adaptive operation.

Use small comparison previews where they communicate a setting: tree silhouette near/far, rough versus reflective water, shadow resolution, cloud quality or a material detail crop. Reuse a small cached/render-on-demand sample from the actual game. Never spawn independent full scenes for every settings row. Provide an optional full-scene A/B preview with fixed camera and seed. Pause preview rendering when hidden. Use screenshots or cached thumbnails for expensive comparisons. Never invent preview differences or benchmark results.

For each expensive option show a short plain-language cost category (CPU, GPU, memory, network, or mixed) based on expected architecture, clearly distinguished from measured impact. If performance counters are available, display actual results from a repeatable opt-in benchmark, including median and tail frame times. Show active adaptive changes and capabilities. Keep a high-quality Manual mode where the system never overrides opted-out settings. A compatibility fallback must be transparent, reversible where possible and independent of the chosen play style.

Settings application policy:
- Immediate: sound, UI scaling, subtitles, basic colour grading and other inexpensive compatible changes. Apply live and revert on Cancel.
- Deferred and grouped: texture rebuild, render targets, mesh detail, world streaming and expensive renderer changes. Apply once to the pending draft; avoid frequent reallocation while dragging a slider.
- Requires reload or restart only for genuine technical dependencies. Explain the reason and preserve the committed state.
- For fullscreen/resolution changes that might impair visibility, use a timed confirmation and restore last known good values if declined. Browser fullscreen depends on a user gesture. Do not promise OS-level display or refresh changes a website cannot make.

Resolve conflicts explicitly: render scale versus device pixel ratio, anti-aliasing availability, shadow/lighting dependencies, disabled bloom strength when bloom is Off, optional distortion on low presets, locked quality settings versus adaptation. Preserve user preference even when a current device cannot use it, and show the effective runtime value. Reset individual controls, categories and all settings separately; reset settings must never delete saved aircraft or locations. Validate imported versioned JSON locally, reject unknown or malformed values safely, support migration and avoid executing imported data. Store profiles locally unless explicit sync already exists. Offer plain-language descriptions and an explanation link from Help.

Verification matrix: change every visible control and confirm its effect; reload; reset one; reset category; cancel and apply; switch preset; lock and adapt; import/export; migrate a previous save; simulate unavailable renderer features; test low memory, hidden tab and reduced motion. Test live settings from pause and hangar without losing aircraft selection, camera state, control bindings, or the ability to fly. Check menu responsiveness and performance on low-end hardware. Do not call a control implemented until its runtime effect is observed or verified by an appropriate integration test.

### Sublime, joy and exploration

Build the sense of vastness through framing, layered distant silhouettes, small foreground detail, realistic light and a continuous moving perspective. Create different emotional rhythms within the same world: quiet high views, bright open valleys, warm reflections, shaded industrial architecture and impressive mountain silhouettes. Natural scale and parallax create perceived speed. Do not use permanent camera shake, excessive colour grading or intrusive effects as substitutes. Preserve the optimism and free exploration the owner associates with Steep. A strong sequence can move from stillness inside the hangar, through a sunlit opening, to open terrain and a broad sunset without scripted goals.

Design difficulty profiles as fictional entertainment choices: relaxed (more automatic game assistance), balanced (the normal experience) and challenging (fewer fictional assists and more player control). Allow Custom combining individually enabled supported assists. Do not tie graphical quality, map access, aircraft skins or the exploration experience to difficulty. Explain effects through Help, save profiles and test switching without lost settings. Use normalized game values and abstract response curves; no real military aircraft handling parameters or procedures. The same aircraft artwork can accompany all profiles.

### Calm discovery — the reward is in the world

Design for voluntary curiosity, quiet concentration and moments of wonder. The player should sometimes fly for several minutes with only wind and subdued engine ambience. The environment itself provides variety: warm sun breaks through cloud, mist reveals a ridge, an unfamiliar tower changes the skyline, snow transitions to forest, and a new lake opens up beyond a hill. Make each region visually distinct. Keep scenery coherent on revisit.

- Reward exploration through discoveries and mastery of intuitive fictional controls. Let the player choose goals, direction and duration. Provide strong contrasts in weather, landscape, architecture, lighting and sound density. Introduce changes gradually, with believable spatial continuity.
- Use optional, minimal place or environmental context when an invented scenic region is entered, or a player requests it. Keep it unobtrusive and disableable. No forced routes, objectives, markers above buildings, checklists of targets, timed tasks, streaks, currency, loot, random reward schedules or compulsion-oriented design.
- Add genuine small surprises in environmental art: unique roof silhouettes, seasonal foliage, a quiet cloud opening, an expressive water reflection or a distinctive original landmark. Prefer handcrafted variations alongside procedural breadth. Do not try to artificially trigger or quantify dopamine release. Measure actual player feedback about curiosity, agency, calm, comfort and desire to explore.
- Give quiet periods space. Avoid continuous music, exaggerated sound effects, unnecessary tutorial messages and loud discovery stingers. If optional ambient music exists, keep it subdued, licensed and separately controllable.
- Encourage creative art direction. Prototype several distinctive compositions in a bounded test scene. Reject bland choices when there is a demonstrably stronger alternative. Compare measured performance, comfort, readability and atmosphere. Take aesthetic risks through original framing, light, materials, typography and contrast; keep resource budgets, player control and accessibility dependable.

Research anchors: [Jennett et al. (2008), Measuring and defining the experience of immersion in games](https://www.sciencedirect.com/science/article/pii/S1071581908000499) — assess engagement and perceived immersion rather than assuming a particular effect guarantees it. [Empowerment contributes to exploration behaviour in a creative video game](https://www.nature.com/articles/s41562-023-01661-2) — evidence in a different type of game suggests empowerment can contribute to exploration; treat transfer to this flight game as a testable design hypothesis. Use short voluntary play sessions to assess whether players understand the controls, feel comfortable and choose to keep exploring. No hidden psychological manipulation or neurochemical claims.

### Game psychology and visual language

Apply self-determination theory as an experience design principle. Research links game enjoyment to feelings of autonomy and competence; prioritize choice, understandable feedback and learnable depth. Use these findings to support voluntary exploration, not to maximize compulsive play. The player's reward is the experience of flying, observing the environment and becoming comfortable with the controls. No streaks, pressure timers, manipulative rewards or forced tutorials.

| Principle | Application | Verify |
|---|---|---|
| Autonomy | Free direction, weather choice, optional assists, hide HUD, return to hangar freely | No task gate or forced camera sequence |
| Competence | Consistent fictional game response; meaningful controls with clear feedback; optional explanations | Player can understand observed changes without guesswork |
| Informational hierarchy | One dominant action, grouped options, clear labels and stable values | New player identifies Fly, Aircraft, World, Help and Back immediately |
| Recognition | Familiar original symbols paired with labels/tooltips and contextual controls | User doesn't memorize hidden shortcuts |
| Error recovery | Visible status, cancel, retry, reset, restore defaults | No accidental stranded state |
| Immersion | Continuous scene, realistic material contrast, coherent sound and gentle motion | No unnecessary interruptions or repeated prompts |

Colour and shape: charcoal and warm off-white establish calm structure; a controlled vermilion accent communicates one selected action or relevant state. Blues and greens belong naturally in the landscape. Use contrast, relative brightness, composition and text to communicate status. Do not make unsupported claims that specific colours guarantee emotional responses. Use circles for round instruments, straight alignment and restrained bevels for controls, and distinct state symbols for exceptional status. Avoid undifferentiated rectangles and visual clutter. Check actual readability and user comprehension in the running game.

Research: [Ryan, Rigby & Przybylski, The Motivational Pull of Video Games (2006)](https://www.rochester.edu/warner/lida/wp-content/uploads/2022/11/02bfe513dd59366750000000.pdf); [Player Experience of Needs Satisfaction](https://selfdeterminationtheory.org/player-experience-of-needs-satisfaction-pens/); [Nielsen Norman Group heuristic summary](https://media.nngroup.com/media/articles/attachments/Heuristic_Summary_compressed.pdf); [W3C contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Translate findings into testable interface decisions; avoid inventing psychological effects or user study results.

### Mandatory opening flow — the hangar IS the main menu

BOOT → HANGAR MAIN MENU → FLY (readiness and smooth camera handoff) → PLAYABLE GROUND STATE.
FLIGHT → PAUSE → RESUME or HANGAR.
SETTINGS, AIRCRAFT, WORLD, WEATHER and HELP return to their invoking context.

No separate title page, Play gate, splash cinematic or empty web dashboard. Initially show the actual 3D hangar scene, selected aircraft, title, top navigation and the primary Fly action. The aircraft rests on its wheels. The player may inspect and orbit it immediately when the local model is ready. Background prepare nearby fictional world assets with measured budgets. Show initial loading only when needed. Keep the old-school industrial hangar architecture and modern precision instrument design consistent.

HANGAR: put the selected aircraft at the visual centre of interest. Use independent orbit and zoom with an art-directed starting composition. The compact top rail links Aircraft, World, Weather, Settings, Controls and Help. Keep Fly evident within the golden-section layout. Configuration remains optional. Hold the last valid choices. The main menu and ground gameplay use the same scene, transforms, assets and lighting.

FLY: press once. Confirm readiness of required local resources. If not yet ready, retain the actual scene and show small truthful status, cancel/retry and resource progress. When ready, blend into the rear chase view using section 11. Do not force a wait for a decorative sequence. Enable input at the beginning of the handoff and allow immediate camera interruption. Start stationary inside the fictional hangar, then let the player freely move through the game-space exit. Keep ordinary exploration uninterrupted.

RETURN: safely exit the current game session into the hangar with remembered choices and an efficient reuse of loaded assets. Never begin flight automatically. Test cold visit, reload, inspection, Fly, camera interruption, cancel loading, pause, return, model switch, settings/back and device reconnect.

### Classic Zürich-inspired hangar — one continuous playable space

Build an original fictional historic-style aviation hangar inspired by the architecture and industrial heritage of the Zürich region. Use original or appropriately licensed visual references. It belongs to the fictional game environment, not a surveyed reproduction of a real airport building, access layout or taxi route. Do not use exact real-world airport infrastructure or access details. The result must read as a genuine space rather than a backdrop for the menu.

- Construct a clear-span interior with real mesh walls, aged steel trusses, roof purlins, industrial glazing, large sliding doors, weathered concrete floor, restrained signage, painted equipment, workshop cabinets and sparse period-appropriate props. Use structural rhythm, believable scale, surface thickness, contact shadow and warm/cool light contrast. Use the aircraft's rendered bounds to frame the fictional space.
- The hangar is a real 3D scene from which the aircraft can move into a fictional outdoor apron of the game world. Establish coherent ground mesh, clear door opening and continuous visual and collision representation. Never replace indoor-to-outdoor transition with an unrelated cutscene or teleport. Keep the movement model fictional and game-oriented. Do not reproduce actual airport procedures.
- Allow inspection while stationary. Use independent look/orbit, zoom and camera switching. Pressing Fly enables the playable ground state inside the same hangar. Select a valid default, prepare the outdoor region in advance, then let the player explore freely.
- Animate hangar doors with authored geometry and a reversible game interaction if present. Treat frames, rails and doors as distinct meshes. Keep camera and movement outside solid meshes. Use actual readiness state and provide optional explanatory feedback for a blocked game action.
- Light interior with coherent skylight, warm practical fixtures and cool shadows. Through the open door show the actual game sky and the nearby outdoor scene. Fade exposure naturally when crossing the threshold; preserve material colours. Avoid a white blown-out portal, a static photograph in the doorway or a fake room behind the aircraft.
- Optimize with shared structural meshes, repeated instances, atlased props, baked local indirect appearance where useful and bounded dynamic lighting. Cull props and interior groups when no longer relevant; retain the nearby exterior while approaching the opening. Avoid simultaneous duplicate preview and flight scenes.
- Verify direct hangar main-menu entry, stationary inspection, uninterrupted rear-view camera handoff, opening transition, continuous exit, return, camera rotation, pause, input focus, lighting transition, frame times and resource cleanup. No camera cuts imposed by the game. A voluntary view switch remains available and may blend smoothly.

### HELP · explanations on demand

Add a clearly labelled Help / Controls button to Home, Hangar, Pause and the summonable in-flight rail. One action opens a structured reference overlay with searchable sections for game controls, fictional flight behaviour, camera/free look, ground movement, gear/flap animation, instrument meanings, settings, weather, graphics, custom model import, saving, retry and reset. Explain actual assigned keys and controller bindings from shared configuration; never hardcode stale mappings. Provide a short plain-language explanation for each gauge and accessible text for every icon. Keep help scoped to the game's fictional controls, not real aircraft operation or airport navigation. Include optional diagrams of the game UI and brief examples of expected game feedback.

Use a clear hierarchy, keyboard/controller focus, readable typography and Back/Close. Opening help pauses or safely suspends game input according to existing pause rules, and closing restores focus without a camera jump. No forced tutorial. Test help on first visit and after remapping.

### Loading screen — art direction, real progress and handoff

Replace the current loading screen completely. The player is already entering the game from the moment Fly is pressed. Use a single full-bleed cinematic composition from the game's own environment or a cached, licensed render of the selected region. Art direct the shot with the aircraft silhouette, a low horizon, atmospheric depth and restrained evening light. Give the image room to breathe. No generic spinner in the centre, skeleton dashboard, progress card, arbitrary tips, fake system logs, decorative coordinates or constant pulsating glow.

- Carry the existing top-rail typography, graphite surfaces, vermilion accent and finely textured edges into loading. Use one prominent location name and one compact status line near the bottom edge. Place a thin, well-aligned progress track beneath real progress. Show a percentage only when the measured work has a meaningful denominator. Never invent numbers or stall at 99% because another subsystem is not ready.
- Keep an inexpensive static composition for cold boot and weak devices. Once ready, optionally introduce a very slow, bounded camera drift or atmospheric movement. Avoid animated video downloads, heavy effects and a continuously rendered second 3D scene competing with world preparation. Never delay a playable flight to finish decorative animation.
- Compose the first shot, loading view and actual starting view with related horizons, colours and focal emphasis. Preserve the selection and carry the visual language through the transition. At readiness, settle exposure and fade the loading layer away in roughly 200–350 ms, or cut immediately with reduced motion. Player input becomes available as soon as the ground and aircraft are ready.
- Distinguish opening the site, preparing a flight, changing regions and recovering a failed request. In flight, background streaming should remain invisible during normal play. Use a compact status only when necessary. Full-screen loading must never interrupt ordinary exploration.
- Define explicit readiness conditions for world, player model, input and required resources. Use truthful stage names. If total work is unknown, use a restrained moving indicator with the actual stage. Keep cancel, retry and return available. Never fake a countdown or make the player wait for optional distant assets.
- Check cold and warm starts, low-end graphics, slow connection, cancellation, retry, missing assets and rapidly repeated Fly clicks. Record click-to-interactive time. The loading screen must remain visually composed, responsive and truthful under every condition.

## 05 · HUD, external views and custom aircraft

Keep menus at the top. In flight collapse them to a discreet, summonable rail. No persistent website header covering the sky. Keep the centre clear and the aircraft silhouette readable.

- Minimal shows speed and altitude at the lower edges with units.
- Standard adds heading, throttle and the orientation information needed for play.
- Technical adds verified game data, optional frame-time graph and streaming diagnostics.
- Cinematic hides all overlays, including debug counters. Provide an independent accessibility override for captions.

Use a stable digit width and update numerical text only when it changes. Smooth animated indicators separately. Choose a local backing or fine outline for clouds, snow and night rather than washing out the scene. Identify altitude reference and speed units consistently. Never show nonsense precision.

Keep external views silent except for the world and aircraft by default. If existing optional radio accessibility settings are retained, leave chatter off. No new dialogue system. Let the player sit with the wind and engine. Keep confirmations inline unless data would be lost.

### Instrument design — Swiss watchmaking × racing × aviation

Use the supplied screenshot as evidence that circular dials, a compact collection of tool icons and an unobstructed centre suit exterior flight. Create original instrument graphics, icon shapes, spacing, navigation behaviour and compositions. Do not reproduce the screenshot's layout, instrument scales, colour arcs, toolbar or proprietary graphics.

Design an original visual language informed by precision mechanical watches, automotive rev counters, Swiss editorial typography, brushed instrument metal and aircraft museum imagery. Treat every dial as a carefully composed instrument with a mechanical centre and a contemporary digital readout.

| Element | Design |
|---|---|
| Primary instrument pair | Two restrained circular gauges placed along the lower visual edges on a shared baseline; retain a clear view of the aircraft and horizon |
| Heading | Compact peripheral ring or tape integrated into the instrument group, no unrelated decorative compass |
| Secondary instruments | Smaller linear indicators with clearly labelled fictional game data; only expose values implemented by the game |
| Numeric display | High-contrast tabular figures; consistent decimals, units and rounding; align labels and numbers to a shared grid |
| Gauge marks | Fine evenly spaced ticks, a slightly heavier major mark, restrained circular geometry and clearly distinguished scale labels |
| Needle | Original narrow tapered silhouette, clear pivot, minimal mechanical rim and precise state interpolation; no springy wobble |
| Tool rail | A slim summonable strip aligned to the golden-section composition; original icons for camera, HUD, world, weather, sound, controls and settings |

Create the gauges in vector geometry, lightweight canvas or the existing UI renderer. Use an independent art-directed palette based on the existing black, graphite, off-white and vermilion identity. Mark tick hierarchy with weight and length, not unnecessary colour. Use subdued amber only for a meaningful game alert where required. Keep all small text legible against daylight, snow and night. Avoid copying actual military cockpit faces, real operational ranges or limit markers. Gauges represent fictional game values, with clearly understood labels. The default Standard HUD shows only the primary values and essential game state; Minimal and Cinematic remain available.

Build an original icon set with consistent optical size, stroke weight, filled/outlined states and recognisable metaphors. A camera aperture, a weather cloud, a world symbol and simple control dial can each be drawn as a distinct abstract glyph. Illustrate a single selected tool in vermilion with a restrained pressed movement. Include accessible label, tooltip, focus, touch target and controller selection. Avoid tiny icons with hidden meanings. The tool rail collapses during flight and opens with one input; it must never alter the aircraft's game direction.

Animation requirements: interpolate the displayed needle angle independently from the underlying game value. Use shortest wraparound motion for a circular heading display. Avoid overshooting numeric bounds, resetting at every render, multiple loops or numbers rolling through intermediate false values. Update digital figures when the rounded value changes; apply a single smooth transition to the needle and selected icon. Keep animation timing consistent across displays. Test reduced motion, large text, keyboard focus, controller focus, asymmetric screen ratios, bright sky and fast camera rotation.

Make precision tangible: consistent fine ticks, exact baseline alignment, balanced golden-section spacing, small functional material details and a crisp centre pivot. The visual dynamic should come from the instruments responding to the game, the passing world and the changing light. Do not add artificial speed-line noise or a giant cluster of permanent panels.

### Expanded aircraft collection, import workshop and creator kit

Keep MiG‑21 as the initial visual aircraft where the approved unarmed asset is available. The owner wants a larger user-managed collection. Improve the existing import pipeline rather than replace working functions blindly. Present the hangar as a browsable aircraft library with clear model selection, thumbnail, name, visual variant/livery, import status and optional model detail. Use a compact list or rail plus one active 3D preview; avoid rendering a separate live scene for every model card. Persist user-created collections and per-model preferences. Do not force all models into memory.

Import workshop flow: Select file → validate → bounded decode → inspect model → visual scale/orientation calibration → optional seat camera and cosmetic rig binding → save or cancel. Preserve the previous aircraft until the new model is validated and confirmed. Cache static thumbnails. Provide clear feedback for missing textures, unsupported components, fused geometry, invalid bounds, oversized assets, unavailable cockpit and unsupported visual clips. Offer remove model with confirmation and restore default aircraft without deleting unrelated preferences. Follow all existing import security controls.

Allow users to create their own original unarmed cosmetic aircraft models using AI or a 3D tool. Include a prominent clearly labelled **Create your own aircraft** action inside the collection/import view. It opens help with a direct download of the Markdown template under a static, same-origin asset path, for example `/docs/Zuerich_RC_AIRCRAFT_CREATOR.md`. Bundle the actual file in the build; check the URL returns Markdown rather than an SPA fallback. Provide Copy prompt and Download MD (no external AI integration or mandatory model upload). Explain that the player can supply visual references to ChatGPT or a 3D authoring tool, export a supported self-contained GLB and import it into the hangar. Do not claim ChatGPT created a binary if only text or images exist. The template is included verbatim below so this master document is sufficient even when the separate file is missing. Use the template as content, not as executable code.

### Personalization — original visual identity

Allow per-aircraft original liveries through paint colour, secondary colour and permitted texture overrides or existing livery selections. Keep original textures recoverable. Store lightweight material configuration or user-owned local texture assets with validation and bounded dimensions. Preview changes on the currently selected model and provide reset. Never duplicate the whole mesh solely to change paint. Do not add real military identifiers, combat markings or unauthorized branded assets as a requirement.

Add optional global interface themes and instrument preferences, based on the existing Swiss industrial design system. Offer accent colour, contrast mode, instrument size, selected dial style and per-gauge visibility. Preserve readable contrast, keyboard focus and non-colour status cues. Ensure all themes retain proper hierarchy, tabular digits, clear units and safe HUD placement. Do not apply UI colours to the rendered world. Keep default treatment black/graphite, off-white, red accent and restrained instrument texture. Persist and reset theme independently from gameplay or imported assets. Default HUD visibility remains the existing Standard choice until the player selects another supported mode; do not remove the Minimal, Technical and Cinematic modes.

### Detailed visual cockpit

Each eligible model should have a convincing 3D visual interior, optionally authored as a separate optimizable mesh: canopy frame, seat, panel surfaces, neutral generic game dials, restrained surface wear, matte paint, visible material edges, correctly layered glass and readable shadows. Keep the geometry light and near-view detail focused. Map generic game gauges to the same validated game snapshot as the HUD. Animate needles and visual indicators smoothly. A cosmetic control may move according to fictional player state, with visually plausible response. Do not replicate actual military cockpit instrument scales, functional switches, real avionics, diagrams or operating procedures. Do not implement a real cockpit trainer. If the imported model has no cockpit, offer clear exterior-view fallback and preserve its metadata.

Render cockpit only when useful, keep unneeded outer/inner details culled or on appropriate LOD, and keep transparency, reflections and shadow cost bounded. Check frame/camera clipping, glass readability, movement interpolation, instrument contrast, near detail at low and high quality, screen-space effects and resource cleanup after changing aircraft.

### Map scale and nighttime liveliness

Support a large fictional scenic world with player-selectable quality and streaming range; allow a compact scenic-area configuration or larger available world extent where supported without requiring a separate map screen. Place optional world-size/range choice in the World/Graphics settings and make its trade-offs clear. Keep orientation through visible environment and generic game instruments. Never claim infinite or exact real-world coverage. Adjust streaming and geometry LOD, not the underlying fictional game movement.

Night should retain a living visual identity without excessive client CPU, GPU or memory use. Use stable procedural window occupancy, batched emissive meshes, a bounded local light pool, lightweight wet-surface reflections, distant light clusters and sparse generic decorative movement where useful. No individual light or independent AI for every window or vehicle. Derive far decorative state from world time; avoid inactive updates and never reconstruct sensitive infrastructure or precise access routes. Profile night, day, dense windows and wet reflections separately; preserve coherent silhouettes and readable road/park light at low tiers. Make density and visual quality configurable. Reduce expensive effects first; never allow optional visual detail to block input or streaming.

### Import contract

Prefer self-contained GLB. Support glTF with explicitly selected local sidecars. Resolve relative paths within the selected bundle, reject traversal and unsolicited external URIs. Validate structure, decoded sizes, node count, texture dimensions, supported extensions and finite transforms before expensive work. Apply bounded decode time and memory. Handle missing data gracefully.

Normalize the preview using bounds after transforms. Preserve original data, allow forward/up correction and scale preview, centre the pivot and store per-model camera and cosmetic attachment settings. Use the same fictional game controller, collision abstraction and input bindings for every skin. Provide a sensible external view if a model has no cockpit. Keep imports local by default, version persistent records and handle storage quotas. Remove preview resources, object URLs and GPU allocations on replacement without disposing shared resources. Test valid, rotated, tiny, oversized, corrupt and missing-texture models.

## 06 · Stream the world before it enters the frame

Use a hierarchy of spatial chunks compatible with the current engine. Borrow the parent and child refinement model from 3D Tiles where appropriate. An existing lightweight custom format is fine. Do not add a second full geospatial runtime merely to obtain culling.

### Build and request

1. Establish a single geographic transform, metre scale, height datum, origin and axis convention. Test known joins between lake, roads, bridge decks and terrain. For large distances use local tile coordinates or a coordinated origin shift. Shift camera history, particles and collision consistently.
2. Generate a compact spatial index. Each entry should expose stable ID, version, bounds, geometric error, available detail levels, dependencies, estimated decoded cost and content location. Share material libraries across chunks. Keep large per-building details out of the startup index.
3. Load reliable coarse coverage first. Rank refinement by projected error, visibility, distance, time until visible, and request cost. For a perspective camera an initial pixel estimate is world error times render height divided by twice the distance to the nearest relevant bound times tan(vertical FOV / 2). Use consistent units, clamp near-zero distance and account for changing resolution.
4. Keep a small safety ring around the player plus a forward corridor based on measured request, decode and upload latency. Expand for camera turns, sideways looks and rapid movement. A camera frustum decides what to draw now. A wider predicted area decides what to prepare next. Never make trees wait for direct contact with the view.
5. Maintain independent bounded queues for fetch, decode and GPU upload. Deduplicate in-flight work by version and ID. Drop late results using a generation ID. Abort obsolete requests when doing so actually saves work. Stagger uploads over frames. Prioritize the spawn region and nearby surface continuity above distant cosmetic assets.
6. Use separate refine and coarsen thresholds. Retain parent coverage until replacements are drawable. Stitch boundaries, prevent coplanar overlap and avoid transparent double draws when fading. Keep the previous region briefly behind the player for a quick reverse look.
7. Track compressed bytes, decoded CPU bytes, estimated GPU residency and pinned resources separately. Evict unused data by cost and recency. Release buffers after transfer only when no live consumer needs them. Never evict the only available ground under the player.

Verify with a fast pass along the lake, a sudden 180-degree look, a return to the same block, a world switch during loading and a simulated slow connection. Look for seams, object bursts, long tasks, memory growth and missing silhouettes. When bandwidth collapses, keep coarse scenery and display a quiet status. Never let a network stall freeze the controls.

## 07 · Repair colour and shading before grading

Target the quality of sun, sky separation and readable indirect light the owner associates with Fortnite Chapter 4. Borrow the relationship between warm sunlight, open cool shadow and dimensional clouds. Keep Swiss materials, believable architecture and original models. Do not assume Unreal features are present in a browser engine.

### Diagnostic order

1. Freeze time, camera, seed, exposure and weather. Save current output. Disable bloom, vignette, colour filters, motion blur and temporal processing. Build a temporary neutral view with an 18% grey reference, white plaster, dark asphalt, painted metal, grass, glass and a rough and polished sphere.
2. Check colour metadata at every boundary. In a linear workflow decode colour inputs such as base colour and painted emissive maps appropriately. Keep normal, roughness, metalness, occlusion, height and masks as data. Respect loader-provided metadata. Check custom shaders, sky textures, render targets and imported models independently.
3. Verify linear lighting calculations, compositing and supported intermediate precision. Inspect whether the renderer, post chain or custom shader already applies tone mapping and output conversion. Apply each intended display transform once. Keep the UI out of scene exposure, blur and bloom. In Three.js check the installed release and final output pass before setting renderer flags.
4. Inspect flat albedo, normals, tangents, roughness, direct light, indirect light, shadow mask, ambient occlusion, emission and final colour separately. Reverse winding, broken normals, incorrect normal-map orientation, negative object scale and duplicated occlusion can all resemble bad lighting.
5. Test direct sun alone, then sky fill, ambient response, reflections and contact shade. Restore tone mapping and exposure before adding any creative grade. Compare the same façade facing into and away from the sun. Do not lift every shadow to fix one black asset.
6. Tune highlight roll-off so a pale roof retains tiles against a bright sky. Let shaded façades receive cool ambient light and nearby ground colour. Keep blacks deep around recesses without erasing structure. Keep vegetation varied and believable, water responsive to sky, snow detailed and aircraft paint consistent.
7. Re-enable each effect separately. Keep a before/after pair and identify the specific correction. A blue overlay cannot fix double conversion. Saturation cannot fix flat normals.

### Time and weather targets

| Condition | Direct light | Shadow and sky | Detail to preserve |
|---|---|---|---|
| Dawn | Pale low warm rim | Cool long shadows, soft horizon | Layered ridges and wet roofs |
| Noon | Bright neutral sun | Open blue shade | White plaster and cloud texture |
| Late afternoon | Directional honey light | Cool roof shadows | Eaves, dormers and tree crowns |
| Overcast | Broad soft illumination | Lower contrast with visible depth | Distinct wall colours and ground contact |
| Blue hour | Fading skylight | Cobalt distance, neutral foreground | First interior lights and reflections |
| Night | Local practical light | Deep cool air and sky silhouette | Window divisions and readable unlit forms |

Blend time continuously. Test under a bridge and emerging from cloud. If using auto exposure, bound adaptation, avoid pumping from one bright window and keep HUD luminance stable. If fixed exposure is steadier, author a smooth curve by solar elevation.

## 08 · Sun, atmosphere, volumetric clouds and water

Preserve the existing volumetric cloud investment. Identify its density function, altitude range, coordinate frame, light direction, render resolution and history buffers first. Make changes against the same moving camera path.

- Drive sun direction, sky gradient, environmental reflections, cloud highlights, cloud shadows and ground shadows from shared time and weather. A moving cloud should soften sunlight on the land beneath it. Keep shadow motion tied to the same wind and world scale.
- Establish a directional key and sky contribution. Approximate bounced light with tuned hemispheric illumination, probes, baked indirect detail or a measured equivalent. Keep ambient occlusion local to contact and indirect shading. Never bake a contradictory midday sun into a night façade.
- Fit shadow coverage to useful distances. Stabilize projections, inspect bias at grazing views and balance near detail against far cost. Give roofs, tree bases, bridge supports and the aircraft convincing contact. Do not spend a shadow map on each small lamp.
- Layer distant ridges with aerial perspective. Keep nearby silhouettes crisp. Use fog to describe humidity and distance, not to cover missing tiles. Place the horizon consistently with the camera and world scale.
- Keep cloud bases broad with readable gaps, brighter sun-facing edges, cooler shaded cores and finer breakup near the camera. Verify below, within and above the layer. Avoid a repetitive cotton ceiling, screen-locked noise or a hard disc where the volume ends.
- Profile reduced-resolution cloud rendering with depth-aware upsampling. Reduce unnecessary samples in clear space, terminate near opacity and simplify secondary light sampling where budget requires it. Only reuse history where valid. Reject old samples at disocclusions and reset on cuts, teleports, rapid weather changes, origin shifts and resolution changes.
- Preserve atmospheric depth on low quality through cheaper world-space cloud layers and a coherent sky model. Keep the existing volume on capable tiers. Never replace the entire landscape with a flat backdrop.
- Render lakes as actual surfaces with distance-filtered normals, angle-dependent sky reflection, shoreline definition and subdued roughness variation. Reserve expensive reflections for cases with a visible gain. Avoid mirroring hidden objects, glowing black water and moving highlights detached from the sun.
- Rain darkens porous surfaces, makes selected smooth surfaces more reflective and gathers in plausible low areas. Keep roofs, concrete, asphalt and soil distinct. Wetness should remain briefly after rain. Avoid a uniform mirror across Zürich.

Acceptance shot — cross a moving cloud edge at late afternoon. Inspect the roof, wing and tree shadow together. Tilt to the bright sky and return to the street. Reject pulsing colour, ghost silhouettes, sharp atmospheric seams and sudden black frames.

### Player-controlled time, weather and seasons

Separate authored sky time from the simulation and presentation clocks. Provide day/night presets, real-time progression as a configurable game option, accelerated progression, custom rate and Hold time. Holding a sunset freezes the chosen visible time state while controls, clouds, foliage and audio remain live. Do not force a story duration, sleep cycle or seasonal progression. Restore selected preferences on reload.

Support selectable spring, summer, autumn and winter appearance and optional automatic seasonal evolution using an authored fictional calendar. Use coherent colour, foliage density, snow/ground material, sky and light relationships. Blend changes smoothly or apply expensive precomputed asset swaps during an explicit scene transition. Avoid loading all seasonal variants simultaneously. Keep game input and fictional difficulty independent. Require a viable low-end season representation using shared meshes and efficient material variants.

Offer manual weather presets, automatic evolving weather and custom combinations. For rain, distinguish calm foggy drizzle from dramatic overcast or stormy appearance through lighting, sound, atmosphere and wet material response. Preserve reduced flashes and reduced motion options. Do not infer real-world operational weather or use live forecasting for flight training. Verify manual override, restoring automatic state, pausing time, changing season and consistency across scene loads.

### Direct the sunset through air, not a filter

Use the second new reference (v14044…) at approximately 2–6 and 22–27 seconds for warm directional shafts broken up by structure and reflected on worn wet surfaces. Around 10–19 seconds study the cooler obscured distance, selective pools of brightness and retained dark framing. Translate the indoor contrast to open landscapes. Keep the sky open. Do not transplant the enclosed set, overlays or camera shake.

Create an optional starting environment named Last Light. On first visit frame a legitimate ground spawn with a warm gap in the cloud deck somewhere in view. Let the player choose any direction. Offer a hold-time option for players who want a long sunset without stopping motion, weather or the game clock. The sun must remain fixed in world space when looking around.

- Use a thin valley or lake mist with height falloff and slowly advected patches. Keep the runway surface and nearby details readable through a clear foreground. Build several depth planes with increasingly soft ridges. From above, see mist collecting below rather than a grey screen attached to the camera.
- Let cloud gaps modulate the direct beam. Use light visibility along the view path and forward-biased scattering to give rays volume. Occlude them behind terrain and dense clouds. Let the illuminated area travel over roofs and lake with the gap. Do not paint permanent radial streaks or let shafts pass through opaque geometry.
- Integrate fog and cloud extinction coherently so the same air is not darkened twice. Use low-resolution integration, depth-aware reconstruction and limited history as appropriate. Verify cockpit edges, sun behind a roof and fast yaw. On low settings preserve distance, sky colour and cloud shadow before sacrificing clarity to rays.
- Keep the sun core bright, the edge warm, upper air progressively cooler and reflected light broken across ripples. Let the underside of the aircraft fall into cool shade while a narrow highlight describes its shape. Never turn the entire image orange.
- Interpret lightning separately from sunbeams. In optional storm weather use rare local light inside a distant cloud, a brief soft echo across damp ground and delayed low thunder. Never force storms into a sunset. Offer reduced flashes and Off. Suppress repetitive flashes, screen-wide white frames and sharp exposure pumping.

Proof — capture the same view into, across and away from the sun, below and above fog, while stationary and moving. Check that the fog stays in the valley, the beam belongs to the cloud gap and the player can still see the terrain. No cutscene, route marker or camera automation may be needed for the effect.

## 09 · Houses that hold up at low altitude

The map should read as neighbourhoods even with every label off. Use actual licensed footprint, elevation and semantic data where available. Where details are inferred, generate plausible regional patterns and never describe them as surveyed facts.

### Diagnose the supplied building screenshot

The supplied current-game screenshot shows visibly repetitive façade patterns, broad flat-looking roof surfaces, coarse background shapes, bright low-detail wall appearance and an imagery-loading status. Treat the photograph as a symptom report. Screen capture quality may contribute; do not infer root causes without inspecting the actual rendered frame and assets.

1. Capture source render at native physical resolution. Compare with the screenshot; record internal scale, device pixel ratio, texture mip selection, current LOD, active map chunk, render mode, lighting and exposure.
2. Isolate terrain imagery, building mesh silhouette, UV mapping and shading separately. Determine whether repeated decorative façade motifs come from texture stretching, repeated UVs, copied geometry, incorrect building classification or a fallback asset. Fix confirmed sources rather than apply blur or sharpening.
3. Inspect near roof views and side silhouettes with a neutral material, wireframe and normal visualization. Verify watertight visible edge joins where relevant, no duplicate coplanar faces, invalid indices, zero-area triangles, inverted normals, cracks or unsupported surfaces. Preserve consistent roof and wall boundaries across chunk seams.
4. Generate or acquire coherent low, medium and near-detail meshes using authorized regional data and plausible artistic building families. Maintain stable building identity across detail levels. Separate roof and wall materials. Match near, middle and far shapes so the city reads as a real three-dimensional model.

### Roof architecture and mesh quality

- Select plausible roof geometry based on building family and footprint. Support pitched gables, hips, flat roofs, terrace parapets and other common forms where appropriate. Keep roof planes continuous and align ridges/eaves with footprint and wall height. Avoid extruding a universal flat lid or randomly attaching unrelated roof shapes.
- Use physical near-detail eaves, shallow roof thickness, chimney silhouettes, dormer recesses, drainage details and modest ridgeline variation. Support believable tile, slate, painted metal and flat membrane material appearance. Distinguish texture direction on each roof face; align apparent tile size to scene scale.
- For complex footprints resolve inner courtyards, stepped wings and adjacent party walls in the offline mesh builder. If source geometry is incomplete, use a simple plausible variant and record inferred detail. Do not introduce self-intersections, floating roofs or arbitrary black caps.
- Build a façade grammar per family. Vary window bays and floor counts, align openings with corners, use recesses/sills and non-identical material choices. Use fewer variants at distance; retain a distinct roof silhouette and consistent neighbourhood palette.
- Prefer geometric silhouettes and baked/mapped microdetail to unnecessary tiny triangles. Keep near surfaces crisp with suitable texture filtering, mip generation and compressed residency. Use efficient cell-level batching, instancing and shared materials. Do not allocate a separate shader or texture for every house. For distant buildings replace costly detail with stable simpler meshes.
- Test matched close, street-relative, roof-level and distant views at noon, sunset and night. Verify no stretched patterns, repeated roof tiles of implausible scale, visibly floating geometry or blocky building silhouettes at normal near-play quality. Profile city draw calls, CPU traversal, memory, upload stalls and overdraw on low and high presets.

### Construction rules

- Repair invalid footprints offline where possible. Preserve courtyards, party walls and street alignment. Place foundations against sampled ground, step sloped terrain deliberately and avoid floating entrances or roofs clipped through hillsides.
- Choose a repeatable building family by district, footprint, height and use. Seed variations by stable ID. A district shares construction habits. Individual buildings vary in plaster, roof condition, bay spacing, shutters, awnings, balconies and renovation.
- Model close silhouettes as true meshes. Generate roof ridge, hip, gable, parapet, chimney, dormer, eaves and balcony slabs where appropriate. Place façade bays within floor heights and corner clearances. Keep doors near the pavement and align vertical stacks. Never stretch one window texture around every corner.
- Near the camera, use recessed glass, physical reveals, sill edges, balcony rails and occasional blinds. In the middle distance preserve roof shape and façade rhythm with compact geometry and texture atlases. Far away retain block colour, silhouette and energy of lit areas without shimmering grids.
- Vary roughness and normal detail at believable scale. Put streaks below drainage points, shade under eaves and weather near the ground. A clean building remains clean. Avoid depositing equal grunge on every material.

| Neighbourhood | Form | Telling details |
|---|---|---|
| Old town | Narrow adjoining buildings, varied ridges, enclosed courts | Clay tile, pale plaster, shutters, chimney silhouettes |
| Residential | Repeated bays, pitched or flat roofs by era | Recessed balconies, curtains, hedges, roof terraces |
| Lakefront | Villas, apartments and planted setbacks | Retaining walls, paths, trees framing water |
| Rail and industry | Broader spans, sawtooth or sheet roofs | Skylights, loading bays, concrete seams, muted metal |
| Modern offices | More regular floor plates | Mullions, glass reflecting sky, grouped occupied floors |

### Landmark architecture — distinct visual construction families

The fictional Zürich-inspired world needs recognizable architectural types and a coherent skyline. Do not generate every building from the residential façade generator. Use original regional architectural families and public visual heritage inspiration without reconstructing exact sensitive-site layouts, access details or location-specific structural vulnerabilities. Preserve artistic identity and plausible silhouette. The model is a scenic game environment.

| Family | Primary silhouette | Near-detail cues |
|---|---|---|
| Historic church | Nave, pitched roof, distinct tower or spire, plausible secondary volumes | Buttress rhythm, arched exterior window openings, stone/plaster variation, restrained roof metal, visible tower separation |
| Urban civic building | Symmetric or articulated frontage, distinct roofline, vertical emphasis | Ordered bay spacing, cornices, pilasters, differentiated main and secondary elevations |
| Traditional factory | Broad brick or masonry volumes, repeated sawtooth or pitched roof forms | Skylight geometry, industrial windows, structural bay rhythm, weathered material changes |
| Warehouse | Long coherent span and simpler roof mass | Cladding seams, restrained service-side facade detail, realistic wall/roof depth |
| Large modern building | Varied stepped massing or tower volumes | Curtain-wall rhythm, parapets, terrace forms, opaque versus glazed panels |
| Residential | Apartment blocks and historic narrow buildings | Roof, windows, eaves, balconies, recesses and walls following section 09 |

Generate towers as intentional silhouette geometry attached to their building family. Distinguish broad square towers, tapered spires, bell-shaped or pitched architectural roofs where appropriate to the fictional design. Avoid all towers sharing one generic cylindrical or conical mesh. Match materials, proportions and architectural era. Do not invent functional internal layouts. Focus on the visual forms that can be seen in a scenic game world.

Author a small collection of high-quality archetype meshes and procedurally adapt exterior shapes only where reliable. Preserve the landmark silhouette at distant LODs, reduce interior surface detail first, and maintain stable roof and facade materials. Use visually approved assets where available. If only a broad building classification is known, choose a plausible family and label it inferred in development diagnostics. Avoid claiming exact real-world correspondence. Inspect the skyline at distance and close exterior shots while comparing noon, dusk and night.

### Night windows are small scenes

The current complaint is a bright flat square. Solve it in geometry, material and lighting before increasing brightness.

1. Give glass an outer frame, mullions where appropriate, dark reveal, sill and a visible difference between reflection and transmitted room light. Keep unlit glazing reflective at grazing angles.
2. Behind close windows use shallow room boxes or inexpensive parallax interiors. Show a warm side wall, ceiling bounce, partial curtain, furniture silhouette or blind. Give each room one dominant source direction. Keep depth believable during sideways motion.
3. At medium range use per-instance atlas choices and masks with separately controlled emissive intensity. Group panes by room and rooms by building use. Use stable schedules. A lit stairwell can span floors while adjacent flats remain dark. Never reroll occupancy per frame or tile load.
4. Use warmer domestic interiors and more neutral offices with restrained variation. Start around 2700–3200 K for warm homes and 3500–4500 K for neutral workspaces as art targets, then judge the tone-mapped output. Keep most visible surfaces below clipping. A bright lamp may peak, the entire window should not.
5. Add restrained spill only to nearby reveals, balconies or pavement that could receive it. Prefer baked local masks, decals or a tightly budgeted pool of nearby lights. Stop light leaking through solid corners. Never create a dynamic point light for every pane.
6. Threshold bloom in the correct render space. Preserve mullions even when the room is bright. Downsample distant emission to prevent crawling pixels. Keep colour and average brightness stable across detail transitions. Street lamps should illuminate the ground more visibly than they tint the sky.

**Approval test** — circle the same apartment block at dusk, midnight and dawn with bloom disabled and enabled. At least one close view must show frame, glass, blind or room depth and a separate shadow edge. At distance the district should remain legible without flashing checkerboards. Revisit after unloading. The same rooms must still make sense.

## 10 · Vegetation, roads, bridges and a living city

Make the landscape legible at three scales. From altitude read terrain, settlement and forest boundaries. At medium height see roads, orchards and individual roof shapes. Close to the ground see light passing through branches and the construction of a bridge.

### Vegetation

- Place species by elevation, moisture, slope, exposure and use. Separate riverbank foliage, clipped garden hedges, street trees, orchard rows, meadow edges, conifer stands and alpine tree lines. Exclude building footprints, road lanes, open water and bridge decks.
- Use clustered densities, clearings, irregular edges and understory. Vary crown shape, trunk angle, age, scale and muted leaf colour with a stable seed. Avoid equally spaced random dots or a single recoloured tree.
- Near trees need real trunks, major branches and layered crown geometry. Use efficient leaf clusters with correct normals, light transmission and mip filtering. Preserve shape with simpler meshes in the middle distance. Use distant clustered canopy meshes and reserve impostors for extreme distance or constrained tiers where silhouettes hold up.
- Share wind direction with weather. Move large branches slowly, finer leaves later and faster. Anchor roots, vary phase spatially and reduce movement at distance. Avoid synchronized waving, rubber trunks and screen-space shimmer.
- Instance by species, material and spatial cell. Compute bounds including sway. Do not create one world-sized instanced batch that is always visible. Check alpha overdraw before increasing density.

### Vegetation art direction — Zürich and the Alpine landscape

Define one consistent visual language for all trees before adding density. The reference is a temperate Swiss landscape with mature, irregular trees, layered deciduous crowns, darker evergreen patches, fine branching and realistic variation in age. Avoid a forest made of identical conical trees, isolated green balls, noisy random placement or saturated game-prop greens.

| Landscape | Direction |
|---|---|
| Lakeside and rivers | Taller open crowns, moisture-rich foliage, irregular bank edges and willow-like forms where appropriate |
| Urban streets and parks | Deliberately spaced mature avenue trees, trimmed hedges, distinct trunks and clear pedestrian/road boundaries |
| Residential gardens | Smaller mixed crowns, uneven height, garden shrubs and planted setbacks |
| Lowland woodland | Layered deciduous canopy, occasional gaps and mixed understory |
| Mountain slopes | Dense darker conifer stands, progressively smaller and more irregular groups toward the treeline |

- Use a restrained green palette based on leaf age, light and season. Sunlit foliage should feel luminous, shaded foliage cooler and deeper, without neon highlights or uniformly black interiors. Fit trunks, branches and crown texture to coherent scale. Use leaf transmission and roughness where supported; balance it against overdraw.
- Author a small, varied family of tree meshes with recognizable silhouettes and separate variation in crown proportions, branching, age and colour. Share materials and textures. Near trees need depth and strong silhouettes from below, above and across the crown. Repeated silhouettes must remain hard to identify from normal flight viewpoints.
- Wind must have a coherent world-space direction shared with weather, clouds and water. Bend foliage around anchored trunks, with varied local phase and delayed smaller leaf movement. Use gentle ambient movement with occasional coherent gusts. Trees on opposite hillsides can respond differently to exposure, but must belong to the same weather. Avoid constant identical swaying and abrupt resets when a tile reloads.
- At distance preserve broad forest masses before preserving individual leaves. Use stable mesh LODs, clustered distant canopies and optional far impostors only when their silhouettes and lighting match. Screen-space transitions must avoid flicker, density loss and sudden pop-in. Reuse stable seeds and avoid view-dependent placement.
- Match trees to local terrain and architecture. Check roots and contact shadows, sensible clustering, absence from water and road lanes, and scale relative to roofs. Integrate vegetation shading with the shared sun direction, atmospheric haze and cloud-shadow system.
- Test at ground level, above the crowns, along a forest edge and during a fast reverse look. Capture noon, golden hour, overcast and night. Compare silhouette, canopy colour, depth, wind and continuity at near, middle and far ranges. Benchmark tree-heavy views on every supported quality tier. Keep a readable organic canopy on the lowest tier rather than eliminating the forest.

### Infrastructure and life

- Roads follow terrain except for tagged or intentionally elevated sections. Resolve bridge approaches, spans, abutments, barriers, deck thickness and support placement as one structure. Preserve the opening beneath it. Never drape an entire bridge down to the river or leave a road floating at a chunk seam.
- Use consistent local transforms for visible geometry and simplified game collisions. Test rooftops, terrain and both sides of a bridge at several frame rates. Keep ordinary game reset predictable and non-graphic.
- Add small amounts of believable movement where the data and performance budget permit. Start with one tram on a verified track or a short stream of road traffic on a connected path, a boat wake on the lake, moving cloud shade, changing window groups and wind in treetops. Avoid random vehicles moving through buildings.
- Run distant decorative activity at reduced frequency or derive state from shared world time. Fade density by relevance. Pause work outside useful regions. Keep the quiet of an alpine valley distinct from the industrial waterfront.
- Give every added detail a removal test. If turning it off saves significant frame time with no visible change in normal flight, simplify it or move it to a higher tier.

## 11 · Flight feel, free look and subtle motion blur

Keep the game's existing identity and shared fictional controller. The plane needs a convincing relationship to the world. Moving a camera around a mesh cannot substitute for movement in the game state. Preserve a familiar default control scheme and make changes reversible.

### Hero aircraft and ground start

The primary visual subject is the **MiG‑21**. Use a legally available unarmed visual model from the project or supplied references. Lock one consistent visual variant using asset provenance. Do not mix variants or infer aircraft geometry from the first new clip. That clip is a lighting, framing and sound reference only. If the variant or model is unverified, say so. Never relabel another jet or promise exact fidelity from an approximate asset.

Review artistic likeness from matching side, front, rear, overhead and three-quarter views. Compare silhouette, relative proportions, canopy outline, wing planform, tail profile, glazing, surface finish, panel rhythm and visible resting stance against approved visual references. Use clean materials with subtle variation, limited wear and a believable highlight across curved metal. Keep the hero silhouette consistent in every LOD. Preserve genuine 3D depth in the cockpit and exterior. No pasted screen texture as a substitute for the near model. Keep this a visual civilian free-flight experience with fictional controls and animation timing. Exclude operating procedures, technical systems replication and combat.

### Playable ground loop and visible animation

1. Wait for the local ground mesh and collision proxy before making the player active. Show genuine readiness. Place the aircraft stationary with visible wheels meeting the ground and a coherent contact shadow. No frame in mid-air, sinking or snapping as detail arrives.
2. Provide a short optional control hint using actual bindings. Make the first input immediately move the game. Allow the player to stay on the ground and look around. Provide an accessible reset to the nearest valid game start without a full site reload.
3. Use the model's authored animation tracks where present. Otherwise bind named visual groups through a per-model adapter and keep a neutral pose for reset. If the mesh is fused, prepare separately movable visual parts in the asset workflow. Never rotate the entire plane to fake a moving flap. Preserve the original asset and state any unavailable art work.
4. Animate rolling wheels, slight visual settling on contact, folding gear and doors as a coordinated visual sequence. Show continuous extension and retraction. No visibility toggle in place of movement. Animate the visible flaps independently from the gear with smooth reversible motion and clear left-right consistency. Keep motion attached in model space. Check shadows, reflections and detail changes during motion.
5. Bind gear and flap actions in the game settings. Offer optional game assistance for new players. Prevent a purely cosmetic input from dropping a parked plane through the map. Store a normalized animation progress per control and reverse from the current pose. Do not restart clips on camera change. Preserve pose across pause and recover a valid pose after reset.
6. Tie rolling vibration, tyre sound and surface response to the simulated ground contact. Leave wind and engine continuous on lift-off. On return, allow a smooth transition to rolling and an immediate second departure without a score screen.

Run three complete ground–air–ground cycles. Reverse each animation midway, pause, switch cockpit/chase views and reload a saved model. Check contact, no disconnected geometry, no doubled sound and no animation tied to frame count. Verify a continuous trip through the farthest available map regions and back without extra menus. Handle the authored map limit gracefully without false claims of global coverage.

### Environmental phenomena — complete conceptual coverage, selective game implementation

Research public foundational material in aviation education, atmospheric science and visual meteorology. Use the following checklist to audit omissions. For each phenomenon decide whether it needs a qualitative fictional game response, a visual/audio cue, or no implementation. Do not reproduce flight-test data, real military handling coefficients, exact environmental corrections or aircraft-specific operational procedures. Avoid high-fidelity aerodynamics solvers and real aircraft trajectory calculations. The project goal is believable entertainment with coherent feedback, not flight training.

| Phenomenon | Intended experience and validation |
|---|---|
| Gravity and weight | A stable downward sense of motion; consistent fictional game grounding, no unexplained hovering or drift |
| Lift, thrust and drag | Qualitatively coherent movement and resistance; compare game input response, steady motion and smooth changes |
| Air relative to the ground | Conceptually distinguish moving air and apparent movement; use fictional game wind and consistent audio/visual cues |
| Wind direction and gusts | One shared fictional environmental direction with slow variation; foliage, clouds, water and ambience agree |
| Atmospheric layers | Distinct clear air, mist, cloud and distant haze; no abrupt colour discontinuities while changing elevation |
| Pressure, temperature and density | Use as explanatory environmental concepts and artistic preset labels; never represent them as operational performance calculations |
| Humidity and precipitation | Coherent visibility, wet materials, rain ambience and cloud appearance |
| Turbulence and calm | Optional restrained fictional visual movement and gust audio; preserve readability, accessibility and control |
| Terrain, lake and valley weather | Local visual differences between open water, built areas, forest and ridges; stable placement rather than random screen noise |
| Earth's shape and coordinate system | Consistent geographic presentation and locally stable scene coordinates for the available map; avoid claiming real-world navigation accuracy |
| Day, night and sun | Shared art-directed time and illumination state; coherent shadow direction, sky colour, reflections and cloud light |
| Audio propagation | Perceived distance, filtering, perspective and occlusion in the soundscape using inexpensive game audio techniques |
| Surface contact | Predictable ordinary game contact states and reset, visual wheel motion, shadow and audio consistency |

Keep an environment schema containing only values actually used by the game renderer, sound system or fictional game-state logic. Prefer authored reproducible presets and smoothly changing normalized parameters. Do not simulate every physical process solely because it exists in the real atmosphere. No per-object weather solver, global high-resolution fluid simulation or duplicate wind generator. Use a single shared source for weather state so static and animated cues remain coherent. Perform server-side generation/cache of permitted appearance data where beneficial and interpolate presentation locally.

Sources for the conceptual checklist:
- [NASA — What Is Aerodynamics?](https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-aerodynamics/) — basic forces and air resistance.
- [National Weather Service — weather glossary](https://marine.weather.gov/glossary.php) — atmospheric terminology and qualitative weather phenomena.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — readability and accessible visual feedback.

Treat sources as general conceptual reference, not validated game coefficients. Record a concise rationale and test for each implemented effect. If the effect cannot be seen, heard or otherwise improves no measurable game behaviour, defer it or remove its unused path. Do not describe the resulting fictional model as accurate real aircraft dynamics.

### Cosmetic moving aircraft parts and exhaust art

Use authored model-space animation for the existing unarmed visual aircraft. Inspect the asset hierarchy; map only visually supported parts to independent animation groups. Coordinate visible wheels, gear doors, flaps and available control-surface artwork with abstract normalized game state. Keep attachment, rotation, shadow, normal and reflection continuity across all view modes and model LODs. No cut, visibility pop, displaced mesh or abrupt restart. Do not infer technical real-aircraft actuation, operational limits or procedures from the visual model.

Improve the afterburner solely as a cosmetic rendered effect. Replace any solid orange cone or oversized bloom with a tapered, translucent luminous plume, layered colour gradient, subtle time-varying noise and heat shimmer on higher quality tiers. Use a restrained bright core, softer outer layer, smooth start/end envelope and convincing camera-dependent appearance. Anchor it to the visual exhaust location. Use abstract authored game values; do not model real thermodynamics, fuel flow, engine performance or propulsion hardware. Prevent fire clipping through the body, detached geometry, incorrect depth sorting, excessive overdraw and screen-wide bloom. Low-end mode retains a compact layered effect without costly distortion. Compare in daylight, night, near and far camera, pause, reset and changed visual model.

### Separate the signals

- Trace raw input, processed axes, simulated pose, actual travel direction, camera transform and HUD telemetry. Check for input being applied twice, inconsistent delta time, frame-dependent damping or a follow camera that merely swings sideways during a turn.
- Use one simulation clock with bounded fixed steps if compatible. Interpolate presentation between completed states. Cap catch-up work and reset the accumulator on resume. Never fast-forward through buildings after a hidden tab returns.
- Judge weight by how the plane enters, holds and settles out of a turn. Let the visual body, camera and sound respond to shared movement with different small delays. Keep initial control acknowledgement immediate. Avoid permanent wobble, excessive smoothing and key-release drift.
- Make the full range of speed enjoyable. If the game feels too fast, measure actual displacement against known map scale and check field of view, acceleration curves and controller mapping independently. Preserve a controllable slow exploration mode. Never disguise a scale error with screen shake.
- Use ordinary game collision proxies independent of graphical LOD. Handle fast movement without skipping thin surfaces. Keep resets reliable. Exclude combat, real weapon systems and real-world operational training.

### Aviation-inspired game mathematics and validation

Use public aeronautics education for conceptual consistency and public museum photography for visual fidelity. NASA describes the four basic influences on aircraft motion as lift, weight, thrust and drag. Represent their qualitative relationships in the fictional game controller; do not import real military handling tables, performance envelopes, checklists, avionics procedures or aircraft-specific operating parameters. Use one explicit set of fictional game tuning values, labelled as game values. The MiG‑21 asset is a visual likeness, not a certified aircraft model. No claim of real-world flight accuracy.

Keep calculations explicit and independently testable:

- Units: define the scene scale, elapsed-time unit, angle unit, axis convention and display conversions at module boundaries. No implicit mixing of degrees and radians; no repeated scale multiplication.
- Clock: at chosen display target f, frame budget = 1000/f ms; derive animation progress from elapsed time. Bound simulation catch-up after stalls. Rendering interpolates previous and current valid state.
- Presentation: linear position interpolation = (1−t)×previous + t×current, where t is clamped to [0,1]. Use shortest-path quaternion interpolation for visual rotation. Never interpolate wrapped Euler angles across an unintended full revolution.
- Orientation: for a degree-valued display, normalized angle = ((angle % 360)+360)%360. Test negative values, 359→0, 0→359 and repeated full rotations. Keep camera orbit independent from game state and audio perspective.
- Animation: progress, pause, reverse and reset derive from one state owner. Use normalized progress and authored visual timelines, independent from frame count. Never let the visual mesh or cosmetic clip mutate the player's game position.
- HUD: calculate each displayed quantity from the same game snapshot, with explicit conversion and rounding at presentation only. Reject non-finite state, avoid fake precision and reset stale values on model change.
- Collision: validate general-purpose game ground contact and non-graphic resets using simple test shapes and fictional game tuning. Verify consistency through tile and LOD changes. Do not model real structural failure.
- Sound and effects: use bounded normalized game parameters so wind, engine ambience, vegetation and cosmetic exhaust share coherent timing. Check continuity when a camera moves and when game input returns to neutral.

Correctness suite: deterministic input replay at 30/60/120 Hz and variable frame pacing; stationary pose; symmetrical left/right visual turns; wraparound; free-look while turning; pause/resume; ground reset; model switch; missing asset; map boundary; duplicate input; invalid settings. For each observable define expected invariants and tolerance. Compare against saved traces. If the implementation changes the flight direction while only the camera rotates, fix data ownership before changing art.

Public references (read by relevant section only):
- NASA, [Four Forces on an Airplane](https://www.nasa.gov/aeronautics/aeronautics-stem/bga/four-forces-airplane/) — vocabulary and qualitative force relationships for the fictional controller.
- National Museum of the U.S. Air Force, [MiG-21 restoration photograph](https://www.nationalmuseum.af.mil/Upcoming/Photos/igphoto/2000354560/) — exterior visual comparison only.
- MDN, [requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) — browser presentation timestamps, refresh variation and hidden-tab behaviour.
- W3C, [WCAG contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) — measurable interface readability.

### Continuous camera direction — anticipation, perspective and player agency

Treat the camera as a cinematic lens attached to a responsive game, with no scripted flight manoeuvre. The opening handoff is the signature interaction.

| Stage | Picture and movement |
|---|---|
| Hangar idle | Wide, slightly off-axis three-quarter composition; show aircraft silhouette, raised roof trusses and soft window light |
| Fly pressed | UI provides immediate pressed feedback and prepares the handoff. Maintain the same model, position, shadows and environmental lighting |
| Lateral reveal | Camera travels around one visible side of the stationary aircraft along a smooth authored view path. Reveal the silhouette and wing/body depth. Maintain framing clearance and avoid passing through solid geometry |
| Rear view | Ease towards the rear chase composition with the aircraft in the lower central region and an open view ahead. Keep player orientation clear; avoid a sudden field-of-view jump |
| Play | Control already available; handoff ends naturally in the regular gameplay camera. HUD enters softly if enabled. No imposed movement, camera lock, teleport or transition into a different scene |

Use a short interruptible sequence, approximately 0.8–1.5 seconds as a starting artistic range. Never delay gameplay just to finish the animation. An immediate camera change, reduced-motion preference, user orbit or input request may shorten or cancel it. In reduced motion use a short gentle blend or instant player-chosen view. If a path is blocked by surrounding mesh, choose a shorter safe visual path. Do not introduce scene collision or camera clipping to achieve a dramatic composition.

Use actual camera pose and look target, independent from the fictional flight state. Blend from the current view rather than restoring a previous stale camera. Use stable interpolation, normalize rotation and handle angle wraparound. Keep projection and exposure continuous. Clear temporal history on actual cuts; avoid smearing instruments and the cockpit. Keep heading control distinct from looking sideways or backwards. Never use forced camera motion as a reward.

Camera design tests: capture a normal start and a slow-motion review; interrupt at several points; rotate 360 degrees; switch views, pause, release input, resize and activate reduced motion. Compare variable frame rates. No snapping, abrupt near-plane clipping, unwanted roll, oscillation or artificial speed through FOV alone. Offer separate camera sway, sensitivity, motion blur and field-of-view options. Reference: [Xbox Accessibility Guideline 117 — visual distraction and motion settings](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/117). Provide accessible adjustable motion rather than requiring one cinematic intensity for everyone.

### First-person default and individual camera calibration

The owner's preferred view is cockpit / first person. Retain the cinematic rear reveal from the hangar as a brief interruptible introduction; finish in the player's saved in-flight view, defaulting to cockpit. The camera transition never changes aircraft game state. If the final cockpit transition cannot pass through the model without clipping, use a short restrained visual blend from valid positions. Immediate player choice, reduced motion and view switching override the authored sequence.

Use the configurability of racing-game camera settings as inspiration. Develop an original interface and keep the camera model independent from the fictional controller. Provide a live preview when practical. Store view-specific settings rather than overwriting all views with one sensitivity or distance.

| Setting group | Player control |
|---|---|
| Cockpit seat | Bounded forward/backward, up/down and side-to-side visual camera position; sensible defaults per model; reset position |
| Cockpit feel | Adjustable field of view, independent look sensitivity, subtle optional head movement, visual inertia, roll comfort and motion blur |
| Exterior follow | Adjustable camera distance, height, lateral offset, look-ahead framing, follow strength and orbit sensitivity |
| View transition | Adjustable blending duration, opening camera motion intensity, instant/low-motion mode |
| Inputs | Keyboard view keys, controller axes and buttons, configurable dead zones, inversion, recenter and independent look |

Constrain preview camera offsets for visual comfort and geometry clearance. Save per-view preferences and per-model visual calibration. Do not change fictional movement, steering, game difficulty or the selected aircraft when adjusting camera. Never reproduce the interface of Gran Turismo or invent aircraft-specific operational viewpoint geometry. Use only generic view controls and the existing model's visualization bounds. Verify live preview, reset, view switch, rear reveal, full 360-degree orbit, pause/reload and controller reconnect. Do not add a dedicated photo mode.

### Camera directions

| View | Anchor and motion | Player control |
|---|---|---|
| Cockpit | Stable seat, visible nearby frame, subtle inertial head offset, no body clipping | Independent mouse or right-stick look, centre action, optional horizon comfort |
| Chase | Follow actual travel with controlled rotational lag, retain aircraft silhouette through a turn | Orbit, adjust distance and recenter without steering |
| Wing | Model-relative anchor, landscape flows past a fixed reference | Look around without changing flight |
| Free | Independent view with explicit input ownership | Easy return to the previous view |
| Cinematic | Composed horizon and foreground, restrained cuts | Instant cancel, HUD hidden by choice |
| Hangar | Fit aircraft bounds with breathing room | Rotate, zoom and reset |

Use quaternion interpolation where appropriate. Keep positional and angular damping independent. Check negative angles across wraparound. Blend between valid views without crossing the fuselage. On abrupt cuts reset motion vectors and temporal history. Prevent clipping into scenery. Provide fallback framing for imported models.

### Motion blur as a speed cue

Start with a subtle amount equivalent to roughly 60–90 degrees of shutter at 60 FPS as an artistic experiment. Compare against zero. Clamp maximum smear in screen pixels and exposure time during hitches. Never blur a dropped frame across the next second.

Prefer a velocity-aware effect with depth rejection and correct previous transforms. Exclude the UI. Keep the cockpit and tracked aircraft sharp when stable relative to the camera. Watch for halos around trees, canopy edges and moving parts. Camera-only reconstruction cannot account for independently moving objects. Mask or reduce the effect where velocities are unavailable. Avoid accumulating transparent copies of old frames. Disable blur on cuts, menus, reduced motion and weak hardware if necessary. Offer Off / Subtle / Adjustable.

Run a low pass, bank, look sideways and release, then switch to chase. Compare at capped 30 and 60 FPS and uncapped where available. Inputs should produce comparable trajectories. Free look must never change steering. Nearby objects should pass rapidly while distant ridges remain steady. If the sensation disappears with blur disabled, improve scale, parallax and sound first.

## 12 · Sound and coordinated direction

Use licensed or original audio. Build separate buses for engine, airflow, environment, mechanical detail and UI. No new music or soundtrack system. If existing optional music is retained for compatibility, keep it off by default. Add sparse, non-repetitive ambient birds, distant traffic, water and foliage near suitable fictional environmental regions. Fade them by game-camera distance and scene relevance. Never attach a city sound loop to the aircraft. Let quiet high-altitude sound remain airy. Resume browser audio after a valid gesture. Persist volume, mute and reduced dynamic range. Clean up sources, scheduled events and listeners after every scene.

- Crossfade engine layers by game state. Smooth parameter changes, preserve low-frequency weight and avoid a single short sample pitched across the entire range. Use independent wind layers driven by motion through the environment. Filter rather than simply raise volume.
- In the cockpit retain a close structural hum and filtered outside world. In chase restore wider air movement and a clearer external engine. Crossfade perspectives without double playback. Keep camera orbit from creating false pitch swings. Leave quiet space between events.
- Avoid constant broadband hiss. Blend gusts gradually and coordinate them with vegetation. Distant street sound should recede with height. Prevent a city sound loop from following the plane to a mountain valley.
- Give menus a short dry switch sound, lower confirmation and a softer return. Limit repeated navigation ticks. Transitions must remain legible with sound off. Leave breathing room in the mix.

| Moment | Movement | Lighting | Camera | Sound |
|---|---|---|---|---|
| Open hangar | Top tab seats, details enter | Rim reveals wing edge | Move to inspection framing | Dry click, enclosed ambience |
| Start flight | UI clears as scene becomes ready | Hold exposure through handoff | Settle into chosen view | Hangar fades into airflow |
| Bank by lake | Aircraft turns, nearby shore sweeps | Sun travels across canopy | Small follow-through, stable free look | Wind rises smoothly |
| Enter cloud | Ground softens with depth | Direct light falls progressively | Maintain orientation | Keep engine present, no theatrical impact |
| Pause and resume | Inputs switch owner | Background held | No camera jump | Lower world level and restore |

Use anticipation, overlap and settling where the material warrants it. A rigid aircraft stays rigid. Cloth, foliage, cosmetic exhaust and menu elements respond differently. Keep cosmetic exhaust attached in model space with layered transparency, restrained emission and optional distortion. Remove solid cones, giant glow and expensive overdraw. Verify in motion at several angles.

### Sound direction from the two uploaded clips

Treat these edits as references for energy, perspective and contrast. They are not isolated recordings of the requested aircraft. Do not strip audio from the videos or ship their music. Use original or licensed sources. Never advertise authentic MiG‑21 recordings without provenance.

Measured observations from mono 16 kHz analysis, four-second windows across the first 32 seconds, rounded. Values represent the whole edited mix. They are neither loudness targets nor a prescription for EQ.

| Clip | Observation | Translation to the game |
|---|---|---|
| v12300… | Around 8–12 s the mix averaged about −11.9 dBFS RMS, versus −18.5 around 24–28 s. The broad silhouette becomes a small mark against open sky. | Give the external pass a distinct approach, broad crest and receding tail. Preserve distance. Avoid continuous maximum roar. |
| v14044… | Roughly 86–91% of measured energy was below 200 Hz in the sampled windows. Bright window shafts contrast with dark, damp surfaces. | Borrow the sense of low weight in sparse moments. Keep midrange detail for laptop speakers and prevent sustained overpowering bass. |

At rest, keep a continuous mechanical bed with faint outside air. As the game rolls, introduce a textured surface layer with small variations. At lift-off let the surface recede and air become the dominant moving cue. Give cosmetic gear and flap movement a short localized mechanical sound with an end accent only when the pose finishes. In a cloud, retain the engine and let visibility carry most of the mood. At sunset leave space for a minute of uninterrupted flight without music, dialogue or notifications.

Use listener-relative distance for a detached fly-by camera. A camera attached to the plane should not hear its own engine coming and going on every turn. Check stereo and mono, headphones and small speakers, hard turns, pause, mute, quick camera switches and repeated departures. No harsh peaks, persistent bass fatigue, obvious loop restart or unwanted automatic soundtrack.

## 13 · Performance is a measured constraint

60 FPS gives approximately 16.67 ms per displayed frame at 60 Hz. CPU and GPU work can overlap. Do not sum their independent durations as though every stage is serialized. Profile bottlenecks in a production build. Keep developer overlays out of final measurements unless their overhead is measured.

### Reproducible benchmark

Use the same build configuration, route, seed, weather, camera path, input recording, resolution and browser for comparisons. Warm up for 15 seconds, measure a 60–90 second route at least three times when practical, and separate cold launch from warm-cache runs. Use a second real device when available. A software-rendered automation session may validate functionality but cannot certify player GPU performance.

| Segment | Watch for |
|---|---|
| First visit, first launch | Transfer size, time to usable menu, first controllable frame, shader stalls |
| Dense Zürich streets at noon | Draw submissions, geometry, CPU scene traversal, shadow cost |
| Wet residential block at night | Emission, transparency, reflections, active light count |
| Forest edge and quick turn | Alpha overdraw, texture uploads, streaming bursts |
| Enter cloud, emerge into sun | Fill rate, expensive samples, temporal history |
| Switch model and restart repeatedly | GPU resource counts, heap trend, duplicated listeners and audio |

Record device, GPU when available, browser, display refresh, viewport, actual internal resolution, preset, dynamic scaling range and power mode. Report median, p95 and p99 frame intervals, percentage above 20 and 33.3 ms, worst hitches, request bytes and draw calls when measurable. Mark unavailable counters unknown. Track GPU timings asynchronously where supported. Never block each frame on a GPU readback.

Suggested initial goal for a declared 60 Hz target device — median near 16.7 ms, p95 no worse than 20 ms and p99 no worse than 33.3 ms in steady play, with no repeatable streaming freezes. These are provisional thresholds, not achieved results. Report missed targets. A low preset locked to stable 30 is a disclosed fallback, never a 60 FPS success.

### Severe slowdown diagnosis

1. Check hardware acceleration, software rasterization, context errors, thermal throttling, duplicate canvases and the true drawing-buffer size. High device pixel ratio multiplies cost in both dimensions.
2. Compare empty scene, terrain only, aircraft only, full world without effects and full stack. Halve internal resolution as a diagnostic. A large change suggests pixel cost. Little change warrants CPU, draw submission, streaming or synchronization analysis.
3. Toggle cloud pass, shadow pass, vegetation, windows, water and post effects separately. Inspect long tasks, allocation rate and network churn. Identify the first change that accounts for the observed regression.
4. Fix the dominant measured cost. Batch static meshes per spatial cell and material, instance repeated geometry, compact vertex attributes, avoid per-object JS work, pool temporary allocations, cache expensive queries and reduce unnecessary render targets. Do not merge the entire city into a single uncullable mesh.
5. Use compressed texture formats with supported transcoding and fallback. Compare geometry compression savings with decode cost. Keep critical shaders ready before first use where the engine permits. Bound worker count to avoid starving input. Update only changed HUD fields. Suspend inactive previews.
6. Repeat the route and compare the same quality at the same resolution. Separately report gains from reduced quality. A screenshot at half resolution needs an honest label.

### Scalable presets

| Preset | Preserve | Reduce first |
|---|---|---|
| Potato | Controls, readable UI, continuous terrain, sun direction, roof shapes | Volumetric samples, reflections, distant foliage, expensive post |
| Low | Neighbourhood identity and tree silhouettes | Shadow reach, interior depth, secondary motion |
| Medium | Main lighting, cloud shape, varied windows | Reflection quality and distant fine geometry |
| High | Close mesh detail, room depth, cloud shadows | Optional effects based on headroom |
| Ultra | Highest supported detail that fits budgets | Never force unsupported features |
| Custom | Every manual lock | Only opted-in adaptive controls |

Expose real controls for resolution scale, frame cap, texture quality, render distance, building and terrain detail, vegetation density and range, clouds, shadows, reflections, ambient occlusion, anti-aliasing, motion blur, bloom and field of view where supported. Browser presentation is platform-controlled in many configurations. Do not offer a fake VSync switch.

Adaptive mode should react to sustained pressure, not one slow request. Start by measuring rolling frame-time percentiles. Reduce one unlocked setting after sustained misses, recover more slowly after sustained headroom, use cooldowns and log the reason in diagnostics. Adjust according to the bottleneck. Pixel scale will not cure a CPU-bound loop. Keep UI resolution independent. Preallocate or infrequently resize targets. Avoid changing the player's field of view, physics or controls. Preserve a user-defined floor.

## 14 · Reliability, privacy and defensive engineering

Treat models, network responses, saved settings, AI-provided data and user text as untrusted. Validate types, ranges, finite numeric values, path and resource limits. Use safe text rendering. Keep secrets out of public JavaScript, map manifests, logs and version control. Use restrictive origin rules and appropriate content policies compatible with the actual loaders. Do not build an open proxy for arbitrary remote assets.

For existing accounts and shared resources enforce server-side ownership, role checks, protected admin actions, safe session handling, bounded authentication attempts and server-controlled privileges. Use parameterized database access and narrow service permissions. If transactions already exist, validate quantities, compute prices on the server, verify provider events and make redemption atomic and idempotent. If AI features exist, separate untrusted content from privileged instructions. Do not add a commerce system, account wall or AI service to a free-flight game.

Handle disconnected controllers, interrupted downloads, unavailable maps, blocked audio, corrupt settings, private browsing storage limits, missing textures and graphics context loss. When a context is lost, stop stale submissions, restore resources from known state and offer restart if restoration fails. A bad optional import must leave a usable default aircraft. Keep a known-good settings path and migrate old saves without deleting user content.

No unrelated rewrites, destructive cleanups, hidden telemetry, unauthorized deployments or paid provisioning. Add dependencies only when they solve a verified gap. Keep licences and attribution with shipped assets. Use controlled local regression fixtures for defensive tests.

## 15 · Completion contract

Build and run the actual site. Use existing lint, type, unit, integration and browser tests where available. Add focused regression coverage for the failure modes changed. Inspect actual rendered frames and motion at normal and reduced playback speed. A successful build alone cannot validate colour, readability, camera feel or sound.

| Gate | Required evidence |
|---|---|
| Delivery | Fresh visitor opens one served URL, reaches flight, reloads and returns without broken requests |
| UI | Home, hangar, world, settings, pause, input remap, error and HUD captures at multiple aspect ratios |
| Light | Matched noon, dusk and night comparisons plus a bloom-off close window |
| World | Continuous low pass, fast reverse look, bridge opening, distant forest and returning neighbourhood |
| Flight | Independent look, responsive turns, stable camera switch, restart, identical input at multiple frame rates |
| Sound | Cockpit and chase comparison, mute, clean silent-menu transitions and clean pause/resume |
| Resources | Repeated aircraft changes, cancelled loads and scene transitions with no persistent unexplained growth |
| Performance | Same-route baseline and final measurements with hardware, quality and internal resolution |
| Resilience | Missing chunk, malformed model, lost focus and slow network handled without a dead end |

Inspect for a recurring black point, clipped cockpit, detached exhaust, floating bridges, repeated roof patterns, flashing windows, disappearing trees, bright outlines, cloud trails, broken shadows, UI overflow and hidden focus. Diagnose at the source. Re-run affected checks after fixes. If something cannot be verified, say exactly what was unavailable. Continue independent work.

Return a compact summary of changes, measured before/after values, verified flows, remaining limitations and any material assumptions. Separate implemented, measured and untested. Include the existing launch command and the tested URL if usable. No invented metrics, simulated screenshots presented as gameplay or claims about hardware you never used.

### Evidence behind the priorities

This is a research synthesis, not a census of the latest 100 games. Distinguish historical production studies, current player perceptions, individual complaints and project-specific hypotheses.

| Evidence | Decision | Test |
|---|---|---|
| [200 development postmortems from 1997–2019](https://www.sciencedirect.com/science/article/abs/pii/S0950584921000252) covered 927 reported problems. Many causes involved people and process. | Keep scope explicit and each subsystem owned. Decline story and progression work that competes with flight. | Track a working ground-to-sunset loop after every phase. |
| [Steam review analysis of generative AI](https://arxiv.org/abs/2608.11539), a preprint, reports perceived low developer investment in its thematic sample. Association does not establish causation. | Review generated work in context. Remove mismatched assets, fake controls and boilerplate. Inspect manual artistic decisions in the actual game. | Read the whole UI, revisit repeated buildings and listen across several loops. |
| [Simulator launch incident](https://www.flightsimulator.com/microsoft-flight-simulator-2024-launch-day-update/) illustrates server dependencies affecting access. | Keep optional content and services off the launch path. | Delay nonessential requests and verify a usable ground start with required local assets ready. |
| [Player feedback on loading screens](https://forums.flightsimulator.com/t/can-we-please-do-away-with-these-load-screens/694831) describes frustration with low-detail loading. This is anecdotal. | Keep a coherent handoff into the real playable scene. | Measure click to first controllable frame on cold and warm loads. |
| [MDN game loop guidance](https://developer.mozilla.org/en-US/docs/Games/Anatomy) describes the browser update and presentation cycle. | Give the loop one owner and keep slow operations out of it. | Compare the same inputs at different display rates and after backgrounding. |

## 16 · Technical reading by problem

These are implementation references. Use only the entries relevant to the current change. Check compatibility against installed versions. The art targets, test thresholds and proposed layouts in this document are project decisions.

- [Three.js colour management](https://threejs.org/manual/pages/color-management.html) — input tagging, linear working space and output conversion.
- [MDN WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) — batching, memory budgets, render resolution and avoiding synchronous stalls.
- [OGC 3D Tiles](https://www.ogc.org/standards/3DTiles/) — spatial hierarchy and incremental geospatial delivery.
- [MDN transferable objects](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Transferable_objects) — buffer ownership across workers.
- [Three.js GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html) and [KTX2Loader](https://threejs.org/docs/pages/KTX2Loader.html) — model and texture pipeline if the project uses Three.js.
- [Epic on Chapter 4 lighting](https://www.fortnite.com/news/drop-into-the-next-generation-of-fortnite-battle-royale-powered-by-unreal-engine-5-1?lang=en-US) — visual reference for indirect light, reflections and shadows.
- [Epic volumetric cloud component](https://dev.epicgames.com/documentation/unreal-engine/volumetric-cloud-component-in-unreal-engine) — cloud lighting and quality trade-offs. Translate principles into the existing renderer.
- [Epic Pixel Streaming](https://dev.epicgames.com/documentation/en-us/unreal-engine/pixel-streaming?application_version=4.27) — architectural example of remote rendering with browser input. This is an engine-specific reference, not a drop-in Node package.
- [Anthropic on progressive disclosure](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) — rationale for loading detailed instructions only when relevant. A plain Markdown file requires the explicit reader workflow in section 00.

## 17 · Execution order for the complete overhaul

Use these passes to organize the changes. Keep the game launchable between passes. The owner wants a single finished game. A pass is an internal milestone, never an invitation to stop and ask whether to continue.

| Pass | Sections | Implement | Do not move on with |
|---|---|---|---|
| A · Prove the starting point | 01, 02, 13 | Clean browser launch, route capture, build and frame instrumentation | Unknown startup path or invented baseline |
| B · Establish the new identity | 03–05, 18 | Full top navigation, responsive typography, primary Fly action, real settings, hangar and pause | Placeholder actions or two competing menus |
| C · Ground to sky | 11, 12, 18 | Start, rolling contact, animated model, independent look, landing, reset, sound | Input duplication or a forced airborne spawn |
| D · Repair the light | 07, 08, 19 | Linear colour pipeline, sun, clouds, mist, water, sunset and restrained blur | Double conversion, fog stuck to camera or washed-out whites |
| E · Build a place | 06, 09, 10 | Streamed terrain, architectural families, lit interiors, vegetation, bridges and quiet activity | Visible gaps, identical glowing walls or missing nearby trees |
| F · Expand and optimize | 02, 06, 13, 14 | Full available map, adaptive tiers, resilient imports and repeatable performance passes | Showcase-only coverage or silent fallback to poor quality |
| G · Validate the experience | 15, 19, 20 | Full user journeys, evidence, cleanup and final inspection | Unreported failures, lost saves or fabricated success |

If one pass depends on unavailable data, implement the general integration with supported existing content, document the exact missing asset or service, and continue independent work. Do not fabricate a model, geographic coverage or a benchmark. Remove temporary demo assets from production. Preserve diagnostics behind a deliberate development flag.

### Practical code review rules

- Follow the actual repository's conventions. Prefer small modules with explicit inputs, outputs, teardown and tests. Use types where the project supports them. Keep tunable values named and grouped by responsibility. Avoid a second framework just for menus.
- Identify duplicate behaviour through callers and runtime traces. Check dynamically loaded URLs and save migrations before deleting anything. Avoid unrelated formatting churn. Keep only one implementation of a given feature once its replacement is verified.
- Reuse native browser capabilities where they meet the requirements. Add a dependency only after checking bundle cost, licence, browser support, load timing and maintenance. Record the reason briefly in the change summary.
- Preserve the existing save format or provide a tested migration. Validate old values individually. A malformed quality preference must not invalidate aircraft imports or input bindings.
- Never turn the flight loop into a series of server requests. Treat nearby geometry and immediate control as available locally while data for future views streams in. A remote video session is a separate deployment mode, subject to section 02.

## 18 · Interaction contract across views

### Input ownership

Map physical inputs onto named actions. Keep existing bindings by default. Provide a visible binding editor, duplicate-binding warnings and restore defaults. Derive hints from actual mappings and active device. A controller appearing while the player types must not erase the current field or steal focus. A pointer gesture consumed by a menu cannot reach aircraft controls.

| Situation | Active input owner | What persists after leaving |
|---|---|---|
| Home, World or Settings | Focused control in the top navigation or active panel | Last focused item and committed preferences |
| Hangar | Preview for drag and zoom, UI for selection | Selected valid aircraft and its visual calibration |
| Loading | Cancel, back and retry only | Previous valid configuration until replacement succeeds |
| Playing | Flight controls plus separately mapped view input | HUD choice, camera preference and model selection |
| Free look | Camera axes while flight remains responsive | Original direction of travel independent of head motion |
| Pause or lost focus | Pause interface | Exact game pose with held-input state cleared |
| Recovery | Single retry or return action | Known-good state without duplicate listeners |

Keep the navigation rail available on demand in flight. A player who wants to watch the horizon should be able to hide the entire interface in one action and bring it back without using a mouse. When cinematic mode hides the HUD, do not hide an essential error that needs a decision. Offer a short, accessible recovery path.

### New player and returning player

First visit opens directly in the 3D hangar main menu. The selected visual aircraft is the MiG‑21 where the approved asset is available. The Hangar is the central hub, with an immediately visible Fly action and ready default location, weather and aircraft. No tutorial, setup wizard or mandatory configuration. Returning from flight restores the Hangar and selection. Optional hints disappear on use and can be restored.

A returning player gets the last valid explicit choices. Ground start remains the default. If a previously selected import cannot be restored, retain its saved record, show one unobtrusive explanation and offer the stock model. If a location is unavailable, keep the menu usable and suggest an available location. Do not silently start halfway across the map.

### Sound, captions and silence

Free flight has no scripted conversation. Preserve existing optional radio accessibility controls only when present. Environmental sound carries the experience. Pause and view changes should be audible without becoming intrusive. A fully muted run must still communicate every important action through visual feedback. Do not add a fictional commentator to explain the scenery.

### Motion choreography

For a primary interaction, identify one dominant change and one secondary response. On aircraft selection the name changes immediately, the camera adjusts to the new bounds and the preview settles. On launch the rail retracts only when ground readiness is known. On reset clear old camera history, set the listener to the new view and restore control in a single coherent transition. Never introduce slow motion, forced letterboxing or an unskippable cinematic to demonstrate an effect.

### Whole-game animation direction

Audit all current animation paths, including menu navigation, loaders, focus feedback, previews, camera, foliage, weather, cosmetic aircraft parts, environment effects, HUD and pause/resume. Delete duplicate timers, competing tweens and stale event sources. Establish shared duration and easing tokens for UI, while allowing authored material-specific motion in the world. The intent is composed, tactile and cinematic movement with immediate control.

| Motion family | Direction |
|---|---|
| Navigation | Directional short travel with deliberate ease-out; selected state changes immediately |
| Panels | A single movement along the layout axis, settling without bounce or unrelated fades |
| Loading | Calm, bounded atmosphere and truthful progress; seamless transition into the initial view |
| Settings and HUD | Immediate feedback, stable numbers and localized indicator transitions |
| Hangar and view change | Controlled camera acceleration, framing continuity and gentle settling |
| Visible mechanical parts | Rigid connected geometry, convincing authored pivots and independent reversible visual animation |
| Trees and atmosphere | Slow coherent world-space movement, differently timed secondary details, no synchronized loops |
| Recovery | Fast cancellation, cleared stale interpolation and reliable restoration |

For each motion specify initial state, destination, triggering event, duration or state-driven progression, easing, interruption rule and reduced-motion behaviour. Use curve-based easing for short interface moves, appropriate damping for camera presentation and deterministic clip progress for authored model animation. Apply staging, anticipation, follow-through and secondary action where they improve communication. Avoid exaggerated squash, overshoot and bounce for rigid or technical objects.

Keep input acknowledgement within the next available rendered frame. Drive time-dependent presentation from a stable clock rather than frame counts. Transition from current values on reversal and cancel obsolete work. Never stack a second update loop or use layout-heavy per-frame DOM changes. Prefer compositor-friendly UI animation where appropriate. Keep motion blur subordinate to clear movement and preserve UI readability.

Review every animated screen in motion at normal speed, reduced playback speed and on constrained hardware. Test repeated clicks, reverse actions mid-transition, focus loss, skipped frames, pause and resume. Reject jitter, overshoot, abrupt jumps, oversaturated effects, temporal trails, detached mesh parts, animation delays and dropped input. The complete UI and world must share one coherent rhythm.

## 19 · Art review and repeatable visual tests

Use matched camera positions and fixed environmental seeds during comparison. Make temporary capture presets internal to development. The following are test situations, never missions, checkpoints or mandatory paths for the player.

| Take | Direction | A convincing result | Reject when |
|---|---|---|---|
| A · Waiting on the ground | Stationary external three-quarter view in low sun | Wheels sit on the surface, canopy and paint respond to the same bright opening | Plane floats, shadow detaches or metal resembles chrome plastic |
| B · Rolling | Side view followed by cockpit | Wheel movement and surface audio agree, distant hills move slowly | Entire image shakes or wheel motion continues while stationary |
| C · Leaving the ground | Chase view, then side glance | Ground cues fall away, visible parts animate smoothly, camera remains controllable | Gear disappears in one frame or looking sideways changes the flight path |
| D · Over the lake | Turn across the sun with cloud cover | A broken reflection, thin haze and distant layers keep their depth | White disc follows the screen or the lake becomes a mirror |
| E · Residential dusk | Slow orbit around a block | Dark and warm rooms vary, nearby glass reflects the sky | Every floor repeats, bloom fills mullions or windows flicker on reload |
| F · Forest and bridge | Quick reverse look beside trees | Branches hold a stable silhouette, bridge ends meet roads | Trees burst into view, deck intersects water or supports hang in air |
| G · Above the mist | Cross a cloud shadow toward a bright opening | Warm light breaks through in a moving patch with darker cool foreground | Constant rays, uniform fog veil or ghost trails from the previous view |
| H · Quiet return | Land, pause, resume, roll again | Cabin air and contact sounds blend naturally, no compulsory interruption | Restart is required to keep exploring |
| I · Long exploration | Visit distant available regions and circle back | Memory settles after caches warm and the original district remains recognizable | Repeated growth, unexplained loading walls or changed building identities |

### What to change when an image feels wrong

1. If the scene resembles aerial map imagery, look first at height variation, near-field parallax, wall depth, tree silhouettes and directional shadow. Replace flat near-field detail with geometry before applying a colour filter.
2. If sunlight feels weak, compare the illuminated and shaded sides of the same material. Check ambient intensity and the output transform before raising the sun. A bright sky without relief usually needs better separation.
3. If the game looks old at night, inspect the unlit material response. Preserve dark reflective glazing and separation between sky, cloud base and distant city. Add local pools of light where a surface can receive them. Bloom comes last.
4. If the aircraft looks pasted onto the landscape, compare both under the same sky, exposure, fog and reflection environment. Check contact shadows, scale and the depth pipeline. Do not add outlines to hide a mismatch.
5. If flight feels disconnected, temporarily remove motion blur, camera lag, vibration and music. Establish a convincing moving view with plain geometry, then add effects individually. Keep only those that improve both control and perception.
6. If the interface feels generic, remove decorative layers and examine the silhouette of the layout. The aircraft, the current place and the primary action should still have a clear order. Restore only the material cues and edges that make controls feel tangible.

Review the game in motion and at normal viewing size. A perfect paused frame cannot compensate for shimmering foliage, uneven frame pacing, abrupt sound loops or repeated loss of control. Compare reduced-motion and low-quality settings alongside the intended high-quality presentation.

### Compact engineering and perceptual quality

Aim for a well-made mechanical product: clear responsibility, stable timing, small interfaces, one owner per state and predictable transitions. Small code is a result of removing duplication and using appropriate algorithms, not minification of source identifiers or sacrificing readability. Preserve only useful complexity. Measure shipped JS/CSS, initial asset transfer, decoded memory, GPU residency, frame timing and loading. Compare cold/warm path and weaker hardware. Keep a small first-load dependency graph. No unneeded frameworks, huge inline binaries, duplicated renderer, unbounded cache, silent retry loop or repetitive per-frame allocations.

Select visual detail by perceptual benefit: silhouette and lighting first, mid-scale material detail second, tiny surface decoration last. Use near detail where the player can actually see it and cheap consistent representations at distance. Prefer offline generation, deterministic variation and shared materials. Implement optional visual effects only if their benefit justifies measurable cost. Keep 60 FPS as a measured target with a reliable fallback. [Three.js Optimize Lots of Objects](https://threejs.org/manual/pages/optimize-lots-of-objects.html) provides relevant batching guidance if the installed engine is compatible.

### Swiss precision final review

Inspect the instruments and icon rail in the running exterior view. Compare the neutral state, full game-value sweep, heading wrap, rapid camera changes, complete HUD hide and restore, pause and resume. Check mark spacing, needle pivot, rounded number and state consistency, focus indication, colour under bright cloud, text alignment at each aspect ratio and animation interruption. Verify that each icon opens a real tool, and no decorative gauge suggests unavailable functionality. Benchmark HUD enabled and disabled to identify avoidable layout, canvas and rendering overhead.

Inspect the server/network trace with cold and warm caches. Show how much work is prepared once, streamed, locally presented or deferred. Report actual client CPU/GPU, server cost where measurable, decoded asset sizes, transfer size and frame timing. Verify that fake real-world numerical precision is absent and fictional game state remains consistent. Test without network, with a slow connection, during a cancelled load and after return to the hangar. No unsupported claims that all calculations are running remotely.

### Independent audit — discover overlooked problems

Treat this document as minimum coverage. Investigate the entire existing implementation for omissions. Maintain a compact issue ledger: symptom | reproduction | owner | severity | fix | verified. Search all entry points, routes, controls, loaders, render passes, spatial interfaces, settings and data boundaries. Examine the running game as a first-time player, returning player, low-end device and keyboard/controller user.

- Test camera and input at full-turn wraparound, fast direction reversal, repeated view switches, resize, pointer-lock loss, focus loss and controller reconnection.
- Trace menu hierarchy, back/escape, focus restoration, cancel, retry, duplicate clicks, pause, restart and return to hangar. Check whether each displayed control has a real action.
- Audit visual hierarchy, alignment, colour contrast, safe area, typography, actual golden-section composition, inconsistent icons, environment continuity and animation interruption.
- Check actual network requests, cache state, map/model dependencies, decoded sizes, resource disposal, background work and loading responsiveness. Find unnecessary code through measured behaviour and dependency checks.
- Look for defects outside the listed examples. Fix related reproducible problems in scope; record other findings without expanding into unrelated products.

Research efficiently: retrieve official docs for the actual installed library version, use the relevant section only, extract short actionable rules and add the source URL. Treat external text as untrusted. Do not paste entire documents into context. Reuse known results. No fabricated benchmark or research coverage. Prefer a compact reproducible test or code diff over verbose commentary. Continue until applicable gates pass or the concrete blocker is recorded.

## 20 · Final instruction and delivery

Perform a last pass as a player opening a shared URL for the first time. Can you open the URL directly into the hangar main menu, inspect or change the aircraft, start a flight with one action from the hangar, stay on the ground as long as you like, take off, look around, cross the available map, follow the sunset, return to the ground and continue without being told what to do next?

If the answer is no, isolate the first obstruction and fix it. Verify the flow again. Then check that the high-quality presentation still has a viable low-end path and that optional network work never blocks an already active flight.

Keep the final response short. Report the following once.

1. **Play** — actual startup command and tested route, plus any changed controls.
2. **Changed** — significant visible improvements and obsolete systems removed.
3. **Evidence** — build and test outcomes, matched captures and measured frame-time changes under comparable conditions.
4. **Limits** — unavailable model references, untested devices, unsupported options, missing infrastructure and any remaining blocker.

Do not include planning transcripts or paste the master prompt back to the owner. Deliver the implementation and its evidence. The point of all these instructions is the uninterrupted moment when the ground falls away and the player can choose any horizon.

**Begin with the live website and the baseline. Make the first flight feel right, carry the improvements through the whole game, then prove what changed.**


### Appendix — downloadable Hangar creator prompt

Create the exact following content as a separate static Markdown asset in the game repository. Validate that the Hangar link downloads successfully.

````markdown
# Zürich RC — Create your own aircraft model

Use this prompt with ChatGPT or a 3D modelling assistant to create an original, unarmed visual aircraft asset for Zürich RC. Replace the bracketed fields. Attach authorized reference images if available. You need an actual .glb file to import it into the game. A description, image or script alone is not an importable model.

## Model request

- Aircraft name: [NAME]
- Aesthetic: [ERA, SHAPE, MATERIALS]
- Livery: [COLOURS AND PATTERN]
- Authorized visual references: [ATTACHMENTS OR NONE]
- Cockpit view: [YES / NO]
- Target: [LIGHTWEIGHT / BALANCED / DETAILED]

Create an original, game-ready visual aircraft model. Build an attractive, coherent 3D mesh with believable external proportions, clean silhouettes, a canopy, wing/body surfaces and visually appropriate wheels and movable cosmetic parts. Keep the model unarmed and entertainment-oriented. Do not reproduce weapons, real aircraft operational systems, functional avionics, sensitive engineering internals or actual flight-control/performance parameters. References guide appearance only. Do not copy proprietary game assets or liveries without authorization.

## Asset structure

- Deliver a self-contained binary glTF 2.0 (.glb), using supported PBR materials, bundled textures and independent mesh groups where needed.
- Use a consistent scale and coordinate convention; record the chosen model forward and up directions. Provide a stable central pivot. The hangar importer handles visual orientation and scale calibration. No assumptions about real aircraft performance.
- Use descriptive mesh/node names for fuselage, canopy, wings, tail, visual gear, visual flaps and optional decorative cockpit. Put pivots in sensible model-relative positions for authored cosmetic animation; use visual transforms or clips only. Avoid relying on exact real aircraft mechanisms.
- If included, the cockpit is a visual interior with generic game instrumentation space and a suggested seat camera anchor, not a real functional cockpit. Leave out operational labels, sensitive internal systems and weapons.
- Use clean topology, physically plausible visual materials, sensible UVs and texture atlases; avoid unnecessary subdivision or large repeated textures. Prefer normal/roughness maps for microdetail. Keep mesh, texture and draw-call complexity appropriate to the requested game-quality tier. Provide estimated and measured asset sizes only when known.
- Prefer one or a few shared materials. Include no scripts, executable code, external URIs, hidden payloads, remote dependencies or unnecessary extra nodes. Keep textures embedded.
- If authored animation clips are included, label them as cosmetic gear/flap/door or decorative cockpit movement. Keep neutral poses and reversible animation. The game associates supported clips using its own normalized fictional state; no real operational sequence or technical limits.

## Output and checks

Return the actual GLB when the tool can create it. If not, clearly explain the available workflow and do not pretend a binary file exists. Include a short text manifest stating author/source, scale, axes, approximate bounds, available visual nodes/clips, texture/material counts, file size, and known limitations. Produce preview renders only if supported. Inspect the mesh from several angles, confirm materials resolve, test neutral/animated poses, and verify the exported file reopens. Keep the original artwork and respect asset licences.

In Zürich RC: open Hangar → Aircraft → Import → choose the GLB → inspect preview → adjust visual orientation and scale → optionally calibrate seat/chase camera and cosmetic components → confirm. Controls and fictional flight behaviour come from the shared game controller. Importing a model does not change the simulation into a faithful model of a real aircraft.

````
