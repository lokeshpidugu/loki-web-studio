/** Keep these honest: move an item to 'in-use' only once you have built with it. */
export type Level = 'in-use' | 'learning';

export const technologyGroups: { title: string; items: { name: string; level: Level }[] }[] = [
  {
    title: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS'].map((name) => ({ name, level: 'in-use' as const })),
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', level: 'in-use' },
      { name: 'GitHub', level: 'in-use' },
      { name: 'VS Code', level: 'in-use' },
      { name: 'Figma', level: 'learning' },
    ],
  },
  {
    title: 'Automation',
    items: [
      { name: 'n8n', level: 'learning' },
      { name: 'Supabase', level: 'learning' },
      { name: 'AI integrations', level: 'learning' },
    ],
  },
];
