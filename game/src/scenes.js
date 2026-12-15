// Four original hand-drawn scenes. Each painter draws the same picture;
// diff(i) is true only on the changed panel, so the two panels are pixel-
// identical outside the listed difference spots.
export const W = 600, H = 450;

function sky(ctx, top, mid, bot) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function circle(ctx, x, y, r, fill) {
  ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function rect(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.fillStyle = fill; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fill();
}
function cloud(ctx, x, y, s, fill) {
  ctx.fillStyle = fill;
  for (const [dx, dy, r] of [[0, 0, 26], [30, 6, 20], [-30, 8, 18], [8, -12, 20]]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
  }
}
function bird(ctx, x, y, s, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 3 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85); ctx.stroke();
}
function pine(ctx, x, y, s, trunk, leaf) {
  rect(ctx, x - 4 * s, y - 18 * s, 8 * s, 20 * s, trunk);
  tri(ctx, x - 26 * s, y - 14 * s, x + 26 * s, y - 14 * s, x, y - 74 * s, leaf);
  tri(ctx, x - 20 * s, y - 44 * s, x + 20 * s, y - 44 * s, x, y - 96 * s, leaf);
  tri(ctx, x - 14 * s, y - 70 * s, x + 14 * s, y - 70 * s, x, y - 112 * s, leaf);
}
function lantern(ctx, x, y, color) {
  ctx.strokeStyle = '#2b1d12'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y - 26); ctx.lineTo(x, y - 12); ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, 13, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1.5;
  for (const dx of [-7, 0, 7]) {
    ctx.beginPath(); ctx.ellipse(x, y, Math.abs(dx) + 3, 16, 0, 0, Math.PI * 2); ctx.stroke();
  }
  rect(ctx, x - 6, y - 18, 12, 5, '#8a5a1d'); rect(ctx, x - 6, y + 13, 12, 5, '#8a5a1d');
}
function fish(ctx, x, y, s, body, flip) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, 0, 26, 13, 0, 0, Math.PI * 2); ctx.fill();
  tri(ctx, -22, 0, -40, -14, -40, 14, body);
  circle(ctx, 13, -3, 3.4, '#10222e');
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(2, 0, 10, -1.1, 1.1); ctx.stroke();
  ctx.restore();
}

