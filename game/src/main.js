// main.js — wires the game together: keyboard and mouse input, the three
// screens, and the boot. The rules live in game.js, the painting in
// render.js; this file only moves typed letters between them.
'use strict';

let state = null;
let typed = '';

// A small read-only handle for testing and screenshots: the driver that
// takes the entry's screenshots reads the state through it and picks its
// words from the real wordbook, so every screenshot shows real play.
window.AshesDebug = {
  state: () => (state ? {
    round: state.round,
    score: state.score,
    phase: state.phase,
    alive: Array.from(state.alive).sort(),
    nextBurn: nextBurn(state),
    played: state.played.map((p) => ({ word: p.word, points: p.points })),
  } : null),
  words: WORDS,
};

function startGame() {
  state = newGame();
  typed = '';
  buildAlphabetStrip(document.getElementById('alphabet'));
  renderPlay(state, typed);
  renderMessage('Round 1: spell a word with the living letters. ' +
    (nextBurn(state) ? nextBurn(state) + ' burns after this round — use it now for double!' : ''), '');
  showScreen('play');
}

function typeLetter(ch) {
  if (!state || state.phase !== 'play') return;
  if (typed.length >= 8) {
    renderMessage('Words are at most 8 letters.', 'bad');
    return;
  }
  typed += ch.toLowerCase();
  renderCurrentWord(typed);
}

function eraseLetter() {
  if (!state || state.phase !== 'play') return;
  typed = typed.slice(0, -1);
  renderCurrentWord(typed);
}

function submitTyped() {
  if (!state || state.phase !== 'play') return;
  const word = typed;
  if (!word) {
    renderMessage('Type a word first — or press Skip to pass the round.', 'bad');
    return;
  }
  const result = submitWord(state, word);
  typed = '';
  if (result.ok) {
    renderMessage(result.message + '  (' + result.detail + ')', 'good');
  } else {
    renderMessage(result.message, 'bad');
    // A refused word does not end the round: the player keeps typing.
    renderCurrentWord('');
    renderPlay(state, '');
    return;
  }
  if (state.phase === 'over') {
    renderEnd(state);
    showScreen('end');
    return;
  }
  renderPlay(state, '');
}

function skipTyped() {
  if (!state || state.phase !== 'play') return;
  typed = '';
  const result = skipRound(state);
  renderMessage(result.message, '');
  if (state.phase === 'over') {
    renderEnd(state);
    showScreen('end');
    return;
  }
  renderPlay(state, '');
}

function wireInput() {
  document.addEventListener('keydown', (event) => {
    if (!state || state.phase !== 'play') return;
    const screen = document.getElementById('screen-play');
    if (!screen || screen.hidden) return;
    if (/^[a-zA-Z]$/.test(event.key)) {
      typeLetter(event.key);
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      eraseLetter();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      submitTyped();
    }
  });

  document.getElementById('alphabet').addEventListener('click', (event) => {
    const tile = event.target.closest('.tile');
    if (!tile || tile.disabled) return;
    typeLetter(tile.textContent.trim().charAt(0));
  });

  document.getElementById('btn-submit').addEventListener('click', submitTyped);
  document.getElementById('btn-clear').addEventListener('click', () => {
    typed = '';
    renderCurrentWord('');
  });
  document.getElementById('btn-skip').addEventListener('click', skipTyped);
  document.getElementById('btn-start').addEventListener('click', startGame);
  document.getElementById('btn-again').addEventListener('click', startGame);
}

document.addEventListener('DOMContentLoaded', () => {
  wireInput();
  showScreen('start');
});
