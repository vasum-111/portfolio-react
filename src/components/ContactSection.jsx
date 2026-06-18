import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

export default function ContactSection() {
  const { is3D } = useTheme();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) { setForm(p => ({ ...p, [e.target.name]: e.target.value })); }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`From: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:vasumekala53@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  const inputCls = `w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-300 border ${
    is3D
      ? 'bg-black/40 border-cyan-500/15 text-white placeholder-slate-500 focus:border-cyan-400/50 focus:shadow-[0_0_0_2px_rgba(0,212,255,0.12)]'
      : 'bg-slate-800/60 border-slate-700 text-slate-100 placeholder-slate-500 focus:border-slate-500 focus:bg-slate-800'
  }`;

  return (
    /* Single column — everything stacked vertically */
    <div className="max-w-xl mx-auto flex flex-col gap-8">

      {/* Tagline */}
      <div className="flex flex-col gap-2">
        <p className={`text-base font-semibold ${is3D ? 'text-slate-200' : 'text-slate-300'}`}>
          Have a project in mind or just want to chat?
        </p>
        <p className={`text-sm ${is3D ? 'text-slate-400' : 'text-slate-500'}`}>
          Get in Touch — I'm available for senior data science, ML engineering, and AI leadership roles worldwide.
        </p>
      </div>

      {/* Contact details — vertical stack */}
      <div className="flex flex-col gap-3">
        <InfoRow is3D={is3D} icon="📍" label="Location" value="Global / Remote-Ready" />
        <InfoRow is3D={is3D} icon="📧" label="Email"
          value={
            <a href="mailto:vasumekala53@gmail.com"
              className={`${is3D ? 'text-cyan-400 hover:text-cyan-300' : 'text-blue-400 hover:text-blue-300'} transition-colors`}>
              vasumekala53@gmail.com
            </a>
          } />
        <InfoRow is3D={is3D} icon="💬" label="SMS / Signal"
          value={
            <a href="sms:+12138769232"
              className={`${is3D ? 'text-cyan-400 hover:text-cyan-300' : 'text-blue-400 hover:text-blue-300'} transition-colors`}>
              +1 (213) 876-9232
            </a>
          } />
      </div>

      {/* Social links — vertical stack */}
      <div className="flex flex-col gap-2">
        <p className={`text-xs font-bold tracking-widest uppercase ${is3D ? 'text-cyan-400' : 'text-slate-500'}`}>Connect</p>
        <div className="flex flex-col gap-2">
          <SocialBtn is3D={is3D} href="https://www.linkedin.com/in/vasu-mekala-data/" icon="🔗" label="LinkedIn" />
          <SocialBtn is3D={is3D} href="https://github.com/vasum-111" icon="⚡" label="GitHub" />
          <SocialBtn is3D={is3D} href="Vasu_Data_Scientist.pdf" icon="📄" label="Resume PDF" download />
        </div>
      </div>

      {/* Divider */}
      <div className={`h-px w-full ${is3D ? 'bg-cyan-500/10' : 'bg-slate-800'}`} />

      {/* Contact form — fully vertical */}
      <motion.form onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.5 }}
        className="flex flex-col gap-4">

        <div className="flex flex-col gap-1.5">
          <label className={`text-xs font-semibold ${is3D ? 'text-slate-300' : 'text-slate-400'}`}>Full Name</label>
          <input name="name" value={form.name} onChange={handleChange} required
            placeholder="Jane Smith" className={inputCls} autoComplete="off" />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className={`text-xs font-semibold ${is3D ? 'text-slate-300' : 'text-slate-400'}`}>Email Address</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} required
            placeholder="jane@company.com" className={inputCls} autoComplete="off" />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className={`text-xs font-semibold ${is3D ? 'text-slate-300' : 'text-slate-400'}`}>Message</label>
          <textarea name="message" value={form.message} onChange={handleChange} required
            rows={5} placeholder="Tell me about the role or project..."
            className={`${inputCls} resize-none`} />
        </div>

        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="sent"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="rounded-xl py-3 text-center text-sm font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/25">
              ✓ Opening your mail client…
            </motion.div>
          ) : (
            <motion.button key="btn" type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className={`w-full py-3 rounded-xl text-sm font-extrabold tracking-wide transition-all duration-300 ${
                is3D
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black hover:from-cyan-400 shadow-[0_0_20px_rgba(0,212,255,0.25)]'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 shadow-lg'
              }`}>
              Send Message →
            </motion.button>
          )}
        </AnimatePresence>
      </motion.form>
    </div>
  );
}

function InfoRow({ icon, label, value, is3D }) {
  return (
    <div className={`flex items-start gap-3 rounded-xl px-4 py-3 ${
      is3D ? 'bg-black/30 border border-cyan-500/10' : 'bg-slate-800/50 border border-slate-800'
    }`}>
      <span className="text-base">{icon}</span>
      <div>
        <p className={`text-[9px] font-bold tracking-widest uppercase mb-0.5 ${is3D ? 'text-cyan-400/70' : 'text-slate-500'}`}>{label}</p>
        <div className={`text-xs font-medium ${is3D ? 'text-slate-200' : 'text-slate-300'}`}>{value}</div>
      </div>
    </div>
  );
}

function SocialBtn({ href, label, icon, is3D, download }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" download={download || undefined}
      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${
        is3D
          ? 'border-cyan-500/20 text-cyan-300 bg-cyan-500/5 hover:bg-cyan-500/12 hover:border-cyan-400/40'
          : 'border-slate-700 text-slate-300 bg-slate-800/60 hover:bg-slate-700 hover:border-slate-600'
      }`}>
      <span className="text-base">{icon}</span>{label}
    </a>
  );
}
