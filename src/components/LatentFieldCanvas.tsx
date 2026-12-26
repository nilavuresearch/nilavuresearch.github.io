import { useEffect, useRef } from "react";

interface LatentNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isConcept: boolean;
}

/**
 * Ambient continuous latent-field background canvas.
 * Evokes post-LLM concept vectors & smooth lunar geometry without distracting sci-fi noise.
 */
export function LatentFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let nodes: LatentNode[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(54, Math.max(22, Math.floor((width * height) / 22000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: idx % 6 === 0 ? 2.1 : 1.15,
        isConcept: idx % 6 === 0,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const maxEdge = 152;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reducedMotion) {
          a.x += a.vx;
          a.y += a.vy;

          if (pointer.active) {
            const dx = pointer.x - a.x;
            const dy = pointer.y - a.y;
            const d = Math.hypot(dx, dy);
            if (d > 24 && d < 180) {
              a.x += (dx / d) * 0.08;
              a.y += (dy / d) * 0.08;
            }
          }

          if (a.x < -16) a.x = width + 16;
          if (a.x > width + 16) a.x = -16;
          if (a.y < -16) a.y = height + 16;
          if (a.y > height + 16) a.y = -16;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxEdge) {
            const alpha = (1 - dist / maxEdge) * 0.2;
            const rgb = a.isConcept || b.isConcept ? "96, 165, 250" : "165, 180, 252";
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = a.isConcept && b.isConcept ? 1.05 : 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.isConcept
          ? "rgba(219, 234, 254, 0.72)"
          : "rgba(147, 197, 253, 0.42)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= width && pointer.y <= height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    let timer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        cancelAnimationFrame(rafId);
        init();
        draw();
      }, 140);
    };

    init();
    draw();
    window.addEventListener("resize", onResize);
    if (!reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-65"
    />
  );
}
