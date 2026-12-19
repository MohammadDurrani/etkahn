export const email = 'hello@etkahn.com';
export const contactCta = 'Get in touch';
export const otherService = 'Something else / I’m unsure';
export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/work', label: 'Work' },
  { href: '/contact', label: 'Contact' },
];

export const services = [
  {
    id: 'websites', label: 'Websites', title: 'Websites & digital experiences',
    need: 'Our website needs work',
    teaser: 'Give people a clear next step, and make the site easier for your team to update.',
    problem: 'People can’t find what they need, and your team can’t fix the page.',
    offer: ['Decide what people need from each page.', 'Design and build the site in Astro or WordPress where it fits.', 'Test the pages on phones and with a keyboard.'],
    give: 'Your current site or a rough brief, plus the content you already have.',
    get: 'A working site, editing access, and a guide to making changes.',
  },
  {
    id: 'software', label: 'Software', title: 'Custom software & tools',
    need: 'We run on spreadsheets',
    teaser: 'Show us where the sheet gets in the way. We’ll work through what the job actually needs.',
    problem: 'There are three versions of the file, and nobody knows which one to use.',
    offer: ['Walk through the work with the people doing it.', 'Compare the options before agreeing on what to build.', 'Build and test the screens your team actually needs.'],
    give: 'An example of the work, including the awkward cases.',
    get: 'A tested tool, access for your team, and handover notes.',
  },
  {
    id: 'integrations', label: 'Automation', title: 'Integrations, automation & AI',
    need: 'The same data gets typed twice',
    teaser: 'Connect the tools you already use so one entry can trigger the next step.',
    problem: 'An order comes in. Someone still has to copy it and tell the next person.',
    offer: ['Trace what happens after the first entry.', 'Connect the tools where the same information moves between them.', 'Keep a review step for the cases a person needs to handle.'],
    give: 'A real example, the tools involved, and the rules for exceptions.',
    get: 'A working automation and notes on how to check it and handle failures.',
  },
  {
    id: 'support', label: 'Support', title: 'Repairs, improvements & support',
    need: 'Something is broken or neglected',
    teaser: 'Bring us the slow page, the stalled build, or the problem nobody has had time to fix.',
    problem: 'The site is failing, and the person who built it is gone.',
    offer: ['Check what is broken and what can be kept.', 'Agree on the first repair and test it.', 'Record what changed and what still needs attention.'],
    give: 'The symptoms and whatever access or files you still have.',
    get: 'The agreed repair, a record of the changes, and options for continued support.',
  },
];

export const process = [
  { title: 'Understand the problem', detail: 'We look at what’s in place, who uses it, and where the work gets stuck.' },
  { title: 'Agree on scope', detail: 'We agree on what we’ll deliver, how we’ll check it, and what it will cost.' },
  { title: 'Build and communicate', detail: 'You see progress as the work takes shape and weigh in on decisions while there’s time to act on them.' },
  { title: 'Test and hand over', detail: 'We test the agreed workflows and show the people who’ll run the system how to use it.' },
  { title: 'Support and improve', detail: 'If your team needs help after launch, we can agree on a plan for maintenance and improvements.' },
];
