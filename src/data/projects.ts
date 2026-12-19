interface ProjectImage {
  src: string;
  alt: string;
}

export type ProjectVisual =
  | (ProjectImage & { type: 'image' })
  | { type: 'schematic'; hub: string; nodes: string[] };

interface CaseSection {
  title?: string;
  paragraphs: (string | string[])[];
}

export interface Project {
  id: string;
  name: string;
  categories: string[];
  status?: string;
  visual: ProjectVisual;
  previewVisual?: ProjectImage;
  headline: string;
  teaser: string;
  outcome: string;
  story: CaseSection[];
  capabilities: string[];
  seo: { title: string; description: string };
  website?: { href: string; label: string };
}

export const projects: Project[] = [
  {
    id: 'dany-tameerat',
    name: 'Dany Tameerat',
    categories: ['Enterprise software assessment'],
    status: 'Ongoing engagement',
    headline: 'Strengthening the technology behind a growing business',
    teaser: 'An independent technical assessment of an ambitious enterprise software platform, establishing a roadmap for better performance, reliability and continued development.',
    outcome: 'Dany Tameerat received a prioritised engineering roadmap for DT Brain and retained Etkahn to continue work on the platform.',
    story: [
      {
        paragraphs: [
          'A great internal software platform doesn’t simply digitise a business. It changes the way people work, how information moves between teams and how confidently decisions can be made.',
          'Dany Tameerat recognised that opportunity when it invested in DT Brain, an ambitious business management platform designed to bring its operations into a more connected digital environment.',
          'As the company’s ambitions for the platform grew, so did the importance of its technical foundation. Dany Tameerat engaged Etkahn to evaluate the software, understand where improvements would make the greatest difference and establish an engineering roadmap for its continued development.',
        ],
      },
      {
        title: 'When a business outgrows its software’s foundations',
        paragraphs: [
          'As an application grows in scope and complexity, the engineering decisions behind it become increasingly consequential.',
          'A slow screen might seem like a minor inconvenience. Across an organisation, repeatedly waiting for information can interrupt concentration, delay decisions and make everyday work unnecessarily frustrating. A change that appears straightforward from a user’s perspective can require considerably more engineering effort when different parts of an application depend heavily on one another.',
          'Dany Tameerat wanted to take a proactive approach to these challenges, commissioning a technical assessment covering application performance, security, maintainability and the practices supporting future development.',
          'The objective was to understand where the platform stood today, before making decisions about what it should become tomorrow.',
        ],
      },
      {
        title: 'Understanding the system before changing it',
        paragraphs: [
          'Our first priority was to understand DT Brain on its own terms.',
          'Assessing a substantial business application requires more than familiarity with its programming language or framework. It means understanding how information travels through the system, where responsibilities are divided, how different components depend on one another and what must remain intact when changes are introduced.',
          'Etkahn examined the application’s source code, selected workflows, database interactions and supporting processes, tracing behaviour across different layers of the software.',
          'We established an isolated testing environment and used synthetic data to investigate application behaviour without relying on confidential production records or modifying the live system.',
          'This allowed us to compare observations against measured results and distinguish issues that could be reproduced from those requiring further validation in the intended deployment environment.',
        ],
      },
      {
        title: 'Measuring performance rather than guessing',
        paragraphs: [
          'When a business application feels slow, the cause is not always obvious. More powerful hosting might help in some circumstances, but it cannot compensate for every inefficient operation buried within the software.',
          'We approached performance as a measurement problem.',
          'Etkahn conducted controlled application benchmarks, compared initial and repeated requests, investigated database execution plans and examined how much time individual layers of the application contributed to processing.',
          'We also assessed selected background workloads and explored how simultaneous operations could affect application behaviour.',
          'Separating the different sources of processing time is essential to choosing the right solution. Optimising a database query when the underlying bottleneck is application logic, for example, may achieve very little.',
          'These investigations established a technical baseline and helped identify where engineering effort should be concentrated first.',
        ],
      },
      {
        title: 'Designing for confidence, not just functionality',
        paragraphs: [
          'Business software must be trustworthy as well as functional.',
          'As part of the assessment, we reviewed selected authentication and authorisation mechanisms, data-handling behaviour, application dependencies and existing testing practices.',
          'We supplemented code inspection with targeted checks intended to reproduce behaviour under controlled conditions, including scenarios that can be overlooked during ordinary development.',
          'We also examined aspects of backup and recovery. A backup is only valuable if the organisation can confidently restore the information it needs when something goes wrong.',
          'The review considered maintainability alongside reliability. Rather than recommend sweeping architectural changes for their own sake, we identified opportunities to improve the code in ways that would support specific business and engineering objectives.',
          'The intention was to protect the value of the existing platform while making future changes easier to reason about, test and verify.',
        ],
      },
      {
        title: 'Creating a safer way to evolve the platform',
        paragraphs: [
          'Improving software is not exclusively a matter of changing code. It also requires an engineering process that makes those changes manageable.',
          'Etkahn recommended a structured development, staging and production strategy, supported by appropriate version control practices.',
          'Development environments give engineers the freedom to build and experiment. Staging provides a controlled environment in which changes can be evaluated before release. Production remains the stable environment that employees rely on to carry out their work.',
          'Together with repeatable testing, documented procedures and reviewed changes, this separation can help a business evolve its software without introducing unnecessary disruption into everyday operations.',
          'Our assessment brought the technical findings together with prioritised recommendations, estimated implementation effort and considerations for verification and release readiness.',
        ],
      },
      {
        title: 'Establishing a long-term technology partnership',
        paragraphs: [
          'Dany Tameerat received a documented assessment and a structured plan for moving forward. Following its successful delivery, the company chose to retain Etkahn for continued work on the platform.',
          'Dany Tameerat deserves recognition for its willingness to invest in technology that makes work easier for its people, and for treating the quality of that technology as an ongoing business responsibility.',
          'For us, it reflects what meaningful digital transformation looks like: not the pursuit of technology for its own sake, but a commitment to improving the systems people depend on every day.',
        ],
      },
      {
        title: 'Is your software helping your business move forward?',
        paragraphs: [
          'If your internal systems are becoming slower, harder to maintain or increasingly difficult to change, replacing them may not be the only answer.',
          'An independent technical assessment can help establish what is worth preserving, what needs improvement and where your next investment in software will have the greatest impact.',
          'At Etkahn, we help businesses understand and improve the technology they already rely on. Before recommending a solution, we find out what the actual problem is.',
          'Spend less time dealing with technology. Get back to the work that matters.',
        ],
      },
    ],
    capabilities: [
      'Software architecture analysis',
      'Application performance profiling',
      'SQL query analysis',
      'Application security review',
      'Automated testing',
      'Backup and recovery assessment',
      'Engineering process improvement',
      'Technical consultancy',
    ],
    seo: {
      title: 'Enterprise Software Assessment & Optimisation | Dany Tameerat — Etkahn',
      description: 'How Etkahn assessed Dany Tameerat’s enterprise business software and developed a roadmap for performance, security and sustainable engineering improvements.',
    },
    visual: { type: 'schematic', hub: 'Internal platform', nodes: ['ERP', 'CRM', 'Payroll'] },
  },
  {
    id: 'aureon-hub',
    name: 'Aureon Hub',
    categories: ['Brand identity', 'B2B website design', 'Search engine optimisation'],
    headline: 'Bringing decades of engineering expertise into a new market',
    teaser: 'A cohesive visual identity and focused digital presence for a specialist engineering technology business entering a new market.',
    outcome: 'Aureon Hub now has a visual identity, business cards and a website that makes its specialist engineering services easier to explore.',
    story: [
      {
        paragraphs: [
          'Starting a new business does not always mean starting from zero. Sometimes the experience, specialist knowledge and professional relationships are already there. What is missing is an identity through which the business can communicate them.',
          'Aureon Hub was established by an engineering professional bringing more than two decades of experience from Dubai and Saudi Arabia to Pakistan. The company specialises in digital engineering solutions, including engineering software, Building Information Modelling (BIM), technical training and workflow automation.',
          'Etkahn was engaged to create a coherent brand identity and digital presence that would help introduce the business to prospective clients and partners.',
        ],
      },
      {
        title: 'Making specialist services easier to understand',
        paragraphs: [
          'Businesses operating in technical industries face an interesting communication challenge. Their services can be highly specialised, but a prospective client should not need to understand every technical detail before recognising their value.',
          'A visitor might know that their engineering workflows need improvement without knowing which software, implementation strategy or training would help them. The website needs to bridge that gap.',
          'Working from material provided by Aureon Hub’s founder, Etkahn developed the website copy and organised the company’s offerings into a clear structure.',
          'Rather than reduce the business to a generic software provider, the content presents distinct areas of expertise, from engineering software and BIM implementation to professional training, technical support and digital transformation advisory.',
          'This allows visitors to understand the breadth of the business while retaining the technical specificity that matters to engineering professionals.',
        ],
      },
      {
        title: 'Building an identity across print and web',
        paragraphs: [
          'For a new B2B business, credibility is established across many different interactions. An introduction at an industry event, a business card exchanged during a meeting and a website visited afterwards should all reinforce the same impression.',
          'Etkahn designed Aureon Hub’s logo, visual identity and business cards alongside its website, creating a consistent presentation across physical and digital touchpoints.',
          'The intention was to convey the professionalism and technical confidence appropriate to an engineering technology business, without relying on the elaborate visual language of a large corporate organisation.',
          'For a founder entering a new market, even a focused set of well-considered brand materials can provide a useful foundation for introducing the business and communicating its expertise.',
        ],
      },
      {
        title: 'Designing a focused website',
        paragraphs: [
          'Aureon Hub did not need a complex digital platform to establish its initial presence. It needed a purposeful website that could explain the company, present its specialist offerings and make it easy for interested businesses to initiate a conversation.',
          'We designed and developed a responsive landing page that guides visitors from an introduction to the company through its services, specialist software products and consultation options.',
          'The page also gives Aureon Hub a dedicated space to showcase software products such as Weld Pulse and SAFEST, alongside the company’s consulting and implementation services.',
          'Keeping these different offerings within a clear structure helps prospective clients distinguish between the technologies available and the expertise Aureon Hub provides around them.',
          'The website’s content and organisation were also developed with search engine discoverability in mind, incorporating relevant industry terminology naturally into its presentation.',
        ],
      },
      {
        title: 'A launchpad for client introductions',
        paragraphs: [
          'Aureon Hub’s founder was particularly pleased with the visual design. The business now has a professionally designed identity and a live website that can support its introductions to prospective clients and partners.',
          'For Etkahn, this project demonstrates that delivering value does not always require substantial software engineering or a large digital transformation programme.',
          'Sometimes the most useful contribution is helping an experienced professional establish a credible business presence, communicate a complicated offering clearly and bring several elements of a new company’s identity together.',
          'If your business has excellent technical expertise but struggles to explain what it does, an effective digital presence starts with making that expertise understandable. The design, technology and messaging should all serve that purpose.',
        ],
      },
    ],
    capabilities: [
      'Brand identity design',
      'Logo design',
      'Business card design',
      'B2B web design',
      'Landing page development',
      'Responsive design',
      'Website copywriting',
      'Information architecture',
      'SEO',
      'Specialist services and product presentation',
    ],
    seo: {
      title: 'Engineering Company Branding & B2B Website Design | Aureon Hub — Etkahn',
      description: 'Etkahn created Aureon Hub’s brand identity, business cards and B2B engineering website to showcase specialist technology services in Pakistan.',
    },
    website: { href: 'https://aureonhub.net/', label: 'Visit Aureon Hub' },
    visual: { type: 'image', src: '/media/projects/aureon-home.webp', alt: 'Aureon Hub’s digital engineering homepage and its consultation link.' },
  },
  {
    id: 'goldfinch-construction',
    name: 'Goldfinch Construction',
    categories: ['Project recovery', 'Bespoke WordPress development'],
    status: 'Preparing for launch',
    headline: 'Rebuilding a stalled construction website',
    teaser: 'Recovering an unfinished construction website through bespoke WordPress engineering and custom business functionality.',
    outcome: 'The rebuilt WordPress site includes a custom block theme and centralised enquiries and bookings. It’s awaiting final content before launch.',
    story: [
      {
        paragraphs: [
          'A construction company’s website is often where prospective buyers, clients and business partners first become acquainted with its work. Before speaking to a representative or visiting a development, they can begin forming an impression of the organisation through the quality and clarity of its digital presence.',
          'For Goldfinch Construction, the challenge was not simply to create a new website. It was to recover a project that had already begun but had been left unfinished.',
          'Etkahn was engaged to bring the project back on track and establish a digital platform that reflected the company’s identity while giving it a more flexible technical foundation.',
        ],
      },
      {
        title: 'Keeping WordPress and replacing the theme',
        paragraphs: [
          'The existing website had been developed around a generic WordPress theme. Its limitations made it difficult to achieve the intended design, and the project had reached a point where further modifications would have meant continuing to work around decisions made earlier in its development.',
          'This is a familiar challenge for businesses inheriting unfinished or difficult-to-maintain websites. An inexpensive starting point can become costly when even ordinary design changes require increasingly complicated workarounds.',
          'The sensible question is not always whether an existing website can be repaired. It is whether repairing it creates a foundation worth building on.',
          'We reviewed the previous implementation and decided to retain WordPress while replacing the theme with a bespoke solution designed around Goldfinch Construction’s requirements.',
        ],
      },
      {
        title: 'Designing around Goldfinch’s identity',
        paragraphs: [
          'Goldfinch needed a digital presence that felt like an extension of its own identity, rather than an adaptation of someone else’s design.',
          'For a construction and property business, the website must communicate more than a list of services. It needs to make projects easy to explore, present the organisation consistently and give prospective clients a straightforward way to express interest.',
          'We approached the visual design and technical architecture together. Instead of selecting a theme and adjusting the company’s identity to fit it, we developed the interface around the brand from the outset.',
          'This gave us greater control over typography, spacing, layout and reusable components, creating a coherent visual system that can extend across the website as new content is introduced.',
        ],
      },
      {
        title: 'Giving the team control over everyday updates',
        paragraphs: [
          'A custom website should not necessarily mean that every content update requires a developer.',
          'We built a custom WordPress block theme using the platform’s native Full Site Editing capabilities. This approach combines control over the underlying code with the convenience of WordPress’s visual editing tools.',
          'Reusable templates and components establish consistency across the website, while the content management system provides a familiar environment for making everyday changes.',
          'Building the theme ourselves also means we can make more deliberate decisions about the code delivered to visitors, rather than inheriting features, scripts and dependencies intended for a much wider range of websites.',
          'The objective is to keep the benefit of a mature content management system without accepting unnecessary complexity in the presentation layer.',
        ],
      },
      {
        title: 'Bringing enquiries and bookings together',
        paragraphs: [
          'A website can look impressive while doing little to support the business behind it.',
          'For Goldfinch Construction, we wanted the platform to provide a useful connection between prospective clients and the organisation itself.',
          'Etkahn developed a custom WordPress plugin to centralise website enquiries and bookings, bringing this functionality into the company’s existing website administration environment.',
          'Separating this business functionality from the visual theme is a useful engineering distinction. It allows the website’s appearance and its operational capabilities to evolve independently, rather than treating every requirement as part of the same collection of page templates.',
          'This is where a conventional website project begins to overlap with custom software development. The website is no longer simply a presentation of the business; it can support how the business responds to interest generated through that presentation.',
        ],
      },
      {
        title: 'Getting the site ready for launch',
        paragraphs: [
          'The technical development is complete, with the website awaiting final content before launch.',
          'The project demonstrates that recovering stalled work does not necessarily require discarding every previous decision. By retaining the appropriate platform and rebuilding the parts that constrained the project, Etkahn has established a foundation for Goldfinch Construction’s digital presence to develop further.',
          'For businesses facing a similar situation, the first step is understanding what is worth keeping and what is preventing progress. A website should be an asset that becomes more useful as a company grows, not a recurring source of technical frustration.',
        ],
      },
    ],
    capabilities: [
      'Website recovery',
      'WordPress redevelopment',
      'Custom block theme development',
      'Full Site Editing',
      'Reusable templates and components',
      'Brand-aligned web design',
      'Custom WordPress plugins',
      'Enquiry and booking management',
      'Content management architecture',
    ],
    seo: {
      title: 'Custom WordPress Development & Website Recovery | Goldfinch Construction — Etkahn',
      description: 'Etkahn recovered Goldfinch Construction’s stalled website with a bespoke WordPress block theme, reusable components and custom enquiry management.',
    },
    visual: { type: 'schematic', hub: 'Website rebuild', nodes: ['WordPress', 'Site structure', 'Block theme', 'Page editing'] },
    previewVisual: { src: '/media/projects/goldfinch-preview.svg', alt: '' },
  },
  {
    id: 'pankaj-mishra',
    name: 'Pankaj Mishra',
    categories: ['Website modernisation'],
    status: 'Ongoing maintenance',
    headline: 'A digital home for a lifetime of writing',
    teaser: 'From a broken WordPress website to a fast, content-focused digital home for an internationally recognised author.',
    outcome: 'The rebuilt site brings books, essays and media together and scored 99 or higher across the Lighthouse categories Etkahn tested.',
    story: [
      {
        paragraphs: [
          'An author’s website should bring years of books, essays and public conversations together, giving readers a starting point from which to explore them.',
          'When internationally recognised author and essayist Pankaj Mishra approached Etkahn, his existing website was experiencing technical difficulties that compromised the reading and browsing experience.',
          'We saw an opportunity to do more than repair the website. We could rethink the technology behind it and create a digital home better suited to his expanding body of work.',
        ],
      },
      {
        title: 'Looking beyond the immediate problem',
        paragraphs: [
          'The existing website was built on WordPress. Technical issues had affected the way it rendered, leaving readers with a largely unstyled presentation.',
          'A conventional response would have been to repair the existing installation. But that would have addressed the immediate symptoms without considering whether the underlying technology was still appropriate.',
          'For this project, the requirements were straightforward: readers needed to discover books, explore published writings, learn about the author and find relevant contact information.',
          'There was little reason to retain the complexity of a general-purpose content management system when the website could accomplish its purpose through a simpler architecture.',
        ],
      },
      {
        title: 'Choosing the right technology',
        paragraphs: [
          'Etkahn rebuilt the website using Astro, a modern web framework particularly well suited to content-focused websites.',
          'With a static-first approach, pages can be generated in advance rather than requiring a server to assemble them whenever someone visits. This reduces the infrastructure needed to deliver content and removes the need to maintain a traditional WordPress installation and its associated database.',
          'For a website of this nature, the advantages are practical: fewer moving parts, a smaller potential security attack surface and greater control over performance.',
          'This was not a judgement against WordPress. Etkahn uses WordPress where its editorial tools and flexibility are beneficial. In this instance, however, Astro offered a better fit for the client’s needs.',
        ],
      },
      {
        title: 'Designing around the author’s work',
        paragraphs: [
          'The website needed to reflect the character of the writing it represented. The design prioritises readable typography, a restrained visual hierarchy and straightforward navigation, allowing the publications themselves to remain the focus.',
          'We organised the website around distinct content categories:',
          [
            'Books, giving readers a dedicated place to explore published works and forthcoming releases.',
            'Writings, bringing selected essays, reviews and links to established publication archives together.',
            'Biography, providing context for readers discovering the author’s work.',
            'Media, a newly introduced section for interviews, lectures and public conversations.',
          ],
          'The media section was particularly important. An author’s intellectual contributions are not limited to the written word, and an increasing number of conversations take place through video interviews and recorded events.',
          'Videos can be played directly from the website, but YouTube players are loaded only when requested by the visitor. This helps keep the initial browsing experience lightweight, even as the media collection grows.',
        ],
      },
      {
        title: 'Building for an evolving catalogue',
        paragraphs: [
          'A website representing an active writer is never truly finished. New books are announced, essays are published and appearances accumulate.',
          'We used Astro’s content collections to organise the website’s material into structured, maintainable content. This separates the publications themselves from the templates that present them, making it easier to add new material without redesigning pages or duplicating their layout.',
          'We also preserved the existing email arrangements during the website migration, ensuring the redesign did not require a disruption to that separate service.',
        ],
      },
      {
        title: 'Performance as a design consideration',
        paragraphs: [
          'The rebuilt website achieved scores of 99 or higher across the tested Google Lighthouse categories in Etkahn’s own testing.',
          'These results reflect our emphasis on keeping the website focused, rather than burdening its visitors with technology that contributes little to their experience.',
          'Performance remains an ongoing consideration, alongside search engine optimisation, analytics and security. Etkahn continues to manage content updates and technical maintenance on the author’s behalf.',
          'The client was pleased with the result.',
        ],
      },
      {
        title: 'Making technology less visible',
        paragraphs: [
          'Sometimes the greatest improvement comes from removing complexity rather than adding functionality.',
          'For Pankaj Mishra, the outcome is an understated, reliable digital presence that gives his work room to speak for itself, without making him responsible for the technology behind it.',
          'For Etkahn, the project demonstrates a principle we apply across our work: understand what the client needs, choose the tools that genuinely serve that purpose, and take responsibility for the details that keep everything working.',
        ],
      },
    ],
    capabilities: [
      'Website recovery',
      'WordPress to Astro migration',
      'Static site architecture',
      'Editorial website design',
      'Information architecture',
      'Structured content collections',
      'Click-to-load video embeds',
      'Technical SEO',
      'Analytics',
      'Website maintenance and performance optimisation',
      'Email continuity',
    ],
    seo: {
      title: 'Author Website Redesign & Astro Migration | Pankaj Mishra — Etkahn',
      description: 'How Etkahn rebuilt author Pankaj Mishra’s WordPress website in Astro, creating a fast, maintainable digital home for his books, essays and media.',
    },
    website: { href: 'https://www.pankajmishra.com/', label: 'Visit Pankaj Mishra’s website' },
    visual: { type: 'image', src: '/media/projects/pankaj-home.webp', alt: 'Pankaj Mishra’s website homepage with his portrait, biography, and book.' },
  },
];

export const [featuredProject] = projects;
