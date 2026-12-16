/** Small original line illustrations for the service cards. */
export default function ServiceArt({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 400 180" className="h-full w-full transition-transform duration-500 group-hover:scale-105" aria-hidden preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`s-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#a78bfa" />
          <stop offset="1" stopColor="#67e8f9" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#s-${id})`} strokeWidth="1.5">
        {id === 'web' && (
          <>
            <rect x="60" y="24" width="280" height="190" rx="16" fill="#ffffff08" />
            <path d="M60 58h280" />
            <circle cx="80" cy="41" r="4" /><circle cx="96" cy="41" r="4" /><circle cx="112" cy="41" r="4" />
            <rect x="84" y="80" width="120" height="14" rx="7" fill={`url(#s-${id})`} />
            <path d="M84 112h100M84 130h76" opacity=".5" />
            <rect x="230" y="80" width="86" height="80" rx="12" fill={`url(#s-${id})`} fillOpacity=".18" />
          </>
        )}
        {id === 'design' && (
          <>
            {[0, 1, 2].map((i) => (
              <rect key={i} x={90 + i * 45} y={60 - i * 18} width="150" height="100" rx="14" fill="#151821" fillOpacity=".85" transform={`rotate(-8 ${165 + i * 45} ${110 - i * 18})`} />
            ))}
            <path d="M232 70l60 26-27 8-12 25z" fill={`url(#s-${id})`} />
          </>
        )}
        {id === 'content' && (
          <>
            <rect x="150" y="14" width="100" height="160" rx="18" fill="#ffffff08" />
            <path d="M185 70l38 24-38 24z" fill={`url(#s-${id})`} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path key={i} d={`M${40 + i * 18} ${94 - (i % 3) * 16 - 10}v${(i % 3) * 32 + 20}`} strokeLinecap="round" />
            ))}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path key={i} d={`M${270 + i * 18} ${94 - ((i + 1) % 3) * 16 - 10}v${((i + 1) % 3) * 32 + 20}`} strokeLinecap="round" />
            ))}
          </>
        )}
        {id === 'automation' && (
          <>
            <path d="M90 90h60c30 0 20-55 55-55h50M150 90c30 0 20 55 55 55h50M150 90h105" strokeDasharray="5 6" />
            {[[70, 90], [276, 35], [276, 90], [276, 145]].map(([x, y]) => (
              <rect key={`${x}-${y}`} x={x - 20} y={y - 20} width="40" height="40" rx="12" fill="#151821" />
            ))}
            <circle cx="150" cy="90" r="14" fill={`url(#s-${id})`} />
          </>
        )}
      </g>
    </svg>
  );
}
