export interface ProjectMediaData {
  image?: string;
  srcset?: string;
  sizes?: string;
  alt?: string;
  caption?: string;
  poster?: string;
  video?: { webm?: string; mp4?: string };
  ratio?: string;
}

export interface Project {
  id: string;
  name: string;
  summary: string;
  challenge?: string;
  approach?: string;
  result?: string;
  website?: string;
  websiteUnavailable?: boolean;
  media?: ProjectMediaData;
}

export const projects: Project[] = [
  {
    id: 'pankaj-mishra', name: 'Pankaj Mishra',
    summary: 'An Astro rebuild for an author’s books, essays, and media.',
    challenge: 'Replace an unreliable WordPress site and give readers a clear way to find the author’s work.',
    approach: 'Rebuilt the site in Astro around writings, books, media, biography, and contact. The existing email setup stayed in place.',
    result: 'The site is live, and Etkahn continues to handle updates and fixes.',
    website: 'https://pankajmishra.com/',
    media: {
      image: '/media/projects/pankaj-home.webp',
      alt: 'Pankaj Mishra’s website homepage, showing his portrait, biography, and forthcoming book.',
      caption: 'The redesigned Pankaj Mishra homepage.',
    },
  },
  {
    id: 'aureon-hub', name: 'Aureon Hub',
    summary: 'A focused digital presence for a founder bringing 20 years of experience in Dubai and Saudi Arabia to Pakistan.',
    challenge: 'Establish credibility in a new market without the complexity of a full business website.',
    approach: 'Designed a refined landing page that presents the founder’s experience and business with clarity and confidence.',
    result: 'A sophisticated digital business card to share with prospective clients and partners, extending conversations beyond the meeting room.',
    website: 'https://aureonhub.net/',
    media: {
      image: '/media/projects/aureon-home.jpg',
      alt: 'Aureon Hub’s homepage, featuring the headline “Digital engineering. Done right.” alongside an aerial construction site image.',
      caption: 'The Aureon Hub homepage.',
    },
  },
  {
    id: 'goldfinch-construction', name: 'Goldfinch Construction',
    summary: 'A complete WordPress rebuild that turned an abandoned website project into a practical business tool.',
    challenge: 'Rescue an unfinished website built on an unsuitable theme and establish a maintainable foundation.',
    approach: 'Rebuilt the site using a custom WordPress block theme and developed a plugin to centralize enquiries and bookings.',
    result: 'A modern, easily editable website with built-in tools for managing prospective customers and bookings.',
    website: 'https://goldfinchconstruction.com/',
    websiteUnavailable: true,
  },
];
