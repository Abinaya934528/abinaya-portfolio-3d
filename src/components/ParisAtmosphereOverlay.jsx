import React, { useEffect, useRef } from 'react';

export default function ParisAtmosphereOverlay() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const snowflakes = Array.from({ length: 24 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.7,
      speedY: 0.3 + Math.random() * 0.65,
      windOffset: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.28,
      warmTint: Math.random() > 0.7,
    }));

    const lanterns = Array.from({ length: 5 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4 + Math.random() * 5,
      speedY: 0.14 + Math.random() * 0.22,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.2 + Math.random() * 0.22,
    }));

    // Reduced, subtle blinking stars restricted mostly to the upper sky
    const blinkingStars = Array.from({ length: 14 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.38,
      phase: Math.random() * Math.PI * 2,
      blinkSpeed: 0.012 + Math.random() * 0.02,
      r: 0.7 + Math.random() * 1.0,
    }));

    const goldenSprinkles = Array.from({ length: 10 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      phase: Math.random() * Math.PI * 2,
      speed: 0.012 + Math.random() * 0.016,
      r: 0.9 + Math.random() * 1.0,
    }));

    // Occasional Shooting Stars streaking gently across the night sky
    let shootingStar = null;
    let nextStarTimer = 180;

    // Distant Night Birds occasionally gliding across the moonlit sky
    const birds = Array.from({ length: 3 }, (_, i) => ({
      x: -80 - i * 45,
      y: height * (0.14 + i * 0.03),
      vx: 0.55 + i * 0.08,
      wingPhase: i * 1.4,
    }));

    let time = 0;

    const renderFrame = () => {
      if (document.hidden) {
        animationId = requestAnimationFrame(renderFrame);
        return;
      }
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Glowing Moon & Soft Moonlight Halo in Upper-Right Night Sky
      const moonX = width * 0.88;
      const moonY = height * 0.12;
      const moonHalo = ctx.createRadialGradient(moonX, moonY, 12, moonX, moonY, 150);
      moonHalo.addColorStop(0, 'rgba(255, 246, 224, 0.22)');
      moonHalo.addColorStop(0.35, 'rgba(245, 224, 178, 0.08)');
      moonHalo.addColorStop(1, 'rgba(245, 224, 178, 0)');
      ctx.fillStyle = moonHalo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 150, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 248, 232, 0.68)';
      ctx.beginPath();
      ctx.arc(moonX, moonY, 18, 0, Math.PI * 2);
      ctx.fill();

      // Twinkling Golden Stars (subtle & calm)
      blinkingStars.forEach((b) => {
        b.phase += b.blinkSpeed;
        const glowAlpha = Math.pow(Math.sin(b.phase) * 0.5 + 0.5, 2) * 0.48;
        if (glowAlpha > 0.08) {
          const g = ctx.createRadialGradient(b.x, b.y, 0.2, b.x, b.y, b.r * 3.2);
          g.addColorStop(0, `rgba(255, 226, 150, ${glowAlpha})`);
          g.addColorStop(1, 'rgba(255, 226, 150, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      if (prefersReducedMotion) return;

      // Subtle Moving Night Clouds
      for (let i = 0; i < 3; i += 1) {
        const cx = ((time * (5 + i * 2) + i * 420) % (width + 400)) - 200;
        const cy = height * (0.12 + i * 0.08);
        const cloudGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 180);
        cloudGrad.addColorStop(0, 'rgba(255, 240, 210, 0.03)');
        cloudGrad.addColorStop(1, 'rgba(255, 240, 210, 0)');
        ctx.fillStyle = cloudGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, 180, 0, Math.PI * 2);
        ctx.fill();
      }

      // Warm Golden Streetlamp Glows
      [0.08, 0.92].forEach((pos) => {
        const lx = width * pos;
        const ly = height * 0.85;
        const lampGrad = ctx.createRadialGradient(lx, ly, 4, lx, ly, 150);
        lampGrad.addColorStop(0, 'rgba(230, 184, 106, 0.12)');
        lampGrad.addColorStop(1, 'rgba(230, 184, 106, 0)');
        ctx.fillStyle = lampGrad;
        ctx.beginPath();
        ctx.arc(lx, ly, 150, 0, Math.PI * 2);
        ctx.fill();
      });

      // Floating Golden Lanterns
      lanterns.forEach((l) => {
        l.y -= l.speedY;
        l.x += Math.sin(time * 0.7 + l.swayPhase) * 0.25;
        if (l.y < -30) {
          l.y = height + 30;
          l.x = Math.random() * width;
        }

        // Gradual distance fade as lanterns rise into upper sky
        const heightFade = Math.min(1, Math.max(0, l.y / (height * 0.28)));
        const effAlpha = l.alpha * heightFade;
        const glow = ctx.createRadialGradient(l.x, l.y, 1, l.x, l.y, l.size * 3.2);
        glow.addColorStop(0, `rgba(255, 224, 148, ${effAlpha})`);
        glow.addColorStop(0.5, `rgba(230, 168, 76, ${effAlpha * 0.45})`);
        glow.addColorStop(1, 'rgba(230, 168, 76, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(l.x, l.y, l.size * 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 232, 175, ${Math.min(0.85, effAlpha + 0.2 * heightFade)})`;
        ctx.beginPath();
        ctx.roundRect(l.x - l.size * 0.42, l.y - l.size * 0.58, l.size * 0.84, l.size * 1.15, 2);
        ctx.fill();
      });

      // Golden Light Sprinkles & Fireflies
      goldenSprinkles.forEach((f) => {
        f.phase += f.speed;
        const pulse = 0.22 + 0.52 * (Math.sin(f.phase) * 0.5 + 0.5);
        ctx.fillStyle = `rgba(245, 216, 158, ${pulse})`;
        ctx.beginPath();
        ctx.arc(
          f.x + Math.sin(time + f.phase) * 4,
          f.y + Math.cos(time * 0.8 + f.phase) * 4,
          f.r,
          0,
          Math.PI * 2
        );
        ctx.fill();
      });

      // Occasional Shooting Star
      nextStarTimer -= 1;
      if (nextStarTimer <= 0 && !shootingStar) {
        shootingStar = {
          x: width * (0.2 + Math.random() * 0.55),
          y: height * (0.05 + Math.random() * 0.2),
          vx: 5.5 + Math.random() * 2.5,
          vy: 2.0 + Math.random() * 1.2,
          life: 1.0,
        };
        nextStarTimer = 320 + Math.random() * 240;
      }
      if (shootingStar) {
        ctx.strokeStyle = `rgba(255, 236, 185, ${shootingStar.life * 0.75})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(shootingStar.x - shootingStar.vx * 8, shootingStar.y - shootingStar.vy * 8);
        ctx.stroke();
        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.life -= 0.028;
        if (shootingStar.life <= 0) shootingStar = null;
      }

      // Distant Night Birds gliding gently across the upper sky
      ctx.strokeStyle = 'rgba(245, 224, 178, 0.28)';
      ctx.lineWidth = 1.2;
      birds.forEach((b) => {
        b.x += b.vx;
        b.wingPhase += 0.08;
        if (b.x > width + 120) {
          b.x = -120;
        }
        const flap = Math.sin(b.wingPhase) * 3.5;
        ctx.beginPath();
        ctx.moveTo(b.x - 7, b.y + flap);
        ctx.quadraticCurveTo(b.x - 3, b.y - 3, b.x, b.y);
        ctx.quadraticCurveTo(b.x + 3, b.y - 3, b.x + 7, b.y + flap);
        ctx.stroke();
      });

      // Gentle Snowfall
      snowflakes.forEach((s) => {
        s.y += s.speedY;
        s.x += Math.sin(time * 0.9 + s.windOffset) * 0.35;
        if (s.y > height + 8) {
          s.y = -8;
          s.x = Math.random() * width;
        }
        if (s.x > width + 8) s.x = -8;
        if (s.x < -8) s.x = width + 8;

        ctx.fillStyle = s.warmTint
          ? `rgba(255, 232, 185, ${s.alpha})`
          : `rgba(244, 246, 250, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 15,
        pointerEvents: 'none',
      }}
    />
  );
}
