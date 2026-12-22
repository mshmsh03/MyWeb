import test from 'node:test';
import assert from 'node:assert/strict';
import { BLOCKS, SHAPES, place } from './shapes.js';

const names = Object.keys(SHAPES);

test('five shapes, and the first is the open one', () => {
  assert.deepEqual(names, ['idea', 'found', 'sell', 'track', 'explain']);
});

test('every shape is built from the same blocks, each used once', () => {
  assert.equal(BLOCKS.length, 18);
  for (const name of names) assert.equal(SHAPES[name].length, BLOCKS.length, name);
});

test('every block has a size, and none is under the floor', () => {
  for (const name of names) {
    SHAPES[name].forEach((b, i) => {
      for (const k of ['w', 'h', 'd']) assert.ok(b[k] > 0, `${name} block ${i} has no ${k}`);
      assert.ok((b.y ?? 0) >= 0, `${name} block ${i} is under the floor`);
    });
  }
});

// A block is drawn without its back and its underside. Turned too far, the
// missing face would show as a hole. The set stands turned 27 degrees and
// tilted down 17, and the pointer adds up to 16 and 5 (ShowroomStage.jsx).
test('no block shows its missing back or underside', () => {
  for (const name of names) {
    SHAPES[name].forEach(({ ry = 0, rx = 0 }, i) => {
      assert.ok(27 + ry + 16 < 90 && 27 + ry - 16 > -90, `${name} block ${i} shows its back`);
      assert.ok(-17 + rx + 5 <= 0, `${name} block ${i} shows its underside`);
    });
  }
});

test('every shape fits the stage', () => {
  for (const name of names) {
    SHAPES[name].forEach(({ w, h, x = 0, y = 0 }, i) => {
      assert.ok(Math.abs(x) + w / 2 <= 215, `${name} block ${i} is too wide`);
      assert.ok(y + h <= 250, `${name} block ${i} is too tall`);
    });
  }
});

test('a place is mirrored for right-to-left through --dir', () => {
  const css = place({ w: 50, h: 20, d: 100, x: 30, y: 5, z: -10, ry: 26, rx: -8 });
  assert.equal(
    css,
    'translate3d(calc(30px*var(--dir)),-5px,-10px) rotateY(calc(26deg*var(--dir))) rotateX(-8deg) scale3d(.5,.2,1)',
  );
});
