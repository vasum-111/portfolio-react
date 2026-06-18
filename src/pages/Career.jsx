import { motion } from 'framer-motion';
import CareerTimeline from '../components/CareerTimeline.jsx';
import LeadershipSection from '../components/LeadershipSection.jsx';
import CertificationsGrid from '../components/CertificationsGrid.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.3 } },
};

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

export default function Career() {
  const { is3D } = useTheme();
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="relative z-10 max-w-6xl mx-auto px-5 pt-10 pb-20 flex flex-col gap-20">

      {/* Page header */}
      <div>
        <div className={`text-[10px] font-bold tracking-widest uppercase mb-2 ${is3D ? 'text-cyan-400' : 'text-blue-400'}`}>Deep Dive</div>
        <h1 className={`font-black tracking-tight mb-3 ${is3D ? 'text-white' : 'text-slate-100'}`}
          style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}>
          Career <span className={is3D ? 'text-cyan-300' : 'text-blue-400'}>Timeline</span>
        </h1>
        <p className={`text-sm leading-relaxed max-w-2xl ${is3D ? 'text-slate-100 font-medium' : 'text-slate-400'}`}>
          4+ years across Fintech, Telecom, and Healthcare — from data analyst to senior data scientist,
          shipping production ML systems with full regulatory compliance documentation.
        </p>
      </div>

      {/* Full Career Timeline */}
      <section>
        <SectionHeader label="Work Experience" title="Professional" accent="History" />
        <CareerTimeline />
      </section>

      {/* Leadership */}
      <section>
        <SectionHeader label="Impact" title="Leadership &" accent="Mentorship" />
        <LeadershipSection />
      </section>

      {/* Certifications */}
      <section>
        <SectionHeader label="Credentials" title="Certifications &" accent="Education" />
        <CertificationsGrid />
      </section>

    </motion.div>
  );
}
