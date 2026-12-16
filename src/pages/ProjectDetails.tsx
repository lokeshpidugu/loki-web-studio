import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import ExternalAction from '../components/ExternalAction';
import ProjectArt from '../components/ProjectArt';
import { projects } from '../data/projects';
import NotFound from './NotFound';

export default function ProjectDetails() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  useEffect(() => {
    if (project) document.title = `${project.title} | Loki Web Studio`;
  }, [project]);

  if (!project) return <NotFound />;
  const next = projects[(index + 1) % projects.length];

  return (
    <motion.article key={project.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="wrap pt-28 pb-24">
      <Link to={{ pathname: '/', hash: '#projects' }} className="inline-flex min-h-11 items-center gap-2 text-mist hover:text-snow">
        <ArrowLeft size={18} aria-hidden /> All projects
      </Link>

      <header className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
        <h1 className="text-5xl leading-[1.02] font-medium tracking-tight sm:text-6xl lg:col-span-7 lg:text-7xl">{project.title}</h1>
        <p className="text-lg leading-relaxed text-mist lg:col-span-4 lg:col-start-9">{project.summary}</p>
      </header>

      <div className="mt-10 h-64 overflow-hidden rounded-3xl border border-line sm:h-[26rem]">
        <ProjectArt art={project.art} title={project.title} />
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <dl className="h-fit border-t border-line lg:col-span-4">
          {[['Status', project.status], ['Category', project.category], ['Technologies', project.technologies.join(', ')]].map(([term, value]) => (
            <div key={term} className="border-b border-line py-4">
              <dt className="text-sm text-mist">{term}</dt>
              <dd className="mt-1">{value}</dd>
            </div>
          ))}
          <div className="flex flex-wrap gap-6 pt-4">
            <ExternalAction kind="demo" url={project.liveUrl} />
            <ExternalAction kind="source" url={project.sourceUrl} />
          </div>
        </dl>

        <div className="lg:col-span-7 lg:col-start-6">
          <h2 className="text-3xl font-medium">The goal</h2>
          <p className="mt-4 text-lg leading-relaxed text-snow/85">{project.goal}</p>
          <h2 className="mt-12 text-3xl font-medium">{project.status === 'Concept' ? 'Proposed scope' : 'Scope and progress'}</h2>
          <ul className="mt-4">
            {project.scope.map((item) => (
              <li key={item} className="flex gap-3 border-b border-line py-4">
                <Check size={18} className="mt-1 shrink-0 text-violet" aria-hidden /> {item}
              </li>
            ))}
          </ul>
          <h2 className="mt-12 text-3xl font-medium">Next step</h2>
          <p className="mt-4 text-lg leading-relaxed text-snow/85">{project.next}</p>
          <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn-solid mt-10">
            Discuss a similar project <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
      </div>

      <Link to={`/projects/${next.slug}`} className="group mt-24 flex items-center justify-between gap-6 border-y border-line py-8">
        <span>
          <span className="block text-sm text-mist">Next project</span>
          <span className="mt-1 block font-display text-3xl sm:text-4xl">{next.title}</span>
        </span>
        <ArrowRight className="shrink-0 transition-transform group-hover:translate-x-2" aria-hidden />
      </Link>
    </motion.article>
  );
}
