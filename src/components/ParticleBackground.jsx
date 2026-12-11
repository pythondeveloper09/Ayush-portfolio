import { useEffect, useRef } from 'react';

/**
 * Lightweight interactive HTML5 canvas constellation + subtle tech grid backdrop.
 * Adapts smoothly to Dark/Light mode and respects prefers-reduced-motion.
 */
export default function ParticleBackground({ isDark }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationFrameId;
    let width = 0;
    let height = 0;
    const mouse = { x: null, y: null, radius: 135 };

    const particleCount = window.innerWidth < 768 ? 28 : 54;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00045,
      vy: (Math.random() - 0.5) * 0.00045,
      size: Math.random() * 1.6 + 1,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const dotColor = isDark ? 'rgba(56, 189, 248, 0.55)' : 'rgba(2, 132, 199, 0.42)';
      const lineBase = isDark ? '56, 189, 248' : '2, 132, 199';

      const positions = particles.map((p) => {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > 1) p.vx *= -1;
          if (p.y < 0 || p.y > 1) p.vy *= -1;
        }
        return {
          px: p.x * width,
          py: p.y * height,
          size: p.size,
        };
      });

      // Connect nearby particles & mouse cursor
      for (let i = 0; i < positions.length; i += 1) {
        const a = positions[i];

        ctx.beginPath();
        ctx.arc(a.px, a.py, a.size, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < positions.length; j += 1) {
          const b = positions[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            const opacity = (1 - dist / 120) * (isDark ? 0.16 : 0.13);
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.strokeStyle = `rgba(${lineBase}, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const mdx = a.px - mouse.x;
          const mdy = a.py - mouse.y;
          const mDist = Math.hypot(mdx, mdy);
          if (mDist < mouse.radius) {
            const mOpacity = (1 - mDist / mouse.radius) * (isDark ? 0.36 : 0.28);
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${mOpacity.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDark]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid opacity-80" />
      <div className="absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-cyan-500/10 dark:bg-cyan-500/12 blur-[110px]" />
      <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-blue-600/10 dark:bg-blue-600/12 blur-[100px]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-50 dark:from-[#0B0F19] to-transparent" />
    </div>
  );
}
