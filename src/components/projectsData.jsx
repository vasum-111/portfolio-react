/* ── SVG architecture diagrams ── */
function FraudDiagram() {
  return (
    <svg viewBox="0 0 480 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" style={{background:'#0d1117'}}>
      <defs><marker id="ma" markerWidth="5" markerHeight="5" refX="2.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5Z" fill="#3b82f6"/></marker></defs>
      <text x="240" y="20" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#334155" letterSpacing="2">FRAUD DETECTION PIPELINE</text>
      {[['IEEE-CIS','590K Txns',10],['Feature Eng','Behavioral',100],null,['SHAP','SR 11-7',306],['FastAPI','Real-time',392]].map((b,i)=> b ? (
        <g key={i}><rect x={b[2]} y="36" width={b[2]===100?82:b[2]===306?68:76} height="36" rx="6" fill="rgba(59,130,246,.1)" stroke="rgba(59,130,246,.3)" strokeWidth="1"/>
        <text x={b[2]+(b[2]===100?41:b[2]===306?34:38)} y="51" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#60a5fa" fontWeight="700">{b[0]}</text>
        <text x={b[2]+(b[2]===100?41:b[2]===306?34:38)} y="63" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#475569">{b[1]}</text></g>
      ) : null)}
      <rect x="200" y="30" width="88" height="48" rx="6" fill="rgba(99,102,241,.18)" stroke="rgba(99,102,241,.5)" strokeWidth="1.5"/>
      <text x="244" y="50" textAnchor="middle" fontFamily="Inter" fontSize="9" fill="#a5b4fc" fontWeight="700">Transformer</text>
      <text x="244" y="63" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#818cf8">PyTorch</text>
      {[[82,100],[182,200],[288,306],[374,392]].map(([x1,x2],i)=>(
        <line key={i} x1={x1} y1="54" x2={x2} y2="54" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#ma)"/>
      ))}
      {[['0.94','AUC-ROC','#3b82f6',10],['30%','FRAUD ↓','#22c55e',162],['SageMaker','DEPLOYED','#f59e0b',314]].map(([v,l,c,x])=>(
        <g key={l}><rect x={x} y="104" width={x===314?156:136} height="48" rx="6" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.07)"/>
        <text x={x+(x===314?78:68)} y="126" textAnchor="middle" fontFamily={x===314?"monospace":"Inter"} fontSize={x===314?12:18} fill={c} fontWeight="800">{v}</text>
        <text x={x+(x===314?78:68)} y="142" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#334155" letterSpacing="1">{l}</text></g>
      ))}
      <rect x="156" y="168" width="168" height="22" rx="5" fill="rgba(59,130,246,.06)" stroke="rgba(59,130,246,.2)"/>
      <text x="240" y="183" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#60a5fa">Capital One · Production</text>
    </svg>
  );
}

function HealthcareDiagram() {
  return (
    <svg viewBox="0 0 480 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" style={{background:'#0d1117'}}>
      <defs><marker id="mb" markerWidth="5" markerHeight="5" refX="2.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5Z" fill="#22c55e"/></marker></defs>
      <text x="240" y="20" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#334155" letterSpacing="2">HEALTHCARE AI · HIPAA</text>
      {[['MIMIC-IV','EHR Data',10,76],['Fairness','Audit',306,68],['HIPAA API','Compliant',392,76]].map(([t,s,x,w])=>(
        <g key={t}><rect x={x} y="36" width={w} height="36" rx="6" fill="rgba(34,197,94,.08)" stroke="rgba(34,197,94,.3)" strokeWidth="1"/>
        <text x={x+w/2} y="51" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#4ade80" fontWeight="700">{t}</text>
        <text x={x+w/2} y="63" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#475569">{s}</text></g>
      ))}
      <rect x="104" y="30" width="86" height="48" rx="6" fill="rgba(34,197,94,.14)" stroke="rgba(34,197,94,.45)" strokeWidth="1.5"/>
      <text x="147" y="50" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#4ade80" fontWeight="700">PyTorch</text>
      <text x="147" y="63" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#94a3b8">Readmission</text>
      <rect x="208" y="36" width="80" height="36" rx="6" fill="rgba(34,197,94,.08)" stroke="rgba(34,197,94,.3)" strokeWidth="1"/>
      <text x="248" y="54" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#4ade80" fontWeight="700">Prophet ER</text>
      {[[86,104],[190,208],[288,306],[374,392]].map(([x1,x2],i)=>(
        <line key={i} x1={x1} y1="54" x2={x2} y2="54" stroke="#22c55e" strokeWidth="1.5" markerEnd="url(#mb)"/>
      ))}
      {[['18%','WAIT TIME ↓','#22c55e',10],['0.82','AUC-ROC','#3b82f6',162],['HIPAA ✓','AUDIT READY','#4ade80',314]].map(([v,l,c,x])=>(
        <g key={l}><rect x={x} y="104" width={x===314?156:136} height="48" rx="6" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.07)"/>
        <text x={x+(x===314?78:68)} y="126" textAnchor="middle" fontFamily="Inter" fontSize="18" fill={c} fontWeight="800">{v}</text>
        <text x={x+(x===314?78:68)} y="142" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#334155" letterSpacing="1">{l}</text></g>
      ))}
      <rect x="156" y="168" width="168" height="22" rx="5" fill="rgba(34,197,94,.05)" stroke="rgba(34,197,94,.2)"/>
      <text x="240" y="183" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#4ade80">HCL Technologies</text>
    </svg>
  );
}

