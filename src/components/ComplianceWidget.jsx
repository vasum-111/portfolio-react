import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

const badges = [
  { icon: '🏛️', name: 'SR 11-7', desc: 'Fed Reserve model risk — validation, monitoring, model cards', color: 'blue' },
  { icon: '🏥', name: 'HIPAA', desc: 'PHI de-identification, audit logging, HIPAA-compliant serving', color: 'green' },
  { icon: '📋', name: 'SOX', desc: 'Automated audit-ready financial reporting pipelines', color: 'purple' },
  { icon: '🛡️', name: 'GDPR', desc: 'Right-to-explanation, privacy-by-design, data minimization', color: 'orange' },
  { icon: '🏦', name: 'OCC / CCAR', desc: 'Federal Reserve stress testing & model validation framework', color: 'blue' },
];

const skills = [
  { n: 'Python / SQL / R', p: 97 },
  { n: 'XGBoost / Gradient Boosting', p: 95 },
  { n: 'A/B Testing / Causal Inference', p: 93 },
  { n: 'SHAP / Model Explainability', p: 94 },
  { n: 'PyTorch / Transformers', p: 88 },
  { n: 'LangChain / RAG', p: 88 },
  { n: 'AWS SageMaker / MLflow', p: 86 },
  { n: 'PySpark / Databricks', p: 85 },
];

function SkillBar({ name, pct, is3D, delay }) {
  return (
    <motion.div className="mb-3 last:mb-0"
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
      viewport={{ once: true }} transition={{ delay }}>
      <div className="flex justify-between mb-1.5">
        <span className={`text-xs font-medium ${is3D ? 'text-slate-200' : 'text-slate-400'}`}>{name}</span>
        <span className={`text-[10px] font-bold ${is3D ? 'text-cyan-300' : 'text-blue-400'}`}>{pct}%</span>
      </div>
      <div className={`h-0.5 rounded-full ${is3D ? 'bg-white/5' : 'bg-slate-800'}`}>
        <motion.div className={`h-full rounded-full ${
          is3D
            ? 'bg-gradient-to-r from-cyan-400 to-purple-400 shadow-[0_0_6px_rgba(0,212,255,0.4)]'
            : 'bg-gradient-to-r from-blue-600 to-blue-400'
        }`}
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: delay + 0.2, ease: [.16,1,.3,1] }} />
      </div>
    </motion.div>
  );
}

export default function ComplianceWidget() {
  const { is3D } = useTheme();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">

      {/* Compliance panel */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.55 }}
        className={`p-6 rounded-2xl ${is3D ? 'gc-3d' : 'gc'}`}>

        {/* Status bar */}
        <div className={`flex items-center justify-between rounded-xl px-4 py-3 mb-5 border ${
          is3D
            ? 'bg-[#39ff14]/5 border-[#39ff14]/20 shadow-[0_0_20px_rgba(57,255,20,0.08)]'
            : 'bg-emerald-400/6 border-emerald-400/15'
        }`}>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full animate-pulse-dot ${is3D ? 'bg-[#39ff14] shadow-[0_0_10px_#39ff14]' : 'bg-emerald-400'}`} />
            <span className={`text-xs font-bold ${is3D ? 'text-[#39ff14] [text-shadow:0_0_8px_#39ff14]' : 'text-emerald-400'}`}>
              All Systems Audit Ready
            </span>
          </div>
          <span className={`text-[10px] ${is3D ? 'text-slate-300' : 'text-slate-500'}`}>5 Frameworks Active</span>
        </div>

        <div className="flex flex-col gap-2.5">
          {badges.map((b, i) => (
            <motion.div key={b.name}
              initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
                is3D
                  ? 'border-cyan-500/10 bg-white/2 hover:border-cyan-500/25'
                  : 'border-slate-700/50 bg-slate-800/30 hover:border-slate-600'
              }`}>
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-base flex-shrink-0 ${
                is3D ? 'bg-cyan-500/8' : 'bg-slate-800'
              }`}>{b.icon}</div>
              <div className="flex-1 min-w-0">
                <div className={`text-xs font-bold ${is3D ? 'text-white' : 'text-slate-200'}`}>{b.name}</div>
                <div className={`text-[10px] leading-relaxed ${is3D ? 'text-slate-300' : 'text-slate-500'}`}>{b.desc}</div>
              </div>
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                is3D ? 'bg-[#39ff14] shadow-[0_0_8px_#39ff14]' : 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.5)]'
              }`} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Skills panel */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.15 }}
        className={`p-6 rounded-2xl ${is3D ? 'gc-3d' : 'gc'}`}>
        <div className={`text-[10px] font-bold tracking-widest uppercase mb-1 ${is3D ? 'text-cyan-400' : 'text-blue-400'}`}>Proficiency</div>
        <h3 className={`text-xl font-extrabold mb-5 ${is3D ? 'text-white' : 'text-slate-100'}`}>
          Technical <span className={is3D ? 'text-cyan-300' : 'text-blue-400'}>Skills</span>
        </h3>
        {skills.map(({ n, p }, i) => (
          <SkillBar key={n} name={n} pct={p} is3D={is3D} delay={i * 0.08} />
        ))}
      </motion.div>
    </div>
  );
}
