import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

const items = [
  {
    icon: '🎓',
    title: 'Graduate Teaching Assistant',
    org: 'University of New Haven',
    location: 'West Haven, CT',
    period: 'Dec 2023 – May 2024',
    course: 'Advanced Statistics & Machine Learning',
    badge: '60+ Students',
    badgeColor: 'blue',
    metric: { v: '+22%', l: 'Student exam score improvement' },
    bullets: [
      'Mentored 60+ graduate students in Python, PyTorch, and statistical modeling.',
      'Redesigned curriculum with Snowflake, dbt, and LLM fundamentals; improved exam scores 22%.',
      'Developed new lab modules on transformer architectures and RAG pipelines.',
      'Weekly office hours for model debugging, evaluation, and career guidance.',
    ],
  },
  {
    icon: '📊',
    title: 'Data Analyst Mentor',
    org: 'Verizon Consumer Analytics',
    location: 'New York, NY',
    period: 'Nov 2024 – May 2025',
    course: 'Internal Mentorship Program',
    badge: '2 Analysts',
    badgeColor: 'red',
    metric: { v: '2', l: 'Junior analysts mentored' },
    bullets: [
      'Mentored 2 junior analysts on Python modeling workflows and SQL optimization for CDR datasets.',
      'Guided PySpark pipeline development on Databricks for churn feature engineering at scale.',
      'Taught experiment design best practices using uplift modeling and Bayesian A/B frameworks.',
      'Coached communication of analytical findings to VP-level stakeholders.',
    ],
  },
];

export default function LeadershipSection() {
  const { is3D } = useTheme();

  return (
    <div className={`relative pl-12 timeline-line ${is3D ? 'timeline-line-3d' : ''}`}>
      {items.map((item, i) => (
        <motion.div key={item.title}
          initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.15 }}
          className="relative mb-8 last:mb-0">

          {/* Dot */}
          <div className={`absolute left-[-30px] top-5 w-5 h-5 rounded-full border-2 border-slate-950 transition-all duration-500 ${
            is3D
              ? 'bg-cyan-400 shadow-[0_0_16px_rgba(0,212,255,0.8)]'
              : 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]'
          }`} />

          <div className={`rounded-2xl p-5 transition-all duration-500 ${is3D ? 'gc-3d' : 'gc'}`}>
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border transition-all duration-500 ${
                  is3D ? 'bg-cyan-500/8 border-cyan-500/20' : 'bg-blue-500/10 border-blue-500/20'
                }`}>{item.icon}</div>
                <div>
                  <h3 className={`font-extrabold text-base leading-tight ${is3D ? 'text-white' : 'text-slate-100'}`}>{item.title}</h3>
                  <div className={`text-xs font-semibold ${is3D ? 'text-cyan-300' : 'text-blue-400'}`}>{item.org}</div>
                  <div className={`text-[10px] ${is3D ? 'text-slate-300' : 'text-slate-500'}`}>{item.course} · {item.location}</div>
                  <div className={`text-[10px] ${is3D ? 'text-slate-400' : 'text-slate-600'}`}>{item.period}</div>
                </div>
              </div>
              <span className={`text-[10px] font-bold tracking-wide px-3 py-1.5 rounded-full border flex-shrink-0 ${
                is3D ? 'border-cyan-500/25 text-cyan-300 bg-cyan-500/8 shadow-[0_0_8px_rgba(0,212,255,0.1)]'
                      : 'border-blue-500/25 text-blue-400 bg-blue-500/8'
              }`}>{item.badge}</span>
            </div>

            <ul className="flex flex-col gap-1.5 mb-3">
              {item.bullets.map((b, j) => (
                <li key={j} className={`text-xs leading-relaxed flex items-start gap-2 ${is3D ? 'text-slate-100' : 'text-slate-400'}`}>
                  <span className={`mt-[5px] w-1 h-1 rounded-full flex-shrink-0 ${is3D ? 'bg-cyan-400' : 'bg-blue-500'}`} />
                  {b}
                </li>
              ))}
            </ul>

            <div className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 border ${
              is3D ? 'bg-cyan-500/6 border-cyan-500/15' : 'bg-blue-500/8 border-blue-500/15'
            }`}>
              <span className={`text-lg font-black ${is3D ? 'text-cyan-300' : 'text-blue-400'}`}>{item.metric.v}</span>
              <span className={`text-[10px] ${is3D ? 'text-slate-300' : 'text-slate-500'}`}>{item.metric.l}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
