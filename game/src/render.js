// Everything the player sees: the twin panels, found rings, hint pulse, miss marks,
// the HUD counter, title cards and win card. Drawing only — rules live in game.js.

import { SCENES, SCENE_SIZE } from './scenes.js';
import { SCREEN_COMPLETE, SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN } from './game.js';

export const VIEW = { width: 1280, height: 800 };
export const PANEL = { y: 116, size: SCENE_SIZE, leftX: 32, rightX: 656 };
export const BUTTONS = {
  hint: { x: 884, y: 30, w: 116, h: 44, label: 'Hint (H)' },
  restart: { x: 1012, y: 30, w: 116, h: 44, label: 'Restart (R)' },
  scenes: { x: 1140, y: 30, w: 108, h: 44, label: 'Scenes' },
  next: { x: 512, y: 560, w: 256, h: 56, label: 'Next scene' },
  replay: { x: 512, y: 628, w: 256, h: 48, label: 'Replay scene' },
};

const INK = '#1d2a38';
const PAPER = '#fdf8ee';
const ACCENT = '#e14b6d';
const GOOD = '#1fae6b';

function roundRect(c, x, y, w, h, r, fill) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = fill;
  c.fill();
}

function text(c, value, x, y, size, colour, align = 'left', weight = '700') {
  c.fillStyle = colour;
  c.font = `${weight} ${size}px system-ui, "Segoe UI", sans-serif`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(value, x, y);
}

function button(c, box, label, primary = false, disabled = false) {
  roundRect(c, box.x, box.y, box.w, box.h, 12, disabled ? '#c9cfd6' : primary ? ACCENT : '#ffffff');
  c.strokeStyle = 'rgba(29,42,56,0.18)';
  c.lineWidth = 2;
  c.beginPath();
  c.roundRect(box.x, box.y, box.w, box.h, 12);
  c.stroke();
  text(c, label, box.x + box.w / 2, box.y + box.h / 2 + 1, 19, disabled ? '#7a8592' : primary ? '#ffffff' : INK, 'center');
}

function pill(c, x, y, w, label, value, colour) {
  roundRect(c, x, y, w, 52, 14, '#ffffff');
  text(c, label, x + 16, y + 16, 13, '#7a8592', 'left', '800');
  text(c, value, x + 16, y + 37, 22, colour, 'left', '800');
}

