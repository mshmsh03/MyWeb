// The blocks of the first screen, and the five things they are built into.
//
// There is one set of eighteen blocks, each with its own colour, and every
// shape places all of them. Choosing another shape moves the same blocks to
// new places, so nothing is added, taken away or repainted on the way.
//
// Measures are pixels at scale 1. `w`, `h` and `d` are a block's size; `x`
// (from the middle), `y` (height above the floor) and `z` (toward the viewer)
// are where the middle of its foot stands; `ry` and `rx` turn it, in degrees.
// The colours are named in blocks.css.
export const BLOCKS = ['w', 'k', 'p', 'm', 'b', 'k', 'k', 'o', 's', 'm', 'g', 'o', 's', 'g', 's', 'g', 'k', 'p'];

// On the yellow ground the three yellow blocks would be lost, so they take
// another colour there.
export const ON_YELLOW = { 8: 'b', 12: 'p', 14: 'o' };

const cube = (size, x, y, z, ry, rx) => ({ w: size, h: size, d: size, x, y, z, ry, rx });

// Something fixed to the front of a standing panel that is itself turned: `u`
// across the panel from its middle, `v` up it.
const on = (panel, { u = 0, v = 0, ...block }) => {
  const turn = (panel.ry * Math.PI) / 180;
  const out = (panel.d + block.d) / 2;
  return {
    ...block,
    ry: panel.ry,
    x: panel.x + u * Math.cos(turn) + out * Math.sin(turn),
    y: v,
    z: panel.z - u * Math.sin(turn) + out * Math.cos(turn),
  };
};

const product = (column, row) => ({ w: 40, h: 34, d: 12, x: -112 + column * 46, y: 190 - row * 41, z: -30 });
const stock = (x, y, z = 46) => ({ w: 50, h: 36, d: 46, x, y, z });
const bar = (x, h) => ({ w: 42, h, d: 42, x, y: 16, z: -56 });

const left = { w: 122, h: 206, d: 6, x: -110, z: -34, ry: 26 };
const middle = { w: 122, h: 206, d: 6, x: 0, z: -34, ry: -26 };
const right = { w: 122, h: 206, d: 6, x: 110, z: -34, ry: 26 };

