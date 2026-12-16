import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '../data/projects';
import ExternalAction from './ExternalAction';
import ProjectArt from './ProjectArt';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

function ProjectCard({ project }: { project: Project }) {
  const { slug, title, category, status, summary, technologies, art, liveUrl, sourceUrl } = project;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card transition-colors duration-300 hover:border-white/30">
      <Link
        to={`/projects/${slug}`}
        tabIndex={-1}
        aria-hidden
        className="relative block h-60 overflow-hidden sm:h-72"
      >
        <div className="h-full transition-transform duration-700 ease-out group-hover:scale-108">
          <ProjectArt art={art} title={title} />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="text-mist">{category}</span>
          <span className="rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs font-semibold text-violet">{status}</span>
        </div>
        <h3 className="text-3xl font-medium tracking-tight">{title}</h3>
        <p className="mt-3 max-w-lg leading-relaxed text-mist">{summary}</p>
        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <li key={tech} className="rounded-md bg-white/6 px-2.5 py-1 text-xs text-snow/80">{tech}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-7">
          <Link to={`/projects/${slug}`} className="btn btn-ghost">
            View Project <span className="sr-only">: {title}</span>
            <ArrowUpRight size={16} aria-hidden />
          </Link>
          <ExternalAction kind="demo" url={liveUrl} />
          <ExternalAction kind="source" url={sourceUrl} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section bg-slate">
      <div className="wrap">
        <SectionHeading
          id="projects-title"
          title="Featured projects"
          intro="These are studio projects and concepts, not delivered client work. Each card shows where it stands."
        />
        <div className="grid gap-5 lg:grid-cols-12">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.08} className={spans[i]}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
