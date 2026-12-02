// game.js — the rules and state of Alphabet Ashes. No DOM here: this file
// only decides what is legal, what burns, and what a word scores, so the
// rules can be read and tested on their own.
//
// THE TWIST: the alphabet is burning. Every round one letter burns to ash
// and can never be used again. You spell one word per round from the
// letters still alive. The letter marked NEXT TO BURN is worth double if
// you play it now, before it is gone forever.
'use strict';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const TOTAL_ROUNDS = 12;
const MIN_WORD_LEN = 3;

// Rank titles for the end screen, by final score.
const RANKS = [
  [130, 'Alphabet Legend'],
  [100, 'Word Phoenix'],
  [70, 'Ash Alchemist'],
  [40, 'Ember Keeper'],
  [0, 'Smouldering Sprout'],
];

// A small shuffled copy of the alphabet: the order letters burn in.
// Fisher-Yates with Math.random; the game is a fresh shuffle every play.
function shuffledAlphabet() {
  const letters = ALPHABET.split('');
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = letters[i];
    letters[i] = letters[j];
    letters[j] = tmp;
  }
  return letters;
}

// Start a new game. Returns the state object the UI renders from.
function newGame() {
  const burnQueue = shuffledAlphabet();
  return {
    round: 1,
    score: 0,
    alive: new Set(ALPHABET.split('')),
    burnQueue, // burnQueue[0] is the letter that burns after this round
    played: [], // { word, points, detail } per round, in order
    phase: 'play', // 'play' | 'over'
    best: null, // the highest-scoring word so far
  };
}

// The letter that will burn after the current round (null on the last round).
function nextBurn(state) {
  return state.round >= TOTAL_ROUNDS ? null : state.burnQueue[0];
}

// How many letters are still alive.
function aliveCount(state) {
  return state.alive.size;
}

// Check a word against the rules. Returns { ok, reason } — reason is the
// exact message the player sees when the word is refused.
function validateWord(state, word) {
  if (!word || word.length < MIN_WORD_LEN) {
    return { ok: false, reason: 'Too short — words need at least 3 letters.' };
  }
  const upper = word.toUpperCase();
  for (const ch of upper) {
    if (!state.alive.has(ch)) {
      return { ok: false, reason: ch + ' has burned to ash — it can\u2019t be used.' };
    }
  }
  if (!WORD_SET.has(word.toLowerCase())) {
    return { ok: false, reason: '\u201C' + word.toUpperCase() + '\u201D is not in the wordbook — try another word.' };
  }
  return { ok: true, reason: '' };
}

// Score a valid word: letter values, doubled for the next-to-burn letter,
// plus a length bonus for long words.
function scoreWord(state, word) {
  const upper = word.toUpperCase();
  const burn = nextBurn(state);
  let points = 0;
  const parts = [];
  for (const ch of upper) {
    let value = LETTER_VALUES[ch] || 1;
    let doubled = false;
    if (burn && ch === burn) {
      value *= 2;
      doubled = true;
    }
    points += value;
    parts.push(doubled ? ch + '\u00d72' : ch + '+' + value);
  }
  let bonus = 0;
  if (upper.length >= 8) bonus = 10;
  else if (upper.length >= 6) bonus = 5;
  if (bonus > 0) {
    points += bonus;
    parts.push('length +' + bonus);
  }
  return { points, detail: parts.join('  ') };
}

// Play one word. Returns { ok, points, detail, message }.
function submitWord(state, word) {
  const check = validateWord(state, word);
  if (!check.ok) return { ok: false, points: 0, detail: '', message: check.reason };
  const scored = scoreWord(state, word);
  state.score += scored.points;
  const entry = { word: word.toUpperCase(), points: scored.points, detail: scored.detail };
  state.played.push(entry);
  if (!state.best || scored.points > state.best.points) state.best = entry;
  const burned = advanceRound(state);
  return {
    ok: true,
    points: scored.points,
    detail: scored.detail,
    message: '+' + scored.points + ' points for ' + word.toUpperCase() + '!' +
      (burned ? '  ' + burned + ' burns to ash.' : ''),
  };
}

// Pass a round with no word: 0 points, the burn still happens.
function skipRound(state) {
  state.played.push({ word: '— passed —', points: 0, detail: 'no word played' });
  const burned = advanceRound(state);
  return {
    ok: true,
    points: 0,
    detail: '',
    message: burned ? 'Passed. ' + burned + ' burns to ash.' : 'Passed. That was the last round.',
  };
}

// Move to the next round, burning the queued letter first, and return the
// letter that burned (null on the last round: the game is over and nothing
// more burns).
function advanceRound(state) {
  if (state.round >= TOTAL_ROUNDS) {
    state.phase = 'over';
    return null;
  }
  const burned = state.burnQueue.shift();
  state.alive.delete(burned);
  state.round += 1;
  return burned;
}

// The title a final score earns.
function rankTitle(score) {
  for (const [min, title] of RANKS) {
    if (score >= min) return title;
  }
  return RANKS[RANKS.length - 1][1];
}
