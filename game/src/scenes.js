// The four hand-drawn scenes. Each painter draws one 592x592 picture; the right-hand
// panel calls the same painter with `variant(id)` true for every difference, so the two
// pictures are identical except exactly where a difference says they are not. Every
// difference carries the centre and radius a click must land in, plus a label the game
// reveals once it is found. Original flat-illustration art, drawn with canvas paths only.

export const SCENE_SIZE = 592;

function sky(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, SCENE_SIZE);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, 0, SCENE_SIZE, SCENE_SIZE);
}

function circle(c, x, y, r, fill) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}

function ellipse(c, x, y, rx, ry, fill, rotation = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}

function rect(c, x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

function roundRect(c, x, y, w, h, r, fill) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = fill;
  c.fill();
}

function poly(c, points, fill) {
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) c.lineTo(points[i][0], points[i][1]);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}

function line(c, x1, y1, x2, y2, stroke, width) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.stroke();
}

function cloud(c, x, y, scale, fill) {
  ellipse(c, x, y, 52 * scale, 20 * scale, fill);
  ellipse(c, x - 34 * scale, y + 6 * scale, 34 * scale, 15 * scale, fill);
  ellipse(c, x + 36 * scale, y + 6 * scale, 36 * scale, 16 * scale, fill);
  ellipse(c, x + 2 * scale, y - 13 * scale, 32 * scale, 18 * scale, fill);
}

function gull(c, x, y, scale, stroke) {
  c.beginPath();
  c.arc(x - 13 * scale, y, 13 * scale, Math.PI * 1.15, Math.PI * 1.95);
  c.arc(x + 13 * scale, y, 13 * scale, Math.PI * 1.05, Math.PI * 1.85);
  c.strokeStyle = stroke;
  c.lineWidth = 3.4 * scale;
  c.lineCap = 'round';
  c.stroke();
}

function pine(c, x, y, h, trunk, leaf) {
  rect(c, x - 4, y - h * 0.16, 8, h * 0.16, trunk);
  for (let i = 0; i < 3; i += 1) {
    const w = h * (0.42 - i * 0.09);
    const base = y - h * (0.12 + i * 0.26);
    poly(c, [[x - w / 2, base], [x + w / 2, base], [x, base - h * 0.42]], leaf);
  }
}

function waveRow(c, y, colour, phase) {
  c.beginPath();
  for (let x = -20; x <= SCENE_SIZE + 20; x += 8) {
    const yy = y + Math.sin((x + phase) / 34) * 5;
    if (x === -20) c.moveTo(x, yy); else c.lineTo(x, yy);
  }
  c.strokeStyle = colour;
  c.lineWidth = 4;
  c.lineCap = 'round';
  c.stroke();
}

// ---------------------------------------------------------------- Harbor Dawn

