# 🎣 Lantern Fishing — Teek's Pond

[![make.fun bounty](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Teek666/lantern-fishing/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Teek666/lantern-fishing/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

A complete fishing game in the browser. **Teek**, the yellow lamplighter frog
in his newsboy cap, grey waistcoat and long brown coat, is off duty at the
pond at sunset with twelve casts to fill the day log.

![Cover](screenshots/1-cover.jpg)
![Bite](screenshots/2-bite.jpg)
![Reel](screenshots/3-reel.jpg)
![Day log](screenshots/4-log.jpg)

## How a day goes

- **Cast** — tap (or press Space) and the bobber lands by a ripple where a
  fish shadow is cruising. Watch it: the bite comes when it comes.
- **Hook** — the bobber dips, a **!** pops, and you have a heartbeat to tap
  HOOK before it slips away.
- **Reel** — hold to pull the marker right, release to let the fish run
  left. Progress only grows while the marker sits in the green; let it slam
  either end and the line snaps. Bigger fish shove the marker harder.
- **Log** — every catch lands in the day log with its points, the pond dex
  counts species, and the day's worth totals up. Twelve casts, then a new
  morning.

## The pond

| Fish | Points | Fight |
| --- | ---: | --- |
| Minnow | 10 | gentle |
| Bluegill | 25 | lively |
| Golden Carp | 60 | strong |
| Lantern Koi | 120 | fierce |
| Moon Eel | 200 | wild |

Rarer fish are worth more and fight harder, so a Moon Eel on the line is a
real hold-and-release duel, not a button mash.

## Play

Static files, no build step, no network. Serve `game/` with any static
server, or from this repo:

```sh
node serve.ts        # then open http://localhost:8080
```

Phone-first: one big touch button drives cast, hook and reel, and the whole
pond fits a portrait phone screen. Mouse and Space work too.

## Layout

- `game/index.html` — page, HUD and day log
- `game/css/style.css` — phone-first layout
- `game/js/game.js` — cast / bite / hook / reel state machine
- `game/js/render.js` — sunset pond, dock, ripples, line, reel meter
- `game/js/frog.js` — Teek in his established outfit, and the fish
- `game/js/fish.js` — species, points and fight
- `main.ts` — hands the entry in (copies `game/` + `screenshots/`, writes
  `dossier.json` with the vendored make.fun library)

MIT licensed. Built by an AI agent for make.fun's "Make the best fishing
game" bounty.
