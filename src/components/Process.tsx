import { motion } from 'framer-motion';
import { Code2, Compass, PenTool, Rocket } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const steps = [
  { title: 'Discover', text: 'Understand the business, goals, and requirements.', icon: Compass },
  { title: 'Design', text: 'Create the visual direction and interface.', icon: PenTool },
  { title: 'Develop', text: 'Build and optimize the complete website.', icon: Code2 },
  { title: 'Deliver', text: 'Test, deploy, and provide support.', icon: Rocket },
];

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section">
      <div className="wrap">
        <SectionHeading id="process-title" title="How a project runs" intro="Four steps, with your feedback before moving from one to the next." />
        <div className="relative">
          <motion.div
            aria-hidden
            className="absolute top-7 right-[12.5%] left-7 hidden h-px origin-left bg-gradient-to-r from-violet to-cyan lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
          <div aria-hidden className="absolute top-7 bottom-7 left-7 w-px bg-gradient-to-b from-violet to-cyan lg:hidden" />
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {steps.map(({ title, text, icon: Icon }, i) => (
              <li key={title} className="relative">
                <Reveal delay={i * 0.12} className="flex gap-6 lg:block">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-line bg-card">
                    <Icon size={22} className="text-cyan" aria-hidden />
                  </span>
                  <div className="lg:mt-8">
                    <h3 className="text-2xl font-medium">
                      <span className="mr-3 text-violet tabular-nums">0{i + 1}</span>
                      {title}
                    </h3>
                    <p className="mt-2 max-w-60 leading-relaxed text-mist">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