function paintHarbor(c, v) {
  sky(c, '#8fd0e8', '#fdeecb');
  circle(c, 486, 96, v('sun') ? 30 : 42, v('sun') ? '#ff9d5c' : '#ffd94d');
  circle(c, 486, 96, v('sun') ? 42 : 56, 'rgba(255,217,77,0.25)');
  cloud(c, 128, 84, 1, 'rgba(255,255,255,0.92)');
  cloud(c, 330, 58, 0.72, 'rgba(255,255,255,0.85)');
  if (!v('cloud')) cloud(c, 520, 196, 0.62, 'rgba(255,255,255,0.8)');
  gull(c, 210, 140, 1, '#33566b');
  gull(c, 268, 112, 0.8, '#33566b');
  if (!v('gull')) gull(c, 150, 186, 0.9, '#33566b');
  gull(c, 392, 168, 0.7, '#33566b');

  // distant headland + lighthouse rock
  poly(c, [[0, 330], [150, 286], [300, 330], [300, 400], [0, 400]], '#7fae8e');
  poly(c, [[392, 392], [452, 330], [540, 352], [592, 392], [592, 430], [392, 430]], '#6b7f74');
  // lighthouse
  const stripe = v('lighthouse') ? '#2e7fb8' : '#e14b4b';
  poly(c, [[458, 352], [466, 218], [502, 218], [510, 352]], '#fdfdf8');
  poly(c, [[461, 318], [463, 288], [505, 288], [507, 318]], stripe);
  poly(c, [[464, 258], [465, 234], [503, 234], [504, 258]], stripe);
  rect(c, 462, 204, 44, 16, '#33414e');
  poly(c, [[456, 206], [484, 178], [512, 206]], '#33414e');
  circle(c, 484, 196, 8, v('lamp') ? '#ffe98a' : '#9fb6c4');
  roundRect(c, 476, 322, 16, 30, 7, '#33414e');
  // flag on the lighthouse gallery
  line(c, 512, 206, 512, 172, '#33414e', 3);
  poly(c, [[512, 172], [540, 180], [512, 190]], v('flag') ? '#7c4dff' : '#ffb020');

  // sea
  const sea = c.createLinearGradient(0, 392, 0, SCENE_SIZE);
  sea.addColorStop(0, '#3d9db8');
  sea.addColorStop(1, '#1d6f8e');
  c.fillStyle = sea;
  c.fillRect(0, 392, SCENE_SIZE, SCENE_SIZE - 392);
  waveRow(c, 424, 'rgba(255,255,255,0.35)', 0);
  waveRow(c, 470, 'rgba(255,255,255,0.25)', 60);
  waveRow(c, 524, 'rgba(255,255,255,0.3)', 130);
  waveRow(c, 566, 'rgba(255,255,255,0.2)', 30);

  // big sailboat
  line(c, 176, 452, 176, 322, '#5b4232', 6);
  poly(c, [[184, 330], [184, 440], [252, 440]], v('sail') ? '#ff7a59' : '#fdfdf8');
  poly(c, [[168, 344], [168, 440], [118, 440]], '#ffe3a3');
  poly(c, [[104, 452], [268, 452], [238, 492], [134, 492]], '#b8503c');
  rect(c, 104, 452, 164, 9, '#8c3a2b');
  circle(c, 160, 472, 8, '#fdf3d8');
  circle(c, 196, 472, 8, '#fdf3d8');
  circle(c, 232, 472, 8, '#fdf3d8');
  // small boat
  line(c, 348, 500, 348, 428, '#5b4232', 5);
  poly(c, [[354, 434], [354, 494], [398, 494]], '#7fd1c0');
  poly(c, [[316, 500], [408, 500], [390, 526], [334, 526]], '#2e7fb8');

  // buoy (only in the variant)
  if (v('buoy')) {
    poly(c, [[70, 540], [96, 540], [90, 512], [76, 512]], '#e14b4b');
    rect(c, 72, 524, 22, 7, '#fdfdf8');
    circle(c, 83, 506, 6, '#ffd94d');
  }
  // dock + crates
  rect(c, 0, 548, 210, 14, '#8a6642');
  for (let x = 14; x < 210; x += 42) rect(c, x, 562, 10, 30, '#6f5133');
  roundRect(c, 22, 506, 42, 42, 4, '#c98d54');
  line(c, 22, 506, 64, 548, '#a06c3a', 4);
  line(c, 64, 506, 22, 548, '#a06c3a', 4);
  roundRect(c, 70, 516, 34, 32, 4, '#b57e47');
  if (!v('crate')) {
    roundRect(c, 30, 468, 34, 34, 4, '#d9a05f');
    line(c, 30, 468, 64, 502, '#b57e47', 4);
    line(c, 64, 468, 30, 502, '#b57e47', 4);
  }
  // fisherman silhouette on the dock
  circle(c, 168, 496, 11, '#33414e');
  line(c, 168, 507, 168, 538, '#33414e', 9);
  line(c, 168, 516, 196, 500, '#33414e', 6);
  line(c, 196, 500, 246, 462, '#5b4232', 3);
  line(c, 246, 462, 246, 512, 'rgba(51,65,78,0.7)', 2);
  if (v('fish')) {
    ellipse(c, 246, 522, 13, 7, '#ffb020', 0.5);
    poly(c, [[234, 514], [224, 506], [226, 522]], '#ff8a3d');
    circle(c, 252, 519, 2.4, '#33414e');
  }
}

