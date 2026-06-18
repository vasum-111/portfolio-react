import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

export default function ParticleCanvas() {
  const { is3D } = useTheme();
  const canvasRef = useRef(null);
  const stateRef = useRef({ running: false, animId: null, stars: [] });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const state = stateRef.current;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    function mkStar() {
      return {
        x: (Math.random() - 0.5) * canvas.width,
        y: (Math.random() - 0.5) * canvas.height,
        z: Math.random() * canvas.width,
        px: 0, py: 0,
      };
    }

    if (is3D) {
      state.running = true;
      state.stars = Array.from({ length: 380 }, mkStar);

      const loop = (ts) => {
        if (!state.running) return;
        ctx.fillStyle = 'rgba(0,0,10,0.17)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const cx = canvas.width / 2, cy = canvas.height / 2, speed = 3.8;

        for (const s of state.stars) {
          s.z -= speed;
          if (s.z <= 0) { Object.assign(s, mkStar()); s.z = canvas.width; }
          const k = 100 / s.z;
          const x = s.x * k + cx, y = s.y * k + cy;
          const sz = Math.max(0.3, (1 - s.z / canvas.width) * 3.8);
          const bright = Math.min(1, (1 - s.z / canvas.width) * 1.5);
          const hue = s.z < canvas.width / 3 ? 185 : s.z < canvas.width * 2 / 3 ? 240 : 275;
          ctx.beginPath();
          ctx.arc(x, y, sz, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${hue},100%,80%,${bright})`;
          ctx.fill();
          if (sz > 1.3) {
            ctx.beginPath();
            ctx.moveTo(s.px, s.py);
            ctx.lineTo(x, y);
            ctx.strokeStyle = `hsla(${hue},100%,80%,${bright * 0.45})`;
            ctx.lineWidth = sz * 0.45;
            ctx.stroke();
          }
          s.px = x; s.py = y;
        }
        state.animId = requestAnimationFrame(loop);
      };
      state.animId = requestAnimationFrame(loop);
    } else {
      state.running = false;
      if (state.animId) cancelAnimationFrame(state.animId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    return () => {
      state.running = false;
      if (state.animId) cancelAnimationFrame(state.animId);
      window.removeEventListener('resize', resize);
    };
  }, [is3D]);

  return (
    <canvas ref={canvasRef}
      className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-700 ${is3D ? 'opacity-100' : 'opacity-0'}`} />
  );
}
