import { useTheme } from '../context/ThemeContext.jsx';

const SKILLS = [
  'Python','PyTorch','TensorFlow','LangChain','RAG','AWS SageMaker',
  'SQL','PySpark','Databricks','XGBoost','LightGBM','MLflow','SHAP',
  'SR 11-7','Docker','Kubernetes','Scikit-learn','FAISS','Apache Spark',
  'Snowflake','Power BI','Plotly','Hugging Face','dbt','Prophet','HIPAA','SOX',
];

export default function MarqueeFooter() {
  const { is3D } = useTheme();
  // Triple for seamless loop
  const items = [...SKILLS, ...SKILLS, ...SKILLS];

  return (
    <footer className={`border-t ${is3D ? 'border-cyan-500/10' : 'border-slate-800'}`}>
      <style>{`
        @keyframes footer-mq {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .footer-mq {
          animation: footer-mq 36s linear infinite;
          will-change: transform;
        }
        .footer-mq:hover { animation-play-state: paused; }
      `}</style>

      {/* Scrolling strip */}
      <div style={{
        overflow: 'hidden',
        padding: '16px 0',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        maskImage:       'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
      }}>
        <div className="flex gap-4 w-max footer-mq">
          {items.map((s, i) => (
            <span key={i}
              style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
              className={`text-xs font-bold font-mono px-4 py-1.5 rounded-full border select-none ${
                is3D
                  ? 'border-cyan-500/20 text-cyan-300 bg-cyan-500/5'
                  : 'border-slate-700 text-slate-400 bg-slate-800/50'
              }`}>
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className={`px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] ${
        is3D ? 'text-slate-500' : 'text-slate-600'
      }`}>
        <span>© {new Date().getFullYear()} Vasu Mekala — Senior Data Scientist</span>
        <span className={is3D ? 'text-cyan-500/40' : 'text-slate-700'}>
          Built with React · Framer Motion · Tailwind CSS
        </span>
      </div>
    </footer>
  );
}