function foundRing(c, x, y, r, pulse) {
  c.beginPath();
  c.arc(x, y, r + pulse, 0, Math.PI * 2);
  c.strokeStyle = GOOD;
  c.lineWidth = 5;
  c.stroke();
  c.beginPath();
  c.arc(x, y, r + pulse, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(255,255,255,0.85)';
  c.lineWidth = 1.8;
  c.stroke();
  const bx = x + (r + pulse) * 0.72;
  const by = y - (r + pulse) * 0.72;
  c.beginPath();
  c.arc(bx, by, 13, 0, Math.PI * 2);
  c.fillStyle = GOOD;
  c.fill();
  c.beginPath();
  c.moveTo(bx - 6, by);
  c.lineTo(bx - 1.5, by + 5);
  c.lineTo(bx + 7, by - 5);
  c.strokeStyle = '#ffffff';
  c.lineWidth = 3.4;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.stroke();
}

function drawPanel(c, game, panelX, variant, now) {
  const panelIndex = variant ? 1 : 0;
  c.save();
  c.shadowColor = 'rgba(29,42,56,0.28)';
  c.shadowBlur = 18;
  c.shadowOffsetY = 6;
  roundRect(c, panelX, PANEL.y, PANEL.size, PANEL.size, 18, '#ffffff');
  c.restore();
  c.save();
  c.beginPath();
  c.roundRect(panelX, PANEL.y, PANEL.size, PANEL.size, 18);
  c.clip();
  c.translate(panelX, PANEL.y);
  game.scene.paint(c, (id) => variant);
  const pulse = Math.sin(now / 320) * 2.2;
  for (const diff of game.scene.differences) {
    if (game.found.has(diff.id)) foundRing(c, diff.x, diff.y, Math.min(diff.r, 46), pulse);
  }
  if (game.hintVisible()) {
    const target = game.scene.differences.find((diff) => diff.id === game.hintId);
    if (target) {
      c.beginPath();
      c.arc(target.x, target.y, Math.min(target.r, 48) + 10 + Math.sin(now / 130) * 6, 0, Math.PI * 2);
      c.strokeStyle = '#ffb020';
      c.lineWidth = 5;
      c.setLineDash([12, 9]);
      c.stroke();
      c.setLineDash([]);
    }
  }
  for (const mark of game.missMarks) {
    if (mark.panel !== undefined && mark.panel !== panelIndex) continue;
    const age = game.elapsed - mark.at;
    if (age > 1.1) continue;
    c.globalAlpha = 1 - age / 1.1;
    c.strokeStyle = '#e14b4b';
    c.lineWidth = 5;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(mark.x - 13, mark.y - 13);
    c.lineTo(mark.x + 13, mark.y + 13);
    c.moveTo(mark.x + 13, mark.y - 13);
    c.lineTo(mark.x - 13, mark.y + 13);
    c.stroke();
    c.globalAlpha = 1;
  }
  c.restore();
}

function drawHud(c, game) {
  text(c, 'DOUBLE TAKE', 34, 34, 30, INK, 'left', '900');
  text(c, game.scene.name, 34, 66, 20, '#5b6b7a', 'left', '700');
  pill(c, 430, 24, 196, 'FOUND', `${game.foundCount} of ${game.total}  ·  ${game.remaining} left`, ACCENT);
  pill(c, 640, 24, 104, 'TIME', game.formatTime(), INK);
  pill(c, 758, 24, 112, 'SCORE', String(game.score), INK);
  button(c, BUTTONS.hint, `Hint ×${game.hintsLeft}`, false, game.hintsLeft <= 0);
  button(c, BUTTONS.restart, BUTTONS.restart.label);
  button(c, BUTTONS.scenes, BUTTONS.scenes.label);
  // progress dots
  const total = game.total;
  const startX = 640 - (total - 1) * 17;
  game.scene.differences.forEach((diff, index) => {
    c.beginPath();
    c.arc(startX + index * 34, 736, 11, 0, Math.PI * 2);
    c.fillStyle = game.found.has(diff.id) ? GOOD : '#ffffff';
    c.fill();
    c.strokeStyle = game.found.has(diff.id) ? GOOD : '#b9c4cf';
    c.lineWidth = 2.4;
    c.stroke();
    if (game.found.has(diff.id)) text(c, '✓', startX + index * 34, 737, 14, '#ffffff', 'center', '900');
  });
  const footer = game.lastLabel
    ? `Found: ${game.lastLabel}`
    : 'Click a difference on either picture · Arrows + Enter work too · H hint · R restart';
  text(c, footer, 640, 772, 19, game.lastLabel ? GOOD : '#5b6b7a', 'center', '700');
}

function drawTitle(c, game, now) {
  const g = c.createLinearGradient(0, 0, 0, VIEW.height);
  g.addColorStop(0, '#173a52');
  g.addColorStop(1, '#0f5f6e');
  c.fillStyle = g;
  c.fillRect(0, 0, VIEW.width, VIEW.height);
  text(c, 'DOUBLE TAKE', 640, 92, 76, '#ffffff', 'center', '900');
  text(c, 'Spot the difference — two pictures, a handful of sneaky swaps', 640, 148, 25, '#cfe8f2', 'center', '600');
  text(c, 'Find every difference before the par time. Wrong clicks cost 25, hints cost 50.', 640, 186, 20, '#9fc6d8', 'center', '600');
  SCENES.forEach((scene, index) => {
    const x = 64 + index * 296;
    const y = 232;
    const w = 272;
    const h = 380;
    roundRect(c, x, y, w, h, 20, '#ffffff');
    c.save();
    c.beginPath();
    c.roundRect(x + 14, y + 14, w - 28, 244, 14);
    c.clip();
    c.translate(x + 14, y + 14);
    c.scale((w - 28) / SCENE_SIZE, 244 / SCENE_SIZE);
    scene.paint(c, () => false);
    c.restore();
    text(c, `${index + 1}. ${scene.name}`, x + w / 2, y + 292, 26, INK, 'center', '900');
    text(c, scene.tagline, x + w / 2, y + 322, 15.5, '#5b6b7a', 'center', '600');
    const done = game.completed.has(index);
    text(
      c,
      done ? `✓ cleared · ${scene.differences.length} differences` : `${scene.differences.length} differences · par ${Math.floor(scene.parSeconds / 60)}:${String(scene.parSeconds % 60).padStart(2, '0')}`,
      x + w / 2, y + 352, 17, done ? GOOD : ACCENT, 'center', '800',
    );
  });
  text(c, 'Click a scene, or press 1–4 · Mouse and keyboard both play', 640, 676, 21, '#cfe8f2', 'center', '700');
  text(c, `Total score so far: ${game.totalScore}`, 640, 716, 19, '#9fc6d8', 'center', '700');
}

function drawWinCard(c, game, complete) {
  c.fillStyle = 'rgba(15,32,46,0.62)';
  c.fillRect(0, 0, VIEW.width, VIEW.height);
  roundRect(c, 390, 150, 500, 540, 26, PAPER);
  text(c, complete ? 'ALL SCENES CLEARED!' : 'SCENE CLEARED!', 640, 212, 42, INK, 'center', '900');
  text(c, game.scene.name, 640, 256, 24, '#5b6b7a', 'center', '700');
  const stars = game.stars();
  for (let i = 0; i < 3; i += 1) {
    text(c, '★', 580 + i * 60, 322, 58, i < stars ? '#ffb020' : '#d5dde4', 'center', '900');
  }
  text(c, `All ${game.total} differences found in ${game.formatTime()}`, 640, 382, 23, INK, 'center', '700');
  text(c, `Mistakes ${game.mistakes} · Time bonus +${game.timeBonus ?? 0}`, 640, 420, 20, '#5b6b7a', 'center', '600');
  text(c, `Scene score ${game.score} · Total ${game.totalScore}`, 640, 458, 22, ACCENT, 'center', '900');
  button(c, BUTTONS.next, complete ? 'Back to scenes' : 'Next scene →', true);
  button(c, BUTTONS.replay, complete ? 'Play again' : 'Replay scene');
}

export function drawGame(c, game, reticle, now) {
  c.fillStyle = '#f3ead9';
  c.fillRect(0, 0, VIEW.width, VIEW.height);
  if (game.screen === SCREEN_TITLE) {
    drawTitle(c, game, now);
    return;
  }
  drawHud(c, game);
  drawPanel(c, game, PANEL.leftX, false, now);
  drawPanel(c, game, PANEL.rightX, true, now);
  if (reticle.visible && game.screen === SCREEN_PLAY) {
    const px = (reticle.panel === 0 ? PANEL.leftX : PANEL.rightX) + reticle.x;
    const py = PANEL.y + reticle.y;
    c.beginPath();
    c.arc(px, py, 26, 0, Math.PI * 2);
    c.strokeStyle = ACCENT;
    c.lineWidth = 3.4;
    c.stroke();
    c.beginPath();
    c.moveTo(px - 38, py); c.lineTo(px - 14, py);
    c.moveTo(px + 14, py); c.lineTo(px + 38, py);
    c.moveTo(px, py - 38); c.lineTo(px, py - 14);
    c.moveTo(px, py + 14); c.lineTo(px, py + 38);
    c.stroke();
  }
  if (game.screen === SCREEN_WIN) drawWinCard(c, game, false);
  if (game.screen === SCREEN_COMPLETE) drawWinCard(c, game, true);
}
