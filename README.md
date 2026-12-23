# LaCHESS

LaCHESS is a browser-based chess arcade. **Checkfall** is the first mode: an original chess-piece puzzle campaign built around chess movement, gravity, platform geometry and piece stacking.

## Checkfall — 60-stage campaign

- 60 original campaign entries with stage names, mission briefings, hints and progression metadata.
- Stages 50–60 are designated as the expert endgame chapter.
- Main menu, level select, sequential unlocking and locally saved progress.
- Chess-piece movement for king, queen, rook, bishop, knight and pawn.
- Gravity settles a moved piece onto the next available support; other pieces can act as supports.
- Only knights jump over obstructions; sliding pieces are blocked by intervening pieces and platforms.
- Capture the stationary enemy king to clear a stage.
- Undo, restart, hints, move feedback, sound toggle and responsive touch controls.
- Original SVG chess-piece artwork and custom interface.

**Campaign development note:** the 60-stage campaign is now in place, but this is an active build. The full Chessformer-style interaction set (including key/door and pressure-switch puzzles) and rigorous solution/playtesting of every authored layout are still being developed; the stage tags currently describe planned challenge themes, not a claim that every tagged mechanic is implemented yet.

## Run locally

Serve this folder with any static web server. The project uses native browser JavaScript modules and has no build step or runtime dependencies.

## Structure

- index.html — application shell and screens
- style.css — responsive visual design
- js/main.js — game state, rules, rendering, input and progression
- js/levels.js — authored campaign data
- assets/pieces/ — original vector chess-piece artwork

## Deployment

The .github/workflows/pages.yml workflow deploys the repository to GitHub Pages on pushes to main. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** if it is not already configured.

LaCHESS takes broad inspiration from chess puzzle platformers. It uses original code, layouts, interface design and artwork rather than copying proprietary game assets or exact level layouts.