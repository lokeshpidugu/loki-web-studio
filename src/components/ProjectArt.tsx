import type { Project } from '../data/projects';

const palettes = {
  prism: ['#2a1d6b', '#a78bfa', '#67e8f9'],
  ledger: ['#08313a', '#67e8f9', '#4f6df5'],
  drape: ['#3a1640', '#e29ad8', '#a78bfa'],
  circuit: ['#111a4d', '#6d8bff', '#67e8f9'],
};

/** Original abstract thumbnail made of flowing ribbons; swap for a real screenshot later. */
export default function ProjectArt({ art, title }: { art: Project['art']; title: string }) {
  const [base, a, b] = palettes[art];
  const shift = Object.keys(palettes).indexOf(art);

  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label={`Abstract placeholder artwork for ${title}`}>
      <defs>
        <linearGradient id={`r-${art}`} x1="0" y1="0" x2="1" y2="0">
          <stop stopColor={base} />
          <stop offset=".5" stopColor={a} />
          <stop offset=".75" stopColor={b} />
          <stop offset="1" stopColor={base} />
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="#0b0d14" />
      <g transform={`rotate(${[-18, 8, -52, 24][shift]} 300 200)`} fill="none" stroke={`url(#r-${art})`}>
        {Array.from({ length: 26 }, (_, i) => {
          const y = 40 + i * 12;
          const sway = Math.sin(i / 4 + shift) * 90;
          return (
            <path
              key={i}
              d={`M-150 ${y + sway} C 120 ${y - 150 + i * 6}, 330 ${y + 190 - i * 9}, 750 ${y - sway}`}
              strokeWidth={3 + (i % 5) * 3}
              opacity={0.18 + Math.abs(Math.sin(i / 3)) * 0.6}
            />
          );
        })}
      </g>
    </svg>
  );
}
