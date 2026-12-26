import { useEffect, useRef } from "react";

interface Crater {
  x: number;
  y: number;
  r: number;
  depth: number;
}

interface LunarEclipseProps {
  /** 0 = crisp crescent / grazing rim, 1 = advanced eclipse shadow progression */
  scrollProgress: number;
}

/** Deterministic PRNG so the lunar topography looks identical and crafted every visit */
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Museum-grade procedural lunar eclipse renderer.
 * Features Lambertian sphere shading, limb darkening, maria albedo patches,
 * and crater-rim micro-shadows that pop dramatically near the shifting terminator.
 */
export function LunarEclipse({ scrollProgress }: LunarEclipseProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(scrollProgress);
  const pointerRef = useRef({ x: 0.25, y: -0.15, tx: 0.25, ty: -0.15 });

  useEffect(() => {
    progressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rand = mulberry32(20261225);

    // Generate maria basins (darker basaltic plains)
    const maria = Array.from({ length: 14 }, () => {
      const ang = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * 0.72;
      return {
        x: Math.cos(ang) * dist,
        y: Math.sin(ang) * dist,
        rx: 0.14 + rand() * 0.24,
        ry: 0.12 + rand() * 0.2,
        rot: rand() * Math.PI,
        alpha: 0.16 + rand() * 0.22,
      };
    });

    // Generate curated crater field (mix of major basins + micro-craters)
    const craters: Crater[] = [];
    for (let i = 0; i < 62; i++) {
      const ang = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * 0.92;
      const isMajor = i < 10;
      craters.push({
        x: Math.cos(ang) * dist,
        y: Math.sin(ang) * dist,
        r: isMajor ? 0.065 + rand() * 0.065 : 0.012 + rand() * 0.036,
        depth: isMajor ? 0.9 : 0.5 + rand() * 0.4,
      });
    }

    // Offscreen low-noise micro-grain surface cache for photoreal regolith texture
    const size = 560;
    const center = size / 2;
    const R = size * 0.42;

    const surfaceCanvas = document.createElement("canvas");
    surfaceCanvas.width = size;
    surfaceCanvas.height = size;
    const sCtx = surfaceCanvas.getContext("2d");
    if (sCtx) {
      sCtx.save();
      sCtx.beginPath();
      sCtx.arc(center, center, R, 0, Math.PI * 2);
      sCtx.clip();

      // Base lunar regolith silver-ash tone
      sCtx.fillStyle = "#b9c2cf";
      sCtx.fillRect(0, 0, size, size);

      // Soft organic basalt maria patches (multi-lobed, heavily feathered — never sharp circles)
      sCtx.save();
      sCtx.filter = "blur(18px)";
      for (const m of maria) {
        sCtx.save();
        sCtx.translate(center + m.x * R, center + m.y * R);
        sCtx.rotate(m.rot);
        sCtx.scale(1, m.ry / m.rx);
        const mg = sCtx.createRadialGradient(0, 0, 0, 0, 0, m.rx * R * 1.15);
        mg.addColorStop(0, `rgba(42, 48, 58, ${m.alpha * 1.1})`);
        mg.addColorStop(0.55, `rgba(54, 62, 74, ${m.alpha * 0.6})`);
        mg.addColorStop(1, "rgba(54, 62, 74, 0)");
        sCtx.fillStyle = mg;
        sCtx.beginPath();
        sCtx.arc(0, 0, m.rx * R * 1.15, 0, Math.PI * 2);
        sCtx.fill();
        sCtx.restore();
      }
      sCtx.filter = "none";
      sCtx.restore();

      // Subtle rayed bright ejecta patches for authentic lunar albedo contrast
      sCtx.save();
      sCtx.filter = "blur(14px)";
      for (let i = 0; i < 6; i++) {
        const ang = rand() * Math.PI * 2;
        const dist = rand() * 0.65;
        const rr = (0.08 + rand() * 0.14) * R;
        const rx = center + Math.cos(ang) * dist * R;
        const ry = center + Math.sin(ang) * dist * R;
        const rg = sCtx.createRadialGradient(rx, ry, 0, rx, ry, rr);
        rg.addColorStop(0, "rgba(244, 246, 250, 0.22)");
        rg.addColorStop(1, "rgba(244, 246, 250, 0)");
        sCtx.fillStyle = rg;
        sCtx.beginPath();
        sCtx.arc(rx, ry, rr, 0, Math.PI * 2);
        sCtx.fill();
      }
      sCtx.filter = "none";
      sCtx.restore();

      // Fine regolith speckle texture (subtle photographic grain)
      const imgData = sCtx.getImageData(0, 0, size, size);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] === 0) continue;
        const n = (rand() - 0.5) * 18;
        d[i] = Math.min(255, Math.max(0, d[i] + n));
        d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + n));
        d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + n));
      }
      sCtx.putImageData(imgData, 0, 0);
      sCtx.restore();
    }

    let rafId = 0;

    const render = () => {
      const p = pointerRef.current;
      if (!reducedMotion) {
        p.x += (p.tx - p.x) * 0.055;
        p.y += (p.ty - p.y) * 0.055;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssSize = Math.min(canvas.parentElement?.clientWidth || 640, 760);
      if (canvas.width !== Math.round(cssSize * dpr)) {
        canvas.width = Math.round(cssSize * dpr);
        canvas.height = Math.round(cssSize * dpr);
      }

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const radius = w * 0.41;

      ctx.clearRect(0, 0, w, h);

      // Compute directional grazing light angle from scroll progress + pointer
      const scrollPhase = progressRef.current; // 0..1
      const lightAngle = -0.35 + scrollPhase * 1.15 + p.x * 0.35;
      const lx = Math.cos(lightAngle);
      const ly = -0.22 + p.y * 0.3 + scrollPhase * 0.14;
      const lLen = Math.hypot(lx, ly);
      const dirX = lx / lLen;
      const dirY = ly / lLen;

      // 1. Whisper-subtle atmospheric corona halo (NO neon glow)
      const corona = ctx.createRadialGradient(
        cx - dirX * radius * 0.25,
        cy + dirY * radius * 0.25,
        radius * 0.88,
        cx,
        cy,
        radius * 1.24
      );
      corona.addColorStop(0, "rgba(216, 224, 235, 0.22)");
      corona.addColorStop(0.28, "rgba(200, 169, 106, 0.06)");
      corona.addColorStop(0.65, "rgba(216, 224, 235, 0.025)");
      corona.addColorStop(1, "rgba(7, 9, 13, 0)");
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // 2. Crisp concentric instrument orbit arcs
      ctx.save();
      ctx.strokeStyle = "rgba(216, 224, 235, 0.12)";
      ctx.lineWidth = Math.max(1, dpr * 0.75);
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.09, -Math.PI * 0.85, Math.PI * 0.42);
      ctx.stroke();

      ctx.strokeStyle = "rgba(200, 169, 106, 0.22)";
      ctx.setLineDash([dpr * 3, dpr * 6]);
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.18, -Math.PI * 0.65, Math.PI * 0.6);
      ctx.stroke();
      ctx.restore();

      // 3. Draw lunar body clipped to sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Subtle parallax pan on textured regolith surface
      const panX = p.x * radius * 0.04;
      const panY = p.y * radius * 0.04;
      ctx.drawImage(
        surfaceCanvas,
        cx - radius * 1.08 + panX,
        cy - radius * 1.08 + panY,
        radius * 2.16,
        radius * 2.16
      );

      // 4. Photoreal feathered crater bowls & grazing catch-lit rims along the terminator
      for (const c of craters) {
        const px = cx + c.x * radius + panX;
        const py = cy + c.y * radius + panY;
        const cr = c.r * radius;

        const nx = c.x;
        const ny = c.y;
        const dot = nx * -dirX + ny * dirY;
        const terminatorWeight = Math.exp(-Math.pow((dot + 0.14) / 0.52, 2));
        const shadowAlpha = (0.045 + terminatorWeight * 0.24) * c.depth;
        const rimAlpha = (0.03 + terminatorWeight * 0.22) * c.depth;

        // Soft elliptical depression gradient (foreshortened subtly toward limb)
        const foreshorten = Math.max(0.58, Math.sqrt(Math.max(0.08, 1 - c.x * c.x * 0.45 - c.y * c.y * 0.45)));
        const angle = Math.atan2(c.y, c.x);

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(angle);
        ctx.scale(foreshorten, 1);

        const bowl = ctx.createRadialGradient(cr * 0.2, 0, cr * 0.1, 0, 0, cr);
        bowl.addColorStop(0, `rgba(18, 22, 30, ${shadowAlpha.toFixed(3)})`);
        bowl.addColorStop(0.72, `rgba(28, 34, 44, ${(shadowAlpha * 0.45).toFixed(3)})`);
        bowl.addColorStop(1, "rgba(28, 34, 44, 0)");
        ctx.fillStyle = bowl;
        ctx.beginPath();
        ctx.arc(0, 0, cr, 0, Math.PI * 2);
        ctx.fill();

        const rim = ctx.createRadialGradient(-cr * 0.16, 0, cr * 0.58, -cr * 0.08, 0, cr * 1.05);
        rim.addColorStop(0, "rgba(241, 245, 249, 0)");
        rim.addColorStop(0.75, `rgba(244, 247, 252, ${rimAlpha.toFixed(3)})`);
        rim.addColorStop(1, "rgba(241, 245, 249, 0)");
        ctx.fillStyle = rim;
        ctx.beginPath();
        ctx.arc(0, 0, cr * 1.05, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 5. Spherical limb darkening & grazing eclipse terminator shadow
      const lightX = cx - dirX * radius * 0.85;
      const lightY = cy + dirY * radius * 0.42;
      const shadowGrad = ctx.createRadialGradient(
        lightX,
        lightY,
        radius * 0.1,
        cx + dirX * radius * 0.35,
        cy - dirY * radius * 0.15,
        radius * 1.48
      );
      shadowGrad.addColorStop(0, "rgba(255, 255, 255, 0.24)");
      shadowGrad.addColorStop(0.28, "rgba(216, 224, 235, 0.04)");
      shadowGrad.addColorStop(0.56, "rgba(9, 12, 18, 0.72)");
      shadowGrad.addColorStop(0.74, "rgba(6, 8, 12, 0.94)");
      shadowGrad.addColorStop(1, "rgba(5, 7, 10, 0.99)");
      ctx.fillStyle = shadowGrad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // 6. Subtle moving eclipse penumbra crescent controlled by scroll
      const eclipseOffset = radius * (1.28 - scrollPhase * 0.92);
      const eclipseGrad = ctx.createRadialGradient(
        cx + eclipseOffset * 0.92,
        cy - radius * 0.08,
        radius * 0.72,
        cx + eclipseOffset * 0.92,
        cy - radius * 0.08,
        radius * 1.08
      );
      eclipseGrad.addColorStop(0, "rgba(7, 9, 13, 0.96)");
      eclipseGrad.addColorStop(0.84, "rgba(7, 9, 13, 0.82)");
      eclipseGrad.addColorStop(1, "rgba(7, 9, 13, 0)");
      ctx.fillStyle = eclipseGrad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // 7. Delicate illuminated rim highlight on the left edge
      ctx.beginPath();
      ctx.arc(cx, cy, radius - dpr * 0.5, Math.PI * 0.52, Math.PI * 1.48);
      ctx.strokeStyle = "rgba(232, 238, 246, 0.48)";
      ctx.lineWidth = Math.max(1, dpr * 1.15);
      ctx.stroke();

      ctx.restore();

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      pointerRef.current.tx = Math.max(-1, Math.min(1, nx));
      pointerRef.current.ty = Math.max(-1, Math.min(1, ny));
    };

    render();
    if (!reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-auto w-full select-none"
      aria-hidden="true"
    />
  );
}
