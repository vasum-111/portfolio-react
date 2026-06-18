import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import InlineMarquee from './InlineMarquee.jsx';

/* ── Animated SVG Illustrations ── */

function FraudSVG({ is3D }) {
  const c = is3D ? '#00d4ff' : '#3b82f6';
  const dim = is3D ? '#1a4a6e' : '#1e3a5f';
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <style>{`
        @keyframes pulse-node{0%,100%{opacity:.5}50%{opacity:1}}
        @keyframes flow-dash{to{stroke-dashoffset:-40}}
        .pn{animation:pulse-node 2s ease-in-out infinite;}
        .pn2{animation:pulse-node 2s .4s ease-in-out infinite;}
        .pn3{animation:pulse-node 2s .8s ease-in-out infinite;}
        .fl{stroke-dasharray:10 6;animation:flow-dash 1.2s linear infinite;}
        .fla{stroke-dasharray:10 6;animation:flow-dash 1.2s .3s linear infinite;}
      `}</style>
      <circle cx="30" cy="60" r="7" fill={dim} stroke={c} strokeWidth="1.5" className="pn"/>
      <text x="30" y="63" textAnchor="middle" fill={c} fontSize="5.5" fontFamily="monospace">T-3</text>
      <circle cx="90" cy="60" r="7" fill={dim} stroke={c} strokeWidth="1.5" className="pn2"/>
      <text x="90" y="63" textAnchor="middle" fill={c} fontSize="5.5" fontFamily="monospace">T-2</text>
      <circle cx="150" cy="60" r="7" fill={dim} stroke={c} strokeWidth="1.5" className="pn3"/>
      <text x="150" y="63" textAnchor="middle" fill={c} fontSize="5.5" fontFamily="monospace">T-1</text>
      <rect x="198" y="38" width="52" height="26" rx="5" fill={dim} stroke={c} strokeWidth="1.2"/>
      <text x="224" y="50" textAnchor="middle" fill={c} fontSize="6" fontFamily="monospace">Transformer</text>
      <text x="224" y="60" textAnchor="middle" fill={c} fontSize="5.5" fontFamily="monospace">Sequence</text>
      <circle cx="290" cy="40" r="7" fill={dim} stroke="#22c55e" strokeWidth="1.5"/>
      <text x="290" y="43" textAnchor="middle" fill="#22c55e" fontSize="5" fontFamily="monospace">PASS</text>
      <circle cx="290" cy="80" r="7" fill={dim} stroke="#ef4444" strokeWidth="1.5"/>
      <text x="290" y="83" textAnchor="middle" fill="#ef4444" fontSize="5" fontFamily="monospace">FLAG</text>
      <line x1="37" y1="60" x2="83" y2="60" stroke={c} strokeWidth="1" strokeOpacity=".5" className="fl"/>
      <line x1="97" y1="60" x2="143" y2="60" stroke={c} strokeWidth="1" strokeOpacity=".5" className="fl"/>
      <line x1="157" y1="60" x2="197" y2="55" stroke={c} strokeWidth="1" strokeOpacity=".5" className="fla"/>
      <line x1="250" y1="52" x2="283" y2="43" stroke="#22c55e" strokeWidth="1" strokeOpacity=".5" className="fl"/>
      <line x1="250" y1="58" x2="283" y2="77" stroke="#ef4444" strokeWidth="1" strokeOpacity=".5" className="fla"/>
      <text x="90" y="100" textAnchor="middle" fill={c} fontSize="5.5" fontFamily="monospace" opacity=".65">Customer Transaction Sequence → Fraud Probability</text>
      <text x="224" y="100" textAnchor="middle" fill="#f59e0b" fontSize="5.5" fontFamily="monospace" opacity=".8">SHAP · PSI Drift · SR 11-7</text>
    </svg>
  );
}

