# LaCHESS

LaCHESS is a browser-based chess arcade. **Checkfall** is the first game mode: a chess-piece puzzle platformer with gravity, platforming and laser-reflection challenges.

## Checkfall campaign

- Main menu and campaign level select.
- Eight stages with sequential unlocking and locally saved progress.
- The first five stages introduce chess movement, blockers and gravity; the final three introduce laser emitters and rotatable mirrors.
- Original SVG chess-piece artwork, responsive canvas board and custom interface.
- Undo, restart, hints, move feedback and puzzle completion.
- Keyboard shortcuts: U to undo, R to restart, Escape to return to level select.

## Run locally

Serve this folder with any static web server. The project uses native browser JavaScript modules and has no build step or runtime dependencies.

## Structure

- index.html — application shell and screens
- style.css — responsive visual design
- js/main.js — game state, rules, rendering, input and progression
- js/levels.js — authored campaign data
- assets/pieces/ — original vector chess-piece artwork

## Deployment

The `.github/workflows/pages.yml` workflow deploys the repository to GitHub Pages on pushes to `main`. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** if it is not already configured.

The game takes broad inspiration from chess puzzle platformers and laser-reflection games. It uses original code, layouts, interface design and artwork rather than copying proprietary game assets.
