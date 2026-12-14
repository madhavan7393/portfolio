"use client";

import React, { useEffect, useRef } from "react";
import Matter from "matter-js";
import { workshopAudio, type PropMaterial } from "@/lib/workshopAudio";

export interface FallingPropItem {
  src: string;
  alt: string;
  size: number;
  material?: PropMaterial;
}

interface FallingPropsPhysicsProps {
  items: FallingPropItem[];
  active: boolean;
}

/**
 * React Bits Falling-Text-style 2D rigid-body physics sandbox powered by Matter.js:
 * drops all props with gravity when triggered, bounces & collides on the footer floor,
 * and lets visitors grab & throw props with their cursor.
 */
export function FallingPropsPhysics({ items, active }: FallingPropsPhysicsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!active || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.05, scale: 0.001 },
    });

    const wallThickness = 60;
    const floor = Matter.Bodies.rectangle(
      width / 2,
      height + wallThickness / 2 - 4,
      width + 200,
      wallThickness,
      { isStatic: true, restitution: 0.45, friction: 0.6 }
    );
    const leftWall = Matter.Bodies.rectangle(
      -wallThickness / 2,
      height / 2,
      wallThickness,
      height * 3,
      { isStatic: true }
    );
    const rightWall = Matter.Bodies.rectangle(
      width + wallThickness / 2,
      height / 2,
      wallThickness,
      height * 3,
      { isStatic: true }
    );

    const bodies = items.map((item, i) => {
      const spreadX = ((i + 0.8) / (items.length + 0.6)) * (width * 0.72) + width * 0.06;
      const startY = -60 - (i % 4) * 55;
      const radius = item.size * 0.42;

      return Matter.Bodies.circle(spreadX, startY, radius, {
        restitution: 0.58,
        friction: 0.35,
        frictionAir: 0.012,
        density: 0.002,
        angle: (Math.random() - 0.5) * 0.7,
      });
    });

    // Give each body a slight initial horizontal & angular kick so they scatter naturally
    bodies.forEach((b, idx) => {
      Matter.Body.setVelocity(b, {
        x: (idx % 2 === 0 ? 1 : -1) * (1.2 + Math.random() * 1.8),
        y: Math.random() * 1.5,
      });
      Matter.Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.08);
    });

    const mouse = Matter.Mouse.create(container);
    // Allow normal page wheel scrolling over the physics container
    const mouseAny = mouse as unknown as { mousewheel?: EventListener };
    if (mouseAny.mousewheel) {
      container.removeEventListener("wheel", mouseAny.mousewheel);
    }

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.22,
        render: { visible: false },
      },
    });

    Matter.World.add(engine.world, [floor, leftWall, rightWall, ...bodies, mouseConstraint]);

    const getMaterialForBody = (body: Matter.Body | null | undefined): PropMaterial => {
      if (!body) return "wood";
      const idx = bodies.indexOf(body);
      return (idx >= 0 ? items[idx]?.material : undefined) ?? "wood";
    };

    const handleStartDrag = (e: Matter.IEvent<Matter.MouseConstraint> & { body?: Matter.Body }) => {
      workshopAudio.playPropSound(getMaterialForBody(e.body), 0.85);
    };

    const handleEndDrag = (e: Matter.IEvent<Matter.MouseConstraint> & { body?: Matter.Body }) => {
      workshopAudio.playPropSound(getMaterialForBody(e.body), 0.5);
    };

    Matter.Events.on(mouseConstraint, "startdrag", handleStartDrag);
    Matter.Events.on(mouseConstraint, "enddrag", handleEndDrag);

    const lastCollisionByBody = new WeakMap<Matter.Body, number>();
    let windowStart = 0;
    let windowCount = 0;

    const handleCollisionStart = (e: Matter.IEventCollision<Matter.Engine>) => {
      const now = performance.now();
      if (now - windowStart > 80) {
        windowStart = now;
        windowCount = 0;
      }

      for (const pair of e.pairs) {
        if (windowCount >= 6) break;
        const { bodyA, bodyB } = pair;
        const speed = Math.hypot(
          bodyA.velocity.x - bodyB.velocity.x,
          bodyA.velocity.y - bodyB.velocity.y
        );
        if (speed < 1.5) continue;

        const idxA = bodies.indexOf(bodyA);
        const idxB = bodies.indexOf(bodyB);
        if (idxA < 0 && idxB < 0) continue;

        const lastA = lastCollisionByBody.get(bodyA) ?? 0;
        const lastB = lastCollisionByBody.get(bodyB) ?? 0;
        if (now - lastA < 80 && now - lastB < 80) continue;

        const intensity = Math.min(1, Math.max(0.15, (speed - 1.5) / 14));

        if (idxA >= 0 && now - lastA >= 80) {
          lastCollisionByBody.set(bodyA, now);
          workshopAudio.playPropSound(items[idxA]?.material ?? "wood", intensity);
          windowCount++;
        }
        if (idxB >= 0 && now - lastB >= 80 && windowCount < 6) {
          lastCollisionByBody.set(bodyB, now);
          workshopAudio.playPropSound(items[idxB]?.material ?? "wood", intensity * 0.8);
          windowCount++;
        }
      }
    };

    Matter.Events.on(engine, "collisionStart", handleCollisionStart);

    // Android gyroscope tilt (left/right gravity) & shake-to-bounce
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null) return;
      const clamped = Math.max(-45, Math.min(45, e.gamma));
      engine.gravity.x = clamped / 32;
    };

    let lastShake = 0;
    const handleMotion = (e: DeviceMotionEvent) => {
      const acc = e.accelerationIncludingGravity;
      if (!acc) return;
      const mag = Math.abs(acc.x ?? 0) + Math.abs(acc.y ?? 0) + Math.abs(acc.z ?? 0);
      const now = performance.now();
      if (mag > 20 && now - lastShake > 380) {
        lastShake = now;
        bodies.forEach((b) => {
          Matter.Body.setVelocity(b, {
            x: (Math.random() - 0.5) * 8,
            y: -(4 + Math.random() * 5),
          });
          Matter.Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.16);
        });
      }
    };

    window.addEventListener("deviceorientation", handleOrientation);
    window.addEventListener("devicemotion", handleMotion);

    let rafId = 0;
    let lastTime = performance.now();
    let lastSlideSound = 0;

    const tick = (now: number) => {
      const delta = Math.min(32, now - lastTime);
      lastTime = now;
      Matter.Engine.update(engine, delta);

      const dragged = mouseConstraint.body;
      if (dragged && now - lastSlideSound > 130) {
        const speed = Math.hypot(dragged.velocity.x, dragged.velocity.y);
        if (speed > 4.5) {
          lastSlideSound = now;
          workshopAudio.playPropSlide(Math.min(1, speed / 18));
        }
      }

      bodies.forEach((body, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;
        const half = items[idx].size / 2;
        el.style.transform = `translate3d(${body.position.x - half}px, ${body.position.y - half}px, 0) rotate(${body.angle}rad)`;
        el.style.opacity = "0.96";
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      Matter.Events.off(mouseConstraint, "startdrag", handleStartDrag);
      Matter.Events.off(mouseConstraint, "enddrag", handleEndDrag);
      Matter.Events.off(engine, "collisionStart", handleCollisionStart);
      window.removeEventListener("deviceorientation", handleOrientation);
      window.removeEventListener("devicemotion", handleMotion);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, [active, items]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="block absolute inset-0 z-20 overflow-hidden select-none pointer-events-auto cursor-grab active:cursor-grabbing"
    >
      {items.map((item, idx) => (
        <div
          key={item.src}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          style={{
            width: item.size,
            height: item.size,
            opacity: 0,
            willChange: "transform",
          }}
          className="absolute top-0 left-0 flex items-center justify-center pointer-events-none"
        >
          <img
            src={item.src}
            alt={item.alt}
            draggable={false}
            className="w-full h-full object-contain drop-shadow-[0_16px_26px_rgba(0,0,0,0.95)]"
          />
        </div>
      ))}
    </div>
  );
}