export const SHAPES = {
  // Nothing yet: the blocks in the air.
  idea: [
    cube(48, -15, 14, 20, -12, -14),
    cube(40, -138, 85, -30, 40, -6),
    cube(34, -192, 137, 10, -24, 4),
    cube(44, -99, 28, 70, 30, -18),
    cube(56, -76, 132, 20, -28, 8),
    cube(46, 143, 73, -10, 18, -12),
    cube(28, 48, 206, 20, -40, 6),
    cube(42, 9, 153, -20, 34, -4),
    cube(62, -22, 73, 40, -30, 4),
    cube(38, 67, 111, 60, 12, 10),
    cube(34, -112, 190, -40, 36, -16),
    cube(54, -178, 24, 40, -30, -20),
    cube(40, 186, 126, 30, 28, -26),
    cube(34, 130, 14, -60, -20, -8),
    cube(50, 184, 20, 30, -46, -6),
    cube(58, 65, 28, 90, 22, -22),
    cube(30, 194, 186, -20, -10, -10),
    cube(52, 104, 165, 10, 42, 2),
  ],
  // A page on a screen.
  found: [
    { w: 210, h: 14, d: 120 },
    { w: 336, h: 214, d: 20, y: 14 },
    { w: 314, h: 192, d: 6, y: 25, z: 13 },
    { w: 314, h: 20, d: 6, y: 197, z: 19 },
    { w: 134, h: 96, d: 14, x: -78, y: 90, z: 23 },
    { w: 128, h: 15, d: 8, x: 78, y: 168, z: 20 },
    { w: 96, h: 15, d: 8, x: 62, y: 146, z: 20 },
    { w: 78, h: 24, d: 18, x: 53, y: 104, z: 25 },
    { w: 90, h: 46, d: 12, x: -100, y: 34, z: 22 },
    { w: 90, h: 46, d: 12, x: 0, y: 34, z: 22 },
    { w: 90, h: 46, d: 12, x: 100, y: 34, z: 22 },
    { w: 9, h: 9, d: 5, x: -144, y: 203, z: 24 },
    { w: 9, h: 9, d: 5, x: -129, y: 203, z: 24 },
    { w: 9, h: 9, d: 5, x: -114, y: 203, z: 24 },
    { w: 26, h: 26, d: 8, x: -40, y: 150, z: 34 },
    { w: 60, h: 46, d: 12, x: -108, y: 90, z: 36 },
    { w: 50, h: 30, d: 8, x: -62, y: 90, z: 34 },
    { w: 190, h: 9, d: 4, x: 42, y: 203, z: 24 },
  ],
  // A till: a drawer, a screen of products, and a receipt.
  sell: [
    { w: 270, h: 54, d: 196 },
    { w: 240, h: 152, d: 14, x: -26, y: 92, z: -44 },
    { w: 224, h: 136, d: 4, x: -26, y: 100, z: -35 },
    { w: 60, h: 86, d: 5, x: 46, y: 140, z: -31 },
    product(0, 0),
    { w: 78, h: 58, d: 96, x: 88, y: 54, z: 42 },
    { w: 60, h: 6, d: 2, y: 26, z: 99 },
    { w: 60, h: 24, d: 16, x: 46, y: 108, z: -26 },
    product(1, 0),
    product(2, 2),
    product(0, 1),
    product(1, 1),
    product(2, 1),
    product(2, 0),
    product(0, 2),
    product(1, 2),
    { w: 34, h: 40, d: 26, x: -26, y: 54, z: -50 },
    { w: 48, h: 62, d: 3, x: 88, y: 104, z: 30, rx: -10 },
  ],
  // The stock in front, and what it adds up to on the board behind.
  track: [
    { w: 340, h: 16, d: 210 },
    { w: 340, h: 196, d: 12, y: 16, z: -98 },
    { w: 318, h: 174, d: 4, y: 27, z: -90 },
    stock(0, 16, 52),
    bar(63, 118),
    { w: 110, h: 13, d: 3, x: -90, y: 174, z: -86 },
    { w: 74, h: 8, d: 3, x: -108, y: 157, z: -86 },
    bar(126, 156),
    bar(0, 66),
    bar(-126, 46),
    bar(-63, 84),
    stock(62, 16),
    stock(-128, 16),
    stock(-100, 52),
    stock(-72, 16),
    stock(90, 52),
    { w: 50, h: 8, d: 3, x: -120, y: 142, z: -86 },
    stock(118, 16),
  ],
  // A folded leaflet, and two boxes tied with a ribbon.
  explain: [
    middle,
    on(right, { w: 94, h: 12, d: 5, u: -5, v: 178 }),
    left,
    on(left, { w: 98, h: 40, d: 4, v: 28 }),
    on(right, { w: 94, h: 62, d: 8, u: -5, v: 102 }),
    on(left, { w: 98, h: 12, d: 5, v: 82 }),
    on(middle, { w: 98, h: 16, d: 6, v: 172 }),
    on(left, { w: 98, h: 84, d: 8, v: 106 }),
    { w: 16, h: 74, d: 80, x: 40, z: 76, ry: -14 },
    { w: 100, h: 16, d: 78, x: 40, y: 56, z: 76, ry: -14 },
    { w: 46, h: 34, d: 40, x: -66, z: 92, ry: 14 },
    on(right, { w: 30, h: 16, d: 8, u: 27, v: 74 }),
    on(middle, { w: 74, h: 74, d: 12, v: 84 }),
    on(right, { w: 30, h: 16, d: 8, u: -37, v: 74 }),
    { w: 10, h: 36, d: 43, x: -66, z: 92, ry: 14 },
    { w: 96, h: 56, d: 74, x: 40, z: 76, ry: -14 },
    on(middle, { w: 78, h: 9, d: 4, v: 62 }),
    right,
  ],
};

const num = (n) => String(+n.toFixed(2) || 0).replace(/^(-?)0\./, '$1.');

// One block's place, as a CSS transform. A block is a cube of 100px scaled to
// its size (blocks.css), so going from one place to another is a transform
// alone. Every place lists the same functions in the same order, so the
// browser turns and scales between them part by part. --dir is -1 in
// right-to-left, where the whole set is mirrored.
export function place({ w, h, d, x = 0, y = 0, z = 0, ry = 0, rx = 0 }) {
  return [
    `translate3d(calc(${num(x)}px*var(--dir)),${num(-y)}px,${num(z)}px)`,
    `rotateY(calc(${num(ry)}deg*var(--dir)))`,
    `rotateX(${num(rx)}deg)`,
    `scale3d(${num(w / 100)},${num(h / 100)},${num(d / 100)})`,
  ].join(' ');
}
