import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

const items = [
  {
    icon: '🎓', front_title: 'Graduate Teaching Assistant',
    front_org: 'University of New Haven', front_period: 'Dec 2023 – May 2024',
    front_teaser: 'Mentored 60+ graduate students in Python, PyTorch, and statistical modeling.',
    metric_v: '+22%', metric_l: 'Exam score improvement',
    back_role: 'Advanced Statistics & Machine Learning',
    bullets: [
      'Mentored 60+ grad students in Python, PyTorch, statistical modeling.',
      'Redesigned curriculum with Snowflake, dbt, LLM fundamentals.',
      'Developed transformer + RAG pipeline lab modules.',
      'Weekly office hours for debugging, eval, and DS career guidance.',
      'Improved practical application exam scores by 22%.',
    ],
  },
  {
    icon: '📊', front_title: 'Data Analyst Mentor',
    front_org: 'Verizon Consumer Analytics', front_period: 'Nov 2024 – May 2025',
    front_teaser: 'Mentored 2 junior analysts on Python workflows, SQL optimization, and experiment design.',
    metric_v: '2', metric_l: 'Analysts mentored',
    back_role: 'Internal Mentorship · New York, NY',
    bullets: [
      'Guided Python modeling workflows and SQL optimization for CDR data.',
      'PySpark pipeline development on Databricks for churn features.',
      'Taught uplift modeling and Bayesian A/B test design.',
      'Coached analyst communication to VP-level stakeholders.',
    ],
  },
];

export default function LeadershipFlip() {
  const { is3D } = useTheme();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.map((item, i) => (
        <FlipCard key={i} item={item} is3D={is3D} delay={i * 0.15} />
      ))}
    </div>
  );
}

function FlipCard({ item, is3D, delay }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.55, delay }}
      style={{ perspective: 1000, minHeight: 280 }}>
      <div style={{
        position: 'relative', width: '100%', height: '100%', minHeight: 280,
        transformStyle: 'preserve-3d',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transition: 'transform 0.6s cubic-bezier(.16,1,.3,1)',
      }}>
        {/* FRONT */}
        <div style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', position: 'absolute', inset: 0 }}
          className={`rounded-2xl p-6 flex flex-col gap-4 ${is3D ? 'gc-3d' : 'gc'}`}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl border flex-shrink-0 ${
                is3D ? 'bg-cyan-500/8 border-cyan-500/20' : 'bg-blue-500/10 border-blue-500/15'
              }`}>{item.icon}</div>
              <div>
                <div className={`font-extrabold text-base leading-tight ${is3D ? 'text-white' : 'text-slate-100'}`}>{item.front_title}</div>
                <div className={`text-xs font-semibold mt-0.5 ${is3D ? 'text-cyan-300' : 'text-blue-400'}`}>{item.front_org}</div>
                <div className={`text-[10px] mt-0.5 ${is3D ? 'text-slate-400' : 'text-slate-500'}`}>{item.front_period}</div>
              </div>
            </div>
          </div>

          <p className={`text-sm leading-relaxed flex-1 ${is3D ? 'text-slate-100' : 'text-slate-400'}`}>{item.front_teaser}</p>

          <div className="flex items-center justify-between mt-auto">
            <div className={`flex items-center gap-2 rounded-lg px-3 py-2 border ${
              is3D ? 'bg-cyan-500/6 border-cyan-500/15' : 'bg-blue-500/8 border-blue-500/15'
            }`}>
              <span className={`text-xl font-black ${is3D ? 'text-cyan-300' : 'text-blue-400'}`}>{item.metric_v}</span>
              <span className={`text-[10px] ${is3D ? 'text-slate-300' : 'text-slate-500'}`}>{item.metric_l}</span>
            </div>
            <button onClick={() => setFlipped(true)}
              className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all hover:-translate-y-0.5 ${
                is3D
                  ? 'border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 hover:shadow-[0_0_12px_rgba(0,212,255,0.2)]'
                  : 'border-blue-500/25 text-blue-400 bg-blue-500/8 hover:bg-blue-500/15'
              }`}>Flip for Details ↻</button>
          </div>
        </div>

        {/* BACK */}
        <div style={{
          backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
          position: 'absolute', inset: 0, transform: 'rotateY(180deg)',
        }} className={`rounded-2xl p-6 flex flex-col gap-3 ${is3D ? 'gc-3d' : 'gc'} ${
          is3D ? 'border-cyan-500/35' : 'border-blue-500/20'
        }`}>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">{item.icon}</span>
            <div>
              <div className={`font-extrabold text-sm ${is3D ? 'text-white' : 'text-slate-100'}`}>{item.front_title}</div>
              <div className={`text-[10px] ${is3D ? 'text-cyan-300' : 'text-blue-400'}`}>{item.back_role}</div>
            </div>
          </div>
          <ul className="flex flex-col gap-2 flex-1">
            {item.bullets.map((b, j) => (
              <li key={j} className={`text-xs leading-relaxed flex gap-2 ${is3D ? 'text-slate-100' : 'text-slate-300'}`}>
                <span className={`mt-[5px] w-1.5 h-1.5 rounded-full flex-shrink-0 ${is3D ? 'bg-cyan-400' : 'bg-blue-500'}`} />
                {b}
              </li>
            ))}
          </ul>
          <button onClick={() => setFlipped(false)}
            className={`mt-auto text-xs font-bold px-4 py-2 rounded-xl border self-start transition-all ${
              is3D ? 'border-cyan-500/25 text-slate-300 hover:text-cyan-300' : 'border-slate-700 text-slate-400 hover:text-slate-200'
            }`}>← Flip Back</button>
        </div>
      </div>
    </motion.div>
  );
}