function HealthcareSVG({ is3D }) {
  const c = is3D ? '#00d4ff' : '#3b82f6';
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <style>{`
        @keyframes bar-grow{from{transform:scaleY(0);transform-origin:bottom}to{transform:scaleY(1);transform-origin:bottom}}
        @keyframes line-draw{from{stroke-dashoffset:220}to{stroke-dashoffset:0}}
        .bg1{animation:bar-grow 1s .1s ease-out both;}
        .bg2{animation:bar-grow 1s .22s ease-out both;}
        .bg3{animation:bar-grow 1s .34s ease-out both;}
        .bg4{animation:bar-grow 1s .46s ease-out both;}
        .bg5{animation:bar-grow 1s .58s ease-out both;}
        .ld{stroke-dasharray:220;animation:line-draw 2s .7s ease-out both;}
      `}</style>
      <rect x="20" y="55" width="22" height="45" rx="2" fill="#0066cc55" className="bg1"/>
      <rect x="58" y="40" width="22" height="60" rx="2" fill="#0066cc55" className="bg2"/>
      <rect x="96" y="65" width="22" height="35" rx="2" fill="#0066cc55" className="bg3"/>
      <rect x="134" y="50" width="22" height="50" rx="2" fill="#0066cc55" className="bg4"/>
      <rect x="172" y="72" width="22" height="28" rx="2" fill="#22c55e55" className="bg5"/>
      <polyline points="31,68 69,52 107,76 145,62 183,80 225,58 280,50"
        stroke={c} strokeWidth="2" fill="none" strokeLinecap="round" className="ld"/>
      <circle cx="280" cy="50" r="4" fill={c}/>
      <text x="160" y="112" textAnchor="middle" fill={c} fontSize="5.5" fontFamily="monospace" opacity=".7">Readmission Risk + Acuity-Adjusted ER Forecast · MIMIC-IV</text>
      <text x="255" y="43" fill="#22c55e" fontSize="6" fontFamily="monospace">−18% wait</text>
    </svg>
  );
}

function RAGSVG({ is3D }) {
  const c = is3D ? '#00d4ff' : '#3b82f6';
  const p = '#a855f7';
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <style>{`
        @keyframes flow-r{to{stroke-dashoffset:-30}}
        @keyframes glow-in{0%,100%{opacity:.4}50%{opacity:1}}
        .fr{stroke-dasharray:8 5;animation:flow-r 1s linear infinite;}
        .fr2{stroke-dasharray:8 5;animation:flow-r 1s .25s linear infinite;}
        .fr3{stroke-dasharray:8 5;animation:flow-r 1s .5s linear infinite;}
        .gi{animation:glow-in 2s ease-in-out infinite;}
      `}</style>
      <rect x="5" y="40" width="50" height="38" rx="5" fill="#1a1a3e" stroke={p} strokeWidth="1.2"/>
      <text x="30" y="55" textAnchor="middle" fill={p} fontSize="6" fontFamily="monospace">Domain</text>
      <text x="30" y="65" textAnchor="middle" fill={p} fontSize="6" fontFamily="monospace">Docs</text>
      <rect x="75" y="40" width="52" height="38" rx="5" fill="#1a1a3e" stroke={c} strokeWidth="1.2"/>
      <text x="101" y="55" textAnchor="middle" fill={c} fontSize="6" fontFamily="monospace">FAISS</text>
      <text x="101" y="65" textAnchor="middle" fill={c} fontSize="6" fontFamily="monospace">Retrieval</text>
      <rect x="147" y="40" width="52" height="38" rx="5" fill="#1a1a3e" stroke={p} strokeWidth="1.2" className="gi"/>
      <text x="173" y="55" textAnchor="middle" fill={p} fontSize="6" fontFamily="monospace">Agent</text>
      <text x="173" y="65" textAnchor="middle" fill={p} fontSize="6" fontFamily="monospace">Decompose</text>
      <rect x="219" y="32" width="96" height="54" rx="5" fill="#0a2a0a" stroke="#22c55e" strokeWidth="1.2"/>
      <text x="267" y="52" textAnchor="middle" fill="#22c55e" fontSize="6" fontFamily="monospace">Eval Harness</text>
      <text x="267" y="63" textAnchor="middle" fill="#22c55e" fontSize="5.5" fontFamily="monospace">Faithfulness Score</text>
      <text x="267" y="74" textAnchor="middle" fill="#22c55e" fontSize="5.5" fontFamily="monospace">P95: 210ms</text>
      <line x1="56" y1="59" x2="74" y2="59" stroke={c} strokeWidth="1.5" className="fr"/>
      <line x1="128" y1="59" x2="146" y2="59" stroke={p} strokeWidth="1.5" className="fr2"/>
      <line x1="200" y1="59" x2="218" y2="59" stroke="#22c55e" strokeWidth="1.5" className="fr3"/>
      <text x="160" y="108" textAnchor="middle" fill={c} fontSize="5.5" fontFamily="monospace" opacity=".7">LangChain · FAISS · LLM-as-Judge · Agentic Decomposition</text>
    </svg>
  );
}

