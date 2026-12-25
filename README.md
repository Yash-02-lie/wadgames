# Playroom Studio — Release 1 starter

This is a separate starter implementation for the beginner-friendly 3D builder. It is not a patch to the existing `wadgames` repository; merge it only after backing up and reviewing the current app.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## GitHub Pages
The included `vite.config.js` uses `/wadgames/` as the base path for the repository:
`Yash-02-lie/wadgames`.

Deploy the generated `dist/` directory using GitHub Actions or your preferred Pages deployment workflow.

## Included in this prototype
- Three.js scene and ground
- Add block, tree, rock and platform
- Click to select objects
- Change color, position and scale in the inspector
- Orbit camera using right mouse button or middle mouse button
- Scroll to zoom
- Local save/load
- Basic edit/play mode toggle

## Known limitations
- Play mode is currently a mode toggle, not a finished character controller.
- Object movement is currently done through numeric inspector fields, not drag gizmos.
- No undo/redo, collision system, publishing backend, authentication, or multiplayer yet.
- The existing website's current features are not included in this standalone starter.
- Test on desktop first; touch camera controls need a dedicated mobile pass.

## Integration warning
Do not replace the existing `index.html`, `styles.css`, or `app.js` blindly. First make a backup or branch. This starter is intentionally isolated so the 3D editor can be tested before merging it into the existing site.
