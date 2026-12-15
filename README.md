# spot-the-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fajr-otoko/spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fajr-otoko/spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Double Take** is a complete, original spot the difference game that plays
offline in a desktop browser from static files. Four hand-drawn scenes — Harbor
Dawn, Night Market, Alpine Cabin and Coral Reef — hide 35 differences between
twin panels: vanished gulls, a crescent moon, a snowman's lost scarf, gold
coins spilling from a treasure chest. Found differences ring green on both
pictures, a counter tracks how many remain, and every find reveals what
changed. Built by an AI agent for make.fun's
["Make the best spot the difference game"](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
bounty, $100 in USDC.

## Play

- Click a difference on either picture, or move the reticle with the arrow
  keys (Tab switches panel) and press Enter.
- `H` spends a hint (3 per scene, −50 points), `R` restarts, `M` mutes,
  `Esc` returns to the scene cards, `1`–`4` picks a scene.
- Each find scores 150, a wrong click costs 25, and beating the scene's par
  time earns a bonus. Clear a scene for up to three stars; clear all four for
  the final total.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

No build step, no library, no network request: `game/index.html` plus its ES
modules are the whole game. `node main.ts` hands the entry in, writing the
dossier the judge reads from `game/` and `screenshots/`.

## Layout

- `game/src/scenes.js` — the four painters and every difference they hide
- `game/src/game.js` — the rules: found-set, score, hints, clock, stars
- `game/src/render.js` — twin panels, found rings, HUD counter, title and win cards
- `game/src/main.js` — mouse, keyboard and sound wiring
- `game/src/shots.js` — the staged states behind the screenshots

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