function RetailSVG({ is3D }) {
  const c = is3D ? '#00d4ff' : '#3b82f6';
  const gold = '#f59e0b';
  return (
    <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <style>{`
        @keyframes fill-bar{from{width:0}to{}}
        @keyframes ld2{from{stroke-dashoffset:250}to{stroke-dashoffset:0}}
        .fb1{animation:fill-bar 1s .1s ease-out both;}
        .fb2{animation:fill-bar 1s .25s ease-out both;}
        .fb3{animation:fill-bar 1s .4s ease-out both;}
        .fc{stroke-dasharray:250;animation:ld2 2s .5s ease-out both;}
        .fu{stroke-dasharray:250;animation:ld2 2s .9s ease-out both;}
      `}</style>
      <rect x="20" y="70" height="14" rx="3" fill="#3b82f644" stroke={c} strokeWidth=".8" className="fb1" style={{width:120}}/>
      <rect x="20" y="90" height="10" rx="3" fill="#22c55e33" stroke="#22c55e" strokeWidth=".8" className="fb2" style={{width:75}}/>
      <text x="148" y="80" fill={c} fontSize="6" fontFamily="monospace">Raw Demand</text>
      <text x="100" y="100" fill="#22c55e" fontSize="6" fontFamily="monospace">Uplift-Adj</text>
      <polyline points="20,55 65,38 110,48 155,30 200,42 245,28 295,35"
        stroke={gold} strokeWidth="1.8" fill="none" strokeLinecap="round" className="fc"/>
      <polyline points="20,62 65,50 110,58 155,44 200,55 245,42 295,48"
        stroke="#22c55e" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeDasharray="5 3" className="fu"/>
      <text x="300" y="33" fill={gold} fontSize="5.5" fontFamily="monospace">Base</text>
      <text x="300" y="47" fill="#22c55e" fontSize="5.5" fontFamily="monospace">Lift</text>
      <text x="160" y="112" textAnchor="middle" fill={gold} fontSize="5.5" fontFamily="monospace" opacity=".8">LightGBM · M5 · Uplift · Reorder Point · Safety Stock</text>
    </svg>
  );
}

/* ── Project data — full senior framing ── */
const projects = [
  {
    title: 'Real-Time Fraud Detection — Transaction Sequence Modeling',
    desc: 'Legacy point-in-time GBMs miss "slow-burn" fraud that unfolds across multiple transactions. Built a Transformer sequence model (+ LSTM baseline) on the last N customer transactions to capture behavioral drift. SHAP on baseline, attention visualization on transformer. PSI drift monitor with auto-retraining trigger. FastAPI serving with SR 11-7 model card documenting performance by segment.',
    impact: 'Reduces false negatives on multi-step fraud vs. GBM baseline — est. $X prevented per 100K txns',
    impactIcon: '📉',
    company: 'Capital One',
    color: '#e63946',
    accent: 'rgba(230,57,70,0.08)',
    span: 'lg:col-span-2',
    dataset: 'IEEE-CIS Fraud Detection (Kaggle)',
    marqueeSkills: ['PyTorch','Transformer','LSTM','XGBoost','SHAP','SageMaker','FastAPI','SR 11-7','MLflow','PSI Drift'],
    Diagram: FraudSVG,
  },
  {
    title: 'Patient Readmission Risk + ER Capacity Planning',
    desc: 'Hospitals solve readmission and ER staffing separately — but they\'re operationally linked. Built a combined pipeline: readmission classifier (GBM + neural net, SHAP per patient) + Prophet ER arrival forecast, then merged into an acuity-adjusted demand forecast weighting arrivals by high-risk patient proportion. Fairness audit by age, insurance type, and race/ethnicity — disparities documented with remediation plan.',
    impact: 'Top-X% risk flagging could cut 30-day readmissions Y% — Z-day staffing lead time vs. raw forecast',
    impactIcon: '⏱️',
    company: 'HCL Technologies',
    color: '#0066cc',
    accent: 'rgba(0,102,204,0.08)',
    span: 'lg:col-span-1',
    dataset: 'MIMIC-IV (PhysioNet) / Synthea',
    marqueeSkills: ['PyTorch','Prophet','ARIMA','SHAP','HIPAA','MIMIC-IV','Fairness Audit','GDPR','MLflow'],
    Diagram: HealthcareSVG,
  },
  {
    title: 'RAG System with Eval Harness + Agentic Workflow',
    desc: 'Most RAG prototypes skip rigorous evaluation — causing hallucination and low trust in regulated industries. Built RAG over SEC 10-K filings (LangChain + FAISS), with a ground-truth eval set measuring retrieval precision/recall@k and faithfulness via LLM-as-judge. Added an agentic decomposition layer for multi-part queries: decomposes → retrieves per sub-query → synthesizes. Benchmarked single-pass vs. agentic on hard questions, reporting quality/cost tradeoff.',
    impact: 'Agentic decomposition +X pts faithfulness on multi-part queries vs. single-pass RAG at Z× LLM cost',
    impactIcon: '🎯',
    company: 'Personal Project',
    color: '#a855f7',
    accent: 'rgba(168,85,247,0.08)',
    span: 'lg:col-span-1',
    dataset: 'SEC EDGAR 10-K filings (public)',
    marqueeSkills: ['LangChain','RAG','FAISS','LLM-as-Judge','Agentic AI','SageMaker','EDGAR','Faithfulness Eval'],
    Diagram: RAGSVG,
  },
  {
    title: 'Retail Demand Forecasting + Promotion Uplift Modeling',
    desc: 'Retailers overstock because promo demand forecasts confuse "incremental" with "would\'ve bought anyway" sales. Built hierarchical LightGBM (store → SKU) with calendar/promo features vs. seasonal naive baseline. Then a two-model uplift approach — promo vs. counterfactual — to isolate true incremental lift. Uplift-adjusted forecast fed into reorder point + safety stock calculation (lead-time demand + z-score × σ). SOX-compliant audit logging throughout.',
    impact: 'Uplift adjustment shifts promo forecast X% for promoted SKUs — reduces projected overstock $Z in holding cost',
    impactIcon: '📊',
    company: 'Cognizant',
    color: '#f59e0b',
    accent: 'rgba(245,158,11,0.08)',
    span: 'lg:col-span-2',
    dataset: 'M5 Forecasting — Walmart (Kaggle)',
    marqueeSkills: ['LightGBM','XGBoost','PySpark','Databricks','Uplift Modeling','SOX','MLflow','SQL','SHAP'],
    Diagram: RetailSVG,
  },
];

