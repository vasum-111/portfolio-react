import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

export default function ProjectCard({ project, index }) {
  const { is3D } = useTheme();
  const cardRef = useRef(null);

  function onMouseMove(e) {
    if (!is3D || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cardRef.current.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.03)`;
    cardRef.current.style.boxShadow = `${-x * 18}px ${-y * 18}px 40px rgba(0,212,255,0.15), 0 0 0 1px rgba(0,212,255,0.2)`;
  }
  function onMouseLeave() {
    if (!cardRef.current) return;
    cardRef.current.style.transform = '';
    cardRef.current.style.boxShadow = '';
  }

  return (
    <motion.div ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`flex flex-col rounded-2xl overflow-hidden transition-all duration-300 ${
        is3D ? 'gc-3d animate-float' : 'gc hover:border-slate-700'
      }`}
      style={{ animationDelay: `${index * 0.5}s` }}>

      {/* Diagram */}
      <div className="aspect-video bg-slate-900/80 flex-shrink-0">
        <project.Diagram />
      </div>

      <div className="flex flex-col gap-3 p-5 flex-1">
        <div>
          <h3 className={`font-bold text-sm leading-snug mb-1 ${is3D ? 'text-white' : 'text-slate-100'}`}>
            {project.title}
          </h3>
          <p className={`text-xs leading-relaxed ${is3D ? 'text-slate-200' : 'text-slate-400'}`}>
            {project.desc}
          </p>
        </div>

        {/* Impact */}
        <div className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold ${
          is3D ? 'bg-neon-green/8 border border-neon-green/20 text-[#39ff14]' : 'bg-emerald-400/8 border border-emerald-400/15 text-emerald-400'
        }`}>
          {project.impact}
        </div>

        {/* Tech Stack */}
        <div>
          <div className={`text-[9px] font-bold tracking-widest uppercase mb-1.5 ${is3D ? 'text-cyan-400' : 'text-slate-500'}`}>
            Stack
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map(s => (
              <span key={s} className={`text-[9px] font-semibold font-mono px-2 py-0.5 rounded ${
                is3D ? 'bg-cyan-500/8 border border-cyan-500/20 text-cyan-300' : 'bg-slate-800 border border-slate-700 text-slate-400'
              }`}>{s}</span>
            ))}
          </div>
        </div>

        {/* Business Impact */}
        <div className={`mt-auto rounded-xl p-3 ${is3D ? 'bg-white/3 border border-white/5' : 'bg-slate-900/60 border border-slate-800'}`}>
          <div className={`text-[9px] font-bold tracking-widest uppercase mb-1.5 ${is3D ? 'text-purple-400' : 'text-blue-400'}`}>
            Business Impact
          </div>
          <p className={`text-[11px] leading-relaxed ${is3D ? 'text-slate-100' : 'text-slate-300'}`}>
            {project.businessImpact}
          </p>
        </div>

        <a href="https://github.com/vasum-111" target="_blank" rel="noreferrer"
          className={`mt-1 text-xs font-bold px-3 py-2 rounded-lg text-center transition-all duration-200 w-full ${
            is3D
              ? 'border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-500/50'
              : 'border border-blue-500/25 text-blue-400 bg-blue-500/8 hover:bg-blue-500/15'
          }`}>↗ View on GitHub</a>
      </div>
    </motion.div>
  );
}
