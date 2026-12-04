# The Last Being: Daily Games

Two short daily games in one website, based on the book *The Last Being: The Algorithm of Survival* by Euri Silva.

The game is a companion for readers. It works best after reading the book, chapter by chapter. It is not a shortcut to the book, and it does not replace reading it.

## The two games

### 1. Survive Humanity: One Choice a Day

One choice per day, through the 45 chapters of the book.

Each day you face one dilemma from that chapter and choose left or right. Your choice moves four meters:

- Cooperation
- Knowledge
- Planet
- Power

Every meter starts at 50. A choice moves an affected meter up or down by 12. If any meter reaches 0 or 100, humanity goes extinct, your run ends, and you can start a new run.

After you choose, the game shows a countdown to tomorrow, when the next chapter unlocks. Your streak is shared across both games and saved in your browser.

You can also swipe the card on a phone, tap a choice button, or use the left and right arrow keys on a computer.

### 2. Sort the Ages

Sort 16 events into 4 eras, with 4 events in each era. The eras are First Cells, Fire and Language, Empires, and Machines and AI.

Tap 4 events you think belong to the same era, then press Submit. You have 4 mistakes allowed. A new puzzle appears each day.

## Sharing

Both games have a Copy Share Card button. The share card shows only your day number, your result, and your streak. It contains no chapter titles, no character names, and no dilemma text, so it never spoils the book for someone who has not read that chapter yet.

## No login, no install, no backend

There is no login, no install, no backend, no payments, and no ads. Your progress is saved only in your own browser. The EN/PT button changes the interface words only. The dilemma and event texts stay in English.

## How to play locally

Open `index.html` in your browser, or run a small local server from this folder:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## How to play on GitHub Pages

Once GitHub Pages is enabled for this repository, the game will be available at the Pages address for the repository, for example `https://<username>.github.io/<repository>/`. Open that address in any browser, on a phone or a computer. No install is needed.

## Files

- `index.html`: the page, with both games
- `styles.css`: the look of the page
- `data.js`: the 45 chapters and the Sort the Ages events, generated from the chapter summaries
- `app.js`: the game rules, the meters, the streak, the countdown, and the share cards
- `build_data.py`: the script that builds `data.js` from the chapter summaries file
- `HOW_TO_PLAY.md`: a simple guide for people who never play games

## A note for new players

If you have never played a game before, read `HOW_TO_PLAY.md` first. It explains everything step by step, in English and Portuguese. The best way to play is simple: read one chapter of the book, then play that day's choice. Take your time, play once a day, and compare your share card with friends and family.
