import { technologyGroups } from '../data/technologies';
import Reveal from './Reveal';

export default function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="section border-y border-line bg-slate !py-20 lg:!py-28">
      <div className="wrap">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 id="stack-title" className="text-4xl font-medium tracking-tight sm:text-5xl">Technology stack</h2>
          <ul aria-label="Key" className="flex flex-wrap gap-5 text-sm text-mist">
            <li className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-violet" aria-hidden />In use</li>
            <li className="flex items-center gap-2"><span className="size-2.5 rounded-full border border-cyan" aria-hidden />Learning or exploring</li>
          </ul>
        </Reveal>
        <div className="mt-10">
          {technologyGroups.map((group) => (
            <Reveal key={group.title} className="grid gap-4 border-t border-line py-7 md:grid-cols-[14rem_1fr] md:items-center">
              <h3 className="text-xl font-medium">{group.title}</h3>
              <ul className="flex flex-wrap gap-3">
                {group.items.map(({ name, level }) => (
                  <li
                    key={name}
                    className={`flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
                      level === 'in-use' ? 'border-line bg-card' : 'border-dashed border-cyan/40'
                    }`}
                  >
                    <span aria-hidden className={`size-2.5 rounded-full ${level === 'in-use' ? 'bg-violet' : 'border border-cyan'}`} />
                    {name}
                    <span className="sr-only">, {level === 'in-use' ? 'in use' : 'learning or exploring'}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
