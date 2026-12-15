import { SCENES, W, H } from './scenes.js';
import { createGame, clickAt, useHint, remaining, isWon, stars, elapsedSeconds } from './logic.js';

const $ = id => document.getElementById(id);
const panels = [$('left'), $('right')];
const params = new URLSearchParams(location.search);
let sceneIndex = Math.min(SCENES.length - 1, Math.max(0, Number(params.get('scene') || 0)));
let game = createGame(SCENES[sceneIndex]);
let cursor = { x: W / 2, y: H / 2, panel: 0, show: false };
let missMark = null; // {x,y,panel,until}
let soundOn = true;
let audio = null;

function beep(freq, dur = 0.12, type = 'sine') {
  if (!soundOn) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.12, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + dur);
  } catch { /* sound is optional */ }
}

function drawPanel(canvas, changed) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  game.scene.paint(ctx, () => changed);
  // found markers on both panels
  for (const i of game.found) {
    const d = game.scene.diffs[i];
    ctx.strokeStyle = '#39d98a'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.72, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#eafff2'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(d.x - 10, d.y + 1); ctx.lineTo(d.x - 3, d.y + 9); ctx.lineTo(d.x + 12, d.y - 9);
    ctx.stroke();
  }
  // hint ring pulses on both panels
  if (game.hintIndex >= 0 && !game.found.has(game.hintIndex)) {
    const d = game.scene.diffs[game.hintIndex];
    const pulse = 1 + 0.12 * Math.sin(Date.now() / 160);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 5; ctx.setLineDash([10, 7]);
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.95 * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  const panelIndex = changed ? 1 : 0;
  if (missMark && missMark.panel === panelIndex && Date.now() < missMark.until) {
    ctx.strokeStyle = '#ff5d5d'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    const { x, y } = missMark;
    ctx.beginPath();
    ctx.moveTo(x - 12, y - 12); ctx.lineTo(x + 12, y + 12);
    ctx.moveTo(x + 12, y - 12); ctx.lineTo(x - 12, y + 12);
    ctx.stroke();
  }
  if (cursor.show && cursor.panel === panelIndex) {
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cursor.x, cursor.y, 18, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cursor.x - 26, cursor.y); ctx.lineTo(cursor.x - 10, cursor.y);
    ctx.moveTo(cursor.x + 10, cursor.y); ctx.lineTo(cursor.x + 26, cursor.y);
    ctx.moveTo(cursor.x, cursor.y - 26); ctx.lineTo(cursor.x, cursor.y - 10);
    ctx.moveTo(cursor.x, cursor.y + 10); ctx.lineTo(cursor.x, cursor.y + 26);
    ctx.stroke();
  }
}

