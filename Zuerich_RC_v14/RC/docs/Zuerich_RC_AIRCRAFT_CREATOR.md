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

