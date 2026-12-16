import { Bot, Clapperboard, Code2, PenTool, type LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  items: string[];
  more: string;
}

export const services: Service[] = [
  {
    id: 'web',
    title: 'Website Development',
    icon: Code2,
    summary: 'Fast, responsive websites that explain what you do and make it easy to get in touch.',
    items: ['Business websites', 'Portfolio websites', 'Landing pages', 'Responsive websites'],
    more: 'We start by agreeing the pages, content and goal of the site. You review the design before development begins, then the finished build on your own phone and laptop before it goes live.',
  },
  {
    id: 'design',
    title: 'UI/UX Design',
    icon: PenTool,
    summary: 'Interfaces planned around what your visitors need to see and do, in that order.',
    items: ['Website interfaces', 'Wireframes', 'Modern layouts', 'User experiences'],
    more: 'Work moves from simple wireframes to a visual design, so structure is settled before colours and type. This can be a standalone piece or the first half of a website build.',
  },
  {
    id: 'content',
    title: 'Creative Content',
    icon: Clapperboard,
    summary: 'Social posts, reels and brand visuals that look like they come from one business.',
    items: ['Social media creatives', 'Reels and video editing', 'Promotional content', 'Brand visuals'],
    more: 'Bring your photos, clips and offer details. We agree a visual style first, then produce pieces that follow it, sized for where you plan to post them.',
  },
  {
    id: 'automation',
    title: 'AI & Automation',
    icon: Bot,
    summary: 'Workflows that take repetitive steps, such as logging a new enquiry, off your plate.',
    items: ['Business workflow automation', 'Lead management systems', 'AI-powered integrations', 'Process optimization'],
    more: 'We map how the task is done today, pick the steps worth automating, and test on sample data before anything touches real customers.',
  },
];
