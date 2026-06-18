import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

export default function SiteHeader() {
  const { is3D } = useTheme();
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: is3D ? 'rgba(0,10,20,0.82)' : 'rgba(2,6,23,0.82)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: is3D ? '1px solid rgba(0,212,255,0.1)' : '1px solid rgba(148,163,184,0.07)',
      }}>
      <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
        {/* Clean brand mark — no name repeat */}
        <span className={`text-xs font-bold tracking-widest uppercase ${is3D ? 'text-cyan-400/70' : 'text-slate-500'}`}>
          Portfolio
        </span>
        <span className={`flex items-center gap-1.5 text-[10px] font-bold ${is3D ? 'text-cyan-400/60' : 'text-slate-500'}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_5px_rgba(52,211,153,0.8)]" />
          Available for hire
        </span>
      </div>
    </motion.header>
  );
}
