import { useEffect, useRef } from 'react';

interface PullCordProps {
  mode: 'dark' | 'light';
  onToggleMode: () => void;
}

/**
 * Interactive Verlet-physics braided pull cord with turned walnut teardrop knob
 * suspended from the top-right edge to toggle Dark Charcoal <-> Warm Stone mode.
 */
export function PullCord({ mode, onToggleMode }: PullCordProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hitRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef(onToggleMode);

  useEffect(() => {
    toggleRef.current = onToggleMode;
  }, [onToggleMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hit = hitRef.current;
    const wrap = containerRef.current;
    if (!canvas || !hit || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isNarrow = () => window.innerWidth < 640;

    let W = 120;
    let H = 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const N = 13;
    const segLen = () => (isNarrow() ? 14 : 18);
    const anchorX = () => (isNarrow() ? W - 26 : W - 40);
    const anchorY = -6;

    interface Pt {
      x: number;
      y: number;
      ox: number;
      oy: number;
    }

    const pts: Pt[] = Array.from({ length: N + 1 }, (_, i) => ({
      x: anchorX(),
      y: anchorY + i * segLen(),
      ox: anchorX(),
      oy: anchorY + i * segLen(),
    }));

    const measure = () => {
      const rect = wrap.getBoundingClientRect();
      const nextW = Math.max(96, Math.round(rect.width));
      const nextH = Math.max(260, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (nextW !== W || nextH !== H || nextDpr !== dpr || canvas.width === 0) {
        W = nextW;
        H = nextH;
        dpr = nextDpr;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts[0].x = anchorX();
      pts[0].ox = anchorX();
    };
    measure();
    // Initial gentle pendulum sway so cord renders and settles naturally
    pts[N].x += 12;

    let grabbing = false;
    let pullStartY = 0;
    let pulledEnough = false;
    let pointerX = 0;
    let pointerY = 0;
    let lastBrush: { x: number; y: number } | null = null;
    let settled = false;
    let rafId = 0;

    const localCoords = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const wake = () => {
      if (settled) {
        settled = false;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const p = localCoords(e);
      if (grabbing) {
        pointerX = p.x;
        pointerY = p.y;
        if (p.y - pullStartY > 24) pulledEnough = true;
        wake();
        return;
      }
      if (e.pointerType !== 'mouse') return;
      if (p.x < -15 || p.y < -15 || p.x > W + 15 || p.y > H + 15) {
        lastBrush = null;
        return;
      }
      if (lastBrush) {
        const vx = p.x - lastBrush.x;
        const vy = p.y - lastBrush.y;
        for (let i = 2; i <= N; i++) {
          const q = pts[i];
          const dist = Math.hypot(q.x - p.x, q.y - p.y);
          if (dist < 20) {
            const f = (1 - dist / 20) * 0.35;
            q.x += vx * f;
            q.y += vy * f * 0.45;
            wake();
          }
        }
      }
      lastBrush = p;
    };

    const onHitDown = (e: PointerEvent) => {
      e.preventDefault();
      const p = localCoords(e);
      grabbing = true;
      pulledEnough = false;
      pullStartY = p.y;
      pointerX = p.x;
      pointerY = p.y;
      hit.setPointerCapture(e.pointerId);
      wake();
    };

    const onHitUp = () => {
      if (!grabbing) return;
      grabbing = false;
      if (pulledEnough) {
        toggleRef.current();
      }
    };

    const onClick = () => {
      if (!pulledEnough) {
        // Gentle pull impulse when clicked directly
        pts[N].y += 22;
        pts[N].x -= 6;
        wake();
        toggleRef.current();
      }
    };

    const drawKnob = (x: number, y: number, ang: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang - Math.PI / 2);
      const scale = isNarrow() ? 0.95 : 1.12;
      ctx.scale(scale, scale);

      // Soft drop shadow
      ctx.save();
      ctx.translate(4, 6);
      ctx.fillStyle = `rgba(0, 0, 0, ${mode === 'dark' ? 0.5 : 0.22})`;
      ctx.beginPath();
      ctx.moveTo(-3.1, 6.2);
      ctx.bezierCurveTo(-3.6, 10.5, -9.6, 13.5, -9.6, 22.5);
      ctx.bezierCurveTo(-9.6, 30.5, -5.4, 35, 0, 35);
      ctx.bezierCurveTo(5.4, 35, 9.6, 30.5, 9.6, 22.5);
      ctx.bezierCurveTo(9.6, 13.5, 3.6, 10.5, 3.1, 6.2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Brass ferrule
      const fg = ctx.createLinearGradient(-3.6, 0, 3.6, 0);
      fg.addColorStop(0, '#5b4a2c');
      fg.addColorStop(0.3, '#e8d59e');
      fg.addColorStop(0.55, '#b0924f');
      fg.addColorStop(1, '#4a3a1f');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.roundRect(-3.5, -0.6, 7, 7.6, 1.2);
      ctx.fill();

      // Turned walnut wood teardrop body
      ctx.beginPath();
      ctx.moveTo(-3.1, 6.2);
      ctx.bezierCurveTo(-3.6, 10.5, -9.6, 13.5, -9.6, 22.5);
      ctx.bezierCurveTo(-9.6, 30.5, -5.4, 35, 0, 35);
      ctx.bezierCurveTo(5.4, 35, 9.6, 30.5, 9.6, 22.5);
      ctx.bezierCurveTo(9.6, 13.5, 3.6, 10.5, 3.1, 6.2);
      ctx.closePath();

      const bg = ctx.createLinearGradient(-9.6, 0, 9.6, 0);
      bg.addColorStop(0, '#24150c');
      bg.addColorStop(0.22, '#6b3f22');
      bg.addColorStop(0.4, '#a8693d');
      bg.addColorStop(0.58, '#7c4828');
      bg.addColorStop(0.85, '#3b2213');
      bg.addColorStop(1, '#1d110a');
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.strokeStyle = 'rgba(232, 200, 145, 0.35)';
      ctx.lineWidth = 0.7;
      ctx.stroke();

      // Highlight sheen on walnut
      const hl = ctx.createRadialGradient(-3.4, 17, 0.5, -3.4, 17, 9);
      hl.addColorStop(0, 'rgba(255, 226, 190, 0.42)');
      hl.addColorStop(1, 'rgba(255, 226, 190, 0)');
      ctx.fillStyle = hl;
      ctx.fillRect(-10, 6, 20, 30);

      ctx.restore();
    };

    const tick = () => {
      const len = segLen();
      const ax = anchorX();
      pts[0].x = ax;
      pts[0].y = anchorY;

      let motionEnergy = 0;

      if (!reduced) {
        for (let i = 1; i <= N; i++) {
          const p = pts[i];
          const vx = (p.x - p.ox) * 0.965;
          const vy = (p.y - p.oy) * 0.965;
          p.ox = p.x;
          p.oy = p.y;
          p.x += vx;
          p.y += vy + 0.52;
          motionEnergy += Math.abs(vx) + Math.abs(vy);
        }

        if (grabbing) {
          pts[N].x = pointerX;
          pts[N].y = Math.min(H - 42, Math.max(40, pointerY));
          motionEnergy += 2;
        }

        for (let iter = 0; iter < 6; iter++) {
          pts[0].x = ax;
          pts[0].y = anchorY;
          for (let i = 0; i < N; i++) {
            const a = pts[i];
            const b = pts[i + 1];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const d = Math.hypot(dx, dy) || 0.001;
            const diff = (d - len) / d;
            if (i === 0) {
              b.x -= dx * diff;
              b.y -= dy * diff;
            } else {
              a.x += dx * diff * 0.5;
              a.y += dy * diff * 0.5;
              b.x -= dx * diff * 0.5;
              b.y -= dy * diff * 0.5;
            }
          }
        }
      }

      // Draw braided cord
      ctx.clearRect(0, 0, W, H);

      // Cord shadow
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0].x + 3, pts[0].y + 4);
      for (let i = 1; i <= N; i++) {
        ctx.lineTo(pts[i].x + 3, pts[i].y + 4);
      }
      ctx.strokeStyle = `rgba(0, 0, 0, ${mode === 'dark' ? 0.35 : 0.14})`;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      // Main cord fiber
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i <= N; i++) {
        ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.strokeStyle = mode === 'dark' ? '#d8cfc4' : '#b7aa9b';
      ctx.lineWidth = 2.8;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Subtle braid weave ticks
      ctx.strokeStyle = mode === 'dark' ? 'rgba(60, 48, 38, 0.45)' : 'rgba(70, 56, 44, 0.35)';
      ctx.lineWidth = 1;
      for (let i = 0; i < N; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        ctx.beginPath();
        ctx.moveTo(mx - 1.3, my - 1.5);
        ctx.lineTo(mx + 1.3, my + 1.5);
        ctx.stroke();
      }

      const tail = pts[N];
      const prev = pts[N - 1];
      const ang = Math.atan2(tail.y - prev.y, tail.x - prev.x);
      drawKnob(tail.x, tail.y, ang);

      // Position invisible accessible hit button directly over knob
      hit.style.transform = `translate(${(tail.x - 20).toFixed(1)}px, ${(tail.y - 4).toFixed(1)}px)`;

      if (!grabbing && motionEnergy < 0.04) {
        settled = true;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onResize = () => {
      measure();
      wake();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);
    hit.addEventListener('pointerdown', onHitDown);
    hit.addEventListener('pointerup', onHitUp);
    hit.addEventListener('pointercancel', onHitUp);
    hit.addEventListener('click', onClick);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      hit.removeEventListener('pointerdown', onHitDown);
      hit.removeEventListener('pointerup', onHitUp);
      hit.removeEventListener('pointercancel', onHitUp);
      hit.removeEventListener('click', onClick);
    };
  }, [mode]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed top-0 right-0 z-[55] h-[270px] w-[96px] sm:h-[330px] sm:w-[120px]"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full" />
      <button
        ref={hitRef}
        type="button"
        role="switch"
        aria-checked={mode === 'dark'}
        aria-label={mode === 'dark' ? 'Switch to light mode (pull the cord)' : 'Switch to dark mode (pull the cord)'}
        title="Pull or click cord to toggle Dark / Light theme"
        data-cursor="PULL"
        className="pointer-events-auto absolute top-0 left-0 h-12 w-10 cursor-grab rounded-full bg-transparent active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-blue-400"
      />
    </div>
  );
}
