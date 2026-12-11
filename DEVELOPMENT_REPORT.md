# LOS RETROS (internal code name: TAKKEN) — Main Game · Development Report

Snapshot taken: December 2026, end of the animation-foundation / boss / balance phase.
Live copy: https://claude.ai/artifact/41TJTxTXt2rDzkGZixVQNe (byte-identical to `game/takken.html`).

## 1. What this project is
A mobile-first 2D stickman fighting game with a campaign, four playable characters and two full bosses.
**Official name: LOS RETROS.** The code, title screen and menu still say TAKKEN (rename is pending, see §8).
**The main game has NOT been touched by the 3D work.** It still renders everything with Canvas 2D shapes.

## 2. Technology and architecture
- One self-contained file: `game/takken.html` (~120 KB; HTML + CSS + JS, 78 top-level functions, ~830 script lines).
- Only external dependency: Google Fonts "Cinzel Decorative" (title font; falls back gracefully).
- **Rendering:** Canvas 2D, 640x360 logical size, drawn every animation frame. Everything is code-drawn (no sprites, no image assets).
- **Loop:** fixed 30 Hz game tick (`tick()`), rendering interpolates with `al` (alpha). Hit-stop (`hs`) and screen shake (`shake`).
- **Logic/render split:** logic functions never touch the canvas. Fighters are plain objects created by `mk()` (fields: x, y, vy, d facing, hp, sh shield, en energy, st state, m move, t/dur timers, ch character index, tf/gt transformation flags...).
- **Pose system (renderer input):** `pose0()` + `polish()` + `pose()` produce 2-bone joint angles per limb (`lean, dy, ox, a1[2], a2[2], l1[2], l2[2], fl`); `rate()` picks a per-state blend speed; `fig()` draws the stickman from them. **This pose data is the intended bridge to a future 3D skeleton.**
- **Key functions:** `reset/setup` (match setup), `upd` (per-fighter state machine), `startAtk`, `hurt` (whole damage pipeline), `ai/styleAct` (CPU), `tick`, `stage` (arena), `draw`, `bar/txt` (HUD), menus (`setMenu/showStory/showMissions/showChar/showAdmin/showDummy/showDlg`).
- **Save data:** `localStorage` key **`sbCamp`** (campaign object `camp`: st, best, xp, lv, pts, coins, stats, selected character, plus reward flags gsk/gskOn/ess/ssk/sskOn/hz/sess). Nothing else is persisted.
- **Controls:** A/D move, W jump, S block, J punch, K kick, L skill, U ultimate, hold C chi, Esc menu; touch buttons on screen. (The Combo button/key was removed.)

