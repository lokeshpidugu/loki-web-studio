import { AtSign, BriefcaseBusiness, Code2 } from 'lucide-react';
import { site } from '../data/site';

const items = [
  { label: 'Instagram', url: site.socials.instagram, icon: AtSign },
  { label: 'GitHub', url: site.socials.github, icon: Code2 },
  { label: 'LinkedIn', url: site.socials.linkedin, icon: BriefcaseBusiness },
];

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(({ label, url, icon: Icon }) => (
        <li key={label}>
          {url ? (
            <a href={url} target="_blank" rel="noreferrer" className="btn btn-ghost !px-4">
              <Icon size={16} aria-hidden /> {label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-dashed border-line px-4 text-sm text-mist">
              <Icon size={16} aria-hidden /> {label}: to be added
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
