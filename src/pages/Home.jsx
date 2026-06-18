import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection.jsx';
import CareerTimeline from '../components/CareerTimeline.jsx';
import ComplianceWidget from '../components/ComplianceWidget.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

function SectionHeader({ label, title, accent }) {
  const { is3D } = useTheme();
  return (
    <div className="mb-8">
      <div className={`flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase mb-2 ${is3D ? 'text-cyan-400' : 'text-blue-400'}`}>
        <span className={`w-4 h-px ${is3D ? 'bg-cyan-400' : 'bg-blue-400'}`} />
        {label}
      </div>
      <h2 className={`font-extrabold tracking-tight ${is3D ? 'text-white' : 'text-slate-100'}`}
        style={{ fontSize: 'clamp(22px, 2.8vw, 36px)' }}>
        {title} <span className={is3D ? 'text-cyan-300' : 'text-blue-400'}>{accent}</span>
      </h2>
    </div>
  );
}

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.3 } },
};

export default function Home() {
  const { is3D } = useTheme();
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="relative z-10">
      <HeroSection />

      <div className="max-w-6xl mx-auto px-5 pb-20 flex flex-col gap-20">

        {/* Career Summary (2 items) */}
        <section>
          <div className="flex items-start justify-between flex-wrap gap-4 mb-8">
            <SectionHeader label="Experience" title="Career" accent="Highlights" />
            <Link to="/career"
              className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all ${
                is3D
                  ? 'border-cyan-500/25 text-cyan-300 hover:bg-cyan-500/8'
                  : 'border-blue-500/25 text-blue-400 hover:bg-blue-500/8'
              }`}>Full Timeline →</Link>
          </div>
          <CareerTimeline limit={2} />
        </section>

        {/* Compliance */}
        <section>
          <SectionHeader label="Governance" title="Compliance" accent="Dashboard" />
          <ComplianceWidget />
        </section>

      </div>
    </motion.div>
  );
}
