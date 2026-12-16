export default function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight whitespace-nowrap">
      <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden>
        <rect width="64" height="64" rx="18" fill="#A78BFA" />
        <path d="M20 14h10v27h16v9H20z" fill="#08090D" />
        <circle cx="44" cy="20" r="6" fill="#67E8F9" />
      </svg>
      Loki Web Studio
    </span>
  );
}
