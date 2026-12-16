import { site } from '../data/site';

export default function Availability({ className = '' }: { className?: string }) {
  const { open, label } = site.availability;
  return (
    <span className={`inline-flex items-center gap-2 text-sm text-mist ${className}`}>
      <span className="relative flex size-2" aria-hidden>
        {open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />}
        <span className={`relative inline-flex size-2 rounded-full ${open ? 'bg-emerald-400' : 'bg-amber-400'}`} />
      </span>
      {label}
    </span>
  );
}