function harbor(ctx, d) {
  sky(ctx, '#2e4a7a', '#e88ca0', '#ffd9a0');
  circle(ctx, 470, 96, 40, d(0) ? '#ffe9a8' : '#fff3c4');           // sun shade
  if (!d(1)) cloud(ctx, 120, 70, 1, 'rgba(255,240,235,.92)');       // cloud gone
  cloud(ctx, 320, 52, 0.8, 'rgba(255,230,230,.85)');
  cloud(ctx, 540, 160, 0.7, 'rgba(255,225,215,.8)');
  bird(ctx, 200, 110, 1, '#33415e'); bird(ctx, 250, 84, 0.8, '#33415e');
  if (!d(2)) bird(ctx, 150, 140, 0.9, '#33415e');                    // bird gone
  // distant hills + lighthouse
  tri(ctx, 0, 300, 190, 190, 360, 300, '#5b6fa6');
  tri(ctx, 300, 300, 480, 205, 600, 300, '#4c5f92');
  rect(ctx, 66, 196, 26, 92, '#f4f1ea');
  rect(ctx, 66, 216, 26, 16, d(3) ? '#2e7db8' : '#d64541');          // stripe color
  rect(ctx, 66, 252, 26, 16, '#d64541');
  tri(ctx, 60, 196, 98, 196, 79, 172, '#333c52');
  circle(ctx, 79, 204, 6, '#ffe27a');
  // sea
  const g = ctx.createLinearGradient(0, 300, 0, H);
  g.addColorStop(0, '#3d7ea6'); g.addColorStop(1, '#1d4e6e');
  ctx.fillStyle = g; ctx.fillRect(0, 300, W, 150);
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const [x, y, w] of [[40, 330, 46], [180, 356, 60], [330, 332, 52], [470, 366, 66], [90, 396, 54], [400, 410, 58], [530, 322, 40]]) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  }
  if (!d(4)) {                                                       // buoy gone
    tri(ctx, 520, 318, 544, 318, 532, 292, '#e4572e');
    rect(ctx, 528, 282, 8, 12, '#f2c14e');
  }
  // big boat
  rect(ctx, 196, 330, 8, 86, '#6b4a2f');
  tri(ctx, 208, 336, 208, 404, 262, 404, d(5) ? '#ffd166' : '#ffffff'); // sail color
  tri(ctx, 192, 344, 192, 404, 150, 404, '#f6e7d8');
  ctx.fillStyle = '#8a3b2e';
  ctx.beginPath(); ctx.moveTo(128, 410); ctx.lineTo(286, 410); ctx.lineTo(258, 440); ctx.lineTo(156, 440); ctx.closePath(); ctx.fill();
  rect(ctx, 128, 404, 158, 8, '#5e2a20');
  if (!d(6)) tri(ctx, 204, 330, 204, 312, 232, 321, '#d64541');      // flag gone
  // small boat
  rect(ctx, 404, 356, 6, 52, '#6b4a2f');
  tri(ctx, 414, 360, 414, 404, 452, 404, '#ffffff');
  ctx.fillStyle = d(7) ? '#2e7d52' : '#2456a6';                      // hull color
  ctx.beginPath(); ctx.moveTo(372, 406); ctx.lineTo(470, 406); ctx.lineTo(450, 428); ctx.lineTo(390, 428); ctx.closePath(); ctx.fill();
  // dock + crates + lamp
  rect(ctx, 0, 424, 150, 10, '#7a5a38');
  for (const x of [16, 66, 116]) rect(ctx, x, 434, 10, 16, '#5e452a');
  rect(ctx, 22, 392, 34, 32, '#b07a3f'); rect(ctx, 60, 400, 28, 24, '#96662f');
  ctx.strokeStyle = '#7a5226'; ctx.lineWidth = 2; ctx.strokeRect(22, 392, 34, 32);
  if (!d(8)) circle(ctx, 39, 408, 7, '#d64541');                     // crate mark gone
  rect(ctx, 104, 356, 6, 68, '#33415e');
  circle(ctx, 107, 348, 10, d(9) ? '#9be7ff' : '#ffe27a');           // lamp color
  ctx.strokeStyle = '#33415e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(107, 348, 13, 0, Math.PI * 2); ctx.stroke();
}