export default function ProjectsBento() {
  const { is3D } = useTheme();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-auto">
      {projects.map((p, i) => (
        <ProjectCard key={p.title} project={p} index={i} is3D={is3D} />
      ))}
    </div>
  );
}

function ProjectCard({ project: p, index, is3D }) {
  const cardRef = useRef(null);

  function onMouseMove(e) {
    if (!is3D || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cardRef.current.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.015)`;
    cardRef.current.style.boxShadow = `0 20px 40px rgba(0,212,255,0.1), 0 0 0 1px rgba(0,212,255,0.15)`;
  }
  function onMouseLeave() {
    if (cardRef.current) { cardRef.current.style.transform = ''; cardRef.current.style.boxShadow = ''; }
  }

  const { Diagram } = p;

  return (
    <motion.div ref={cardRef}
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.1 }}
      onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}
      className={`${p.span} rounded-2xl overflow-hidden flex flex-col transition-all duration-300 ${
        is3D ? 'gc-3d hover:border-cyan-500/30' : 'gc hover:border-slate-700'
      }`}>

      {/* Animated diagram */}
      <div className="px-5 pt-5 pb-2"
        style={{ background: is3D ? 'rgba(0,8,20,0.6)' : 'rgba(8,15,30,0.5)' }}>
        <Diagram is3D={is3D} />
      </div>

      {/* Card content */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span className={`text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border ${
                is3D ? 'border-cyan-500/20 text-cyan-400 bg-cyan-500/6' : 'border-slate-700 text-slate-500 bg-slate-800/60'
              }`}>{p.company}</span>
              <span className={`text-[9px] font-mono ${is3D ? 'text-slate-500' : 'text-slate-600'}`}>
                📂 {p.dataset}
              </span>
            </div>
            <h3 className={`font-extrabold text-sm leading-snug ${is3D ? 'text-white' : 'text-slate-100'}`}>{p.title}</h3>
          </div>
          <div className="text-xl flex-shrink-0">{p.impactIcon}</div>
        </div>

        <p className={`text-xs leading-relaxed flex-1 ${is3D ? 'text-slate-200' : 'text-slate-400'}`}>{p.desc}</p>

        {/* Impact — styled as assumption-explicit senior framing */}
        <div className="rounded-lg px-3 py-2"
          style={{ background: p.accent, border: `1px solid ${p.color}35` }}>
          <p className={`text-[10px] font-bold mb-0.5 ${is3D ? 'text-slate-300' : 'text-slate-400'}`}>
            Impact Framing
          </p>
          <p className="text-xs font-semibold leading-snug" style={{ color: p.color }}>{p.impact}</p>
        </div>
      </div>

      {/* Per-project skill marquee */}
      <div className={`px-3 pb-3 ${is3D ? 'border-t border-cyan-500/8' : 'border-t border-slate-800/60'}`}>
        <InlineMarquee skills={p.marqueeSkills} speed={14} />
      </div>
    </motion.div>
  );
}
