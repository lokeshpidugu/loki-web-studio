import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, PenTool, Sparkles, Workflow } from 'lucide-react';
import Availability from './Availability';

const labels = [
  { text: 'React', icon: Code2, position: 'top-[8%] left-[2%]', delay: '0s' },
  { text: 'UI design', icon: PenTool, position: 'top-[20%] right-0', delay: '-2s' },
  { text: 'Automation', icon: Workflow, position: 'bottom-[24%] left-0', delay: '-4s' },
  { text: 'AI integrations', icon: Sparkles, position: 'right-[4%] bottom-[8%]', delay: '-6s' },
];

const rise = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-16">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="aurora -bottom-[20%] -left-[15%] size-[55rem] max-w-[120vw] bg-[#4f37c9]/45 [animation:drift_18s_ease-in-out_infinite]" />
        <div className="aurora -bottom-[30%] left-[18%] size-[30rem] bg-cyan/20 [animation:drift_14s_ease-in-out_-6s_infinite]" />
        <div className="aurora -top-[10%] right-[0%] size-[34rem] bg-violet/20 [animation:drift_22s_ease-in-out_-3s_infinite]" />
        <div className="grid-lines absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="wrap grid items-center gap-10 lg:grid-cols-12">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.11 }} className="lg:col-span-8">
          <motion.div variants={rise} className="mb-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="text-xs font-bold tracking-[0.22em] text-snow/80">INDEPENDENT DIGITAL STUDIO</p>
            <Availability />
          </motion.div>
          <motion.h1
            variants={rise}
            id="hero-title"
            className="text-[clamp(2.6rem,6.6vw,5.9rem)] leading-[1.02] font-medium tracking-[-0.035em]"
          >
            Building <span className="gradient-text">Digital Experiences</span> That Move Businesses{' '}
            <span className="gradient-text">Forward.</span>
          </motion.h1>
          <motion.p variants={rise} className="mt-7 max-w-xl text-lg leading-relaxed text-snow/75">
            I design and develop modern websites, create engaging digital content, and build intelligent automation systems
            that help businesses grow.
          </motion.p>
          <motion.div variants={rise} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to={{ pathname: '/', hash: '#projects' }} className="btn btn-solid">
              Explore My Work <ArrowDown size={16} aria-hidden />
            </Link>
            <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn-ghost">
              Let’s Work Together <ArrowUpRight size={16} aria-hidden />
            </Link>
          </motion.div>
        </motion.div>

        {/* Glass sculpture: fluted panes refracting a ring of light */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease: 'easeOut' }}
          className="relative mx-auto aspect-square w-full max-w-[19rem] sm:max-w-md lg:col-span-4 lg:max-w-none"
        >
          <div className="absolute inset-[14%] rounded-full bg-[conic-gradient(from_20deg,#a78bfa,#67e8f9,#1b1650,#a78bfa)] [animation:spin-slow_24s_linear_infinite]" />
          <div className="absolute inset-[29%] rounded-full bg-ink" />
          <div className="pane absolute top-[6%] right-[20%] bottom-[20%] left-[12%] -rotate-12" />
          <div className="pane absolute top-[32%] right-[8%] bottom-[10%] left-[34%] rotate-6" />
          {labels.map(({ text, icon: Icon, position, delay }) => (
            <span
              key={text}
              className={`glass absolute flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap [animation:float_7s_ease-in-out_infinite] ${position}`}
              style={{ animationDelay: delay }}
            >
              <Icon size={14} className="text-cyan" />
              {text}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
