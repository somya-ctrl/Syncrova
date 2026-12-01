import React, { useEffect, useRef } from "react";

const DotMatrixBackground = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({
    x: -9999,
    y: -9999,
    targetX: -9999,
    targetY: -9999,
    vx: 0,
    vy: 0,
    active: 0,
    targetActive: 0,
    lastRippleTime: 0,
  });
  const ripplesRef = useRef([]);
  const animFrameId = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let spacing = 28;
    let startX = 0;
    let startY = 0;

    // Physics arrays per dot (x/y displacement and velocity)
    let ox = new Float32Array(0);
    let oy = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);

    const buildGrid = () => {
      spacing = width < 640 ? 22 : 28;
      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;
      startX = (width - (cols - 1) * spacing) / 2;
      startY = (height - (rows - 1) * spacing) / 2;

      const count = cols * rows;
      ox = new Float32Array(count);
      oy = new Float32Array(count);
      vx = new Float32Array(count);
      vy = new Float32Array(count);
    };

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      if (width > 0 && height > 0) {
        buildGrid();
      }
    };

    handleResize();

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    const spawnRipple = (x, y, maxRadius = 240, strength = 1) => {
      if (prefersReducedMotion) return;
      const ripples = ripplesRef.current;
      if (ripples.length > 6) ripples.shift();
      ripples.push({
        x,
        y,
        radius: 6,
        maxRadius,
        strength,
        alpha: 0.9,
      });
    };

    // Listen on window so Hero text/buttons/navbar above z-0 never swallow mouse events
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;

      const isInside =
        lx >= -40 &&
        lx <= rect.width + 40 &&
        ly >= -40 &&
        ly <= rect.height + 40;

      const mouse = mouseRef.current;
      if (isInside) {
        if (mouse.targetActive === 0 && mouse.active < 0.05) {
          mouse.x = lx;
          mouse.y = ly;
        }
        const moveDist = Math.hypot(lx - mouse.targetX, ly - mouse.targetY);
        mouse.targetX = lx;
        mouse.targetY = ly;
        mouse.targetActive = 1;

        const now = performance.now();
        if (moveDist > 26 && now - mouse.lastRippleTime > 95) {
          mouse.lastRippleTime = now;
          spawnRipple(lx, ly, 210, 0.55);
        }
      } else {
        mouse.targetActive = 0;
      }
    };

    const onMouseDown = (e) => {
      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      if (lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height) {
        spawnRipple(lx, ly, 320, 1.15);
      }
    };

    const onWindowMouseLeave = () => {
      mouseRef.current.targetActive = 0;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    document.addEventListener("mouseleave", onWindowMouseLeave);

    const render = (time) => {
      if (width === 0 || height === 0) {
        animFrameId.current = requestAnimationFrame(render);
        return;
      }

      const mouse = mouseRef.current;
      const prevX = mouse.x;
      const prevY = mouse.y;

      mouse.active += (mouse.targetActive - mouse.active) * 0.08;
      if (mouse.targetActive > 0) {
        mouse.x += (mouse.targetX - mouse.x) * 0.18;
        mouse.y += (mouse.targetY - mouse.y) * 0.18;
      }
      mouse.vx = mouse.x - prevX;
      mouse.vy = mouse.y - prevY;

      // Update expanding ripples
      const ripples = ripplesRef.current;
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.radius += 4.5;
        const progress = rip.radius / rip.maxRadius;
        rip.alpha = Math.max(0, (1 - progress) * 0.9);
        if (rip.radius >= rip.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      ctx.clearRect(0, 0, width, height);

      const baseRadius = width < 640 ? 1.2 : 1.4;
      const repelRadius = width < 640 ? 125 : 185;

      // Primary ring center and radius
      const cx = width / 2;
      const cy = height * 0.44;

      // Dynamic breathing radius
      const baseR = Math.max(200, Math.min(width * 0.28, 310));
      const ringRadius = baseR + (prefersReducedMotion ? 0 : Math.sin(time * 0.0012) * 6);
      const ringWidth = 48;

      // Secondary faint outer ring
      const ring2Radius = ringRadius + 85;
      const ring2Width = 36;

      // Amber accent cluster center (left of center)
      const amberCenterX = cx - ringRadius * 0.62;
      const amberCenterY = cy + 12;
      const amberRadius = 64;

      const springK = 0.1;
      const damping = 0.78;
      const maxOffset = 34;

      for (let r = 0; r < rows; r++) {
        const by = startY + r * spacing;

        for (let c = 0; c < cols; c++) {
          const bx = startX + c * spacing;
          const idx = r * cols + c;

          let fx = 0;
          let fy = 0;
          let mouseIntensity = 0;
          let rippleIntensity = 0;

          if (!prefersReducedMotion) {
            // Mouse repulsion + directional wake
            if (mouse.active > 0.01) {
              const curX = bx + ox[idx];
              const curY = by + oy[idx];
              const mdx = curX - mouse.x;
              const mdy = curY - mouse.y;
              const md = Math.hypot(mdx, mdy);

              if (md < repelRadius && md > 0.001) {
                const norm = 1 - md / repelRadius;
                const falloff = norm * norm;
                const push = falloff * 5.2 * mouse.active;
                fx += (mdx / md) * push + mouse.vx * falloff * 0.16;
                fy += (mdy / md) * push + mouse.vy * falloff * 0.16;
                mouseIntensity = falloff * mouse.active;
              }
            }

            // Expanding ripple waves
            for (let k = 0; k < ripples.length; k++) {
              const rip = ripples[k];
              const rdx = bx - rip.x;
              const rdy = by - rip.y;
              const rd = Math.hypot(rdx, rdy);
              const diff = rd - rip.radius;
              if (Math.abs(diff) < 70 && rd > 0.001) {
                const wave = Math.exp(-(diff * diff) / (2 * 26 * 26)) * rip.alpha;
                const ripPush = wave * 1.4 * rip.strength;
                fx += (rdx / rd) * ripPush;
                fy += (rdy / rd) * ripPush;
                rippleIntensity = Math.max(rippleIntensity, wave * 0.85 * rip.strength);
              }
            }

            // Spring-damper integration
            let nvx = (vx[idx] - ox[idx] * springK + fx) * damping;
            let nvy = (vy[idx] - oy[idx] * springK + fy) * damping;
            let nox = ox[idx] + nvx;
            let noy = oy[idx] + nvy;

            const disp = Math.hypot(nox, noy);
            if (disp > maxOffset) {
              const scale = maxOffset / disp;
              nox *= scale;
              noy *= scale;
            }

            vx[idx] = nvx;
            oy[idx] = noy;
            ox[idx] = nox;
            vy[idx] = nvy;
          }

          const x = bx + ox[idx];
          const y = by + oy[idx];

          // Distance to center of main ring
          const dx = x - cx;
          const dy = y - cy;
          const d = Math.hypot(dx, dy);

          // Primary ring Gaussian intensity
          const diff1 = d - ringRadius;
          const intensity1 = Math.exp(-(diff1 * diff1) / (2 * ringWidth * ringWidth));

          // Secondary ring intensity
          const diff2 = d - ring2Radius;
          const intensity2 = Math.exp(-(diff2 * diff2) / (2 * ring2Width * ring2Width)) * 0.35;

          const ringIntensity = Math.min(1, intensity1 + intensity2);

          // Amber cluster intensity
          const adx = x - amberCenterX;
          const ady = y - amberCenterY;
          const ad = Math.hypot(adx, ady);
          const amberIntensity = Math.exp(-(ad * ad) / (2 * amberRadius * amberRadius));

          // Gentle ambient wave across grid
          const ambientWave = prefersReducedMotion
            ? 0
            : Math.sin(time * 0.0016 + bx * 0.011 + by * 0.011) * 0.035;

          const energy = Math.min(1, mouseIntensity + rippleIntensity * 0.75);
          const baseOpacity = 0.14 + ambientWave;
          const boostOpacity = ringIntensity * 0.78 + energy * 0.85;
          const finalOpacity = Math.max(0.05, Math.min(1, baseOpacity + boostOpacity));
          const finalRadius = baseRadius + ringIntensity * 1.05 + energy * 1.45;

          const isAmber = amberIntensity > 0.18 || (mouseIntensity > 0.25 && amberIntensity > 0.06);

          // Soft halo for energized or ring-peak dots (fast alternative to shadowBlur)
          if (ringIntensity > 0.65 || energy > 0.32 || amberIntensity > 0.45) {
            const haloAlpha = Math.min(0.28, (energy * 0.26 + ringIntensity * 0.14));
            ctx.beginPath();
            ctx.arc(x, y, finalRadius * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = isAmber
              ? `rgba(251, 146, 60, ${haloAlpha})`
              : `rgba(255, 255, 255, ${haloAlpha})`;
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(x, y, finalRadius, 0, Math.PI * 2);

          if (isAmber) {
            const amberAlpha = Math.min(1, finalOpacity * (0.82 + amberIntensity * 0.45));
            ctx.fillStyle = `rgba(251, 146, 60, ${amberAlpha})`;
          } else if (mouseIntensity > 0.15) {
            // Subtle warm-white tint right around the cursor
            const warmth = Math.min(1, mouseIntensity * 0.65);
            const g = Math.round(255 - warmth * 45);
            const b = Math.round(255 - warmth * 95);
            ctx.fillStyle = `rgba(255, ${g}, ${b}, ${finalOpacity})`;
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${finalOpacity})`;
          }

          ctx.fill();
        }
      }

      animFrameId.current = requestAnimationFrame(render);
    };

    animFrameId.current = requestAnimationFrame(render);

    return () => {
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseleave", onWindowMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* Background vignette & dark radial atmosphere */}
      <div className="absolute inset-0 bg-[#060608]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(30,27,45,0.45)_0%,rgba(6,6,8,0.92)_70%,#060608_100%)]" />

      {/* Subtle organic center glow behind the headline */}
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-white/[0.03] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[42%] left-[42%] -translate-x-1/2 -translate-y-1/2 w-[240px] h-[180px] bg-orange-500/[0.04] rounded-full blur-[70px] pointer-events-none" />

      {/* The HTML5 Canvas for the interactive dot matrix */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Subtle top dashed border effect */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.2),rgba(255,255,255,0.2)_4px,transparent_4px,transparent_10px)]" />
    </div>
  );
};

export default DotMatrixBackground;
