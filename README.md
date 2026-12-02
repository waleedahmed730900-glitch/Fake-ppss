# FAKE PEOPLE — 3D Social Deduction Game

A browser-playable 3D prototype built with Three.js, HTML, CSS and JavaScript.

## Run locally

This project uses JavaScript ES modules, so run it from a local web server (do not open `index.html` directly).

### Option A: Python
```bash
python -m http.server 8000
```
Then open http://localhost:8000

### Option B: VS Code
Install the Live Server extension, right-click `index.html`, and choose **Open with Live Server**.

Internet access is required on first load because Three.js and the display fonts are loaded from CDNs.

## Controls
- **WASD / Arrow keys** — move
- **Mouse** — look around (click the game to lock the pointer)
- **E** — talk to a nearby citizen
- **Shift** — sprint
- **Esc** — pause

## Project structure
```text
fake-people/
├── index.html
├── styles.css
├── README.md
└── src/
    ├── main.js
    ├── entities/
    │   ├── NPC.js
    │   └── Player.js
    ├── systems/
    │   ├── Game.js
    │   └── UI.js
    └── world/
        └── World.js
```

## Gameplay loop
1. Explore the plaza and interview five citizens.
2. Ask questions to collect field notes.
3. Compare statements and spot the contradiction.
4. Accuse the fake before the two-minute timer expires.

One citizen is the impostor: Silas Grey. The current build is a playable vertical slice with a fixed mystery, basic NPC wandering, simple geometry, and a responsive HUD.

## Production hardening roadmap
Before shipping publicly, add automated tests, audio, accessibility settings, save/analytics policy, asset licensing review, device profiling, content moderation for user-generated text (if added), and a content pipeline. Replace the fixed mystery with a validated scenario generator and add collision/navigation meshes for a larger world.

## Notes
- Three.js is imported from jsDelivr (`0.160.0`).
- This is a web-native 3D game, not a Unity project.
- The current implementation is a complete playable prototype, not a fully QA-certified commercial release.