function market(ctx, d) {
  sky(ctx, '#131a3a', '#2c2a5e', '#57406e');
  circle(ctx, 520, 66, 30, '#f6ecd2'); circle(ctx, 508, 58, 26, '#1d2450');
  for (const [x, y] of [[60, 50], [150, 90], [250, 40], [340, 80], [430, 44], [90, 140], [560, 130]])
    circle(ctx, x, y, 2.4, '#ffffff');
  if (!d(0)) circle(ctx, 200, 130, 3, '#ffffff');                    // star gone
  // rooftops
  rect(ctx, 0, 210, 190, 240, '#3a2b4a'); rect(ctx, 410, 200, 190, 250, '#33264a');
  tri(ctx, -10, 212, 200, 212, 95, 150, '#241a36');
  tri(ctx, 400, 202, 610, 202, 505, 138, '#201631');
  for (const [x, y] of [[40, 250], [110, 250], [40, 320], [450, 246], [530, 246], [530, 320]])
    rect(ctx, x, y, 34, 44, '#ffd98a');
  rect(ctx, 110, 320, 34, 44, d(1) ? '#3a2b4a' : '#ffd98a');          // window dark
  rect(ctx, 450, 320, 34, 44, '#ffd98a');
  // stalls
  for (const [x, awning] of [[36, '#c94f6d'], [226, '#2e9e8f'], [416, '#e08a2e']]) {
    rect(ctx, x, 330, 148, 14, awning);
    for (let i = 0; i < 6; i++) tri(ctx, x + i * 25, 344, x + i * 25 + 25, 344, x + i * 25 + 12, 360, i % 2 ? '#f6ecd2' : awning);
    rect(ctx, x + 8, 360, 132, 66, '#5e452a');
    rect(ctx, x + 8, 360, 132, 12, '#7a5a38');
  }
  // goods: fruit piles
  const pile = (x, y, c) => { for (const [dx, dy] of [[0, 0], [18, 0], [36, 0], [9, -14], [27, -14], [18, -27]]) circle(ctx, x + dx, y + dy, 10, c); };
  pile(66, 356, '#e4572e'); pile(120, 356, d(2) ? '#8e44ad' : '#f2c14e'); // fruit color
  pile(256, 356, '#7bc950'); pile(310, 356, '#e4572e');
  pile(446, 356, '#f2c14e'); if (!d(3)) pile(500, 356, '#c94f6d');  // pile gone
  // hanging lanterns on a string
  ctx.strokeStyle = '#0e0e22'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 96); ctx.quadraticCurveTo(300, 168, 600, 96); ctx.stroke();
  lantern(ctx, 90, 128, '#e4572e'); lantern(ctx, 190, 146, '#f2c14e');
  lantern(ctx, 300, 154, d(4) ? '#2e9e8f' : '#c94f6d');              // lantern color
  lantern(ctx, 410, 146, '#7bc950');
  if (!d(5)) lantern(ctx, 510, 128, '#4a90d9');                      // lantern gone
  // cat on stall, sign, barrels
  if (!d(6)) {                                                       // cat gone
    ctx.fillStyle = '#1c1c28';
    ctx.beginPath(); ctx.ellipse(150, 318, 22, 12, 0, 0, Math.PI * 2); ctx.fill();
    circle(ctx, 170, 306, 10, '#1c1c28');
    tri(ctx, 162, 300, 166, 288, 170, 300, '#1c1c28');
    tri(ctx, 172, 300, 178, 289, 180, 301, '#1c1c28');
    circle(ctx, 167, 305, 1.8, '#ffd98a'); circle(ctx, 174, 305, 1.8, '#ffd98a');
  }
  rect(ctx, 262, 252, 76, 40, '#f6ecd2');
  ctx.fillStyle = d(7) ? '#2e7d52' : '#c94f6d';                      // sign color
  ctx.font = 'bold 24px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('NIGHT', 300, 270); ctx.fillText('MARKET', 300, 290);
  rect(ctx, 196, 396, 30, 40, '#7a5a38'); rect(ctx, 374, 396, 30, 40, '#7a5a38');
  ctx.strokeStyle = '#5e452a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(196, 408); ctx.lineTo(226, 408); ctx.stroke();
  if (!d(8)) { ctx.beginPath(); ctx.moveTo(374, 408); ctx.lineTo(404, 408); ctx.stroke(); } // barrel band gone
  rect(ctx, 0, 436, W, 14, '#241a36');
}

