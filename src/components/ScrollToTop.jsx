import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

export default function ScrollToTop() {
  const { is3D } = useTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center text-xl
            transition-all duration-300 border shadow-lg ${
            is3D
              ? 'bg-black/70 border-cyan-500/30 hover:border-cyan-400/60 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] backdrop-blur-xl'
              : 'bg-slate-900/80 border-slate-700 hover:border-slate-500 backdrop-blur-xl'
          }`}>
          🖱️
        </motion.button>
      )}
    </AnimatePresence>
  );
}
