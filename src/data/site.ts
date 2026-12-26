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

export const workflowAudit = {
  id: 'audit',
  label: 'Workflow audit',
  problem: 'Not sure what to fix first?',
  intro: 'We sit with the people doing the work and follow it from start to finish. You find out where time and money are going, and what is worth changing.',
  offer: [
    'Map the steps, handoffs and double entry.',
    'List the subscriptions, spreadsheets and workarounds you rely on.',
    'Say what to keep, connect, replace or leave alone.',
  ],
  give: 'Access to the people, tools and a few real examples.',
  get: 'A short written plan, ranked by priority, with a scope for the first fix.',
};

export const services = [
  {
    id: 'websites', label: 'Websites', title: 'Websites',
    need: 'Our website needs work',
    teaser: 'Give people a clear next step, and make the site easier for your team to update.',
    problem: 'People can’t find what they need, and your team can’t fix the page.',
    intro: 'We build clear, fast sites that your team can update.',
    offer: [
      'Decide what people need from each page.',
      'Build company sites and simple online stores.',
      'Set up search basics, analytics, forms and payments.',
      'Test on phones and with a keyboard.',
    ],
    give: 'Your current site or a rough brief, and the content you have.',
    get: 'A working site, editing access and a guide to making changes.',
  },
  {
    id: 'software', label: 'Software', title: 'Business software',
    need: 'We run on spreadsheets',
    teaser: 'Show us where the sheet gets in the way. We’ll work through what the job actually needs.',
    problem: 'There are three versions of the file, and nobody knows which one to use.',
    intro: 'We set up an existing tool when one fits, and build one when it doesn’t.',
    offer: [
      'CRM, ERP, orders, inventory and invoicing.',
      'Spreadsheets turned into proper databases with user roles, permissions and history.',
      'Old records cleaned and deduplicated before they move.',
      'Dashboards, client portals and internal tools.',
      'Fewer subscriptions doing overlapping jobs.',
    ],
    give: 'An example of the work, including the awkward cases.',
    get: 'A tested tool, access for your team, training and handover notes.',
  },
  {
    id: 'integrations', label: 'Automation', title: 'Automation',
    need: 'The same data gets typed twice',
    teaser: 'Connect the tools you already use so one entry can trigger the next step.',
    problem: 'An order comes in. Someone still has to copy it and tell the next person.',
    intro: 'We connect your tools so information is entered once.',
    offer: [
      'WhatsApp bots for orders, bookings, reminders and common questions, on the official WhatsApp Business Platform.',
      'Links between accounting, stock, payments, email and your other systems.',
      'Payments matched against orders and invoices, with mismatches flagged.',
      'Data pulled from invoices, receipts and PDFs.',
      'AI assistants that answer from your own documents.',
      'A person reviews the cases that need judgement.',
      'Logs and spending limits for anything that uses AI.',
    ],
    give: 'A real example, the tools involved and the rules for exceptions.',
    get: 'A working automation and notes on checking it and handling failures.',
  },
  {
    id: 'support', label: 'Rescue and care', title: 'Rescue and care',
    need: 'Something is broken or neglected',
    teaser: 'Bring us the slow page, the stalled build, or the problem nobody has had time to fix.',
    problem: 'It’s slow, it keeps breaking, or the person who built it is gone.',
    intro: 'We find what’s wrong, keep what works and fix what matters first.',
    offer: [
      'Clean up AI-built code that works in a demo and fails in use.',
      'Find and fix slow database queries.',
      'Repair or extend older sites and software.',
      'Take over stalled or half-finished builds.',
      'Ongoing updates, backups, monitoring and small changes.',
    ],
    give: 'The symptoms and whatever access or files you still have.',
    get: 'The agreed repair, a record of changes and an optional monthly care plan.',
  },
];

export const howWeWork = {
  heading: 'How we work',
  body: 'We start small, show you working software early and adjust it with the people who use it. You own the code and accounts we set up for you, and we train your team before we hand over.',
};

export const engagementModels = {
  heading: 'Ways to work with us',
  options: [
    { title: 'Fixed scope', detail: 'We agree the work, timeline and price before starting.' },
    { title: 'Monthly care', detail: 'Ongoing fixes and small improvements for an agreed fee.' },
  ],
  handover: 'At handover you get the accounts, backups, instructions and training needed to run it.',
};

export const process = [
  { title: 'Understand the problem', detail: 'We look at what’s in place, who uses it, and where the work gets stuck.' },
  { title: 'Agree on scope', detail: 'We agree on what we’ll deliver, how we’ll check it, and what it will cost.' },
  { title: 'Build and communicate', detail: 'You see progress as the work takes shape and weigh in on decisions while there’s time to act on them.' },
  { title: 'Test and hand over', detail: 'We test the agreed workflows and show the people who’ll run the system how to use it.' },
  { title: 'Support and improve', detail: 'If your team needs help after launch, we can agree on a plan for maintenance and improvements.' },
];