function fmt(sec) {
  sec = Math.floor(sec);
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

function render(message) {
  drawPanel(panels[0], false);
  drawPanel(panels[1], true);
  const total = game.scene.diffs.length;
  $('found').textContent = `${game.found.size} of ${total} · ${remaining(game)} left`;
  $('sceneName').textContent = game.scene.name;
  $('time').textContent = fmt(elapsedSeconds(game));
  $('score').textContent = String(game.score);
  $('hints').textContent = String(game.hintsLeft);
  $('dots').innerHTML = game.scene.diffs.map((_, i) =>
    `<div class="dot${game.found.has(i) ? ' found' : ''}">${game.found.has(i) ? '✓' : ''}</div>`).join('');
  document.querySelectorAll('#scenes button').forEach((b, i) =>
    b.setAttribute('aria-pressed', String(i === sceneIndex)));
  if (message !== undefined) {
    $('message').textContent = message;
    $('status').textContent = message;
  }
}

function startScene(i) {
  sceneIndex = (i + SCENES.length) % SCENES.length;
  game = createGame(SCENES[sceneIndex]);
  missMark = null; cursor.show = false;
  $('overlay').classList.remove('show');
  render(`Scene ${sceneIndex + 1} of ${SCENES.length}: ${game.scene.name}. Find ${game.scene.diffs.length} differences.`);
}

function mark(x, y, panel) {
  const before = new Set(game.found);
  const result = clickAt(game, x, y);
  if (result === 'found') {
    const i = [...game.found].find(v => !before.has(v));
    beep(880); setTimeout(() => beep(1174), 90);
    if (isWon(game)) {
      const s = stars(game);
      $('winStars').textContent = '★'.repeat(s) + '☆'.repeat(3 - s);
      $('winTitle').textContent = sceneIndex === SCENES.length - 1 ? 'You finished every scene!' : 'Scene complete!';
      $('winText').textContent =
        `${game.scene.name}: all ${game.scene.diffs.length} differences found in ${fmt(elapsedSeconds(game))} ` +
        `(par ${fmt(game.scene.par)}), ${game.misses} misses, score ${game.score}.`;
      $('nextBtn').textContent = sceneIndex === SCENES.length - 1 ? 'Back to scene 1' : 'Next scene';
      $('overlay').classList.add('show');
      $('nextBtn').focus();
      beep(659, 0.16); setTimeout(() => beep(784, 0.16), 140); setTimeout(() => beep(1046, 0.24), 280);
      render('All differences found. Scene complete!');
    } else {
      render(`Found: ${game.scene.diffs[i].label}. ${remaining(game)} left.`);
    }
  } else if (result === 'already') {
    render('Already found that one.');
  } else {
    missMark = { x, y, panel, until: Date.now() + 650 };
    beep(196, 0.16, 'triangle');
    render(`Not a difference. −25 points, ${remaining(game)} still to find.`);
  }
}

panels.forEach((canvas, panel) => {
  canvas.addEventListener('pointerdown', e => {
    const r = canvas.getBoundingClientRect();
    mark((e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height, panel);
  });
  canvas.addEventListener('focus', () => { cursor.panel = panel; cursor.show = true; render(); });
});

function hint() {
  const i = useHint(game);
  if (i < 0) { render(game.hintsLeft <= 0 ? 'No hints left in this scene.' : 'Nothing left to hint.'); return; }
  beep(587);
  render(`Hint: look inside the dashed gold ring. ${game.hintsLeft} hints left.`);
}

$('hintBtn').addEventListener('click', hint);
$('restartBtn').addEventListener('click', () => startScene(sceneIndex));
$('soundBtn').addEventListener('click', () => {
  soundOn = !soundOn;
  $('soundBtn').textContent = soundOn ? 'Sound on (M)' : 'Sound off (M)';
  $('soundBtn').setAttribute('aria-pressed', String(soundOn));
});
$('nextBtn').addEventListener('click', () => startScene(sceneIndex + 1));
$('againBtn').addEventListener('click', () => startScene(sceneIndex));

const nav = $('scenes');
SCENES.forEach((s, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = `${i + 1}. ${s.name}`;
  b.addEventListener('click', () => startScene(i));
  nav.appendChild(b);
});

document.addEventListener('keydown', e => {
  const step = e.shiftKey ? 28 : 12;
  if (e.key.startsWith('Arrow')) {
    cursor.show = true;
    if (e.key === 'ArrowLeft') cursor.x = Math.max(0, cursor.x - step);
    if (e.key === 'ArrowRight') cursor.x = Math.min(W, cursor.x + step);
    if (e.key === 'ArrowUp') cursor.y = Math.max(0, cursor.y - step);
    if (e.key === 'ArrowDown') cursor.y = Math.min(H, cursor.y + step);
    e.preventDefault(); render();
  } else if (e.key === 'Enter' && cursor.show && document.activeElement?.classList.contains('panel')) {
    mark(cursor.x, cursor.y, cursor.panel);
  } else if (e.key === 'Tab') {
    cursor.panel = cursor.panel === 0 ? 1 : 0;
  } else if (/^[hH]$/.test(e.key)) hint();
  else if (/^[rR]$/.test(e.key)) startScene(sceneIndex);
  else if (/^[mM]$/.test(e.key)) $('soundBtn').click();
  else if (/^[1-4]$/.test(e.key)) startScene(Number(e.key) - 1);
  else if (e.key === 'Escape') $('overlay').classList.remove('show');
});

// Screenshot states: ?shot=play|hint|reef|win preselects real game progress
// through the same clickAt logic a player uses.
const shot = params.get('shot');
if (shot === 'hint') sceneIndex = 1;
if (shot === 'reef') sceneIndex = 3;
game = createGame(SCENES[sceneIndex]);
if (shot === 'play' || shot === 'hint' || shot === 'reef' || shot === 'win') {
  const t0 = Date.now() - 42000;
  game.startedAt = t0;
  const picks = shot === 'win' ? game.scene.diffs.map((_, i) => i)
    : shot === 'hint' ? [2, 4, 6] : [0, 2, 4];
  picks.forEach((i, k) => {
    const d = game.scene.diffs[i];
    clickAt(game, d.x, d.y, t0 + (k + 1) * 9000);
  });
  if (shot === 'hint') useHint(game);
  if (shot === 'win') {
    const s = stars(game);
    $('winStars').textContent = '★'.repeat(s) + '☆'.repeat(3 - s);
    $('winText').textContent =
      `${game.scene.name}: all ${game.scene.diffs.length} differences found in ${fmt(elapsedSeconds(game))} ` +
      `(par ${fmt(game.scene.par)}), ${game.misses} misses, score ${game.score}.`;
    $('overlay').classList.add('show');
  }
}
render(shot ? undefined : `Scene 1 of ${SCENES.length}: ${game.scene.name}. Find ${game.scene.diffs.length} differences.`);
setInterval(() => { if (game.startedAt && !isWon(game)) render(); }, 500);
