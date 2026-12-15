// The rules of Double Take: four scenes, a found-set per scene, score, mistakes,
// hints and a clock. Pure logic with no canvas in it, so the same class the browser
// plays is the class the node tests drive.

import { SCENES } from './scenes.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_WIN = 'win';
export const SCREEN_COMPLETE = 'complete';

export const POINTS_FIND = 150;
export const POINTS_MISS = -25;
export const POINTS_HINT = -50;
export const HINTS_PER_SCENE = 3;

export class SpotGame {
  constructor() {
    this.screen = SCREEN_TITLE;
    this.levelIndex = 0;
    this.totalScore = 0;
    this.completed = new Set();
    this.resetScene(0);
  }

  get scene() {
    return SCENES[this.levelIndex];
  }

  get total() {
    return this.scene.differences.length;
  }

  get foundCount() {
    return this.found.size;
  }

  get remaining() {
    return this.total - this.foundCount;
  }

  resetScene(index) {
    this.levelIndex = index;
    this.found = new Set();
    this.mistakes = 0;
    this.score = 0;
    this.hintsLeft = HINTS_PER_SCENE;
    this.hintId = null;
    this.hintUntil = 0;
    this.elapsed = 0;
    this.lastLabel = '';
    this.missMarks = [];
  }

  startScene(index) {
    this.resetScene(index);
    this.screen = SCREEN_PLAY;
  }

  restartScene() {
    this.startScene(this.levelIndex);
  }

  toTitle() {
    this.screen = SCREEN_TITLE;
  }

  tick(seconds) {
    if (this.screen === SCREEN_PLAY) this.elapsed += seconds;
  }

  /**
   * A click at scene coordinates (x, y) on either panel. Returns 'found', 'already',
   * 'miss' or 'ignored'. The nearest unfound difference whose radius covers the
   * point wins, so overlapping radii never steal a find.
   */
  clickAt(x, y, panel = 0) {
    if (this.screen !== SCREEN_PLAY) return 'ignored';
    let best = null;
    let bestDistance = Infinity;
    for (const diff of this.scene.differences) {
      const distance = Math.hypot(x - diff.x, y - diff.y);
      if (distance <= diff.r && distance < bestDistance) {
        best = diff;
        bestDistance = distance;
      }
    }
    if (!best) {
      this.mistakes += 1;
      this.score = Math.max(0, this.score + POINTS_MISS);
      this.missMarks.push({ x, y, panel, at: this.elapsed });
      if (this.missMarks.length > 6) this.missMarks.shift();
      return 'miss';
    }
    if (this.found.has(best.id)) return 'already';
    this.found.add(best.id);
    this.score += POINTS_FIND;
    this.lastLabel = best.label;
    if (this.hintId === best.id) this.hintId = null;
    if (this.remaining === 0) this.winScene();
    return 'found';
  }

  /** Spend a hint: ring the first unfound difference for a few seconds. */
  useHint() {
    if (this.screen !== SCREEN_PLAY || this.hintsLeft <= 0) return null;
    const target = this.scene.differences.find((diff) => !this.found.has(diff.id));
    if (!target) return null;
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score + POINTS_HINT);
    this.hintId = target.id;
    this.hintUntil = this.elapsed + 2.5;
    return target;
  }

  hintVisible() {
    return this.hintId !== null && this.elapsed < this.hintUntil;
  }

  winScene() {
    const timeBonus = Math.max(0, Math.round((this.scene.parSeconds - this.elapsed) * 2));
    this.score += timeBonus;
    this.timeBonus = timeBonus;
    this.completed.add(this.levelIndex);
    this.totalScore += this.score;
    this.screen = this.completed.size === SCENES.length ? SCREEN_COMPLETE : SCREEN_WIN;
  }

  /** Stars for the win card: speed and accuracy both count. */
  stars() {
    let stars = 1;
    if (this.mistakes <= 4) stars += 1;
    if (this.mistakes <= 1 && this.elapsed <= this.scene.parSeconds) stars += 1;
    return stars;
  }

  nextScene() {
    const next = SCENES.findIndex((scene, index) => !this.completed.has(index));
    if (next === -1) {
      this.screen = SCREEN_COMPLETE;
      return;
    }
    this.startScene(next);
  }

  formatTime() {
    const whole = Math.floor(this.elapsed);
    const minutes = Math.floor(whole / 60);
    const seconds = String(whole % 60).padStart(2, '0');
    return `${minutes}:${seconds}`;
  }
}
