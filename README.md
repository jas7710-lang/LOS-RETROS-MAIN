# LOS RETROS main game — backup package
| Path | What it is |
|---|---|
| `game/takken.html` | The actual, complete game (single file: HTML + CSS + JS). Open it in a browser to play. Byte-identical to the published artifact. |
| `DEVELOPMENT_REPORT.md` | Architecture, progress, tests, known issues, next steps. Start here. |
| `history/original-script-parts-v1.9.05/` | The project's original source as first provided (JS split into p1-p6, plus head.html, body.html, style.css, art.js with embedded reference portraits). Superseded by `game/takken.html` but kept as the pristine starting point. |
| `history/snapshots/` | Earlier builds of the finished game: `orig.html` (before the animation stage), `before_sw.html` (before the Shadow Warrior upgrade), `before_dmg.html`, `before_combo.html`, `before_parry2.html`. Useful for diffs and regression comparisons. |
| `reference-art/` | The character/boss reference images supplied for the designs (Ashura, Yano x2, Jade, Void, Forest Guardian, Shadow Warrior). |
| `tests/` | Node-based headless test harness (see `tests/TESTING.md`). |
| `SHA256SUMS.txt` | Checksums of every file in this package. |

Not included (cannot be): the player's browser save data, and the chat history itself.
