import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';
import InlineMarquee from './InlineMarquee.jsx';

const JOBS = [
  {
    company: 'Capital One',
    icon: '🏦',
    color: '#e63946',
    role: 'Data Scientist — Consumer Banking & Fraud AI',
    period: '2025 – 2026',
    bullets: [
      'Transformer sequence model on 590K+ IEEE-CIS transactions; AUC-ROC 0.94.',
      'SHAP explainability layer for SR 11-7 model-risk compliance documentation.',
      'SageMaker deployment with PSI drift monitoring and auto-retraining trigger.',
      'Reduced false-positive fraud alerts 30%, protecting $3M+ in annual revenue.',
    ],
    skills: ['PyTorch','Transformer','XGBoost','SHAP','SageMaker','SR 11-7','MLflow','FastAPI','PSI Drift'],
  },
  {
    company: 'Verizon',
    icon: '📡',
    color: '#cd0000',
    role: 'Data Analyst — Consumer Analytics & AI',
    period: '2024 – 2025',
    bullets: [
      'Built churn-prediction pipeline; 18% retention uplift in targeted campaigns.',
      'Mentored 2 junior analysts on Python modeling, SQL optimization, and A/B design.',
      'Deployed LangChain RAG chatbot over internal policy corpus (210ms P95 latency).',
      'Power BI executive dashboards for C-suite consumer-analytics reviews.',
    ],
    skills: ['LangChain','RAG','Python','SQL','Power BI','XGBoost','A/B Testing','Experiment Design'],
  },
  {
    company: 'HCL Technologies',
    icon: '🏥',
    color: '#0066cc',
    role: 'Data Scientist — Healthcare Insurance Analytics',
    period: '2022 – 2023',
    bullets: [
      'PyTorch readmission model on MIMIC-IV; HIPAA-compliant serving pipeline.',
      'Prophet ER capacity forecasting — 18% reduction in patient wait times.',
      'Acuity-adjusted demand forecast combining readmission risk + ER arrivals.',
      'Fairness audit across age, insurance type, and race/ethnicity cohorts.',
    ],
    skills: ['PyTorch','Prophet','HIPAA','GDPR','MIMIC-IV','SHAP','MLflow','Fairness Audit'],
  },
  {
    company: 'Cognizant',
    icon: '💊',
    color: '#1a3a6e',
    role: 'Data Scientist — Healthcare Retail & Pharmacy Analytics',
    period: '2020 – 2022',
    bullets: [
      'Hierarchical LightGBM on M5 dataset for retail demand forecasting.',
      'Two-model uplift framework to isolate incremental promo sales — cut overstock 15%.',
      'PySpark ETL pipeline on Databricks for 50M+ weekly pharmacy transactions.',
      'Reorder point + safety stock engine integrated with supply-chain ERP. SOX-compliant logs.',
    ],
    skills: ['LightGBM','PySpark','Databricks','SOX','Uplift Modeling','MLflow','SQL','SHAP'],
  },
];

export default function CareerTimeline() {
  const { is3D } = useTheme();
  return (
    <div className={`relative pl-12 ${is3D ? 'timeline-line-3d' : 'timeline-line'}`}>
      {JOBS.map((job, i) => (
        <TimelineItem key={job.company} job={job} index={i} is3D={is3D} last={i === JOBS.length - 1} />
      ))}
    </div>
  );
}

function TimelineItem({ job, index, is3D, last }) {
  const [expanded, setExpanded] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.width = '100%'; obs.disconnect(); }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.1 }}
      className={`relative mb-8`}>

      {/* Timeline dot */}
      <div className="absolute -left-12 top-1 flex items-center justify-center"
        style={{
          width: 38, height: 38, borderRadius: '50%',
          background: is3D ? 'rgba(0,20,40,0.9)' : 'rgba(15,23,42,0.9)',
          border: `2px solid ${job.color}`,
          boxShadow: is3D ? `0 0 10px ${job.color}55` : 'none',
        }}>
        <span style={{ fontSize: 16 }}>{job.icon}</span>
      </div>

      {/* Card */}
      <div className={`rounded-2xl overflow-hidden transition-all duration-300 ${
        is3D ? 'gc-3d hover:border-cyan-500/30' : 'gc hover:border-slate-700'
      }`}>
        {/* Header — clickable to expand */}
        <div className="p-5 cursor-pointer" onClick={() => setExpanded(p => !p)}>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-black" style={{ color: job.color }}>{job.company}</span>
                <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                  is3D ? 'border-cyan-500/20 text-cyan-400/70' : 'border-slate-700 text-slate-500'
                }`}>{job.period}</span>
              </div>
              <p className={`text-xs font-semibold mt-0.5 ${is3D ? 'text-slate-200' : 'text-slate-300'}`}>{job.role}</p>
            </div>
            <span className={`text-xs transition-transform duration-300 ${expanded ? 'rotate-180' : ''} ${is3D ? 'text-cyan-400/60' : 'text-slate-500'}`}>▼</span>
          </div>

          {/* Skill bar accent */}
          <div className={`h-0.5 mt-3 rounded-full overflow-hidden ${is3D ? 'bg-cyan-500/10' : 'bg-slate-800'}`}>
            <div ref={barRef} className="h-full skill-fill rounded-full" style={{ width: 0, background: job.color }} />
          </div>

          {/* Expandable bullets */}
          {expanded && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.35 }} className="overflow-hidden">
              <ul className="mt-4 space-y-2">
                {job.bullets.map((b, i) => (
                  <li key={i} className={`flex gap-2 text-xs leading-relaxed ${is3D ? 'text-slate-200' : 'text-slate-400'}`}>
                    <span style={{ color: job.color, flexShrink: 0 }}>▸</span>{b}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>

        {/* Per-role embedded skill marquee */}
        <div className={`px-3 pb-3 ${is3D ? 'border-t border-cyan-500/8' : 'border-t border-slate-800/60'}`}>
          <InlineMarquee skills={job.skills} speed={16} />
        </div>
      </div>
    </motion.div>
  );
}
