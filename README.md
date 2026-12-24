# LaCHESS

LaCHESS is a browser-based chess arcade. **Checkfall** is the first mode: an original chess-piece puzzle platformer with a warm checkerboard, one-way green ledges, solid stone blocks, blue player pieces and red enemy pieces.

## Checkfall campaign

The campaign contains 60 original stages, arranged as a mechanics progression:

- **1–10 — Foundations:** ten distinct introductions to rook lines, bishop diagonals, knight jumps, queen routes, king steps, pawn promotion, blocked files, captures and gravity. These are deliberately compact teaching puzzles; later stages enforce longer tactical sequences.
- **11–20 — Stacking and ledges:** mixed piece formations, elevated shelves, support pieces and varied routes.
- **21–25 — Purple triggers:** toggle solid wall blocks off, route the trigger piece away, and use stacking to reach the enemy rook and king.
- **26–35 — Keys and double gates:** collect a key on an elevated route, reposition a helper, then pass a two-cell gate through a solid wall.
- **36–40 — Pressure circuits:** occupy two plates at once to hold a gate open.
- **41–45 — Toggle circuits:** activate two memory switches, then make the required captures through a double gate.
- **46–50 — Pawn promotion:** use the pawn's first two-square move, climb a ledge ladder, collect a key on promotion, and choose a queen, rook, bishop or knight.
- **51–60 — Master circuits:** collect two keys, activate five switches, clear the final blocker and cross a two-cell gate. Alternate layouts are mirrored.

## Rules and mechanics

- Standard chess movement for king, queen, rook, bishop, knight and pawn.
- A pawn may move two squares on its first move; later moves are one square. Pawns capture diagonally.
- **One-way line platforms** do not block chess movement. A falling piece lands on the platform from above.
- **Full blocks** are solid walls. Sliding pieces cannot pass through them; knights may jump over them but cannot land inside them.
- **Per-piece gravity:** only the piece that moved falls. Stationary pieces stay where they are and can support other pieces.
- Pieces stack without overlapping. Removing a support does not cause unrelated pieces to collapse.
- Keys open gates that require them. Gates can also require several switches simultaneously. Purple trigger tiles toggle grouped solid blocks; a piece caught inside a newly activated block is lost.
- Pressure switches stay active while occupied; toggle switches remain active after a piece leaves.
- Reaching the far rank pauses the move and lets the player choose the promoted piece.
- Capture the stationary opposing king to clear a stage.

## Physics and validation

The deterministic rules live in `js/physics.js`, separate from rendering and input. The regression suite checks:

- all 60 stages start without floating or overlapping pieces;
- one-way ledges and full walls have distinct collision behaviour;
- only the moved piece falls;
- pawn first moves, keys, multi-switch gates, purple triggers and promotion state;
- stages 1–50 have a verified solution of at least four moves under the same movement and gravity rules used in gameplay;
- both master-circuit orientations have verified eight-move solution certificates, covering all ten stages.

Run the regression suite with `npm test`. GitHub Actions runs it on pushes and pull requests. Automated solving is useful for catching accidental shortcuts, but it does **not** replace human browser playtesting, touch-device testing or a proper difficulty review. The campaign still needs hands-on playtesting and tuning.

## Run locally

Serve this folder with any static web server. The project uses native browser JavaScript modules and has no runtime dependencies. Node.js 20 or newer is only needed to run the tests.

## Structure

- `index.html` — application shell and screens
- `style.css` — responsive visual design
- `js/main.js` — game state, animation, rendering, UI and progression
- `js/physics.js` — chess movement, per-piece gravity, puzzle mechanics and level validation
- `js/levels.js` — 60-stage campaign data
- `tests/` — movement, gravity, mechanics and campaign solver regression tests
- `assets/pieces/` — original vector chess-piece artwork

## Deployment

The `.github/workflows/pages.yml` workflow deploys the repository to GitHub Pages on pushes to `main`. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** if it is not already configured.

LaCHESS takes broad inspiration from chess puzzle platformers. It uses original code, layouts, interface design and artwork rather than copying proprietary game assets or exact level layouts.
