import { BriefcaseBusiness, MapPin } from 'lucide-react';
import portrait from '../assets/portrait-placeholder.svg';
import Reveal from './Reveal';

const interests = ['Web development', 'Creative design', 'AI-powered tools', 'Workflow automation'];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-slate">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <figure className="relative mx-auto max-w-md overflow-hidden rounded-t-[12rem] rounded-b-3xl border border-line">
            <img src={portrait} alt="Placeholder for a photograph of Lokesh" width={400} height={500} loading="lazy" className="h-auto w-full" />
          </figure>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <h2 id="about-title" className="text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl lg:text-6xl">
            A Creative Mind. A Technical Approach.
          </h2>
          <p className="mt-8 text-xl leading-relaxed sm:text-2xl">
            I’m Lokesh, known as Loki, the founder of Loki Web Studio.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">
            I combine creative design, modern web technologies, and AI-powered solutions to transform ideas into meaningful
            digital experiences.
          </p>

          <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <h3 className="text-xl font-medium">My approach</h3>
              <p className="mt-3 leading-relaxed text-mist">
                Understand the business first, keep the design clear, build it properly, and say plainly what is finished and
                what is not.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium">My interests</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {interests.map((item) => (
                  <li key={item} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-snow/85">{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <dl className="mt-8 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:gap-12">
            <div className="flex items-center gap-3">
              <BriefcaseBusiness className="text-violet" size={20} aria-hidden />
              <div><dt className="text-sm text-mist">Current role</dt><dd>Founder, Loki Web Studio</dd></div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-cyan" size={20} aria-hidden />
              <div><dt className="text-sm text-mist">Location</dt><dd>India</dd></div>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
