import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

const certs = [
  { name: 'Microsoft Power BI Data Analyst', short: 'PL-300', issuer: 'Microsoft', icon: '📊', color: '#f2c94c', year: '2024' },
  { name: 'Machine Learning Specialization', short: 'ML Spec', issuer: 'DeepLearning.AI', icon: '🧠', color: '#a855f7', year: '2023' },
  { name: 'AI & LLM Engineering Mastery', short: 'LLM Eng', issuer: 'Udemy', icon: '🤖', color: '#00d4ff', year: '2024' },
  { name: 'IBM AI Engineering', short: 'IBM AI', issuer: 'IBM / Coursera', icon: '⚙️', color: '#0f62fe', year: '2023' },
  { name: 'Financial Markets', short: 'Fin Mkts', issuer: 'Yale / Coursera', icon: '📈', color: '#f59e0b', year: 'In Progress' },
];

const compliance = [
  { id: 'SR 11-7', label: 'Model Risk Management', detail: 'Fed Reserve / OCC guidance for ML model validation, documentation, and independent review.', ready: true },
  { id: 'HIPAA', label: 'Healthcare Data Privacy', detail: 'PHI anonymization, access controls, and audit trails for patient data in ML pipelines.', ready: true },
  { id: 'SOX', label: 'Financial Reporting Controls', detail: 'Automated reconciliation and audit-log integrity for retail financial models.', ready: true },
  { id: 'GDPR', label: 'Data Privacy (EU)', detail: 'Right-to-erasure, data minimization, and consent tracking embedded in feature stores.', ready: true },
  { id: 'OCC/CCAR', label: 'Capital Adequacy Testing', detail: 'Stress-test model validation and scenario analysis for capital planning.', ready: true },
];

export default function CertsCompliance() {
  const { is3D } = useTheme();

  return (
    <div className="space-y-12">
      {/* Certifications */}
      <div>
        <h3 className={`text-xs font-bold tracking-widest uppercase mb-6 ${is3D ? 'text-cyan-400' : 'text-slate-500'}`}>
          Certifications
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((c, i) => (
            <motion.div key={c.name}
              initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`rounded-xl p-4 flex gap-3 items-start transition-all duration-300 ${
                is3D ? 'gc-3d hover:border-cyan-500/30' : 'gc hover:border-slate-600'
              }`}>
              <div className="text-2xl mt-0.5">{c.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full border"
                    style={{ color: c.color, borderColor: c.color + '40', background: c.color + '10' }}>
                    {c.short}
                  </span>
                  <span className={`text-[9px] font-mono ${c.year === 'In Progress' ? 'text-amber-400' : is3D ? 'text-cyan-400/70' : 'text-slate-500'}`}>
                    {c.year === 'In Progress' ? '⏳ In Progress' : c.year}
                  </span>
                </div>
                <p className={`mt-1.5 text-xs font-semibold leading-snug ${is3D ? 'text-white' : 'text-slate-200'}`}>{c.name}</p>
                <p className={`text-[10px] mt-0.5 ${is3D ? 'text-slate-300' : 'text-slate-500'}`}>{c.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Compliance Widget */}
      <div>
        <h3 className={`text-xs font-bold tracking-widest uppercase mb-6 ${is3D ? 'text-cyan-400' : 'text-slate-500'}`}>
          Regulatory Compliance & Risk Frameworks
        </h3>
        <div className={`rounded-2xl overflow-hidden border ${is3D ? 'border-cyan-500/15 bg-black/40' : 'border-slate-800 bg-slate-900/60'}`}>
          {compliance.map((item, i) => (
            <motion.div key={item.id}
              initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.07 }}
              className={`flex items-start gap-4 px-5 py-4 transition-colors ${
                i < compliance.length - 1 ? (is3D ? 'border-b border-cyan-500/8' : 'border-b border-slate-800') : ''
              } ${is3D ? 'hover:bg-cyan-500/4' : 'hover:bg-slate-800/40'}`}>
              {/* Audit Ready dot */}
              <div className="flex-shrink-0 mt-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className={`text-xs font-bold font-mono ${is3D ? 'text-cyan-300' : 'text-slate-200'}`}>{item.id}</span>
                  <span className={`text-xs ${is3D ? 'text-slate-300' : 'text-slate-400'}`}>— {item.label}</span>
                </div>
                <p className={`text-[11px] mt-0.5 leading-relaxed ${is3D ? 'text-slate-400' : 'text-slate-500'}`}>{item.detail}</p>
              </div>
              <div className="flex-shrink-0">
                <span className="text-[9px] font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/25 px-2 py-1 rounded-full">
                  Audit Ready
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
