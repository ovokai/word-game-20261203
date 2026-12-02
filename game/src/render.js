// render.js — everything the player sees. It reads the state from game.js
// and paints the screens; it never decides the rules.
'use strict';

// Build the 26 letter tiles once, then update their classes per round.
function buildAlphabetStrip(stripEl) {
  stripEl.innerHTML = '';
  for (const ch of ALPHABET) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'tile alive';
    tile.id = 'tile-' + ch;
    tile.textContent = ch;
    tile.setAttribute('aria-label', 'letter ' + ch);
    stripEl.appendChild(tile);
  }
}

// Paint the alphabet: alive letters glow, the next-to-burn letter flickers
// with a flame mark, burned letters turn to grey ash.
function renderAlphabet(state) {
  const burn = nextBurn(state);
  for (const ch of ALPHABET) {
    const tile = document.getElementById('tile-' + ch);
    if (!tile) continue;
    tile.classList.remove('alive', 'next-burn', 'burned');
    if (!state.alive.has(ch)) {
      tile.classList.add('burned');
      tile.disabled = true;
      tile.textContent = ch;
    } else if (burn && ch === burn) {
      tile.classList.add('next-burn');
      tile.disabled = false;
      tile.textContent = ch + ' \uD83D\uDD25';
    } else {
      tile.classList.add('alive');
      tile.disabled = false;
      tile.textContent = ch;
    }
  }
  const burnLabel = document.getElementById('burn-label');
  if (burnLabel) {
    burnLabel.textContent = burn
      ? 'NEXT TO BURN: ' + burn + ' — play it now for double points!'
      : 'Final round — no more letters will burn.';
  }
}

// Show the word the player is typing, letter by letter.
function renderCurrentWord(typed) {
  const el = document.getElementById('current-word');
  if (el) el.textContent = typed ? typed.toUpperCase() : '\u2014 type a word \u2014';
}

// One line of feedback under the word: green for points, red for a refusal.
function renderMessage(text, kind) {
  const el = document.getElementById('message');
  if (!el) return;
  el.textContent = text;
  el.className = 'message ' + (kind || '');
}

// Score, round, and letters-left counters at the top of the play screen.
function renderHud(state) {
  const scoreEl = document.getElementById('hud-score');
  if (scoreEl) scoreEl.textContent = 'Score: ' + state.score;
  const roundEl = document.getElementById('hud-round');
  if (roundEl) roundEl.textContent = 'Round ' + state.round + ' / ' + TOTAL_ROUNDS;
  const aliveEl = document.getElementById('hud-alive');
  if (aliveEl) aliveEl.textContent = aliveCount(state) + ' letters alive';
}

// The history of words played so far, newest last.
function renderHistory(state) {
  const list = document.getElementById('history');
  if (!list) return;
  list.innerHTML = '';
  state.played.forEach((entry, i) => {
    const li = document.createElement('li');
    li.textContent = 'Round ' + (i + 1) + ': ' + entry.word + '  +' + entry.points;
    list.appendChild(li);
  });
}

// Paint a whole play screen from the state.
function renderPlay(state, typed) {
  renderAlphabet(state);
  renderCurrentWord(typed);
  renderHud(state);
  renderHistory(state);
}

// Fill in the end screen: final score, best word, letters left, rank title.
function renderEnd(state) {
  const scoreEl = document.getElementById('end-score');
  if (scoreEl) scoreEl.textContent = state.score + ' points';
  const titleEl = document.getElementById('end-title');
  if (titleEl) titleEl.textContent = rankTitle(state.score);
  const bestEl = document.getElementById('end-best');
  if (bestEl) {
    bestEl.textContent = state.best
      ? 'Best word: ' + state.best.word + ' (+' + state.best.points + ')'
      : 'No word was played.';
  }
  const aliveEl = document.getElementById('end-alive');
  if (aliveEl) aliveEl.textContent = aliveCount(state) + ' of 26 letters survived the fire.';
  const roundsEl = document.getElementById('end-rounds');
  if (roundsEl) roundsEl.textContent = state.played.length + ' rounds played.';
}

// Switch between the start, play, and end screens.
function showScreen(name) {
  for (const screen of ['start', 'play', 'end']) {
    const el = document.getElementById('screen-' + screen);
    if (el) el.hidden = screen !== name;
  }
}
