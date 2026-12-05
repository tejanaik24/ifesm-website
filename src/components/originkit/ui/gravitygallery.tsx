'use client';

import { useEffect, useRef } from 'react';
import Matter from 'matter-js';

const { Bodies, Body, Composite, Engine, Sleeping } = Matter;
const cell = 96;
const columns = 6;
const step = 1000 / 60;

export default function Physics({ slots, width, onReady }: {
  slots: number[];
  width: number;
  onReady: (width: number) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const atlas = new window.Image();
    atlas.src = '/ifesm/logos/home-drop-atlas.webp';
    const height = canvas.clientHeight;
    const size = Math.min(75, Math.floor(width / 8.5));
    const radius = size / 2;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const engine = Engine.create({ enableSleeping: true });
    const walls = { isStatic: true };
    const bodies = slots.map((_, i) => Bodies.circle(
      radius + ((i + .5) / slots.length) * (width - size),
      -size,
      radius,
      { friction: .4, frictionAir: .02 },
      12,
    ));

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    Composite.add(engine.world, [
      Bodies.rectangle(width / 2, height + 50, width + 200, 100, walls),
      Bodies.rectangle(-50, height / 2, 100, height + 200, walls),
      Bodies.rectangle(width + 50, height / 2, 100, height + 200, walls),
    ]);

    let decoded = false;
    let disposed = false;
    let visible = false;
    let active = 0;
    let elapsed = 0;
    let last = 0;
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;
    const schedule = () => {
      if (decoded && visible && !frame) frame = requestAnimationFrame(update);
    };
    const update = (now: number) => {
      frame = 0;
      const delay = last ? now - last : step;
      if (delay < step - 1) {
        schedule();
        return;
      }
      last = now - Math.max(0, Math.min(delay - step, step - 1));
      elapsed += step;

      const due = Math.min(bodies.length, Math.floor(elapsed / 110) + 1);
      while (active < due) Composite.add(engine.world, bodies[active++]);

      if (pointer) {
        for (let i = 0; i < active; i++) {
          const body = bodies[i];
          const x = body.position.x - pointer.x;
          const y = body.position.y - pointer.y;
          const distance = Math.hypot(x, y);
          if (distance > .01 && distance < size * 1.5) {
            const force = .0011 * body.mass * (1 - distance / (size * 1.5)) / distance;
            Sleeping.set(body, false);
            Body.applyForce(body, body.position, { x: x * force, y: y * force });
          }
        }
        pointer = null;
      }

      Engine.update(engine, step);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      for (let i = 0; i < active; i++) {
        const body = bodies[i];
        if (body.speed > size) {
          const scale = size / body.speed;
          Body.setVelocity(body, { x: body.velocity.x * scale, y: body.velocity.y * scale });
        }
        const { x, y } = body.position;
        const limitedX = Math.max(radius, Math.min(width - radius, x));
        const limitedY = Math.max(-size * 2, Math.min(height - radius, y));
        if (Math.abs(x - limitedX) > 2 || Math.abs(y - limitedY) > 2) {
          Body.setPosition(body, { x: limitedX, y: limitedY });
          Body.setVelocity(body, { x: 0, y: 0 });
        }
        const slot = slots[i];
        context.setTransform(dpr, 0, 0, dpr, body.position.x * dpr, body.position.y * dpr);
        context.rotate(body.angle);
        context.drawImage(atlas, (slot % columns) * cell, Math.floor(slot / columns) * cell,
          cell, cell, -radius, -radius, size, size);
      }

      if (active < bodies.length || bodies.some((body) => !body.isSleeping)) {
        schedule();
      } else {
        last = 0;
        canvas.dataset.physicsSettled = '';
        canvas.dataset.visibleLogos = String(bodies.filter(({ position: { x, y } }) =>
          x >= radius - 2 && x <= width - radius + 2 && y >= radius - 2 && y <= height - radius + 2,
        ).length);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
        pointer = null;
      } else if (canvas.dataset.physicsSettled === undefined) {
        schedule();
      }
    });
    observer.observe(canvas);

    const nudge = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const bounds = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      delete canvas.dataset.physicsSettled;
      schedule();
    };
    canvas.addEventListener('pointermove', nudge, { passive: true });

    void atlas.decode().then(() => {
      if (disposed) return;
      decoded = true;
      onReady(width);
      schedule();
    }).catch(() => {
      // The static logo grid stays visible if the atlas cannot load.
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('pointermove', nudge);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, [onReady, slots, width]);

  return <canvas ref={ref} data-physics-canvas aria-hidden="true" />;
}
