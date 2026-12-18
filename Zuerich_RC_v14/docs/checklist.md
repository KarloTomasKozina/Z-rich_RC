# Zürich RC implementation ledger

## Reproduce

From RC run node Start.cjs. Open http://127.0.0.1:48165/. The Browser plugin was unavailable. Tests use local Chrome with Playwright Core. From this docs directory run npm ci, then node test.cjs review, node navigation.cjs, node library.cjs and node server-test.cjs. The last test isolates the updated Node server on 48166. node view.cjs captures Bürkliplatz. All captures stay outside the served folder.

Baseline c7c808d. To reconstruct the matched.cjs fixture in a fresh checkout, extract that revision's RC folder to docs/original and set its Start.cjs localhost port to 48167. In this workspace the fixture already uses that revision's js, css and ui.html with identical vendor and map assets and the updated static server on 48167. Run tests separately for timing.

## Coverage

| Scope | Status and evidence | Remaining work |
|---|---|---|
| 00–01 | In progress. Master stored alongside this ledger. before.jpg and baseline.jpg show the old loader and airborne TBZ menu. acceptance.jpg shows the new entry. | Review broader flight routes. |
| 02 | Implemented local static delivery, ETag validation and safe MIME headers in RC/Start.cjs. server-test.cjs passed 200, 304, 403 and containment 404. No authorized remote GPU, remote rendering not applicable. | Packaged launchers and production hosting were not tested. |
| 03–04,18 | Verified main navigation, remapping, weather, low preset, pause and return in navigate.log and qa-*.jpg. RC/ui.html, css/ui.css, js/menu.js and apron.js. 1280×720, 390×844 and 844×390 with reduced motion. | Full focus, accessibility, device and interruption matrix. Some labels remain bilingual. |
| 05 | Verified aircraft import, incomplete file rejection, finish, saved thumbnail and stock restore with library.cjs in a fresh profile. Creator template downloaded from the hangar. Existing saved data was not touched. | More model formats, animation clips, detailed cockpit and personalization. |
| 06 | Implemented forward block visibility in blocks.js. Existing large district files remain. | Full streaming redesign, edge, cancellation and slow network runs. |
| 07–08 | Implemented shared scene lighting, atmospheric sunset, cloud evolution, rain, selectable rate and seasonal tint in weather.js, water.js and menu.js. | Seasonal assets, physical weather transitions and exposure calibration. |
| 09–10 | Implemented world-anchored facade treatment, patterned roof shading, varying blinds, capped bridge traffic in water.js, roofs.js and scenery.js. | Coarse source meshes still limit close views. Detailed landmark geometry, vegetation, road and bridge alignment, traffic coverage and continuity require further work. |
| 11 | Verified fixed-step launch, takeoff, gear, camera change, pause and return. test.cjs includes synthetic touchdown, braking and reacceleration, not a manually flown landing. 30/60/120 Hz equivalent runs matched. At 144 Hz pitch input sampling changed final height by 0.38 m. | Full manually flown landing, custom gear, moving control surfaces and physical controller checks. Alternate legacy region selections retain airborne starts. |
| 12 | Implemented engine, wind, environment levels and rolling, rain, distant street and sparse bird layers in effects.js. acceptance.log confirms chase/cockpit filter changes, zero master gain when muted and paused. | Listening review on speakers and headphones. |
| 13–14 | JS syntax, git diff whitespace and HTTP checks passed. Import limits and local-only references hardened in hangar.js. | Long memory runs, low-end physical device, cross-browser testing, hostile input corpus and full recovery tests. |
| 15–17,19–20 | In progress. Chrome integration, comparative captures and selected measurements below. | Unresolved acceptance rows above. Optional bibliography not exhaustively reviewed. |

## Measurements

- acceptance.log recorded 245 frames, 17.5 ms average, 17.8 ms P95 and 8.6 FPS 1% low. The adaptive renderer reported 864×486 inside a 960×540 viewport. This run does not establish stable 60 FPS.
- Paired Bürkliplatz views use longitude 8.541, latitude 47.3669, altitude 481, heading 15°, cover 55%, render 600×337, DPR 1, clouds 1, shadows off and automatic scaling off. File suffix 0 is noon, 1 evening and 3 night. Original files begin 48167-, updated files begin facade48165-. Weather elapsed time resets before each take. Random effects were not globally seeded.
- Matched timing is a short stationary night sample, 20 consecutive intervals after two discarded frames with rendering requested every frame. It is separate from the adaptive flight run.

## Resolved failures

- Zero-speed ground start replaced the default launch at 46 m/s. The fictional strip sits on Lake Zürich, using the bundled local scene.
- Missing wheels and distorted markings were fixed by selecting the 3D-only Cesium scene. The contact shadow now waits for a valid plane transform. The integration test checks Cesium's error panel.
- Portrait cropped the nose. qa-phone.jpg shows the corrected framing. Invalid short models now show a concise rejection, verified in library.log.
- The old local shading illuminated random points on roofs. Wall orientation now gates window lighting.

## Final checks

- In the matched night view, median frame interval changed from 8.30 ms to 8.45 ms. P95 changed from 9.80 ms to 9.60 ms. See matched.log for port 48167 and comparison.log for port 48165. The short sample cannot demonstrate a performance improvement.
- Chrome confirmed audio context running, muted and paused gains of zero, and a lower cockpit filter frequency than chase. Audio was measured through Web Audio state, not a listening panel.
- The server process on 48165 was started before Start.cjs was revised. It serves current client files. The isolated server test checks the revised headers and request behavior. A fresh launch is needed for those headers on the main port.
- The fictional lake strip is a design choice to preserve offline operation with bundled Zürich data. Nearby collision uses the original ground grid plus a strip support surface and side walls. Ground contact tests do not cover every hangar structure and building.
- Imported aircraft can opt out of the generic animated wheels in the workshop. Their placement is generic and can require model-specific work.
## Repair pass · baseline 6384607
- In progress 00–03. Chrome profile, pacing and local land survey.
- Pending 04–06. District coverage, tree geometry, grading and shadows.
- Pending 07–09. Gear, camera, HUD, interaction and regression review.
