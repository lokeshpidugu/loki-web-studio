import Reveal from './Reveal';

export default function SectionHeading({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <Reveal className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-12 lg:items-end">
      <h2 id={id} className="text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl lg:col-span-7 lg:text-6xl">
        {title}
      </h2>
      {intro && <p className="max-w-md text-lg leading-relaxed text-mist lg:col-span-4 lg:col-start-9">{intro}</p>}
    </Reveal>
  );
}
