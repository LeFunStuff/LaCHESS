# LaCHESS

LaCHESS is a browser-based chess arcade. **Checkfall** is the first mode: an original chess-piece puzzle platformer with a warm checkerboard, green pipe-like platforms, blue player pieces and red enemy pieces.

## Checkfall campaign

- 60 campaign entries; stages 1–10 are hand-authored tutorial puzzles with deliberate solutions.
- Stages 50–60 are reserved for the expert endgame chapter.
- Chess movement for king, queen, rook, bishop, knight and pawn.
- After every move, gravity settles the moved piece until it reaches a platform, another piece or the floor.
- Pieces can support one another and form stacks.
- Knights are the only pieces that jump over obstructions.
- Sliding pieces are stopped by intervening pieces and platform geometry.
- Capture the stationary opposing king to clear a stage.
- Main menu, 60-stage level select, sequential unlocking and locally saved progress.
- Undo, restart, field-note hints, move feedback, subtle sound and responsive touch input.
- Original SVG chess-piece artwork and original stage layouts.

The first ten puzzles teach, in order: rook movement, knight jumps, bishop diagonals, queen movement, clearing a blocked line, king movement, capturing a blocker, using two friendly pieces together, gravity drops and piece stacking. Every one of these ten layouts has been checked for a valid solution under the current movement and gravity rules.

**Development status:** the first ten stages and the core movement/gravity loop have received a focused pass. The remaining campaign entries still need authored puzzle design and validation. Additional mechanics beyond the core Chessformer rules should be introduced only when their rules and levels are implemented.

## Run locally

Serve this folder with any static web server. The project uses native browser JavaScript modules and has no build step or runtime dependencies.

## Structure

- `index.html` — application shell and screens
- `style.css` — responsive visual design
- `js/main.js` — game state, chess rules, gravity, animation, rendering and progression
- `js/levels.js` — authored campaign data
- `assets/pieces/` — original vector chess-piece artwork

## Deployment

The `.github/workflows/pages.yml` workflow deploys the repository to GitHub Pages on pushes to `main`. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** if it is not already configured.

LaCHESS takes broad inspiration from chess puzzle platformers. It uses original code, layouts, interface design and artwork rather than copying proprietary game assets or exact level layouts.