// ---------------------------------------------------------------- Night Market

function lantern(c, x, y, r, colour, lit) {
  line(c, x, y - r - 16, x, y - r, '#2b2340', 3);
  ellipse(c, x, y, r * 0.82, r, colour);
  c.beginPath();
  c.ellipse(x, y, r * 0.45, r, 0, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(43,35,64,0.35)';
  c.lineWidth = 2;
  c.stroke();
  line(c, x - r * 0.82, y, x + r * 0.82, y, 'rgba(43,35,64,0.35)', 2);
  if (lit) circle(c, x, y, r * 0.4, 'rgba(255,240,180,0.85)');
  rect(c, x - 5, y + r, 10, 6, '#2b2340');
}

function stall(c, x, awning, trim, v, tag) {
  rect(c, x, 356, 168, 150, '#4a3560');
  rect(c, x + 10, 380, 148, 84, '#5d4378');
  poly(c, [[x - 14, 362], [x + 182, 362], [x + 150, 306], [x + 18, 306]], awning);
  for (let i = 0; i < 6; i += 1) {
    const sx = x - 14 + i * 32.6;
    poly(c, [[sx, 362], [sx + 16, 362], [sx + 24, 336], [sx + 8, 336]], i % 2 ? trim : awning);
  }
  rect(c, x - 6, 452, 180, 16, '#6f5133');
  rect(c, x + 6, 468, 12, 66, '#543d27');
  rect(c, x + 150, 468, 12, 66, '#543d27');
  if (tag === 'fruit') {
    const piles = [[x + 34, '#ff7a59'], [x + 84, '#ffb020'], [x + 134, v('oranges') ? '#8fd14f' : '#ff9d3d']];
    for (const [px, col] of piles) {
      for (let i = 0; i < 5; i += 1) circle(c, px - 18 + (i % 3) * 18, 440 - Math.floor(i / 3) * 16, 10, col);
      circle(c, px, 418, 10, col);
    }
  } else {
    for (let i = 0; i < 4; i += 1) {
      const px = x + 26 + i * 38;
      roundRect(c, px, 404, 26, 44, 5, ['#e14b4b', '#2e9db8', '#ffb020', '#7c4dff'][i]);
      circle(c, px + 13, 398, 6, '#fdf3d8');
    }
    if (!v('jar')) {
      roundRect(c, x + 64, 366, 26, 34, 5, '#39c2a5');
      circle(c, x + 77, 360, 6, '#fdf3d8');
    }
  }
}

function paintMarket(c, v) {
  sky(c, '#1d1b3d', '#4a2c5a');
  // stars
  const stars = [[40, 50], [120, 96], [210, 40], [300, 80], [392, 44], [470, 110], [548, 60], [84, 160], [520, 170], [250, 140]];
  for (const [x, y] of stars) circle(c, x, y, 2.6, 'rgba(255,255,255,0.85)');
  if (!v('star')) {
    poly(c, [[330, 118], [336, 134], [352, 134], [339, 144], [344, 160], [330, 150], [316, 160], [321, 144], [308, 134], [324, 134]], '#ffe98a');
  }
  // moon
  circle(c, 508, 84, 34, '#fdf3d8');
  if (v('moon')) circle(c, 522, 74, 30, '#241f47');
  circle(c, 496, 76, 6, 'rgba(210,190,150,0.6)');
  circle(c, 516, 98, 4.5, 'rgba(210,190,150,0.6)');
  // rooftops silhouette
  poly(c, [[0, 300], [90, 252], [180, 300], [270, 244], [360, 300], [450, 258], [592, 306], [592, 360], [0, 360]], '#2b2340');
  // string lights
  c.beginPath();
  c.moveTo(-6, 196);
  c.quadraticCurveTo(296, 268, 598, 186);
  c.strokeStyle = 'rgba(20,16,40,0.9)';
  c.lineWidth = 3;
  c.stroke();
  const bulbs = ['#ffd94d', '#ff7a59', '#7fd1c0', '#ff9ecb', '#ffd94d', '#7fd1c0', '#ff7a59', '#ffd94d', '#ff9ecb'];
  bulbs.forEach((col, i) => {
    const t = (i + 0.5) / bulbs.length;
    const x = -6 + t * 604;
    const y = 196 + (186 - 196) * t + Math.sin(t * Math.PI) * 44;
    const dark = v('bulb') && i === 4;
    circle(c, x, y + 10, 7, dark ? '#554a6e' : col);
    if (!dark) circle(c, x, y + 10, 13, 'rgba(255,230,160,0.18)');
  });

  stall(c, 36, '#c94f6d', '#fdf3d8', v, 'fruit');
  stall(c, 388, '#2e7f9e', '#fdf3d8', v, 'jars');
  // centre sign post
  rect(c, 288, 330, 14, 204, '#543d27');
  roundRect(c, 238, 300, 114, 46, 10, v('sign') ? '#2e9db8' : '#ffb020');
  c.fillStyle = '#2b2340';
  c.font = 'bold 25px system-ui, sans-serif';
  c.textAlign = 'center';
  c.fillText(v('sign') ? 'TEA' : 'EAT', 295, 332);
  lantern(c, 252, 392, 20, '#ff7a59', true);
  lantern(c, 338, 392, 20, '#ffd94d', !v('lantern'));
  // cat on a crate
  roundRect(c, 252, 500, 76, 52, 5, '#8a6642');
  line(c, 252, 500, 328, 552, '#6f5133', 5);
  line(c, 328, 500, 252, 552, '#6f5133', 5);
  ellipse(c, 290, 486, 30, 17, '#2b2340');
  circle(c, 318, 472, 14, '#2b2340');
  poly(c, [[308, 462], [310, 448], [318, 458]], '#2b2340');
  poly(c, [[322, 460], [328, 447], [331, 460]], '#2b2340');
  circle(c, 322, 472, 2.6, v('cat') ? '#2b2340' : '#ffd94d');
  c.beginPath();
  c.arc(258, 478, 16, Math.PI * 0.4, Math.PI * 1.5);
  c.strokeStyle = '#2b2340';
  c.lineWidth = 7;
  c.stroke();
  // ground
  rect(c, 0, 534, SCENE_SIZE, 58, '#241d3a');
  ellipse(c, 120, 566, 90, 10, 'rgba(255,180,90,0.14)');
  ellipse(c, 470, 566, 90, 10, 'rgba(120,200,230,0.14)');
  if (v('balloon')) {
    ellipse(c, 96, 238, 24, 30, '#ff5c8a');
    poly(c, [[90, 266], [102, 266], [96, 276]], '#d63d6e');
    c.beginPath();
    c.moveTo(96, 276);
    c.quadraticCurveTo(84, 306, 98, 336);
    c.strokeStyle = 'rgba(255,255,255,0.75)';
    c.lineWidth = 2;
    c.stroke();
  }
}

// ---------------------------------------------------------------- Alpine Cabin

function paintAlpine(c, v) {
  sky(c, '#a8d8f0', '#eaf6ff');
  circle(c, 92, 88, 36, '#ffd94d');
  cloud(c, 300, 76, 0.9, 'rgba(255,255,255,0.95)');
  if (!v('cloud')) cloud(c, 478, 120, 0.7, 'rgba(255,255,255,0.9)');
  // mountains
  poly(c, [[-20, 360], [150, 150], [320, 360]], '#7d94b8');
  poly(c, [[118, 196], [150, 150], [184, 198], [166, 186], [150, 202], [134, 186]], '#ffffff');
  poly(c, [[220, 360], [420, 120], [612, 360]], '#6883ab');
  poly(c, [[378, 176], [420, 120], [464, 178], [442, 162], [420, 184], [398, 162]], '#ffffff');
  poly(c, [[60, 380], [250, 240], [440, 380]], '#8fa8c8');
  // snow field
  const snow = c.createLinearGradient(0, 360, 0, SCENE_SIZE);
  snow.addColorStop(0, '#ffffff');
  snow.addColorStop(1, '#d9eaf7');
  c.fillStyle = snow;
  c.fillRect(0, 360, SCENE_SIZE, SCENE_SIZE - 360);
  ellipse(c, 120, 420, 170, 34, 'rgba(190,220,245,0.55)');
  ellipse(c, 480, 470, 180, 40, 'rgba(190,220,245,0.5)');

  // pines
  pine(c, 56, 452, 150, '#6f5133', '#2e6b4f');
  pine(c, 118, 470, 118, '#6f5133', '#357a59');
  if (!v('pine')) pine(c, 528, 458, 140, '#6f5133', '#2e6b4f');
  pine(c, 566, 486, 104, '#6f5133', '#357a59');
  pine(c, 176, 430, 88, '#6f5133', '#3d8a64');

  // cabin
  rect(c, 232, 392, 188, 118, '#9a6a42');
  for (let y = 410; y < 510; y += 18) line(c, 232, y, 420, y, 'rgba(90,58,32,0.55)', 3);
  poly(c, [[212, 398], [326, 316], [440, 398]], '#6e4a2f');
  poly(c, [[212, 398], [326, 316], [440, 398], [424, 398], [326, 330], [228, 398]], '#ffffff');
  rect(c, 376, 322, 26, 52, '#8a8f98');
  rect(c, 372, 314, 34, 12, '#6e747e');
  // smoke puffs
  const puffs = v('smoke') ? 2 : 4;
  for (let i = 0; i < puffs; i += 1) {
    circle(c, 392 + i * 14, 296 - i * 26, 11 + i * 4, 'rgba(255,255,255,0.85)');
  }
  // door + windows
  roundRect(c, 304, 432, 44, 78, 6, v('door') ? '#2e7fb8' : '#c94f4f');
  circle(c, 338, 474, 4, '#ffd94d');
  roundRect(c, 250, 424, 38, 38, 4, '#ffe9a8');
  line(c, 269, 424, 269, 462, '#6e4a2f', 4);
  line(c, 250, 443, 288, 443, '#6e4a2f', 4);
  roundRect(c, 364, 424, 38, 38, 4, v('window') ? '#33414e' : '#ffe9a8');
  line(c, 383, 424, 383, 462, '#6e4a2f', 4);
  line(c, 364, 443, 402, 443, '#6e4a2f', 4);
  // wreath
  c.beginPath();
  c.arc(326, 452, 11, 0, Math.PI * 2);
  c.strokeStyle = '#2e6b4f';
  c.lineWidth = 6;
  c.stroke();
  circle(c, 326, 441, 4, '#e14b4b');

  // snowman
  circle(c, 128, 536, 34, '#ffffff');
  circle(c, 128, 482, 24, '#ffffff');
  circle(c, 128, 444, 17, '#ffffff');
  poly(c, [[128, 444], [158, 450], [128, 452]], '#ff8a3d');
  circle(c, 122, 440, 2.6, '#33414e');
  circle(c, 134, 440, 2.6, '#33414e');
  rect(c, 108, 420, 40, 7, '#33414e');
  rect(c, 116, 394, 24, 28, '#33414e');
  if (!v('scarf')) {
    rect(c, 110, 458, 36, 10, '#e14b4b');
    rect(c, 136, 466, 10, 26, '#e14b4b');
  }
  line(c, 106, 486, 72, 462, '#6f5133', 5);
  line(c, 150, 486, 184, 466, '#6f5133', 5);
  circle(c, 128, 478, 3.4, '#33414e');
  circle(c, 128, 494, 3.4, '#33414e');

  // sled + logs + footprints
  if (v('sled')) {
    roundRect(c, 452, 528, 84, 12, 6, '#c94f4f');
    line(c, 462, 540, 462, 554, '#8a6642', 6);
    line(c, 522, 540, 522, 554, '#8a6642', 6);
    c.beginPath();
    c.arc(548, 546, 12, Math.PI, Math.PI * 1.9);
    c.strokeStyle = '#8a6642';
    c.lineWidth = 6;
    c.stroke();
  }
  for (let i = 0; i < 3; i += 1) {
    circle(c, 452 + (i % 2) * 26, 492 - Math.floor(i / 2) * 24, 13, '#c98d54');
    circle(c, 452 + (i % 2) * 26, 492 - Math.floor(i / 2) * 24, 7, '#e8c491');
  }
  ellipse(c, 300, 540, 10, 5, 'rgba(160,195,230,0.8)', 0.4);
  ellipse(c, 330, 556, 10, 5, 'rgba(160,195,230,0.8)', -0.4);
  ellipse(c, 362, 570, 10, 5, 'rgba(160,195,230,0.8)', 0.4);
  // fence
  for (let x = 196; x <= 252; x += 28) rect(c, x, 500, 8, 44, '#8a6642');
  line(c, 192, 516, 264, 516, '#a87c50', 6);
}

// ---------------------------------------------------------------- Coral Reef

function fish(c, x, y, s, colour, flip = 1) {
  ellipse(c, x, y, 26 * s, 14 * s, colour);
  poly(c, [[x - flip * 24 * s, y], [x - flip * 42 * s, y - 14 * s], [x - flip * 42 * s, y + 14 * s]], colour);
  circle(c, x + flip * 14 * s, y - 3 * s, 3.4 * s, '#12303e');
  c.beginPath();
  c.arc(x + flip * 4 * s, y, 10 * s, -1.1, 1.1);
  c.strokeStyle = 'rgba(18,48,62,0.4)';
  c.lineWidth = 2.4 * s;
  c.stroke();
}

function coralBranch(c, x, y, h, colour) {
  line(c, x, y, x, y - h, colour, 13);
  line(c, x, y - h * 0.45, x - 26, y - h * 0.78, colour, 10);
  line(c, x, y - h * 0.6, x + 28, y - h * 0.92, colour, 10);
  line(c, x - 26, y - h * 0.78, x - 38, y - h * 1.02, colour, 8);
  line(c, x + 28, y - h * 0.92, x + 42, y - h * 1.12, colour, 8);
}

function paintReef(c, v) {
  const water = c.createLinearGradient(0, 0, 0, SCENE_SIZE);
  water.addColorStop(0, '#37b6d9');
  water.addColorStop(0.6, '#1d84ad');
  water.addColorStop(1, '#12607f');
  c.fillStyle = water;
  c.fillRect(0, 0, SCENE_SIZE, SCENE_SIZE);
  // light rays
  c.fillStyle = 'rgba(255,255,255,0.10)';
  for (const x of [70, 210, 380, 510]) {
    poly(c, [[x, 0], [x + 44, 0], [x + 110, 360], [x + 30, 360]], 'rgba(255,255,255,0.10)');
  }
  // sand
  c.beginPath();
  c.moveTo(0, 512);
  c.quadraticCurveTo(160, 478, 320, 508);
  c.quadraticCurveTo(470, 534, 592, 500);
  c.lineTo(592, 592);
  c.lineTo(0, 592);
  c.closePath();
  c.fillStyle = '#f2ddae';
  c.fill();
  ellipse(c, 140, 556, 12, 5, 'rgba(200,170,110,0.7)');
  ellipse(c, 430, 566, 14, 5, 'rgba(200,170,110,0.7)');

  // seaweed
  for (const [x, h, col] of [[36, 190, '#2e9e6b'], [66, 140, '#39b87e'], [540, 170, '#2e9e6b'], [566, 120, '#39b87e']]) {
    c.beginPath();
    c.moveTo(x, 540);
    c.quadraticCurveTo(x - 18, 540 - h * 0.5, x + 6, 540 - h);
    c.strokeStyle = col;
    c.lineWidth = 13;
    c.lineCap = 'round';
    c.stroke();
  }
  if (!v('weed')) {
    c.beginPath();
    c.moveTo(500, 536);
    c.quadraticCurveTo(482, 460, 506, 392);
    c.strokeStyle = '#2e9e6b';
    c.lineWidth = 12;
    c.stroke();
  }
  // corals
  coralBranch(c, 120, 536, 96, '#ff7a8a');
  coralBranch(c, 452, 540, 80, v('coral') ? '#ffb020' : '#ff9d5c');
  ellipse(c, 210, 528, 42, 24, '#c77dff');
  ellipse(c, 196, 518, 12, 8, '#e0aaff');
  ellipse(c, 226, 522, 10, 7, '#e0aaff');
  // anemone
  for (let i = 0; i < 7; i += 1) {
    const x = 322 + i * 11;
    line(c, x, 540, x + (i - 3) * 4, 506, '#ff5c8a', 7);
    circle(c, x + (i - 3) * 4, 504, 5, '#ff9ecb');
  }
  // starfish
  const star = (x, y, r, col) => {
    const pts = [];
    for (let i = 0; i < 10; i += 1) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 ? r * 0.48 : r;
      pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
    }
    poly(c, pts, col);
    circle(c, x, y, 4, 'rgba(255,255,255,0.7)');
  };
  star(262, 560, 24, '#ff9d3d');
  if (v('starfish')) star(96, 566, 18, '#c77dff');

  // turtle
  ellipse(c, 392, 196, 74, 48, '#3d9970');
  ellipse(c, 392, 192, 56, 36, '#57b98a');
  ellipse(c, 372, 182, 20, 14, '#3d9970');
  ellipse(c, 414, 182, 20, 14, '#3d9970');
  ellipse(c, 392, 206, 22, 14, '#3d9970');
  circle(c, 478, 186, 20, '#57b98a');
  circle(c, 486, 180, 3.6, '#12303e');
  ellipse(c, 338, 238, 26, 12, '#57b98a', 0.7);
  ellipse(c, 446, 240, 26, 12, '#57b98a', -0.7);
  ellipse(c, 330, 158, 22, 10, '#57b98a', -0.6);
  if (!v('flipper')) ellipse(c, 452, 156, 22, 10, '#57b98a', 0.6);

  // fish school
  fish(c, 128, 150, 1, '#ffd94d');
  fish(c, 196, 196, 0.85, '#ffb020');
  fish(c, 104, 238, 0.8, v('fish') ? '#7fd1c0' : '#ffd94d');
  fish(c, 238, 118, 0.75, '#ff8a5c');
  if (!v('school')) fish(c, 176, 286, 0.7, '#ff8a5c');
  fish(c, 492, 330, 0.9, '#c77dff', -1);
  fish(c, 420, 392, 0.75, '#7fd1c0', -1);
  // clownfish in anemone
  fish(c, 356, 486, 0.62, '#ff8a3d');
  rect(c, 350, 476, 8, 20, '#ffffff');

  // treasure chest
  roundRect(c, 128, 452, 96, 58, 8, '#8a5a33');
  c.beginPath();
  c.arc(176, 452, 48, Math.PI, 0);
  c.fillStyle = '#a06c3a';
  c.fill();
  rect(c, 168, 404, 16, 106, '#5b4232');
  roundRect(c, 162, 448, 28, 34, 6, v('lock') ? '#c0c8d4' : '#ffd94d');
  circle(c, 176, 462, 6, '#5b4232');
  if (v('coins')) {
    circle(c, 140, 398, 11, '#ffd94d');
    circle(c, 168, 388, 12, '#ffe98a');
    circle(c, 198, 398, 11, '#ffd94d');
    circle(c, 184, 376, 9, '#ffe98a');
  }
  // bubbles
  const bubbles = [[286, 330, 8], [302, 292, 6], [290, 252, 10], [512, 250, 7], [528, 212, 5], [70, 330, 6], [86, 296, 8]];
  for (const [x, y, r] of bubbles) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,255,255,0.75)';
    c.lineWidth = 2.4;
    c.stroke();
    circle(c, x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.9)');
  }
  if (!v('bubbles')) {
    c.beginPath();
    c.arc(496, 150, 9, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,255,255,0.75)';
    c.lineWidth = 2.4;
    c.stroke();
  }
}

