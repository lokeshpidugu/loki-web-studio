import { useState } from 'react';
import { Code2, ExternalLink } from 'lucide-react';

/** A real link once a URL exists; until then, a button that says why nothing opens. */
export default function ExternalAction({ kind, url }: { kind: 'demo' | 'source'; url: string }) {
  const [asked, setAsked] = useState(false);
  const Icon = kind === 'demo' ? ExternalLink : Code2;
  const label = kind === 'demo' ? 'Live Demo' : 'Source Code';
  const classes = 'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold';

  if (url) {
    return (
      <a href={url} target="_blank" rel="noreferrer" className={`${classes} hover:text-cyan`}>
        <Icon size={16} aria-hidden /> {label}
      </a>
    );
  }
  return (
    <button type="button" className={`${classes} text-mist hover:text-snow`} onClick={() => setAsked(true)}>
      <Icon size={16} aria-hidden />
      <span aria-live="polite">{asked ? `${label} not published yet` : `${label} (soon)`}</span>
    </button>
  );
}
