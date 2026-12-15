/* ==========================================================================
   JOESTAR ARCHIVE — Part-Reactive Atmospheric Canvas Background
   Subtle archival motion tailored to Parts I–IX with prefers-reduced-motion.
   ========================================================================== */

(function (global) {
  'use strict';

  let canvas = null;
  let ctx = null;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let isRunning = true;
  let activeTheme = 'jonathan';
  let activeColor = '#1E3A8A';
  let time = 0;
  let timeStopStart = 0;
  let timeStopUntil = 0;

  const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  let particles = [];

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.substring(0, 2), 16) || 28;
    const g = parseInt(clean.substring(2, 4), 16) || 25;
    const b = parseInt(clean.substring(4, 6), 16) || 23;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function createParticle(randomY = true) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + Math.random() * 60,
      size: 4 + Math.random() * 14,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(0.22 + Math.random() * 0.55),
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.015,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.08 + Math.random() * 0.14,
    };
  }

  function resetParticles() {
    const count = width < 768 ? 22 : 38;
    particles = Array.from({ length: count }, () => createParticle(true));
  }

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (particles.length === 0) resetParticles();
  }

  function drawStar(x, y, radius, rotation, strokeStyle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const r = i % 2 === 0 ? radius : radius * 0.44;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function drawDiamond(x, y, size, rotation, strokeStyle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.65, 0);
    ctx.lineTo(0, size);
    ctx.lineTo(-size * 0.65, 0);
    ctx.closePath();
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.restore();
  }

  function drawPetal(x, y, size, rotation, fillStyle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.55, size * 0.28, 0, 0, Math.PI * 2);
    ctx.fillStyle = fillStyle;
    ctx.fill();
    ctx.restore();
  }

  function drawGoldenSpiral(cx, cy, baseRadius, rotOffset, strokeStyle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotOffset);
    ctx.beginPath();
    for (let t = 0; t < 5.8 * Math.PI; t += 0.12) {
      const r = baseRadius * Math.exp(0.115 * t);
      const px = Math.cos(t) * r;
      const py = Math.sin(t) * r;
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function drawFrame() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;

    const pxOffset = (pointer.x - 0.5) * 24;
    const pyOffset = (pointer.y - 0.5) * 18;

    // Subtle archival radial aura synced to current JoJo accent color
    const grad = ctx.createRadialGradient(
      width * 0.78 + pxOffset,
      height * 0.22 + pyOffset,
      20,
      width * 0.78 + pxOffset,
      height * 0.22 + pyOffset,
      Math.max(width, height) * 0.65
    );
    grad.addColorStop(0, hexToRgba(activeColor, 0.065));
    grad.addColorStop(0.55, hexToRgba(activeColor, 0.02));
    grad.addColorStop(1, 'rgba(251, 249, 245, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Part-specific architectural backdrop geometry
    if (activeTheme === 'jonathan') {
      // Expanding golden Hamon concentric ripples
      const cx = width * 0.82 + pxOffset;
      const cy = height * 0.28 + pyOffset;
      for (let i = 0; i < 4; i += 1) {
        const radius = ((time * 26 + i * 95) % 380) + 30;
        const opacity = (1 - radius / 410) * 0.14;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba('#B45309', opacity);
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    } else if (activeTheme === 'jolyne') {
      // Undulating Stone Free silk ribbons
      ctx.save();
      for (let s = 0; s < 3; s += 1) {
        ctx.beginPath();
        const baseY = height * (0.25 + s * 0.25) + pyOffset * 0.6;
        for (let x = 0; x <= width; x += 28) {
          const y =
            baseY +
            Math.sin(x * 0.0055 + time * 0.9 + s * 1.4) * (24 + s * 8);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = hexToRgba(activeColor, 0.1);
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }
      ctx.restore();
    } else if (activeTheme === 'johnny') {
      // Slowly rotating Fibonacci Golden Spiral
      drawGoldenSpiral(
        width * 0.84 + pxOffset,
        height * 0.34 + pyOffset,
        5.5,
        time * 0.18,
        hexToRgba(activeColor, 0.13)
      );
    } else if (activeTheme === 'jotaro') {
      // Subtle Star Platinum celestial rings
      const cx = width * 0.8 + pxOffset;
      const cy = height * 0.3 + pyOffset;
      ctx.beginPath();
      ctx.arc(cx, cy, 130 + Math.sin(time * 0.7) * 8, 0, Math.PI * 2);
      ctx.strokeStyle = hexToRgba(activeColor, 0.08);
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const nowMs = performance.now();
    const isTimeStopped = nowMs < timeStopUntil;

    // Update & render atmospheric particles per JoJo Part
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      const step = isTimeStopped ? 0 : 1;

      if (activeTheme === 'jodio') {
        // Diagonal heavy November Rain streaks
        p.x -= 0.7 * step;
        p.y += (3.2 + (p.size * 0.15)) * step;
        if (p.y > height + 30) {
          p.y = -25;
          p.x = Math.random() * (width + 120);
        }
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 6, p.y + 18 + p.size);
        ctx.strokeStyle = hexToRgba(activeColor, p.alpha * 1.35);
        ctx.lineWidth = 1.15;
        ctx.stroke();
      } else if (activeTheme === 'josuke8') {
        // Rising iridescent Soft & Wet soap bubbles
        p.y += p.vy * 1.15 * step;
        p.x += Math.sin(time * 0.8 + p.phase) * 0.45 * step;
        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(p.x + pxOffset * 0.3, p.y, p.size * 0.85, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(activeColor, p.alpha * 1.45);
        ctx.lineWidth = 1;
        ctx.stroke();
        // Tiny highlight crescent inside bubble
        ctx.beginPath();
        ctx.arc(
          p.x + pxOffset * 0.3 - p.size * 0.25,
          p.y - p.size * 0.25,
          p.size * 0.22,
          Math.PI * 1.1,
          Math.PI * 1.7
        );
        ctx.strokeStyle = hexToRgba('#B45309', p.alpha * 1.2);
        ctx.stroke();
      } else if (activeTheme === 'giorno') {
        // Drifting golden & rose petals
        p.y += (0.45 + p.size * 0.025) * step;
        p.x += (Math.sin(time * 0.7 + p.phase) * 0.55 + 0.2) * step;
        p.angle += p.spin * 1.4 * step;
        if (p.y > height + 24) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        drawPetal(
          p.x + pxOffset * 0.25,
          p.y,
          p.size,
          p.angle,
          hexToRgba(i % 2 === 0 ? activeColor : '#BE185D', p.alpha * 0.95)
        );
      } else if (activeTheme === 'josuke4') {
        // Floating faceted Crazy Diamond outlines
        p.y += p.vy * 0.75 * step;
        p.x += p.vx * step;
        p.angle += p.spin * step;
        if (p.y < -25) {
          p.y = height + 25;
          p.x = Math.random() * width;
        }
        drawDiamond(
          p.x + pxOffset * 0.25,
          p.y,
          p.size * 0.75,
          p.angle,
          hexToRgba(activeColor, p.alpha * 1.2)
        );
      } else {
        // Classic drifting Joestar stars & archival motes (Jonathan, Joseph, Jotaro, Jolyne, Johnny)
        p.y += p.vy * 0.7 * step;
        p.x += (p.vx + Math.sin(time * 0.5 + p.phase) * 0.2) * step;
        p.angle += p.spin * step;
        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 25;
        if (p.x > width + 30) p.x = -25;

        if (i % 3 === 0) {
          drawStar(
            p.x + pxOffset * 0.3,
            p.y,
            p.size * 0.75,
            p.angle,
            hexToRgba(activeColor, p.alpha * 1.25)
          );
        } else {
          ctx.beginPath();
          ctx.arc(p.x + pxOffset * 0.2, p.y, Math.max(1.6, p.size * 0.16), 0, Math.PI * 2);
          ctx.fillStyle = hexToRgba(activeColor, p.alpha * 1.1);
          ctx.fill();
        }
      }
    }

    // Time-Stop expanding shockwave ring + cool desaturated freeze veil
    if (isTimeStopped) {
      const elapsed = nowMs - timeStopStart;
      const total = Math.max(1, timeStopUntil - timeStopStart);
      const progress = Math.min(1, elapsed / total);
      const ringRadius = Math.hypot(width, height) * 0.85 * Math.min(1, progress * 2.2);
      const veilOpacity = Math.sin(progress * Math.PI) * 0.12;

      ctx.fillStyle = `rgba(30, 41, 59, ${veilOpacity.toFixed(3)})`;
      ctx.fillRect(0, 0, width, height);

      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.45, ringRadius, 0, Math.PI * 2);
      ctx.strokeStyle = hexToRgba('#1E3A8A', (1 - Math.min(1, progress * 1.6)) * 0.35);
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
  }

  function loop() {
    if (!isRunning) return;
    time += 0.016;
    drawFrame();
    rafId = window.requestAnimationFrame(loop);
  }

  function start() {
    if (!canvas) return false;
    isRunning = true;
    if (rafId === null) loop();
    return true;
  }

  function stop() {
    isRunning = false;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (ctx) drawFrame(); // Keep a calm static frame when paused
    return false;
  }

  function toggleMotion() {
    return isRunning ? stop() : start();
  }

  function setTheme(jojo) {
    if (!jojo) return;
    activeTheme = jojo.id || 'jonathan';
    activeColor = jojo.accentColor || '#1E3A8A';
    if (!isRunning && ctx) drawFrame();
  }

  function init(canvasId) {
    canvas = document.getElementById(canvasId);
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    if (!ctx) return;

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', (e) => {
      if (width > 0 && height > 0) {
        pointer.tx = e.clientX / width;
        pointer.ty = e.clientY / height;
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && isRunning && rafId === null) {
        loop();
      }
    });

    if (prefersReduced) {
      isRunning = false;
      drawFrame();
    } else {
      start();
    }
  }

  function triggerTimeStop(durationMs = 2200) {
    if (prefersReduced) return;
    timeStopStart = performance.now();
    timeStopUntil = timeStopStart + durationMs;
  }

  global.JOJO_BG = {
    init,
    setTheme,
    toggleMotion,
    triggerTimeStop,
    isMotionRunning: () => isRunning,
  };
})(window);
