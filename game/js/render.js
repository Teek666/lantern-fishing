// Drawing the pond: sunset sky, water, dock, ripples with fish shadows,
// the rod and line, the bobber, the hooked fish, and the reel meter.
import { drawFrog, drawFish } from './frog.js';

export const ROD_TIP = { x: 318, y: 96 };

export function makeRipples(random = Math.random) {
  return Array.from({ length: 5 }, () => ({
    x: 90 + random() * 360,
    y: 300 + random() * 240,
    r: 8 + random() * 16,
    p: random() * 6,
  }));
}

function drawSkyAndWater(x) {
  const g = x.createLinearGradient(0, 0, 0, 600);
  g.addColorStop(0, '#f9d18a');
  g.addColorStop(0.34, '#f2a65a');
  g.addColorStop(0.345, '#2e7d8c');
  g.addColorStop(1, '#123c4a');
  x.fillStyle = g;
  x.fillRect(0, 0, 480, 600);
  x.fillStyle = '#fff3c4';
  x.beginPath(); x.arc(402, 74, 34, 0, 7); x.fill();
  // far bank
  x.fillStyle = 'rgba(20,60,50,.55)';
  for (let i = 0; i < 7; i++) {
    x.beginPath(); x.ellipse(20 + i * 72, 202, 52, 26, 0, Math.PI, 0); x.fill();
  }
}

function drawDock(x) {
  x.fillStyle = '#6d4c2f'; x.fillRect(0, 238, 168, 16);
  x.fillStyle = '#54381f';
  for (const px of [18, 78, 138]) x.fillRect(px, 254, 14, 90);
  x.strokeStyle = 'rgba(0,0,0,.18)';
  for (let i = 0; i < 5; i++) {
    x.beginPath(); x.moveTo(0, 242 + i * 3); x.lineTo(168, 242 + i * 3); x.stroke();
  }
}

function drawRipples(x, ripples, t) {
  for (const r of ripples) {
    const rr = r.r + Math.sin(t * 2 + r.p) * 4;
    x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2;
    x.beginPath(); x.ellipse(r.x, r.y, rr, rr * 0.32, 0, 0, 7); x.stroke();
    // fish shadow cruising under the ripple
    x.fillStyle = 'rgba(6,30,40,.4)';
    const fx = r.x + Math.sin(t * 0.7 + r.p) * 22;
    x.beginPath(); x.ellipse(fx, r.y + 14, 20, 7, 0, 0, 7); x.fill();
    x.beginPath();
    x.moveTo(fx - 20, r.y + 14); x.lineTo(fx - 32, r.y + 6); x.lineTo(fx - 32, r.y + 22);
    x.fill();
  }
}

function drawRodAndLine(x, state, t) {
  x.strokeStyle = '#3a2c1c'; x.lineWidth = 5; x.lineCap = 'round';
  x.beginPath();
  x.moveTo(146, 190); x.quadraticCurveTo(230, 120, ROD_TIP.x, ROD_TIP.y);
  x.stroke();
  if (!state.bob) return;
  const { bob } = state;
  x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 1.5;
  x.beginPath();
  x.moveTo(ROD_TIP.x, ROD_TIP.y);
  if (state.phase === 'reel') {
    x.lineTo(bob.x, bob.y); // taut while a fish is on
  } else {
    x.quadraticCurveTo((ROD_TIP.x + bob.x) / 2, bob.y - 90, bob.x, bob.y);
  }
  x.stroke();
  // hooked fish thrashing at the end of the line
  if (state.phase === 'reel' && state.fish) {
    const thrash = Math.sin(t * 14) * 10;
    drawFish(x, bob.x + thrash, bob.y + 16, 0.85, state.fish.colour,
      Math.cos(t * 14) > 0 ? 1 : -1);
  }
  const dip = state.phase === 'bite' ? 7 : Math.sin(t * 3) * 2;
  x.fillStyle = '#e63946';
  x.beginPath(); x.arc(bob.x, bob.y + dip, 8, Math.PI, 0); x.fill();
  x.fillStyle = '#fff';
  x.beginPath(); x.arc(bob.x, bob.y + dip, 8, 0, Math.PI); x.fill();
  if (state.phase === 'bite') {
    x.fillStyle = '#ffd83d'; x.font = 'bold 34px system-ui';
    x.fillText('!', bob.x - 5, bob.y - 22);
  }
}

function drawSplashes(x, splashes) {
  for (const s of splashes) {
    x.strokeStyle = `rgba(255,255,255,${s.a})`; x.lineWidth = 2;
    x.beginPath(); x.ellipse(s.x, s.y, s.r, s.r * 0.35, 0, 0, 7); x.stroke();
  }
}

// The fish just landed, leaping by the dock with its name and points.
function drawCatch(x, state, t) {
  if (!state.lastCatch) return;
  const leap = Math.abs(Math.sin(t * 3)) * 26;
  drawFish(x, 300, 300 - leap, 1.15, state.lastCatch.colour, -1);
  x.fillStyle = '#ffd83d'; x.font = 'bold 22px system-ui'; x.textAlign = 'center';
  x.fillText(`${state.lastCatch.name}  +${state.lastCatch.points}`, 300, 248 - leap);
  x.textAlign = 'left';
}

function drawReelMeter(x, state) {
  if (state.phase !== 'reel' || !state.fish) return;
  x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(60, 520, 360, 54);
  x.fillStyle = '#2e9e5b'; x.fillRect(60 + 360 * 0.38, 532, 360 * 0.24, 18);
  x.fillStyle = '#ffd83d'; x.fillRect(60 + 360 * state.reel - 4, 528, 8, 26);
  x.fillStyle = '#fff'; x.font = '13px system-ui';
  x.fillText('Keep the marker in the green!', 150, 568);
  x.fillStyle = '#4aa3c7'; x.fillRect(60, 512, 360 * Math.max(0, state.prog), 5);
}

export function drawScene(x, state, ripples, splashes, t) {
  drawSkyAndWater(x);
  drawDock(x);
  drawFrog(x, 84, 150, 1);
  drawRipples(x, ripples, t);
  drawRodAndLine(x, state, t);
  drawSplashes(x, splashes);
  drawCatch(x, state, t);
  drawReelMeter(x, state);
}
