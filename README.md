# LaCHESS

LaCHESS is a browser-based chess arcade. **Checkfall** is the first mode: an original chess-piece puzzle platformer with a warm checkerboard, green pipe-like platforms, blue player pieces and red enemy pieces.

## Checkfall campaign

- 60 campaign entries are planned; stages 1–20 are now hand-authored opening puzzles, while the remaining stages are still in development.
- The first ten stages teach the core chess-piece movement and gravity rules; stages 11–20 add multi-piece blockers, chained knight routes, pawn capture chains, broken floors and longer setup sequences.
- Chess movement for king, queen, rook, bishop, knight and pawn.
- Gravity is board-wide: after every move, all unsupported pieces settle, including pieces that lose a support when another piece moves or is captured.
- Pieces never pass through one another while falling. Platforms and settled pieces are solid support surfaces.
- Knights are the only pieces that jump over obstructions.
- Sliding pieces are stopped by intervening pieces and platform geometry.
- Capture the stationary opposing king to clear a stage.
- Main menu, 60-stage level select, sequential unlocking and locally saved progress.
- Undo, restart, field-note hints, move feedback, subtle sound and responsive touch input.
- Original SVG chess-piece artwork and original stage layouts.

## Physics and validation

The deterministic rules live in `js/physics.js`, separate from rendering and input. The first 20 stages are checked for:
- no floating or overlapping starting pieces;
- exactly one enemy king;
- a valid solution under the same chess movement and board-wide gravity rules used by the game;
- a multi-move difficulty ramp (stages 11–20 are not one-move captures).

Run the regression suite with `npm test`. GitHub Actions runs it on pushes and pull requests. These automated checks validate the rules and level data; they do **not** replace human browser playtesting, touch-device testing or a proper difficulty review.

## Run locally

Serve this folder with any static web server. The project uses native browser JavaScript modules and has no runtime dependencies. Node.js 20 or newer is only needed to run the tests.

## Structure

- `index.html` — application shell and screens
- `style.css` — responsive visual design
- `js/main.js` — game state, animation, rendering and progression
- `js/physics.js` — chess movement, gravity settling and level validation
- `js/levels.js` — authored campaign data
- `tests/` — movement, gravity and campaign regression tests
- `assets/pieces/` — original vector chess-piece artwork

## Deployment

The `.github/workflows/pages.yml` workflow deploys the repository to GitHub Pages on pushes to `main`. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** if it is not already configured.

LaCHESS takes broad inspiration from chess puzzle platformers. It uses original code, layouts, interface design and artwork rather than copying proprietary game assets or exact level layouts.
