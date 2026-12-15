// Pure game logic, shared by the page and the Node tests.
export function createGame(scene) {
  return {
    scene, found: new Set(), hintsLeft: 3, score: 0, misses: 0,
    startedAt: null, finishedAt: null, hintIndex: -1,
  };
}
export function remaining(game) { return game.scene.diffs.length - game.found.size; }
export function isWon(game) { return remaining(game) === 0; }

// Returns 'found' | 'already' | 'miss'. Coordinates are in scene space.
export function clickAt(game, x, y, now = Date.now()) {
  if (isWon(game)) return 'already';
  if (game.startedAt === null) game.startedAt = now;
  let best = -1, bestDist = Infinity;
  game.scene.diffs.forEach((d, i) => {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best === -1) {
    game.misses++; game.score = Math.max(0, game.score - 25);
    return 'miss';
  }
  if (game.found.has(best)) return 'already';
  game.found.add(best);
  game.score += 150;
  if (game.hintIndex === best) game.hintIndex = -1;
  if (isWon(game)) {
    game.finishedAt = now;
    const seconds = Math.max(0, (now - game.startedAt) / 1000);
    game.score += Math.max(0, Math.round((game.scene.par - seconds) * 2));
  }
  return 'found';
}

export function useHint(game) {
  if (game.hintsLeft <= 0 || isWon(game)) return -1;
  const open = game.scene.diffs.map((_, i) => i).filter(i => !game.found.has(i));
  if (!open.length) return -1;
  game.hintsLeft--;
  game.score = Math.max(0, game.score - 50);
  game.hintIndex = open[0];
  return game.hintIndex;
}

export function stars(game) {
  if (!isWon(game)) return 0;
  const seconds = (game.finishedAt - game.startedAt) / 1000;
  if (seconds <= game.scene.par && game.misses <= 2) return 3;
  if (seconds <= game.scene.par * 1.8 && game.misses <= 6) return 2;
  return 1;
}
export function elapsedSeconds(game, now = Date.now()) {
  if (game.startedAt === null) return 0;
  return Math.max(0, ((game.finishedAt ?? now) - game.startedAt) / 1000);
}
