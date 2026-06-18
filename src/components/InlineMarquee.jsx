import { useTheme } from '../context/ThemeContext.jsx';

// Unique ID counter so multiple marquees on the page each get their own keyframe name
let uid = 0;
function useId() {
  const [id] = [++uid];
  return `mq${id}`;
}

export default function InlineMarquee({ skills, speed = 22 }) {
  const { is3D } = useTheme();
  const id = useId();
  // Triple the list so there's always enough content to loop seamlessly
  const items = [...skills, ...skills, ...skills];

  return (
    <>
      <style>{`
        @keyframes ${id} {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .${id} {
          animation: ${id} ${speed}s linear infinite;
          will-change: transform;
        }
        .${id}:hover { animation-play-state: paused; }
      `}</style>

      <div style={{
        overflow: 'hidden',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        maskImage:       'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        padding: '10px 0',
      }}>
        <div className={`flex gap-3 w-max ${id}`}>
          {items.map((s, i) => (
            <span key={i}
              style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
              className={`text-[10px] font-bold font-mono px-3 py-1 rounded-full border select-none ${
                is3D
                  ? 'border-cyan-500/25 text-cyan-300 bg-cyan-500/6'
                  : 'border-slate-700 text-slate-400 bg-slate-800/50'
              }`}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