// ---------------------------------------------------------------- scene catalogue

export const SCENES = [
  {
    id: 'harbor',
    name: 'Harbor Dawn',
    tagline: 'Sails, gulls, one lighthouse',
    parSeconds: 150,
    paint: paintHarbor,
    differences: [
      { id: 'sun', x: 486, y: 96, r: 52, label: 'The sun shrank and turned orange' },
      { id: 'cloud', x: 520, y: 196, r: 44, label: 'A small cloud vanished' },
      { id: 'gull', x: 150, y: 186, r: 34, label: 'One gull flew away' },
      { id: 'lighthouse', x: 484, y: 278, r: 46, label: 'The lighthouse stripes turned blue' },
      { id: 'lamp', x: 484, y: 196, r: 30, label: 'The lighthouse lamp lit up' },
      { id: 'flag', x: 526, y: 181, r: 30, label: 'The gallery flag turned purple' },
      { id: 'sail', x: 216, y: 392, r: 52, label: 'The big sail turned coral' },
      { id: 'buoy', x: 83, y: 526, r: 38, label: 'A buoy appeared in the water' },
      { id: 'crate', x: 47, y: 485, r: 36, label: 'The top crate is missing' },
      { id: 'fish', x: 246, y: 518, r: 34, label: 'The fisherman caught a fish' },
    ],
  },
  {
    id: 'market',
    name: 'Night Market',
    tagline: 'Lanterns, stalls, a cat',
    parSeconds: 170,
    paint: paintMarket,
    differences: [
      { id: 'moon', x: 508, y: 84, r: 46, label: 'The moon became a crescent' },
      { id: 'star', x: 330, y: 139, r: 36, label: 'The bright star went out' },
      { id: 'bulb', x: 296, y: 250, r: 34, label: 'One string bulb burned out' },
      { id: 'balloon', x: 96, y: 252, r: 44, label: 'A pink balloon floated in' },
      { id: 'oranges', x: 170, y: 430, r: 40, label: 'The oranges turned into limes' },
      { id: 'sign', x: 295, y: 323, r: 52, label: 'The sign now says TEA' },
      { id: 'lantern', x: 338, y: 392, r: 36, label: 'The yellow lantern went dark' },
      { id: 'jar', x: 464, y: 382, r: 36, label: 'A green jar is missing' },
      { id: 'cat', x: 320, y: 470, r: 32, label: 'The cat closed its eye' },
    ],
  },
  {
    id: 'alpine',
    name: 'Alpine Cabin',
    tagline: 'Snow, smoke, a snowman',
    parSeconds: 170,
    paint: paintAlpine,
    differences: [
      { id: 'cloud', x: 478, y: 120, r: 46, label: 'A cloud drifted away' },
      { id: 'smoke', x: 410, y: 262, r: 52, label: 'Two smoke puffs are missing' },
      { id: 'pine', x: 528, y: 398, r: 54, label: 'A tall pine vanished' },
      { id: 'door', x: 326, y: 471, r: 44, label: 'The cabin door turned blue' },
      { id: 'window', x: 383, y: 443, r: 38, label: 'The right window went dark' },
      { id: 'scarf', x: 128, y: 472, r: 40, label: 'The snowman lost its scarf' },
      { id: 'sled', x: 498, y: 540, r: 52, label: 'A red sled appeared' },
    ],
  },
  {
    id: 'reef',
    name: 'Coral Reef',
    tagline: 'A turtle and a treasure chest',
    parSeconds: 190,
    paint: paintReef,
    differences: [
      { id: 'flipper', x: 452, y: 156, r: 40, label: 'The turtle lost a front flipper' },
      { id: 'bubbles', x: 496, y: 150, r: 32, label: 'A bubble popped' },
      { id: 'fish', x: 104, y: 238, r: 44, label: 'One fish changed colour' },
      { id: 'school', x: 176, y: 286, r: 40, label: 'A fish left the school' },
      { id: 'weed', x: 500, y: 452, r: 48, label: 'A seaweed frond is missing' },
      { id: 'coral', x: 452, y: 492, r: 52, label: 'The coral turned golden' },
      { id: 'coins', x: 176, y: 392, r: 44, label: 'Gold coins spilled out' },
      { id: 'lock', x: 176, y: 465, r: 38, label: 'The chest lock turned silver' },
      { id: 'starfish', x: 96, y: 566, r: 36, label: 'A purple starfish arrived' },
    ],
  },
];
