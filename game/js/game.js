// Lantern Fishing — the day at the pond: cast, wait, hook, reel, log it.
// One big touch button drives everything; keyboard Space does the same.
import { FISH, rollFish } from './fish.js';
import { makeRipples, drawScene } from './render.js';

const cv = document.getElementById('c');
const x = cv.getContext('2d');
const msg = document.getElementById('msg');
const btn = document.getElementById('btn');
const scoreEl = document.getElementById('score');
const caughtEl = document.getElementById('caught');
const castsEl = document.getElementById('casts');
const dexEl = document.getElementById('dex');
const logList = document.getElementById('log-list');
const logTotal = document.getElementById('log-total');

const CASTS_PER_DAY = 12;
const state = {
  phase: 'idle', // idle | waiting | bite | reel
  score: 0, caught: 0, casts: CASTS_PER_DAY,
  bob: null, fish: null, reel: 0.5, prog: 0, holding: false,
  dex: {}, log: [], lastCatch: null,
};
let ripples = makeRipples();
let splashes = [];
let t = 0;
let timers = [];

function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
function clearTimers() { timers.forEach(clearTimeout); timers = []; }

function hud() {
  scoreEl.textContent = state.score;
  caughtEl.textContent = state.caught;
  castsEl.textContent = state.casts;
  dexEl.textContent = Object.keys(state.dex).length
    ? 'Pond dex: ' + Object.entries(state.dex).map(([k, v]) => `${k} ×${v}`).join(' · ')
    : '';
  logTotal.textContent = state.log.length ? `day's worth: ${state.score} pts` : '';
  logList.innerHTML = state.log.length
    ? state.log.map(e => `<li><span>🐟 ${e.name}</span><span class="pts">+${e.points}</span></li>`).join('')
    : '<li class="empty">Nothing yet — the pond is waiting.</li>';
}

function endCast(text) {
  clearTimers();
  state.phase = 'idle';
  state.bob = null;
  state.fish = null;
  state.holding = false;
  msg.textContent = text;
  btn.textContent = state.casts > 0 ? 'CAST' : 'DAY OVER — TAP TO PLAY AGAIN';
  hud();
}

function newDay() {
  Object.assign(state, {
    phase: 'idle', score: 0, caught: 0, casts: CASTS_PER_DAY,
    bob: null, fish: null, dex: {}, log: [], lastCatch: null,
  });
  ripples = makeRipples();
  msg.textContent = 'A new morning at the pond. Tap CAST.';
  btn.textContent = 'CAST';
  hud();
}

function cast() {
  state.casts--;
  state.phase = 'waiting';
  state.lastCatch = null;
  const r = ripples[Math.floor(Math.random() * ripples.length)];
  state.bob = { x: r.x + (Math.random() * 50 - 25), y: r.y };
  msg.textContent = 'Waiting… watch the bobber.';
  btn.textContent = '…';
  hud();
  later(() => {
    if (state.phase !== 'waiting') return;
    state.phase = 'bite';
    msg.textContent = 'BITE! Tap HOOK!';
    btn.textContent = 'HOOK!';
    splashes.push({ x: state.bob.x, y: state.bob.y, r: 6, a: 0.9 });
    later(() => {
      if (state.phase === 'bite') endCast('It slipped away… cast again.');
    }, 850);
  }, 900 + Math.random() * 2600);
}

function hook() {
  state.fish = rollFish();
  state.phase = 'reel';
  state.reel = 0.5;
  state.prog = 0;
  state.holding = false;
  msg.textContent = 'Hooked something! Hold to reel in, release to let it run.';
  btn.textContent = 'HOLD TO REEL';
}

function landFish() {
  const fish = state.fish;
  state.score += fish.points;
  state.caught++;
  state.dex[fish.name] = (state.dex[fish.name] || 0) + 1;
  state.log.push({ name: fish.name, points: fish.points });
  state.lastCatch = fish;
  splashes.push({ x: state.bob.x, y: state.bob.y, r: 8, a: 1 });
  endCast(`Caught a ${fish.name}! +${fish.points} points.`);
}

