// Double Take entry point: canvas setup, mouse and keyboard input, tiny WebAudio
// blips, and the animation loop. Rules in game.js, pictures in scenes.js, drawing
// in render.js — this file only wires them to the browser.

import { SpotGame, SCREEN_COMPLETE, SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN } from './game.js';
import { BUTTONS, PANEL, VIEW, drawGame } from './render.js';
import { SCENES } from './scenes.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const context = canvas.getContext('2d');
canvas.width = VIEW.width;
canvas.height = VIEW.height;

const game = new SpotGame();
const reticle = { visible: false, panel: 0, x: 296, y: 296 };
let audio = null;
let muted = false;

const params = new URLSearchParams(location.search);
if (params.has('shot')) stageShot(params.get('shot'), game);

function announce(message) {
  status.textContent = message;
}

function blip(frequency, seconds = 0.12, type = 'sine') {
  if (muted) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.08, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + seconds);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + seconds);
  } catch {
    // Sound is decoration; the game plays silently without it.
  }
}

function toView(event) {
  const bounds = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - bounds.left) / bounds.width) * VIEW.width,
    y: ((event.clientY - bounds.top) / bounds.height) * VIEW.height,
  };
}

function inside(point, box) {
  return point.x >= box.x && point.x <= box.x + box.w && point.y >= box.y && point.y <= box.y + box.h;
}

function panelAt(point) {
  if (point.y < PANEL.y || point.y > PANEL.y + PANEL.size) return null;
  if (point.x >= PANEL.leftX && point.x <= PANEL.leftX + PANEL.size) {
    return { panel: 0, x: point.x - PANEL.leftX, y: point.y - PANEL.y };
  }
  if (point.x >= PANEL.rightX && point.x <= PANEL.rightX + PANEL.size) {
    return { panel: 1, x: point.x - PANEL.rightX, y: point.y - PANEL.y };
  }
  return null;
}

function afterClick(result) {
  if (result === 'found') {
    blip(game.screen === SCREEN_PLAY ? 880 : 1174, 0.16, 'triangle');
    announce(game.screen === SCREEN_PLAY
      ? `Found. ${game.lastLabel}. ${game.remaining} left.`
      : `Scene cleared. Score ${game.score}.`);
  } else if (result === 'miss') {
    blip(196, 0.14, 'square');
    announce(`Not a difference. ${game.remaining} left.`);
  }
}

canvas.addEventListener('pointerdown', (event) => {
  const point = toView(event);
  reticle.visible = false;
  if (game.screen === SCREEN_TITLE) {
    const index = Math.floor((point.x - 64) / 296);
    if (point.y >= 232 && point.y <= 612 && index >= 0 && index < SCENES.length) {
      game.startScene(index);
      announce(`${game.scene.name}. Find ${game.total} differences.`);
    }
    return;
  }
  if (game.screen === SCREEN_WIN || game.screen === SCREEN_COMPLETE) {
    if (inside(point, BUTTONS.next)) {
      if (game.screen === SCREEN_COMPLETE) game.toTitle();
      else game.nextScene();
    } else if (inside(point, BUTTONS.replay)) {
      game.restartScene();
    }
    return;
  }
  if (inside(point, BUTTONS.hint)) { game.useHint(); return; }
  if (inside(point, BUTTONS.restart)) { game.restartScene(); return; }
  if (inside(point, BUTTONS.scenes)) { game.toTitle(); return; }
  const hit = panelAt(point);
  if (hit) afterClick(game.clickAt(hit.x, hit.y, hit.panel));
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (game.screen === SCREEN_TITLE) {
    const index = Number(key) - 1;
    if (index >= 0 && index < SCENES.length) game.startScene(index);
    return;
  }
  if (game.screen === SCREEN_WIN || game.screen === SCREEN_COMPLETE) {
    if (key === 'enter' || key === ' ') {
      if (game.screen === SCREEN_COMPLETE) game.toTitle();
      else game.nextScene();
    }
    if (key === 'r') game.restartScene();
    return;
  }
  const step = event.shiftKey ? 42 : 16;
  if (key.startsWith('arrow')) {
    reticle.visible = true;
    if (key === 'arrowleft') reticle.x = Math.max(0, reticle.x - step);
    if (key === 'arrowright') reticle.x = Math.min(PANEL.size, reticle.x + step);
    if (key === 'arrowup') reticle.y = Math.max(0, reticle.y - step);
    if (key === 'arrowdown') reticle.y = Math.min(PANEL.size, reticle.y + step);
    event.preventDefault();
  } else if (key === 'tab') {
    reticle.visible = true;
    reticle.panel = reticle.panel === 0 ? 1 : 0;
    event.preventDefault();
  } else if (key === 'enter' || key === ' ') {
    reticle.visible = true;
    afterClick(game.clickAt(reticle.x, reticle.y, reticle.panel));
    event.preventDefault();
  } else if (key === 'h') {
    game.useHint();
  } else if (key === 'r') {
    game.restartScene();
  } else if (key === 'm') {
    muted = !muted;
  } else if (key === 'escape') {
    game.toTitle();
  }
});

let previous = performance.now();
function frame(now) {
  const seconds = Math.min(0.1, (now - previous) / 1000);
  previous = now;
  if (!params.has('shot')) game.tick(seconds);
  drawGame(context, game, reticle, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
