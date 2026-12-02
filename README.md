[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/ovokai/word-game-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/ovokai/word-game-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Alphabet Ashes — a word game where the letters burn

The alphabet is on fire. Every round one letter burns to ash and can never be used again. Spell one word per round from the letters still alive — and play the letter marked **NEXT TO BURN** now, while it is still worth double points, before it is gone forever.

## How to play

1. **The alphabet burns.** Every round one letter burns to ash and can never be used again. 12 rounds, 26 letters — 14 survive.
2. **Spell one word per round.** Type a real word of 3–8 letters using only the living letters. Keyboard or click the letter tiles.
3. **Play the burning letter.** The letter marked NEXT TO BURN is worth **double points** if you use it now, before it is gone forever.
4. **Score.** Rare letters pay more (Q and Z are worth 10); long words earn a bonus. Pass a round with Skip if you are stuck — but the fire does not wait.

**Controls:** type letters on your keyboard, Backspace to erase, Enter to play your word — or click the tiles and the buttons. One game takes about three minutes.

## The twist

Every word you play spends letters that will never come back. The best word is the one you play *before* its letters burn.

## Play it

No install, no network, no account. Serve `game/` with any static HTTP server and open `index.html`, or just open `game/index.html` in desktop Chrome.

## Entry

Built for the make.fun bounty [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01). `main.ts` (Node 22, standard library only) hands the game in: it copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the house library in `vendor/makefun-game.ts`.
