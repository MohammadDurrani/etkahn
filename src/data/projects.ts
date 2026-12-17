import { ERP_APPROVED_TEXT, ERP_CLIENT_NAME_ALLOWED, ERP_CLIENT_WRITTEN_APPROVAL, type ApprovedErpCopy } from './content';

interface ProjectImage {
  src: string;
  alt: string;
}

export type ProjectVisual =
  | (ProjectImage & { type: 'image' })
  | { type: 'schematic'; hub: string; nodes: string[] };

export interface Project {
  id: string;
  name: string;
  kind: 'Internal system' | 'Website' | 'Rescue';
  status?: 'Live' | 'In progress';
  visual: ProjectVisual;
  previewVisual?: ProjectImage;
  summary: string;
  teaser: string;
  problem: string;
  did: string;
  changed?: string;
  note?: string;
  website?: string;
}

const publicProjects: Project[] = [
  {
    id: 'goldfinch-construction', name: 'Goldfinch Construction', kind: 'Rescue',
    summary: 'An unfinished construction website needed a rebuild.',
    teaser: 'A second start for an abandoned WordPress project.',
    problem: 'The website was unfinished, and the theme made it hard to build on.',
    did: 'We rebuilt it in WordPress with a custom block theme the team could edit.',
    visual: { type: 'schematic', hub: 'Website rebuild', nodes: ['WordPress', 'Site structure', 'Block theme', 'Page editing'] },
    previewVisual: { src: '/media/projects/goldfinch-preview.svg', alt: '' },
  },
  {
    id: 'pankaj-mishra', name: 'Pankaj Mishra', kind: 'Website', status: 'Live',
    summary: 'An Astro rebuild for an author’s books, essays, and media.',
    teaser: 'A new home for the author’s writing and appearances.',
    problem: 'The existing WordPress site was unreliable. Readers needed a clear way to find the author’s work.',
    did: 'We rebuilt the website in Astro, with sections for books, essays, media, and contact. We kept the existing email setup.',
    website: 'https://www.pankajmishra.com/',
    visual: { type: 'image', src: '/media/projects/pankaj-home.webp', alt: 'Pankaj Mishra’s website homepage with his portrait, biography, and book.' },
  },
  {
    id: 'aureon-hub', name: 'Aureon Hub', kind: 'Website', status: 'Live',
    summary: 'A focused digital presence for a founder bringing 20 years of experience in Dubai and Saudi Arabia to a new market.',
    teaser: 'A landing page for an engineering business entering a new market.',
    problem: 'The founder needed a web presence to share with prospective clients and partners in a new market.',
    did: 'We designed a landing page that puts the founder’s engineering experience and offer in one place.',
    website: 'https://aureonhub.net/',
    visual: { type: 'image', src: '/media/projects/aureon-home.webp', alt: 'Aureon Hub’s digital engineering homepage and its consultation link.' },
  },
];

function approvedErpProject(copy: ApprovedErpCopy | ''): Project | undefined {
  if (ERP_CLIENT_WRITTEN_APPROVAL !== 'yes' || !copy || copy.nodes.length < 3 || copy.nodes.length > 6) return;
  return {
    id: 'internal-system',
    name: ERP_CLIENT_NAME_ALLOWED === 'yes' && copy.name ? copy.name : 'The system a company runs on',
    kind: 'Internal system',
    status: copy.status ?? 'In progress',
    summary: copy.summary,
    teaser: copy.teaser,
    problem: copy.problem,
    did: copy.did,
    changed: copy.changed,
    note: 'This system is private, so we show how it fits together, not what’s inside.',
    visual: { type: 'schematic', hub: copy.hub, nodes: copy.nodes },
  };
}

const approvedErp = approvedErpProject(ERP_APPROVED_TEXT);
const featuredProjectId = approvedErp?.id ?? 'goldfinch-construction';

export const projects = approvedErp ? [approvedErp, ...publicProjects] : publicProjects;
export const featuredProject = projects.find(({ id }) => id === featuredProjectId) ?? projects[0];
