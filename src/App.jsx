import { useEffect } from 'react';
import { useTheme } from './context/ThemeContext.jsx';
import ParticleCanvas from './components/ParticleCanvas.jsx';
import Nav from './components/Nav.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import HeroSection from './components/HeroSection.jsx';
import CareerTimeline from './components/CareerTimeline.jsx';
import InlineMarquee from './components/InlineMarquee.jsx';
import LeadershipFlip from './components/LeadershipFlip.jsx';
import ProjectsBento from './components/ProjectsBento.jsx';
import CertsCompliance from './components/CertsCompliance.jsx';
import ContactSection from './components/ContactSection.jsx';
import MarqueeFooter from './components/MarqueeFooter.jsx';

const S = {
  career:     ['PyTorch','XGBoost','LangChain','RAG','SageMaker','PySpark','SR 11-7','MLflow','SHAP','Databricks','SQL','Scikit-learn','FAISS','Prophet','HIPAA','SOX'],
  leadership: ['Python','PyTorch','Statistical Modeling','SQL Optimization','A/B Testing','Experiment Design','Mentorship','Curriculum Design'],
  projects:   ['PyTorch','XGBoost','LangChain','RAG','FAISS','SageMaker','MLflow','SHAP','PySpark','Databricks','LightGBM','Prophet','SR 11-7','SOX','HIPAA'],
  compliance: ['SR 11-7','HIPAA','SOX','GDPR','OCC/CCAR','Model Risk','Audit Logging','SHAP','Fairness Audit','PII Governance'],
  contact:    ['Remote-Ready','Global','Open to Work','Senior IC','AI Leadership','ML Engineering','Data Science'],
};

function ProgressBar() {
  useEffect(() => {
    const bar = document.getElementById('progress-bar');
    const update = () => {
      if (!bar) return;
      bar.style.width = (scrollY / (document.body.scrollHeight - innerHeight) * 100) + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <div id="progress-bar" style={{ width: 0 }} />;
}

export default function App() {
  const { is3D } = useTheme();
  return (
    <div className={`min-h-screen transition-colors duration-500 ${is3D ? 'text-slate-50' : 'text-slate-100'}`}>
      <ProgressBar />
      <ParticleCanvas />
      <Nav />
      <ScrollToTop />
      <main className="pt-[56px]">
        <HeroSection />
        <CareerSection />
        <LeadershipSection />
        <ProjectsSection />
        <CertsSection />
        <ContactSectionWrapper />
      </main>
      <MarqueeFooter />
    </div>
  );
}

function SectionWrap({ id, children }) {
  const { is3D } = useTheme();
  return (
    <section id={id} className={`relative z-10 py-20 px-5 transition-colors duration-500 ${
      id !== 'hero' && !is3D ? 'border-t border-slate-800/60' : id !== 'hero' && is3D ? 'border-t border-cyan-500/8' : ''
    }`}>
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}

function SecHeader({ label, title, accent, sub }) {
  const { is3D } = useTheme();
  return (
    <div className="mb-12">
      <div className={`flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase mb-3 ${is3D ? 'text-cyan-400' : 'text-blue-400'}`}>
        <span className={`w-5 h-px ${is3D ? 'bg-cyan-400' : 'bg-blue-500'}`} />
        {label}
      </div>
      <h2 className={`font-black tracking-tight mb-2 ${is3D ? 'text-white' : 'text-slate-100'}`}
        style={{ fontSize: 'clamp(26px, 3.5vw, 44px)' }}>
        {title} <span className={is3D ? 'text-cyan-300' : 'text-blue-400'}>{accent}</span>
      </h2>
      {sub && <p className={`text-sm max-w-xl ${is3D ? 'text-slate-200 font-medium' : 'text-slate-500'}`}>{sub}</p>}
    </div>
  );
}

function SectionMarquee({ skillKey, speed }) {
  return (
    <div className="mt-10">
      <InlineMarquee skills={S[skillKey]} speed={speed || 22} />
    </div>
  );
}

function CareerSection() {
  return (
    <SectionWrap id="career">
      <SecHeader label="Experience" title="Career" accent="Timeline"
        sub="4+ years across Fintech, Telecom, and Healthcare — production ML with full compliance documentation." />
      <CareerTimeline />
      <SectionMarquee skillKey="career" speed={20} />
    </SectionWrap>
  );
}

function LeadershipSection() {
  return (
    <SectionWrap id="leadership">
      <SecHeader label="Impact" title="Leadership &" accent="Mentorship"
        sub="Teaching, mentoring, and raising the bar for the next generation of data practitioners." />
      <LeadershipFlip />
      <SectionMarquee skillKey="leadership" speed={26} />
    </SectionWrap>
  );
}

function ProjectsSection() {
  return (
    <SectionWrap id="projects">
      <SecHeader label="Featured Work" title="Projects" accent="Gallery"
        sub="Production systems with quantified business impact across Fraud, Healthcare, GenAI, and Retail." />
      <ProjectsBento />
      <SectionMarquee skillKey="projects" speed={18} />
    </SectionWrap>
  );
}

function CertsSection() {
  return (
    <SectionWrap id="compliance">
      <SecHeader label="Credentials & Governance" title="Certifications &" accent="Compliance" />
      <CertsCompliance />
      <SectionMarquee skillKey="compliance" speed={24} />
    </SectionWrap>
  );
}

function ContactSectionWrapper() {
  return (
    <SectionWrap id="contact">
      <SecHeader label="Let's Connect" title="Get in" accent="Touch"
        sub="Have a project in mind or just want to chat? Reach out — I'm always open to the right conversation." />
      <ContactSection />
      <SectionMarquee skillKey="contact" speed={30} />
    </SectionWrap>
  );
}
