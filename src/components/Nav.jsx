import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const links = [
  { href: '#hero', label: 'Home' },
  { href: '#career', label: 'Career' },
  { href: '#leadership', label: 'Leadership' },
  { href: '#projects', label: 'Projects' },
  { href: '#compliance', label: 'Compliance' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const { is3D, toggle } = useTheme();
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const ids = links.map(l => l.href.slice(1));
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) { setActive(id); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 h-14 transition-all duration-500 ${
      scrolled
        ? is3D
          ? 'bg-black/90 border-b border-cyan-500/10 shadow-[0_0_20px_rgba(0,212,255,0.05)] backdrop-blur-xl'
          : 'bg-slate-950/92 border-b border-slate-800/60 backdrop-blur-xl'
        : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-5 h-full flex items-center justify-between gap-3">
        <a href="#hero" onClick={e => scrollTo(e, '#hero')}
          className="flex items-center gap-2 flex-shrink-0">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-black text-white transition-all duration-500 ${
            is3D
              ? 'bg-gradient-to-br from-cyan-400 to-purple-500 shadow-[0_0_14px_rgba(0,212,255,0.5)]'
              : 'bg-gradient-to-br from-blue-600 to-blue-400'
          }`}>VM</div>
          <span className="hidden sm:block text-sm font-bold tracking-tight text-slate-100">Vasu Mekala</span>
        </a>

        <div className="hidden lg:flex items-center gap-0.5">
          {links.map(({ href, label }) => (
            <a key={href} href={href} onClick={e => scrollTo(e, href)}
              className={`relative px-3 py-1.5 text-[11px] font-semibold rounded-lg transition-all duration-200 ${
                active === href.slice(1)
                  ? is3D ? 'text-cyan-300' : 'text-blue-400'
                  : is3D ? 'text-slate-300 hover:text-cyan-200' : 'text-slate-400 hover:text-slate-100'
              }`}>
              {active === href.slice(1) && (
                <motion.span layoutId="nav-active"
                  className={`absolute inset-0 rounded-lg ${is3D ? 'bg-cyan-500/10' : 'bg-slate-800'}`}
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }} />
              )}
              <span className="relative z-10">{label}</span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="hidden md:flex items-center gap-1.5 text-[9px] font-bold tracking-widest uppercase text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Open to Work
          </div>

          <div className="flex items-center gap-2">
            <span className={`hidden sm:block text-[9px] font-bold tracking-wide ${!is3D ? 'text-blue-400' : 'text-slate-500'}`}>Corp</span>
            <button onClick={toggle} aria-label="Toggle 3D mode"
              className={`relative w-11 h-6 rounded-full border transition-all duration-400 cursor-pointer ${
                is3D ? 'bg-cyan-500/15 border-cyan-500/40 shadow-[0_0_10px_rgba(0,212,255,0.25)]'
                     : 'bg-slate-700/60 border-slate-600'
              }`}>
              <motion.div animate={{ x: is3D ? 21 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                className={`absolute top-0.5 w-5 h-5 rounded-full ${
                  is3D
                    ? 'bg-gradient-to-br from-cyan-400 to-purple-500 shadow-[0_0_10px_rgba(0,212,255,0.6)]'
                    : 'bg-gradient-to-br from-slate-300 to-slate-500'
                }`} />
            </button>
            <span className={`hidden sm:block text-[9px] font-bold tracking-wide ${is3D ? 'text-cyan-400' : 'text-slate-500'}`}>3D</span>
          </div>

          <a href="Vasu_Data_Scientist.pdf" download
            className={`hidden sm:block text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all duration-300 ${
              is3D ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_12px_rgba(0,212,255,0.35)]'
                   : 'bg-blue-600 text-white hover:bg-blue-500'
            }`}>↓ Resume</a>
        </div>
      </div>
    </nav>
  );
}