function press() {
  if (state.casts <= 0 && state.phase === 'idle') { newDay(); return; }
  if (state.phase === 'idle') cast();
  else if (state.phase === 'bite') hook();
  else if (state.phase === 'reel') state.holding = true;
}

btn.addEventListener('pointerdown', e => { e.preventDefault(); press(); });
addEventListener('pointerup', () => { state.holding = false; });
addEventListener('keydown', e => {
  if (e.code === 'Space' && !e.repeat) { e.preventDefault(); press(); }
});
addEventListener('keyup', e => {
  if (e.code === 'Space') state.holding = false;
});

// Reel physics: holding pulls the marker right, releasing lets it run left,
// the fish shoves it around; progress only grows inside the green zone.
setInterval(() => {
  if (shotMode) return;
  if (state.phase !== 'reel' || !state.fish) return;
  state.reel += (state.holding ? 0.012 : -0.012)
    + (Math.random() - 0.5) * state.fish.fight * 0.03;
  if (state.reel >= 0.38 && state.reel <= 0.62) state.prog += 0.012;
  else state.prog -= 0.004;
  if (state.prog >= 1) landFish();
  else if (state.reel < 0 || state.reel > 1 || state.prog < -0.25) {
    endCast('The line snapped! It got away.');
  }
}, 30);

function frame() {
  t += 0.016;
  splashes = splashes.filter(s => s.a > 0);
  for (const s of splashes) { s.r += 2; s.a -= 0.03; }
  drawScene(x, state, ripples, splashes, t);
  requestAnimationFrame(frame);
}

// Deterministic scenes for screenshots: ?shot=cover|bite|reel|log
function shotScene(name) {
  ripples = makeRipples(() => 0.42);
  if (name === 'cover') {
    state.bob = { x: 330, y: 400 };
    state.phase = 'waiting';
    msg.textContent = 'Waiting… watch the bobber.';
    btn.textContent = '…';
  } else if (name === 'bite') {
    state.bob = { x: 330, y: 400 };
    state.phase = 'bite';
    msg.textContent = 'BITE! Tap HOOK!';
    btn.textContent = 'HOOK!';
    splashes.push({ x: 330, y: 400, r: 16, a: 0.9 });
  } else if (name === 'reel') {
    state.bob = { x: 330, y: 400 };
    state.fish = FISH[3]; // Lantern Koi on the line
    state.phase = 'reel';
    state.reel = 0.5;
    state.prog = 0.55;
    state.score = 95; state.caught = 3; state.casts = 8;
    state.dex = { Minnow: 1, Bluegill: 1, 'Golden Carp': 1 };
    state.log = [
      { name: 'Minnow', points: 10 },
      { name: 'Bluegill', points: 25 },
      { name: 'Golden Carp', points: 60 },
    ];
    msg.textContent = 'Hooked something! Hold to reel in, release to let it run.';
    btn.textContent = 'HOLD TO REEL';
  } else if (name === 'log') {
    state.score = 415; state.caught = 6; state.casts = 0;
    state.dex = { Minnow: 2, Bluegill: 1, 'Golden Carp': 1, 'Lantern Koi': 1, 'Moon Eel': 1 };
    state.log = [
      { name: 'Minnow', points: 10 },
      { name: 'Bluegill', points: 25 },
      { name: 'Minnow', points: 10 },
      { name: 'Golden Carp', points: 60 },
      { name: 'Lantern Koi', points: 120 },
      { name: 'Moon Eel', points: 200 },
    ];
    state.lastCatch = FISH[4];
    msg.textContent = 'Caught a Moon Eel! +200 points.';
    btn.textContent = 'DAY OVER — TAP TO PLAY AGAIN';
  }
  hud();
}

const shot = new URLSearchParams(location.search).get('shot');
const shotMode = Boolean(shot);
if (shot) shotScene(shot);
hud();
frame();
