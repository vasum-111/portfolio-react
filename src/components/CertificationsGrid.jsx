import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

const certs = [
  { icon: '📊', name: 'Power BI Data Analyst Associate', by: 'Microsoft · PL-300', status: 'Certified' },
  { icon: '🤖', name: 'Machine Learning Specialization', by: 'Coursera · Andrew Ng', status: 'Certified' },
  { icon: '🧠', name: 'AI & LLM Engineering Mastery', by: 'Coursera', status: 'Certified' },
  { icon: '💡', name: 'IBM AI Engineering Professional Certificate', by: 'IBM · Coursera', status: 'Certified' },
  { icon: '📈', name: 'Financial Markets', by: 'Yale University · Coursera', status: 'In Progress' },
];

export default function CertificationsGrid() {
  const { is3D } = useTheme();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {certs.map((c, i) => (
        <motion.div key={c.name}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
          className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
            is3D
              ? 'gc-3d hover:border-cyan-500/30 hover:shadow-[0_0_20px_rgba(0,212,255,0.12)]'
              : 'gc hover:border-slate-700'
          }`}>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 border transition-all duration-500 ${
            is3D ? 'bg-cyan-500/8 border-cyan-500/20' : 'bg-blue-500/10 border-blue-500/15'
          }`}>{c.icon}</div>
          <div className="min-w-0">
            <div className={`text-sm font-bold leading-snug mb-0.5 ${is3D ? 'text-white' : 'text-slate-100'}`}>{c.name}</div>
            <div className={`text-[10px] mb-1.5 ${is3D ? 'text-slate-300' : 'text-slate-500'}`}>{c.by}</div>
            <span className={`text-[9px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full border ${
              c.status === 'Certified'
                ? is3D
                  ? 'text-cyan-300 bg-cyan-500/8 border-cyan-500/20'
                  : 'text-amber-400 bg-amber-500/8 border-amber-500/20'
                : is3D
                  ? 'text-purple-300 bg-purple-500/8 border-purple-500/20'
                  : 'text-slate-400 bg-slate-800 border-slate-700'
            }`}>{c.status}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
