"use client";

import { useEffect, useRef } from "react";
import Matter from "matter-js";

interface GravityControllerProps {
  isActive: boolean;
  children: React.ReactNode;
  selector?: string; // CSS selector for elements that should be affected by gravity
}

export function GravityController({ isActive, children, selector = ".gravity-item" }: GravityControllerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const bodiesMapRef = useRef<Map<HTMLElement, { body: Matter.Body, width: number, height: number }>>(new Map());
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isActive || !containerRef.current) return;

    const container = containerRef.current;
    const elements = Array.from(container.querySelectorAll<HTMLElement>(selector));
    if (elements.length === 0) return;

    // Initialize Physics Engine
    const engine = Matter.Engine.create();
    const world = engine.world;
    engineRef.current = engine;

    // Create boundaries
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    const ground = Matter.Bodies.rectangle(width / 2, height + 50, width, 100, { isStatic: true });
    const wallLeft = Matter.Bodies.rectangle(-50, height / 2, 100, height, { isStatic: true });
    const wallRight = Matter.Bodies.rectangle(width + 50, height / 2, 100, height, { isStatic: true });
    const ceiling = Matter.Bodies.rectangle(width / 2, -1000, width, 100, { isStatic: true }); // Very high ceiling

    Matter.World.add(world, [ground, wallLeft, wallRight, ceiling]);

    // Create bodies for elements
    // Cache dimensions to avoid layout thrashing during requestAnimationFrame
    const bodiesMap = new Map<HTMLElement, { body: Matter.Body, width: number, height: number }>();
    const bodies: Matter.Body[] = [];

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      
      // Calculate center position
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      // Make element absolute so we can transform it
      el.style.position = 'fixed';
      el.style.top = '0px';
      el.style.left = '0px';
      el.style.width = `${rect.width}px`;
      el.style.height = `${rect.height}px`;
      el.style.margin = '0';
      el.style.zIndex = '50';

      const body = Matter.Bodies.rectangle(x, y, rect.width, rect.height, {
        restitution: 0.4, // Less bouncy, more solid
        friction: 0.8,
        frictionAir: 0.02, // Add some air friction for smoothness
        density: 0.005,
      });

      bodiesMap.set(el, { body, width: rect.width, height: rect.height });
      bodies.push(body);
    });

    Matter.World.add(world, bodies);
    bodiesMapRef.current = bodiesMap;

    // Add mouse interaction
    const mouse = Matter.Mouse.create(container);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: {
          visible: false
        }
      }
    });
    Matter.World.add(world, mouseConstraint);

    // Run the engine
    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);
    runnerRef.current = runner;

    // Render Loop (sync DOM with Matter.js bodies)
    const updateDOM = () => {
      bodiesMap.forEach(({ body, width, height }, el) => {
        if (!document.body.contains(el)) {
          // Element was removed from DOM (e.g. deleted), remove its physics body
          Matter.World.remove(world, body);
          bodiesMap.delete(el);
          return;
        }
        // Use translate3d to enforce GPU acceleration and cache width/height to avoid layout thrashing
        el.style.transform = `translate3d(${body.position.x - width / 2}px, ${body.position.y - height / 2}px, 0) rotate(${body.angle}rad)`;
      });
      rafRef.current = requestAnimationFrame(updateDOM);
    };
    updateDOM();

    return () => {
      // Cleanup
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      Matter.Runner.stop(runner);
      Matter.Mouse.clearSourceEvents(mouse);
      Matter.World.clear(world, false);
      Matter.Engine.clear(engine);
      // Reset DOM elements
      bodiesMap.forEach((_, el) => {
        el.style.position = '';
        el.style.top = '';
        el.style.left = '';
        el.style.width = '';
        el.style.height = '';
        el.style.margin = '';
        el.style.zIndex = '';
        el.style.transform = '';
      });
    };
  }, [isActive, selector]);

  return (
    <div ref={containerRef} className="w-full h-full">
      {children}
    </div>
  );
}
