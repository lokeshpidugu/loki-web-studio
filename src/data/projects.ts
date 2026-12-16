export type ProjectStatus = 'In development' | 'Concept';

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  goal: string;
  scope: string[];
  next: string;
  technologies: string[];
  art: 'prism' | 'ledger' | 'drape' | 'circuit';
  liveUrl: string; // leave '' until there is something to open
  sourceUrl: string;
}

export const projects: Project[] = [
  {
    slug: 'loki-web-studio',
    title: 'Loki Web Studio',
    category: 'Brand portfolio',
    status: 'In development',
    summary: 'The studio’s own website: its identity, services and work in one place.',
    goal: 'Give the studio a home that shows how it designs and builds, and gives people a clear way to start a conversation.',
    scope: ['Dark editorial design system', 'Responsive single-page layout with project pages', 'Contact form ready for a delivery service', 'Search and social sharing metadata'],
    next: 'Add real contact details, connect the contact form and deploy.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    art: 'prism',
    liveUrl: '',
    sourceUrl: '',
  },
  {
    slug: 'smart-lead-manager',
    title: 'Loki Smart Lead Manager',
    category: 'Business lead management',
    status: 'In development',
    summary: 'A lead manager for small businesses, so enquiries are tracked instead of forgotten.',
    goal: 'Let several small businesses each keep their own leads in one app, with their data kept separate.',
    scope: ['Frontend started, currently using sample data', 'Database schema and sign-in: planned', 'Row-level security between businesses: planned', 'Deployment on Vercel: planned'],
    next: 'Set up the database schema, authentication and access rules.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase (planned)'],
    art: 'ledger',
    liveUrl: '',
    sourceUrl: '',
  },
  {
    slug: 'neha-tailoring-boutique',
    title: 'Neha Tailoring & Boutique',
    category: 'Boutique website concept',
    status: 'Concept',
    summary: 'A website idea for a tailoring and boutique business to present its work and take enquiries.',
    goal: 'Explore how a local boutique could show its designs and services online and make enquiring simple.',
    scope: ['Gallery of designs', 'Tailoring services page', 'Enquiry and visit details', 'Mobile-first layout'],
    next: 'Confirm content and photographs, then design the screens.',
    technologies: ['React', 'Tailwind CSS'],
    art: 'drape',
    liveUrl: '',
    sourceUrl: '',
  },
  {
    slug: 'ai-business-automation',
    title: 'AI Business Automation',
    category: 'Workflow automation concept',
    status: 'Concept',
    summary: 'A workflow idea that captures an enquiry, records it and prompts a follow-up.',
    goal: 'Show how a small business could stop copying enquiry details between apps by hand.',
    scope: ['Capture an enquiry from a form', 'Store it in one place', 'Draft a reply for a person to check', 'Remind the owner to follow up'],
    next: 'Build a test version of the workflow with sample data.',
    technologies: ['n8n', 'Supabase', 'AI integrations'],
    art: 'circuit',
    liveUrl: '',
    sourceUrl: '',
  },
];
