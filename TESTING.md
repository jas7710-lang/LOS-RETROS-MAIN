# Headless tests (Node 18+, no npm packages needed)
`harness.js` loads the game's script inside Node with a stubbed DOM/canvas and exposes `run(code)` to evaluate code in the game's scope, so tests can call `tick()`, `hurt()`, set `K` inputs, etc. Math.random is seeded for reproducibility.
Run from this folder (paths are relative to it):
- `node smoke.js` — free fights, campaign missions 3/5/10 and both boss fights end to end; prints errors (expect `errors: 0`).
- `node parry2.js` — measures punch/kick vs block/parry rates and Jade-skill-style checks.
- `node dmgtest.js` — damage per move before/after the player damage rebalance.
- `node expert.js ../game/takken.html` and `node bot.js ../game/takken.html` — scripted-player difficulty experiments vs Shadow Warrior (bots never won; treat as a rough guide only).
- `node run.js` — gameplay-identity check between `history/snapshots/orig.html` and the current game. **Expected to report differences now**, because the game has changed since `orig.html`; it was valid at the end of the animation stage.
- `diag.js`, `trace.js`, `dmg.js`, `parry.js` — small diagnostic helpers used during development.