## 3. Content implemented
- **Modes:** Campaign, Free fight (best of 3 vs CPU, 4 difficulties), Training dummy (never attacks, resets at 0 HP, infinite energy, all ultimates), Admin panel (unlock everything, open missions, +stat points, +coins, god mode, infinite energy, reset progress).
- **Campaign:** 3 worlds x 5 missions (Beginning, Shadow Lands, Ancient Temple), multi-enemy waves, enemy styles (brawler, kicker, zoner, rusher, guard, trickster), elite abilities (teleport, regen, rage), XP/levels (max 50), 5 upgradable stats, coins, mission unlock order, replay of cleared missions.
- **Characters:** Ashura (Twin Red Flames; Azure Inferno), Yano (Triple Gold Beam; Straktuhr transformation with golden boulders), Jade (punch-flurry skill; sword/teleport ultimate), Void (Thousand Age Scroll; time-stop and "Ancient Form"). Unlocks: Yano after mission 3, Jade after 5, Void after 10 (`SK` array). Ultimate unlocks after mission 4 in campaign.
- **Mission 5 boss — Forest Guardian** (`kind 'g'`: `gdTick/drawGd/gdStage/gdFx/gdIntro`): 3 phases (75% / 40% thresholds), Thorn Barrage, Earth Spike, Vine Prison (3 s root, 20% damage), Nature's Wrath, earthquake at 40% (30% damage in 3 jump-avoidable pulses, arena stays ruined), intro cinematic + dialogue, ending dialogue while he vanishes, HP x5 (damage taken /5), damage taken -40% after 75%. Rewards once: Nature Essence, Guardian Thorn skin (toggle in Character screen).
- **Mission 10 boss — Shadow Warrior** (`kind 's'`: `swTick/drawSw/swMerge/swStage/swFx`): Phase 1 (Soul Devouring Slash, Shadow Souls clones, Soul Absorption, Phantom Execution) -> **Hanzo merger cinematic (once only)** -> Phase 2 "My Perfection" (Rotten Blade Execution, Soul Rupture, Endless Regeneration after 3 s undamaged, Hanzo's Wrath, ultimate with SAFE zones + exhaustion window). Two health bars (second shown as thin reserve bar). Chained attacks, enrage <30%, parry staggers him. Rewards once: Shadow Essence, Hanzo unlock (cosmetic flag only — there is no equipment system), Shadow Warrior skin.
- **Dialogue system:** `showDlg` with camera zoom on the speaker and dimming of the other fighter; Next/Skip buttons; Enter/Space advances.

## 4. Combat rules in force (latest tuning)
- Player-only damage modifiers: basic attacks (punch/kick/kunai) x0.6, skills x1.5, ultimates unchanged. Enemies/bosses unaffected.
- Ashura: +10% all damage, +20% extra on basics, 1% max-HP lifesteal per basic hit.
- Block cuts damage by 80%. A block raised within 6 ticks before a punch parries it 60% of the time (parry stuns the attacker). Punches can still guard-break. **Kicks break block and parry 80% of the time** (applies to CPU kicks too). Bosses use their own parry rules (unchanged); parrying Shadow Warrior's cut/slash/phantom staggers him.
- Jade skill: dash, 9 fast punches (~1.5 s), charge punch that launches the target 3 m (210 px), then a kunai; 4% per hit before the skill multiplier. Jade ultimate (~5.7 s): sword 12%, hard kick 11% (2 m), kunai 7%, teleport kick-up 10%, teleport slam 20% (target lies down, then gets up).
- Void: 2 s time-stop cast, then 7 s empowered form. Void takes +20% damage while transformed.
- Player skill/ult hits that are not "basic" ignore the basic-attack reduction.

## 5. Animation foundation (Stage 1, completed)
Visual-only layer on top of the pose system: per-state blend rates, anticipation and follow-through around each hit frame, settle after attacks, lean-into-motion, apex tuck on jumps, knockback-scaled hit reactions, slower run stride with hysteresis, angle-wrap-safe blending, per-character personality (`PERS`). Gameplay verified identical before/after (see §6). Jade's skill punches no longer cause hit-pause so their real-time duration matches the design.

## 6. Tests performed (all headless; see `tests/TESTING.md`)
- **Gameplay identity:** old vs new build, 4 characters, ~600-tick scripted input run: positions/health/energy/state identical on every tick.
- **Pose smoothness:** largest single-tick joint jump reduced for Ashura 123->~69, Jade 179->~69, Yano 123->~85, Void 92->~76; no non-finite values; fighters return to idle.
- **Smoke tests:** free fight (4 characters), campaign missions 3/5/10, both boss fights run end to end with no errors (both reach defeat, merger fires once).
- **Mechanics measurements (thousands of trials):** punch parry 59.5%, kick lands through block 80.7%, blocked hit takes 20% damage; basic ~60% / skill ~150% damage vs previous (per character); Jade skill hit frames 6..46 (9 punches), 55 (charge), 61 (kunai); launch distance exactly 210 px.
- **Bugs found and fixed by testing:** Shadow Warrior's boss tag collided with the block-timer field `bt` (it silently ran Guardian logic) -> renamed `E.kind`; slash hit twice at close range; spike/quake windows were not avoidable by jumping.

## 7. Known issues, risks and things NOT verified
- **Nothing was visually verified by me.** All results are from headless simulation; art, feel and timing of the bosses need human playtesting.
- **Shadow Warrior difficulty unvalidated:** scripted bots (even with perfect reactions) never beat him; real players may find him easier or still too hard. Tuning knobs: HP divisors (2.5 / 3 in `hurt`), cooldowns in `swTick`, damage numbers in `swTick`.
- **Mission 15 (Ancient Monk) is not a real boss yet** — still a generic enemy with teleport/regen/rage.
- Patch-notes screen is stale (latest entry 1.9.05); rename not done; CPU enemies can still use combo moves internally.
- Enemy kickers can now pierce blocks 80% of the time (intended global rule; revisit if too harsh).
- Jade's dash can carry her through an enemy when started very close.
- Special rewards are first-clear-only, but XP/coins from clearing repeat on replays.
- Guardian Thorn skin only renders in campaign mode; Shadow Warrior skin renders in all modes.
- Browser save data (progress) lives in the player's own browser; it cannot be included in this backup.

## 8. Decisions already made by the project owner
- Official name **LOS RETROS** (replace TAKKEN everywhere: 5 strings in the script plus the HTML title; the save key `sbCamp` would need migration).
- Visual direction: "humanized stickman" — proper anatomy, smooth featureless heads (no faces), cel shading, clean outlines, dramatic lighting; keep each character's identity, colors, silhouettes, lore and abilities.
- Hybrid rendering: keep the 2D renderer working as fallback while introducing 3D gradually.
- Targets: Android phones incl. mid-range, stable 30 FPS; desktop compatibility if practical.
- Procedural humanoids first; custom models later (do not compromise the intended art style).
- Do not modify the main game until the 3D feasibility test succeeds; test every stage before moving on.

## 9. Next steps (in order)
1. Human playtest of Stage 1 animation, Guardian and Shadow Warrior; report issues/difficulty.
2. Re-run the 3D feasibility page once (see the other backup) and confirm the Embedded GLB line passes.
3. 3D Step 2: put a renderer seam in the game (2D stays default), parity-test it headlessly, then hybrid 3D stage + first 3D fighter behind a toggle.
4. Rename to LOS RETROS; refresh patch notes.
5. Build the Ancient Monk boss (Mission 15) with the same full treatment.
6. Later: replace procedural 3D bodies with custom rigged GLB models (see feasibility report for the spec).

## 10. How to continue in a fresh conversation
Upload `game/takken.html` (and, if useful, the other zip) and paste `HANDOFF_PROMPT.txt`. The test harness in `tests/` can be run with Node 18+ (`node smoke.js`).