function cabin(ctx, d) {
  sky(ctx, '#7fb2dd', '#cfe8f7', '#eef7ff');
  circle(ctx, 84, 72, 34, '#fff3b0');
  cloud(ctx, 260, 64, 0.9, '#ffffff'); cloud(ctx, 480, 96, 0.8, '#ffffff');
  if (!d(0)) cloud(ctx, 380, 44, 0.65, '#ffffff');                   // cloud gone
  // mountains
  tri(ctx, -40, 330, 170, 110, 380, 330, '#8fa8c8');
  tri(ctx, 120, 330, 330, 140, 540, 330, '#7d99bd');
  tri(ctx, 330, 330, 510, 170, 660, 330, '#93aed0');
  tri(ctx, 138, 148, 170, 110, 204, 150, '#ffffff');
  tri(ctx, 302, 172, 330, 140, 360, 174, '#ffffff');
  tri(ctx, 488, 196, 510, 170, 534, 198, '#ffffff');
  // snow ground
  rect(ctx, 0, 330, W, 120, '#f4f9ff');
  ctx.fillStyle = '#dcecf9';
  ctx.beginPath(); ctx.ellipse(120, 400, 170, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(500, 424, 190, 36, 0, 0, Math.PI * 2); ctx.fill();
  // pines
  pine(ctx, 56, 392, 1, '#5e452a', '#2e6b4f');
  pine(ctx, 120, 410, 0.8, '#5e452a', '#35805e');
  if (!d(1)) pine(ctx, 540, 398, 0.95, '#5e452a', '#2e6b4f');        // pine gone
  pine(ctx, 472, 416, 0.7, '#5e452a', d(2) ? '#7bc950' : '#35805e');  // pine color
  // cabin
  rect(ctx, 220, 300, 170, 104, '#8a5a36');
  ctx.strokeStyle = '#6f4525'; ctx.lineWidth = 3;
  for (const y of [322, 344, 366, 388]) { ctx.beginPath(); ctx.moveTo(220, y); ctx.lineTo(390, y); ctx.stroke(); }
  tri(ctx, 200, 302, 410, 302, 305, 226, '#5e3a22');
  tri(ctx, 216, 290, 394, 290, 305, 226, '#ffffff');
  rect(ctx, 348, 238, 24, 44, '#7a4a2c');
  if (!d(3)) {                                                       // smoke gone
    circle(ctx, 360, 218, 11, 'rgba(255,255,255,.9)');
    circle(ctx, 372, 196, 14, 'rgba(255,255,255,.8)');
    circle(ctx, 388, 170, 17, 'rgba(255,255,255,.65)');
  }
  rect(ctx, 288, 336, 38, 68, d(4) ? '#2e7d52' : '#a33b32');          // door color
  circle(ctx, 318, 372, 4, '#ffd98a');
  rect(ctx, 238, 330, 34, 34, '#ffe9a8'); rect(ctx, 340, 330, 34, 34, '#ffe9a8');
  ctx.strokeStyle = '#5e3a22'; ctx.lineWidth = 3;
  ctx.strokeRect(238, 330, 34, 34); ctx.strokeRect(340, 330, 34, 34);
  ctx.beginPath(); ctx.moveTo(255, 330); ctx.lineTo(255, 364); ctx.stroke();
  if (!d(5)) { ctx.beginPath(); ctx.moveTo(357, 330); ctx.lineTo(357, 364); ctx.stroke(); } // window bar gone
  // snowman
  circle(ctx, 150, 420, 24, '#ffffff'); circle(ctx, 150, 382, 17, '#ffffff'); circle(ctx, 150, 354, 12, '#ffffff');
  circle(ctx, 146, 352, 2, '#223'); circle(ctx, 155, 352, 2, '#223');
  tri(ctx, 150, 356, 150, 360, 166, 358, '#e4572e');
  rect(ctx, 136, 332, 28, 6, '#33415e'); rect(ctx, 141, 314, 18, 20, d(6) ? '#c94f6d' : '#33415e'); // hat color
  ctx.strokeStyle = '#6f4525'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(134, 382); ctx.lineTo(108, 364); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(166, 382); ctx.lineTo(190, 366); ctx.stroke();
}

function reef(ctx, d) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2fa8c9'); g.addColorStop(0.6, '#17708f'); g.addColorStop(1, '#0d4a66');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.16)';
  for (const x of [70, 210, 360, 500]) tri(ctx, x, 0, x + 46, 0, x + 110, 300, 'rgba(255,255,255,.13)');
  // sand + rocks
  ctx.fillStyle = '#e8d8a8';
  ctx.beginPath(); ctx.ellipse(300, 486, 380, 86, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7d8a94';
  ctx.beginPath(); ctx.ellipse(96, 416, 86, 40, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(510, 422, 96, 44, 0, 0, Math.PI * 2); ctx.fill();
  // corals
  const coral = (x, y, c, s) => {
    ctx.strokeStyle = c; ctx.lineWidth = 9 * s; ctx.lineCap = 'round';
    for (const [dx, dy] of [[0, -52], [-24, -38], [24, -40], [-12, -64], [14, -66]]) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + dx * 0.4, y + dy * 0.6, x + dx * s, y + dy * s); ctx.stroke();
    }
  };
  coral(90, 420, '#ff7a93', 1); coral(516, 426, d(0) ? '#7bc950' : '#ff9f45', 1); // coral color
  coral(300, 436, '#c77dbb', 0.8);
  // seaweed
  const weed = (x, c) => {
    ctx.strokeStyle = c; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, 440);
    ctx.bezierCurveTo(x - 16, 400, x + 16, 372, x - 6, 332); ctx.stroke();
  };
  weed(170, '#2e9e6b'); weed(196, '#37b57c');
  if (!d(1)) weed(428, '#2e9e6b');                                   // seaweed gone
  weed(452, '#37b57c');
  // fish
  fish(ctx, 150, 130, 1, '#ffb703', false);
  fish(ctx, 250, 190, 0.8, d(2) ? '#4a90d9' : '#ff7a93', false);     // fish color
  fish(ctx, 450, 120, 1.1, '#ff8fab', true);
  if (!d(3)) fish(ctx, 360, 240, 0.7, '#ffd166', true);              // fish gone
  fish(ctx, 110, 260, 0.75, '#7be0c3', false);
  // turtle
  ctx.fillStyle = '#3d9970';
  ctx.beginPath(); ctx.ellipse(430, 300, 52, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e7d5b';
  ctx.beginPath(); ctx.ellipse(430, 296, 40, 25, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 492, 292, 14, '#57b98a'); circle(ctx, 497, 288, 2.6, '#10222e');
  ctx.fillStyle = '#57b98a';
  ctx.beginPath(); ctx.ellipse(398, 332, 20, 9, 0.7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(462, 332, 20, 9, -0.7, 0, Math.PI * 2); ctx.fill();
  if (!d(4)) circle(ctx, 430, 296, 9, '#ffd166');                    // shell spot gone
  // starfish, shell, bubbles, chest
  const star = (x, y, r, c) => {
    ctx.fillStyle = c; ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  };
  star(232, 424, 22, d(5) ? '#4a90d9' : '#ff9f45');                  // starfish color
  if (!d(6)) star(560, 392, 15, '#ff7a93');                          // starfish gone
  ctx.fillStyle = '#f6d7e0';
  ctx.beginPath(); ctx.ellipse(330, 430, 20, 13, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#d89bb0'; ctx.lineWidth = 2;
  for (const dx of [-12, 0, 12]) { ctx.beginPath(); ctx.moveTo(330 + dx, 430); ctx.lineTo(330 + dx * 0.6, 419); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2;
  for (const [x, y, r] of [[196, 96, 7], [214, 72, 5], [506, 210, 6], [524, 184, 4]]) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  }
  if (!d(7)) { ctx.beginPath(); ctx.arc(230, 50, 4, 0, Math.PI * 2); ctx.stroke(); } // bubble gone
  rect(ctx, 36, 356, 62, 40, '#7a4a2c');
  ctx.fillStyle = '#8a5a36';
  ctx.beginPath(); ctx.ellipse(67, 356, 31, 14, 0, Math.PI, 0); ctx.fill();
  rect(ctx, 60, 356, 14, 18, d(8) ? '#c0c8d0' : '#ffd166');           // chest lock color
}

export const SCENES = [
  { name: 'Harbor Dawn', par: 90, paint: harbor, diffs: [
    [470, 96, 44, 'The sun changed shade'], [120, 70, 46, 'A cloud vanished'],
    [150, 140, 26, 'A bird vanished'], [79, 224, 26, 'Lighthouse stripe changed color'],
    [532, 300, 30, 'The buoy vanished'], [235, 370, 44, 'The big sail changed color'],
    [218, 321, 26, 'The flag vanished'], [421, 417, 40, 'Small boat hull changed color'],
    [39, 408, 24, 'Crate mark vanished'], [107, 348, 26, 'Harbor lamp changed color'],
  ]},
  { name: 'Night Market', par: 100, paint: market, diffs: [
    [200, 130, 22, 'A star vanished'], [127, 342, 34, 'A window went dark'],
    [138, 342, 36, 'Fruit changed color'], [518, 342, 36, 'A fruit pile vanished'],
    [300, 154, 30, 'A lantern changed color'], [510, 128, 30, 'A lantern vanished'],
    [158, 308, 34, 'The cat vanished'], [300, 271, 44, 'The sign changed color'],
    [389, 408, 28, 'A barrel band vanished'],
  ]},
  { name: 'Alpine Cabin', par: 80, paint: cabin, diffs: [
    [380, 44, 40, 'A cloud vanished'], [540, 352, 52, 'A pine tree vanished'],
    [472, 376, 44, 'A pine changed color'], [374, 192, 40, 'Chimney smoke vanished'],
    [307, 370, 40, 'The door changed color'], [357, 347, 28, 'A window bar vanished'],
    [150, 324, 28, 'Snowman hat changed color'],
  ]},
  { name: 'Coral Reef', par: 95, paint: reef, diffs: [
    [516, 386, 46, 'Coral changed color'], [424, 386, 40, 'Seaweed vanished'],
    [250, 190, 36, 'A fish changed color'], [360, 240, 34, 'A fish vanished'],
    [430, 296, 26, 'Turtle shell spot vanished'], [232, 424, 30, 'Starfish changed color'],
    [560, 392, 26, 'A starfish vanished'], [230, 50, 20, 'A bubble vanished'],
    [67, 365, 30, 'Chest lock changed color'],
  ]},
].map(s => ({ ...s, diffs: s.diffs.map(([x, y, r, label]) => ({ x, y, r, label })) }));
