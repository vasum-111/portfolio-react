import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

const WORDS = "In a world drowning in data, organizations often miss the signal that drives growth. I don't just build models; I solve business complexity. I am a Data Scientist specialized in AI Agents, RAG pipelines, and high-stakes governance — ready to bring precision to your next challenge.".split(/\s+/);

const STATS = [
  { value: '4+',  label: 'Years Experience' },
  { value: '30%', label: 'Fraud Reduction' },
  { value: '60+', label: 'Students Mentored' },
  { value: '$3M', label: 'Business Impact' },
];

export default function HeroSection() {
  const { is3D } = useTheme();
  const imgRef = useRef(null);

  function onMouseMove(e) {
    if (!is3D || !imgRef.current) return;
    const r = imgRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    imgRef.current.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
  }
  function onMouseLeave() {
    if (imgRef.current) imgRef.current.style.transform = '';
  }

  return (
    <section id="hero" className="relative z-10 min-h-screen flex items-center px-5 py-24">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left: Photo ── */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:justify-start">
            <div ref={imgRef} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}
              style={{
                width: '100%', maxWidth: 420, aspectRatio: '4/5',
                borderRadius: '1rem', overflow: 'hidden',
                border: is3D ? '1px solid rgba(0,212,255,0.25)' : '1px solid rgba(255,255,255,0.1)',
                boxShadow: is3D
                  ? '0 8px 40px rgba(0,212,255,0.15), 0 0 0 1px rgba(0,212,255,0.08)'
                  : '0 8px 32px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.06)',
                transition: 'transform 0.18s ease-out',
              }}>
              <img
                src="Vasu_Portifolio Image_2.png"
                alt="Vasu Mekala - Senior Data Scientist"
                loading="eager"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '1rem' }}
              />
            </div>
          </motion.div>

          {/* ── Right: Content ── */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5">

            {/* Name — large, bold */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}>
              <h1 className={`font-black leading-none tracking-tight ${is3D ? 'text-white' : 'text-slate-50'}`}
                style={{ fontSize: 'clamp(32px, 4.5vw, 56px)' }}>
                Vasu Mekala
              </h1>
            </motion.div>

            {/* Designation */}
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {['Data Scientist', 'Senior AI Analyst', 'ML Engineer'].map((t, i, arr) => (
                <span key={t} className="flex items-center gap-3">
                  <span className={`text-sm font-bold tracking-wide ${is3D ? 'text-cyan-300' : 'text-blue-400'}`}>{t}</span>
                  {i < arr.length - 1 && (
                    <span className={`text-xs ${is3D ? 'text-cyan-500/40' : 'text-slate-600'}`}>|</span>
                  )}
                </span>
              ))}
            </motion.div>

            {/* Bio — animated word-by-word */}
            <p className={`leading-relaxed ${is3D ? 'text-slate-200' : 'text-slate-300'}`}
              style={{ fontSize: 'clamp(13px, 1.4vw, 16px)' }}>
              {WORDS.map((w, i) => (
                <motion.span key={i}
                  initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: 0.35 + i * 0.022 }}
                  className="inline-block mr-[0.28em]">
                  {w}
                </motion.span>
              ))}
            </p>

            {/* Stats grid */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.25, duration: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STATS.map((s, i) => (
                <motion.div key={s.value}
                  initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.35 + i * 0.07 }}
                  className={`flex flex-col items-center justify-center rounded-xl py-4 px-2 border transition-all duration-300 ${
                    is3D ? 'gc-3d hover:border-cyan-400/40' : 'gc hover:border-slate-600'
                  }`}>
                  <span className={`text-xl font-black ${is3D ? 'text-cyan-300' : 'text-blue-400'}`}>{s.value}</span>
                  <span className={`text-[10px] font-semibold text-center mt-0.5 leading-tight ${is3D ? 'text-slate-300' : 'text-slate-400'}`}>{s.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.65 }}
              className="flex gap-3 flex-wrap pt-1">
              <a href="#contact"
                onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className={`px-6 py-2.5 rounded-xl text-sm font-extrabold transition-all duration-300 ${
                  is3D
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:from-cyan-400'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 shadow-lg'
                }`}>
                Get in Touch →
              </a>
              <a href="Vasu_Data_Scientist.pdf" target="_blank" rel="noopener noreferrer"
                className={`px-6 py-2.5 rounded-xl text-sm font-bold border transition-all duration-300 ${
                  is3D ? 'border-cyan-500/25 text-cyan-300 hover:bg-cyan-500/8' : 'border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}>
                View Resume
              </a>
            </motion.div>
          </motion.div>

        </div>

        {/* Scroll cue */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0 }}
          className="flex justify-center mt-16">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}
            className={`text-xs font-semibold tracking-widest uppercase flex flex-col items-center gap-1.5 ${
              is3D ? 'text-cyan-500/50' : 'text-slate-600'
            }`}>
            <span>Scroll</span><span>↓</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
