# LaCHESS — Checkfall

**Checkfall** is the first playable mode in LaCHESS: a browser-based chess-puzzle adventure built for GitHub Pages.

## Play

Once GitHub Pages is enabled, the game is published at:

https://lefunstuff.github.io/LaCHESS/

## Chapter 01: Checkfall

Eight handcrafted puzzles introduce the game in two acts:

- **Puzzles 1–5 — Chessformer-inspired movement puzzles.** Learn rook, knight, bishop and queen movement, then solve a tactical blocker puzzle. Pieces fall under gravity after moving and can be supported by stone ledges or other pieces.
- **Puzzles 6–8 — Laser puzzles.** Rotate mirrors to redirect a beam and strike the opposing king.

Features:
- Canvas-rendered playfield with responsive desktop and mobile controls.\n- Animated movement, eased falling, landing squash, impact particles and camera shake.
- Click/tap controls; no keyboard required.
- Legal chess movement with selectable destinations and landing markers.
- Animated grid-based gravity, landing, piece stacking and platform collision.
- Laser reflection, mirror rotation and beam tracing.
- Undo, restart, hints, move/par tracking and puzzle completion.
- Local progress saved in the browser.

## Run locally

No build step or dependencies are required. Open `index.html` in a modern browser, or serve the folder with any static web server.

## GitHub Pages

The repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`. In repository **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. The workflow publishes the site on pushes to `main`.

## Design notes

The game takes broad inspiration from grid-based chess puzzle platformers and laser-reflection board games. It uses original level layouts, interface design, copy and implementation; it does not include third-party game assets.
