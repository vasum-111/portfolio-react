import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.3 } },
};

export default function Contact() {
  const { is3D } = useTheme();

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="relative z-10 min-h-[80vh] flex items-center justify-center px-5 py-16">

      <div className={`w-full max-w-2xl rounded-3xl p-10 text-center ${is3D ? 'gc-3d' : 'gc'}`}>

        <div className={`inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase rounded-full px-4 py-2 border mb-6 ${
          is3D
            ? 'bg-cyan-500/8 border-cyan-500/20 text-cyan-300'
            : 'bg-blue-500/8 border-blue-500/15 text-blue-400'
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full animate-pulse-dot ${is3D ? 'bg-cyan-400' : 'bg-emerald-400'}`} />
          Open to Senior DS & ML Engineering Roles
        </div>

        <h1 className={`font-black tracking-tight mb-3 ${
          is3D
            ? 'text-transparent bg-gradient-to-br from-cyan-300 to-purple-300 bg-clip-text'
            : 'text-transparent bg-gradient-to-br from-slate-100 to-amber-400 bg-clip-text'
        }`} style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}>
          Let&apos;s Connect
        </h1>

        <p className={`text-sm leading-relaxed mb-8 ${is3D ? 'text-slate-100 font-medium' : 'text-slate-400'}`}>
          Based in Connecticut · Available for NY Metro, Remote, and Hybrid<br/>
          in Fintech, Healthcare, and AI-native companies.
        </p>

        {/* Links row */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {[
            { href: 'https://linkedin.com/in/vasu-mekala-data', icon: '💼', label: 'LinkedIn' },
            { href: 'https://github.com/vasum-111', icon: '🐙', label: 'GitHub' },
          ].map(({ href, icon, label }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer"
              className={`flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl border transition-all hover:-translate-y-0.5 ${
                is3D
                  ? 'border-cyan-500/20 text-slate-200 hover:border-cyan-500/40 hover:text-cyan-300'
                  : 'border-slate-700 text-slate-300 hover:border-slate-600 hover:text-slate-100'
              }`}>
              {icon} {label}
            </a>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="mailto:vasumekala53@gmail.com"
            className={`flex items-center justify-center gap-2.5 text-sm font-bold px-6 py-3.5 rounded-xl transition-all duration-300 hover:-translate-y-1 ${
              is3D
                ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_20px_rgba(0,212,255,0.4)]'
                : 'bg-blue-600 text-white hover:bg-blue-500 shadow-xl'
            }`}>
            ✉️ vasumekala53@gmail.com
          </a>

          <a href="sms:+12138769232"
            className={`flex items-center justify-center gap-2.5 text-sm font-semibold px-6 py-3.5 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${
              is3D
                ? 'border-cyan-500/25 text-slate-100 hover:border-cyan-500/45 hover:text-cyan-300'
                : 'border-slate-700 text-slate-300 hover:border-slate-600 hover:text-slate-100'
            }`}>
            💬 Text · (213) 876-9232
          </a>

          <a href="tel:+12138769232"
            className={`flex items-center justify-center gap-2.5 text-sm font-semibold px-6 py-3.5 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${
              is3D
                ? 'border-cyan-500/25 text-slate-100 hover:border-cyan-500/45 hover:text-cyan-300'
                : 'border-slate-700 text-slate-300 hover:border-slate-600 hover:text-slate-100'
            }`}>
            📞 Call · (213) 876-9232
          </a>
        </div>

        <div className={`mt-8 pt-6 border-t text-xs ${
          is3D ? 'border-cyan-500/10 text-slate-400' : 'border-slate-800 text-slate-600'
        }`}>
          Response time: typically within 24 hours
        </div>
      </div>
    </motion.div>
  );
}