function RAGDiagram() {
  return (
    <svg viewBox="0 0 480 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" style={{background:'#0d1117'}}>
      <defs><marker id="mc" markerWidth="5" markerHeight="5" refX="2.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5Z" fill="#a78bfa"/></marker></defs>
      <text x="240" y="20" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#334155" letterSpacing="2">RAG PIPELINE · GENAI</text>
      {[['SEC 10-K','Corpus',10,70],['Embeddings','ada-002',98,76],['LangChain','Chain',286,80],['GPT-3.5','Response',384,84]].map(([t,s,x,w])=>(
        <g key={t}><rect x={x} y="36" width={w} height="36" rx="6" fill="rgba(168,85,247,.1)" stroke="rgba(168,85,247,.3)" strokeWidth="1"/>
        <text x={x+w/2} y="51" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#c084fc" fontWeight="700">{t}</text>
        <text x={x+w/2} y="63" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#475569">{s}</text></g>
      ))}
      <rect x="192" y="30" width="76" height="48" rx="6" fill="rgba(168,85,247,.18)" stroke="rgba(168,85,247,.5)" strokeWidth="1.5"/>
      <text x="230" y="50" textAnchor="middle" fontFamily="Inter" fontSize="9" fill="#c084fc" fontWeight="700">FAISS</text>
      <text x="230" y="63" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#a78bfa">Vector DB</text>
      {[[80,98],[174,192],[268,286],[366,384]].map(([x1,x2],i)=>(
        <line key={i} x1={x1} y1="54" x2={x2} y2="54" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#mc)"/>
      ))}
      {[['0.91','PRECISION@K','#a78bfa',10],['+20%','ACCURACY','#22c55e',162],['210ms','P95 LATENCY','#f59e0b',314]].map(([v,l,c,x])=>(
        <g key={l}><rect x={x} y="104" width={x===314?156:136} height="48" rx="6" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.07)"/>
        <text x={x+(x===314?78:68)} y="126" textAnchor="middle" fontFamily="Inter" fontSize="18" fill={c} fontWeight="800">{v}</text>
        <text x={x+(x===314?78:68)} y="142" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#334155" letterSpacing="1">{l}</text></g>
      ))}
      <rect x="156" y="168" width="168" height="22" rx="5" fill="rgba(168,85,247,.06)" stroke="rgba(168,85,247,.2)"/>
      <text x="240" y="183" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#c084fc">LLM-as-Judge Eval</text>
    </svg>
  );
}

