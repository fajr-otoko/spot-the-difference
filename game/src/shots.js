// Screenshot staging behind ?shot=play|market|reef|win|title. Each scene is reached
// by playing the real rules — clicking difference centres through SpotGame.clickAt —
// so every frame is a state a player can actually reach, with several differences
// found and several still hiding.

import { SCREEN_TITLE } from './game.js';

function find(game, count) {
  for (const diff of game.scene.differences.slice(0, count)) game.clickAt(diff.x, diff.y);
}

export function stageShot(name, game) {
  if (name === 'title') {
    game.screen = SCREEN_TITLE;
    return;
  }
  if (name === 'market') {
    game.startScene(1);
    game.elapsed = 74;
    find(game, 4);
    game.clickAt(120, 120, 0);
    game.useHint();
    game.elapsed = 74.6;
    return;
  }
  if (name === 'reef') {
    game.startScene(3);
    game.elapsed = 96;
    find(game, 5);
    return;
  }
  if (name === 'win') {
    game.startScene(2);
    game.elapsed = 88;
    find(game, game.total);
    return;
  }
  // Default cover shot: Harbor Dawn mid-hunt, three found, seven still hiding.
  game.startScene(0);
  game.elapsed = 47;
  for (const id of ['sun', 'gull', 'sail']) {
    const diff = game.scene.differences.find((entry) => entry.id === id);
    game.clickAt(diff.x, diff.y);
  }
  game.clickAt(330, 250, 0);
}
