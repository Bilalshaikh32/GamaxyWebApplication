import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const html = readFileSync(new URL('../GamaxyWebApplication/GamaxyWebApplication/wwwroot/games/static/bubbleshooter/index.html', import.meta.url), 'utf8');
const gameScript = html.match(/<script>\s*(const canvas =[\s\S]*?)<\/script>/)?.[1];
assert.ok(gameScript, 'Expected the standalone game script');

function bootGame() {
  const elements = new Map();
  const frames = new Map();
  let frameId = 0;
  function element(classes = []) {
    const classNames = new Set(classes);
    const listeners = new Map();
    return {
      width: 640, height: 480, textContent: '',
      classList: {
        add: (...names) => names.forEach(name => classNames.add(name)),
        remove: name => classNames.delete(name),
        contains: name => classNames.has(name),
      },
      addEventListener: (name, listener) => listeners.set(name, listener),
      click: () => listeners.get('click')(),
      getContext: () => ({}),
      appendChild() {},
    };
  }

  for (const [, classes, id] of html.matchAll(/<[^>]*?(?:class="([^"]*)"\s+)?id="([^"]+)"/g)) {
    elements.set(id, element(classes?.split(/\s+/).filter(Boolean)));
  }

  const context = vm.createContext({
    document: {
      getElementById: id => elements.get(id),
      createElement: () => element(),
      addEventListener() {},
    },
    window: { addEventListener() {} },
    requestAnimationFrame: callback => { frames.set(++frameId, callback); return frameId; },
    cancelAnimationFrame: id => frames.delete(id),
    setTimeout() {},
  });
  vm.runInContext(gameScript, context);
  return { elements, frames, run: code => vm.runInContext(code, context) };
}

test('Start Mission hides the menu and starts one animation loop', () => {
  const { elements, frames } = bootGame();
  assert.ok(elements.get('startScreen').classList.contains('active'));
  elements.get('startBtn').click();
  assert.equal(elements.get('startScreen').classList.contains('active'), false);
  assert.equal(elements.get('scoreValue').textContent, '0');
  assert.equal(frames.size, 1);
});

test('Try Again dismisses Game Over, resets controls and keeps one animation loop', () => {
  const { elements, frames, run } = bootGame();
  elements.get('startBtn').click();
  run('score = 7; player.isMovingLeft = player.isMovingRight = player.isFiring = true; endGame();');
  assert.ok(elements.get('gameOverScreen').classList.contains('active'));
  elements.get('restartBtn').click();
  assert.equal(elements.get('gameOverScreen').classList.contains('active'), false);
  assert.equal(elements.get('scoreValue').textContent, '0');
  assert.equal(run('player.isMovingLeft || player.isMovingRight || player.isFiring'), false);
  assert.equal(frames.size, 1);
});
