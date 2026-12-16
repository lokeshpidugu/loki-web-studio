import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Minus, Plus } from 'lucide-react';
import { services, type Service } from '../data/services';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import ServiceArt from './ServiceArt';

const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

function ServiceCard({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);
  const { id, title, icon: Icon, summary, items, more } = service;

  return (
    <article
      className="group glass relative flex h-full flex-col overflow-hidden rounded-3xl transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-violet/50"
    >
      <div className="h-44 overflow-hidden bg-[radial-gradient(ellipse_at_50%_120%,rgb(167_139_250/0.22),transparent_70%)]">
        <ServiceArt id={id} />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="flex items-center gap-3 text-2xl font-medium">
          <Icon size={22} className="shrink-0 text-cyan" aria-hidden />
          {title}
        </h3>
        <p className="mt-3 max-w-lg leading-relaxed text-mist">{summary}</p>
        <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check size={16} className="mt-0.5 shrink-0 text-violet" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={`more-${id}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <p className="border-t border-line pt-5 leading-relaxed text-snow/85">{more}</p>
                <Link to={{ pathname: '/', hash: '#contact' }} state={{ service: title }} className="my-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-violet hover:text-cyan">
                  Ask about this service <ArrowUpRight size={16} aria-hidden />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
          <button type="button" className="btn btn-ghost" aria-expanded={open} aria-controls={`more-${id}`} onClick={() => setOpen(!open)}>
            {open ? 'Show less' : 'Learn More'}
            <span className="sr-only"> about {title}</span>
            {open ? <Minus size={16} aria-hidden /> : <Plus size={16} aria-hidden />}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="wrap">
        <SectionHeading id="services-title" title="What the studio can do for you" intro="Take one service on its own, or combine them into a complete online presence." />
        <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-12">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={(i % 2) * 0.08} className={spans[i]}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
