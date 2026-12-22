'use client';

import { useEffect, useRef } from 'react';
import { effectsOn } from '../MotionRoot';

// The behaviour the first screen gains once its script has loaded. The screen
// itself is server-rendered and complete without this: choosing what the
// blocks are built into is CSS (blocks.css).
//
// Moving a mouse over the first screen turns the blocks a few degrees. The
// tilt follows the pointer on a spring and stops when it settles; nothing runs
// while the pointer is still. Touch has no hover, so it is left out.
const TILT_X = 5; // degrees, top to bottom
const TILT_Y = 16; // degrees, side to side

export default function ShowroomStage({ className, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const stage = ref.current;
    const mouse = window.matchMedia('(hover: hover) and (pointer: fine)');

    // A damped spring per axis, stepped once a frame.
    let target = [0, 0];
    let pos = [0, 0];
    let vel = [0, 0];
    let frame = 0;
    const step = () => {
      let moving = false;
      for (let i = 0; i < 2; i++) {
        vel[i] = (vel[i] + (target[i] - pos[i]) * 0.07) * 0.74;
        pos[i] += vel[i];
        if (Math.abs(target[i] - pos[i]) > 0.01 || Math.abs(vel[i]) > 0.01) moving = true;
      }
      stage.style.setProperty('--tilt-x', `${pos[0].toFixed(2)}deg`);
      stage.style.setProperty('--tilt-y', `${pos[1].toFixed(2)}deg`);
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const aim = (x, y) => {
      target = [x, y];
      if (!frame) frame = requestAnimationFrame(step);
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse' || !mouse.matches || !effectsOn()) return;
      const r = stage.getBoundingClientRect();
      aim(-((e.clientY - r.top) / r.height - 0.5) * TILT_X * 2, ((e.clientX - r.left) / r.width - 0.5) * TILT_Y * 2);
    };
    const onLeave = () => aim(0, 0);

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
}
