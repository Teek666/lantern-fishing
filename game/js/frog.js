// Teek the lamplighter frog, in his established outfit: round yellow face,
// big green round eyes on the face, brown newsboy cap, white shirt, grey
// waistcoat, long brown coat. Drawn at (px, py), scaled by s; the rod hand
// reaches to about (+62, +40) in local units.
export function drawFrog(x, px, py, s) {
  x.save();
  x.translate(px, py);
  x.scale(s, s);
  // long brown coat
  x.fillStyle = '#6d4c2f';
  x.beginPath();
  x.moveTo(-38, 10); x.quadraticCurveTo(0, 0, 38, 10);
  x.lineTo(44, 76); x.quadraticCurveTo(0, 86, -44, 76);
  x.fill();
  // grey waistcoat
  x.fillStyle = '#5f6468';
  x.beginPath();
  x.moveTo(-24, 10); x.lineTo(24, 10); x.lineTo(20, 48);
  x.lineTo(0, 58); x.lineTo(-20, 48);
  x.fill();
  // white shirt V
  x.fillStyle = '#fff';
  x.beginPath();
  x.moveTo(-14, 8); x.lineTo(14, 8); x.lineTo(0, 28);
  x.fill();
  // waistcoat buttons
  x.fillStyle = '#2e3236';
  for (const y of [34, 44]) { x.beginPath(); x.arc(0, y, 2.6, 0, 7); x.fill(); }
  // round yellow face
  x.fillStyle = '#ffd83d';
  x.beginPath(); x.ellipse(0, -24, 39, 41, 0, 0, 7); x.fill();
  // big green round eyes, on the face
  x.fillStyle = '#2e9e5b';
  for (const ex of [-19, 19]) { x.beginPath(); x.arc(ex, -30, 11.5, 0, 7); x.fill(); }
  x.fillStyle = '#10231a';
  for (const ex of [-19, 19]) { x.beginPath(); x.arc(ex, -30, 5.6, 0, 7); x.fill(); }
  // thin smile
  x.strokeStyle = '#8a6d1a'; x.lineWidth = 3;
  x.beginPath(); x.arc(0, -8, 12, 0.15 * Math.PI, 0.85 * Math.PI); x.stroke();
  // brown newsboy cap
  x.fillStyle = '#5d3f24';
  x.beginPath();
  x.moveTo(-42, -46); x.quadraticCurveTo(-36, -72, 0, -73);
  x.quadraticCurveTo(36, -72, 42, -46); x.quadraticCurveTo(0, -58, -42, -46);
  x.fill();
  x.fillStyle = '#4a3018';
  x.beginPath(); x.ellipse(0, -45, 44, 7, 0, 0, 7); x.fill();
  x.beginPath(); x.arc(0, -72, 4, 0, 7); x.fill();
  // arm reaching to the rod, olive hand
  x.strokeStyle = '#6d4c2f'; x.lineWidth = 15; x.lineCap = 'round';
  x.beginPath(); x.moveTo(30, 18); x.quadraticCurveTo(52, 24, 60, 38); x.stroke();
  x.fillStyle = '#6b6b3a';
  x.beginPath(); x.arc(62, 40, 8, 0, 7); x.fill();
  x.restore();
}

// One fish, side on: body, tail, eye. Used for the hooked fish thrashing at
// the bobber and for the catch leaping by the dock.
export function drawFish(x, px, py, s, colour, flip = 1) {
  x.save();
  x.translate(px, py);
  x.scale(s * flip, s);
  x.fillStyle = colour;
  x.beginPath(); x.ellipse(0, 0, 30, 13, 0, 0, 7); x.fill();
  x.beginPath();
  x.moveTo(-28, 0); x.lineTo(-44, -13); x.lineTo(-44, 13);
  x.closePath(); x.fill();
  x.beginPath(); // top fin
  x.moveTo(-6, -11); x.quadraticCurveTo(4, -22, 14, -10);
  x.quadraticCurveTo(4, -6, -6, -11);
  x.fill();
  x.fillStyle = 'rgba(255,255,255,.35)';
  x.beginPath(); x.ellipse(4, 4, 18, 6, 0, 0, 7); x.fill();
  x.fillStyle = '#10231a';
  x.beginPath(); x.arc(19, -3, 3.4, 0, 7); x.fill();
  x.restore();
}
