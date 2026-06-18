import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../components/projectsData.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.3 } },
};

export default function Projects() {
  const { is3D } = useTheme();
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="relative z-10 max-w-6xl mx-auto px-5 pt-10 pb-20">

      <div className="mb-10">
        <div className={`text-[10px] font-bold tracking-widest uppercase mb-2 ${is3D ? 'text-cyan-400' : 'text-blue-400'}`}>
          Deep Dive
        </div>
        <h1 className={`font-black tracking-tight mb-3 ${is3D ? 'text-white' : 'text-slate-100'}`}
          style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}>
          Project <span className={is3D ? 'text-cyan-300' : 'text-blue-400'}>Gallery</span>
        </h1>
        <p className={`text-sm leading-relaxed max-w-2xl mb-6 ${is3D ? 'text-slate-100 font-medium' : 'text-slate-400'}`}>
          Production systems in Fraud Detection, Healthcare AI, GenAI Pipelines, and Retail Analytics —
          each with full technical stack breakdowns and quantified business impact.
        </p>

        {/* Domain filter pills */}
        <div className="flex flex-wrap gap-2">
          {['All','Fraud AI','Healthcare','GenAI / RAG','Retail Forecasting'].map(f => (
            <span key={f} className={`text-[10px] font-bold px-3 py-1.5 rounded-full border cursor-default transition-all ${
              f === 'All'
                ? is3D
                  ? 'bg-cyan-500 text-black border-cyan-400'
                  : 'bg-blue-600 text-white border-blue-500'
                : is3D
                  ? 'border-cyan-500/20 text-slate-300 hover:border-cyan-500/40'
                  : 'border-slate-700 text-slate-400 hover:border-slate-600'
            }`}>{f}</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>

    </motion.div>
  );
}