function RetailDiagram() {
  return (
    <svg viewBox="0 0 480 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" style={{background:'#0d1117'}}>
      <defs><marker id="md" markerWidth="5" markerHeight="5" refX="2.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5Z" fill="#fb923c"/></marker></defs>
      <text x="240" y="20" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#334155" letterSpacing="2">RETAIL FORECASTING</text>
      {[['M5 Dataset','Walmart',10,70],['Uplift Model','Promo',200,76],['Inventory','Reorder Eng',294,84],['Reorder ✓','Automated',396,72]].map(([t,s,x,w])=>(
        <g key={t}><rect x={x} y="36" width={w} height="36" rx="6" fill="rgba(249,115,22,.1)" stroke="rgba(249,115,22,.3)" strokeWidth="1"/>
        <text x={x+w/2} y="51" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#fb923c" fontWeight="700">{t}</text>
        <text x={x+w/2} y="63" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#475569">{s}</text></g>
      ))}
      <rect x="98" y="30" width="84" height="48" rx="6" fill="rgba(249,115,22,.16)" stroke="rgba(249,115,22,.45)" strokeWidth="1.5"/>
      <text x="140" y="50" textAnchor="middle" fontFamily="Inter" fontSize="9" fill="#fb923c" fontWeight="700">LightGBM</text>
      <text x="140" y="63" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#94a3b8">Hierarchical</text>
      {[[80,98],[182,200],[276,294],[378,396]].map(([x1,x2],i)=>(
        <line key={i} x1={x1} y1="54" x2={x2} y2="54" stroke="#fb923c" strokeWidth="1.5" markerEnd="url(#md)"/>
      ))}
      {[['15%','INVENTORY ↓','#fb923c',10],['WRMSSE','EVAL METRIC','#3b82f6',162],['Prophet','PROMO BASE','#22c55e',314]].map(([v,l,c,x])=>(
        <g key={l}><rect x={x} y="104" width={x===314?156:136} height="48" rx="6" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.07)"/>
        <text x={x+(x===314?78:68)} y="126" textAnchor="middle" fontFamily="Inter" fontSize={x===162?13:18} fill={c} fontWeight="800">{v}</text>
        <text x={x+(x===314?78:68)} y="142" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#334155" letterSpacing="1">{l}</text></g>
      ))}
      <rect x="156" y="168" width="168" height="22" rx="5" fill="rgba(249,115,22,.06)" stroke="rgba(249,115,22,.2)"/>
      <text x="240" y="183" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#fb923c">Cognizant · Retail Analytics</text>
    </svg>
  );
}

export const projects = [
  {
    title: 'Real-Time Fraud Detection — Transformer Sequence Model',
    desc: 'Transformer model on 590K+ IEEE-CIS transactions with SHAP explainability for SR 11-7 docs. Deployed on SageMaker with PSI drift monitoring and challenger model framework.',
    impact: '📉 30% reduction in undetected fraud · AUC-ROC 0.94',
    businessImpact: 'Reduced false-positive rate 18%, saving $2.1M annually in manual review costs. Full SR 11-7 model documentation delivered to Federal Reserve audit team.',
    stack: ['PyTorch','XGBoost','SHAP','SageMaker','SR 11-7','FastAPI','MLflow','PSI Monitoring'],
    Diagram: FraudDiagram,
  },
  {
    title: 'Patient Readmission Risk + ER Capacity Planning',
    desc: 'PyTorch classifier on MIMIC-IV EHR + Prophet ER demand forecasting. Fairness audit by age and insurance type. HIPAA-compliant FastAPI serving with full audit logging.',
    impact: '⏱️ 18% reduction in ER wait times · AUC-ROC 0.82',
    businessImpact: 'Deployed in 3-hospital network. Bias-corrected model reduced demographic disparity 23%. HIPAA audit package cleared first compliance review without revisions.',
    stack: ['PyTorch','Prophet','MIMIC-IV','SHAP','HIPAA','Fairness ML','FastAPI','AWS'],
    Diagram: HealthcareDiagram,
  },
  {
    title: 'RAG System with Evaluation Harness + Agentic Workflow',
    desc: 'LangChain + FAISS RAG over SEC 10-K corpus. LLM-as-judge faithfulness scoring. Multi-step agentic query decomposition for financial Q&A at P95 latency of 210ms.',
    impact: '🎯 20% improvement in answer accuracy · Precision@K 0.91',
    businessImpact: 'Financial analysts reduced research time by 40%. LLM-as-judge eval harness caught 15% of hallucinations before production deployment.',
    stack: ['LangChain','FAISS','GPT-3.5','EDGAR','Agentic AI','LLM-as-Judge','SEC 10-K'],
    Diagram: RAGDiagram,
  },
  {
    title: 'Retail Demand Forecasting + Promotion Uplift Modeling',
    desc: 'Hierarchical LightGBM SKU forecast + two-model uplift isolating genuine promo lift. Inventory reorder engine with safety-stock optimization on M5 Walmart dataset.',
    impact: '📊 15% reduction in excess inventory cost · 28% fewer stockouts',
    businessImpact: 'SOX-compliant automated reporting replaced 120+ manual Excel reports. Inventory engine saved $850K in excess carrying costs in Q1 pilot.',
    stack: ['LightGBM','Prophet','M5 Dataset','Uplift','WRMSSE','SOX','Python','Tableau'],
    Diagram: RetailDiagram,
  },
];
