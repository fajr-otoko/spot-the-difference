# Double Take — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fajr-otoko/spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fajr-otoko/spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Entry for the make.fun bounty [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

Four original hand-drawn canvas scenes — Harbor Dawn (10 differences), Night
Market (9), Alpine Cabin (7) and Coral Reef (9), 35 differences in total.
Each scene is painted by one function; the changed panel flips individual
details, so the two pictures are identical outside the difference spots.

## Play

Open `game/index.html` in a desktop browser, or serve the folder with any
static server. No build step, no network, no libraries.

- Click/tap a difference on either picture; found spots get a green ring and
  tick on both panels, with a found/remaining counter and progress dots.
- Score: find +150, miss −25, hint −50, plus a time bonus under par.
- 3 hints per scene (pulsing dashed gold ring), timer, par time, 1–3 star
  win card, next-scene flow.
- Keyboard: arrow keys move the marker, Enter marks, H hint, R restart,
  1–4 switch scene, M sound, Esc closes the win card.
- WebAudio blips, aria-live status announcements, responsive layout.

## Files

- `game/index.html` — page and HUD
- `game/src/scenes.js` — the four scene painters and difference lists
- `game/src/logic.js` — pure game logic (shared with tests)
- `game/src/main.js` — rendering, input, sound, screenshot states
- `main.ts`, `serve.ts`, `vendor/makefun-game.ts` — make.fun starter kit
- `screenshots/` — real browser renders of the game

## License

MIT, see `LICENSE`.
