import { useTheme } from '../context/ThemeContext.jsx';

export default function Footer() {
  const { is3D } = useTheme();
  return (
    <footer className={`relative z-10 border-t px-6 py-5 text-center transition-all duration-500 ${
      is3D ? 'border-cyan-500/10 text-cyan-900' : 'border-slate-800 text-slate-600'
    }`}>
      <p className="text-xs">© 2025 Vasu Mekala · Senior Data Scientist · Connecticut</p>
    </footer>
  );
}
