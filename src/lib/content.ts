export const services = [
  {
    slug: 'web-development',
    name: 'Web Development',
    short: 'Web',
    tag: 'Built for the way people browse.',
    description:
      'High-performance websites and web applications designed to deliver exceptional digital experiences.',
    intro:
      'Your website should work as hard as your business. We connect considered design with reliable engineering to create digital experiences that are fast, accessible, and easy to evolve.',
    capabilities: [
      'Corporate Websites',
      'Custom Web Applications',
      'E-commerce Development',
      'SaaS Platforms',
      'CMS Development',
      'API Integrations',
    ],
    challenges: [
      'A website that no longer reflects your business',
      'Slow experiences that frustrate your users',
      'Disconnected tools and manual content updates',
    ],
    solutions: [
      'A clear, accessible digital presence',
      'Purpose-built customer portals and platforms',
      'Connected content, commerce, and business systems',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'Vue.js'],
    faq: [
      [
        'Can you rebuild our current website?',
        'We can assess your existing content, integrations, and technical setup before recommending a rebuild or targeted improvements.',
      ],
      [
        'Can our team manage the content?',
        'We can plan a content management system around the editing tasks your team needs to perform. The right setup depends on the project.',
      ],
    ],
  },
  {
    slug: 'software-development',
    name: 'Software Development',
    short: 'Software',
    tag: 'Complexity, made useful.',
    description:
      'Custom-built software that simplifies operations, connects systems, and supports business growth.',
    intro:
      'Build around the way your business actually works. We turn complex processes into thoughtful software, connecting the right information, people, and systems.',
    capabilities: [
      'Custom Business Software',
      'CRM and ERP Solutions',
      'Workflow Automation',
      'Cloud-Based Applications',
      'Enterprise Software',
      'System Integrations',
    ],
    challenges: [
      'Critical workflows spread across spreadsheets',
      'Teams re-entering the same information',
      'Off-the-shelf systems that constrain your operations',
    ],
    solutions: [
      'Connected business management software',
      'Automation with meaningful human oversight',
      'Modular platforms designed to evolve',
    ],
    tech: ['Node.js', 'Python', 'Laravel', 'PostgreSQL'],
    faq: [
      [
        'Can you integrate our existing tools?',
        'We start by reviewing available APIs, data ownership, security requirements, and the reliability of the existing systems.',
      ],
      [
        'How do you manage complex requirements?',
        'Discovery establishes priorities and constraints. A phased roadmap makes scope and decisions easier to review throughout delivery.',
      ],
    ],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    short: 'Mobile',
    tag: 'Thoughtful in every interaction.',
    description: 'Intuitive, reliable, and scalable mobile experiences built for modern users.',
    intro:
      'Make your product feel at home in your users’ hands. From a first prototype to a connected mobile platform, every screen starts with a clear purpose.',
    capabilities: [
      'iOS App Development',
      'Android App Development',
      'Cross-Platform Applications',
      'Mobile UI/UX Design',
      'API and Backend Integration',
      'App Maintenance and Support',
    ],
    challenges: [
      'An idea that needs a validated mobile experience',
      'Inconsistent experiences across devices',
      'An app that needs a stronger technical foundation',
    ],
    solutions: [
      'Interactive prototypes to test the essential journey',
      'Native or cross-platform mobile products',
      'Connected backend services and release planning',
    ],
    tech: ['Flutter', 'React Native', 'Kotlin', 'Swift'],
    faq: [
      [
        'Should we choose native or cross-platform?',
        'The decision depends on device capabilities, experience requirements, team capacity, and budget. We evaluate these tradeoffs during discovery.',
      ],
      [
        'Can you help with app store releases?',
        'Release planning can include store assets, testing, submission preparation, and review support. Store approval remains subject to platform policies.',
      ],
    ],
  },
];
export const projects = [
  {
    slug: 'orbit-workspace',
    name: 'Orbit',
    category: 'SaaS Platforms',
    type: 'Productivity platform',
    description: 'A calmer workspace for teams doing meaningful work.',
    challenge:
      'How might a distributed team bring projects, priorities, and progress into a single, focused workspace?',
    solution:
      'A unified project view, a readable reporting dashboard, and simple task ownership reduce the friction of switching between disconnected tools.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL'],
    tone: 'violet',
  },
  {
    slug: 'forma-finance',
    name: 'Forma',
    category: 'Mobile Applications',
    type: 'Personal finance app',
    description: 'A more intentional relationship with everyday finances.',
    challenge:
      'How might a mobile product make financial information feel clear and approachable without overwhelming the user?',
    solution:
      'A focused home screen brings balances, spending categories, and recent activity into a consistent mobile experience.',
    tech: ['React Native', 'Node.js', 'PostgreSQL'],
    tone: 'cyan',
  },
  {
    slug: 'aura-commerce',
    name: 'Aura',
    category: 'E-commerce',
    type: 'Considered commerce',
    description: 'A thoughtful storefront for objects made to last.',
    challenge:
      'How can a product-focused storefront balance editorial storytelling with a straightforward path to purchase?',
    solution:
      'A modular catalog, useful product detail pages, and a streamlined basket provide a foundation for an accessible shopping experience.',
    tech: ['Next.js', 'TypeScript', 'Commerce API'],
    tone: 'peach',
  },
  {
    slug: 'nexus-operations',
    name: 'Nexus',
    category: 'Business Management Software',
    type: 'Operations workspace',
    description: 'Connected workflows. A clearer picture of the business.',
    challenge:
      'How might operations teams coordinate requests and see work in progress without relying on separate spreadsheets?',
    solution:
      'Role-aware views, a shared request pipeline, and transparent status changes connect the underlying business workflow.',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    tone: 'green',
  },
  {
    slug: 'atlas-portal',
    name: 'Atlas',
    category: 'Web Applications',
    type: 'Customer portal',
    description: 'Everything a customer needs, in one considered place.',
    challenge:
      'How might a customer securely access documents, requests, and account information in one place?',
    solution:
      'A responsive portal organizes essential information around the tasks customers need to complete.',
    tech: ['Next.js', 'TypeScript', 'API integrations'],
    tone: 'blue',
  },
];
export const faq = [
  [
    'What services does Unique Lab provide?',
    'We focus on web development, custom software development, and mobile app development. A project can combine product strategy, interface design, engineering, and ongoing improvement.',
  ],
  [
    'How much does a software development project cost?',
    'Cost depends on scope, integrations, complexity, and the level of support required. Share your goals and constraints so we can discuss an appropriate scope and estimate.',
  ],
  [
    'How long does it take to develop a website or application?',
    'A focused website and a complex software platform have very different timelines. Discovery helps establish milestones, dependencies, and a realistic delivery plan before development starts.',
  ],
  [
    'Can you work with international clients?',
    'Remote collaboration can be planned around your timezone, communication preferences, and project needs. Working arrangements are agreed during initial discussions.',
  ],
  [
    'Can you improve an existing software product?',
    'Yes. We can discuss a review of the existing product, identify constraints, and recommend a practical improvement plan based on access to its code and documentation.',
  ],
  [
    'Will I own the source code?',
    'Ownership, licensing, third-party dependencies, and handover terms should be clearly agreed in the project contract before work begins.',
  ],
  [
    'Do you provide maintenance and ongoing support?',
    'Maintenance and support can be scoped around your product’s needs. Availability, response expectations, and fees are agreed separately.',
  ],
  [
    'How do we get started?',
    'Tell us about your idea using the project inquiry form. Once inquiry delivery is configured, the team can review the details and discuss the next step.',
  ],
];
export const industries = [
  [
    'Education & EdTech',
    'Learning platforms, student portals, and tools that help educators focus on teaching.',
    'GraduationCap',
  ],
  [
    'Healthcare',
    'Appointment workflows, care coordination, and accessible patient experiences.',
    'HeartPulse',
  ],
  [
    'E-commerce & Retail',
    'Connected catalogs, purposeful storefronts, and inventory workflows.',
    'ShoppingBag',
  ],
  [
    'Finance & FinTech',
    'Clear financial interfaces, reporting tools, and carefully scoped integrations.',
    'Landmark',
  ],
  ['Real Estate', 'Property discovery, inquiry management, and agent workspaces.', 'Building2'],
  ['Logistics', 'Shipment visibility, dispatch tools, and connected operations.', 'Truck'],
  [
    'Professional Services',
    'Client portals, scheduling, and project management tailored to your workflow.',
    'BriefcaseBusiness',
  ],
  [
    'Startups & SaaS',
    'Focused MVPs, subscription products, and foundations for future growth.',
    'Rocket',
  ],
];
export const stack: Record<string, string[]> = {
  Frontend: ['React', 'Next.js', 'TypeScript', 'Vue.js'],
  Backend: ['Node.js', 'PHP', 'Laravel', 'Python', '.NET'],
  Mobile: ['Flutter', 'React Native', 'Kotlin', 'Swift'],
  Database: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  'Cloud & DevOps': ['AWS', 'Docker', 'GitHub', 'Cloudflare'],
};
export const articles = [
  {
    slug: 'from-idea-to-build-ready',
    title: 'From an idea to a build-ready product brief',
    category: 'Product strategy',
    read: '5 min read',
    intro: 'A useful product brief turns a broad ambition into decisions a team can build around.',
    sections: [
      [
        'Start with the problem',
        'Describe the situation your users face today. Who is trying to do what, and where does the existing experience break down? A clear problem statement is more useful than a long list of features.',
      ],
      [
        'Define the smallest useful outcome',
        'Choose one complete user journey that would deliver real value. Name the outcome, the people involved, and the information the product needs to make it possible.',
      ],
      [
        'Make constraints visible',
        'Document integrations, accessibility needs, data sensitivity, budget boundaries, and dates. Constraints shape the delivery approach and should be discussed before implementation.',
      ],
      [
        'Agree on how decisions will be made',
        'Identify who can approve scope, design, and technical tradeoffs. A brief is a shared starting point that evolves as the team learns.',
      ],
    ],
  },
  {
    slug: 'choosing-your-mobile-approach',
    title: 'Native or cross-platform? Start with your users.',
    category: 'Mobile development',
    read: '4 min read',
    intro: 'The right mobile approach starts with the experience you need to deliver.',
    sections: [
      [
        'Map the essential experience',
        'List the device capabilities and interactions your product needs: camera, location, offline access, notifications, and background activity. Validate assumptions against current platform requirements.',
      ],
      [
        'Consider the team and the lifecycle',
        'A shared codebase can simplify some changes. Native development can offer deeper platform control. Both approaches require testing, release planning, and ongoing maintenance.',
      ],
      [
        'Prototype the risky parts first',
        'Before committing to a stack, explore the interactions and integrations that carry the most uncertainty. Make the decision from evidence gathered around your own product.',
      ],
    ],
  },
  {
    slug: 'building-for-the-next-chapter',
    title: 'Build for your next chapter, not every possible future.',
    category: 'Engineering',
    read: '4 min read',
    intro:
      'Scalability starts with clear boundaries and informed tradeoffs, rather than unnecessary complexity.',
    sections: [
      [
        'Understand the pressure points',
        'Define likely usage patterns and the operations that matter most. Reliability requirements should reflect the business impact of failure.',
      ],
      [
        'Keep the system understandable',
        'Clear module boundaries, documented decisions, and a useful test strategy make change easier to reason about as a product grows.',
      ],
      [
        'Measure before expanding',
        'Collect evidence about real bottlenecks and invest where it improves the experience. A practical architecture should leave room to evolve without predicting every future requirement.',
      ],
    ],
  },
];
export const pageInfo: Record<string, [string, string]> = {
  '': [
    'Software Development Company | Unique Lab',
    'Purposeful websites, custom software, and mobile applications. Explore Unique Lab and start a conversation about your next digital product.',
  ],
  services: [
    'Software Development Services | Unique Lab',
    'Explore web development, custom business software, and mobile app development services.',
  ],
  work: [
    'Selected Concept Work | Unique Lab',
    'Explore clearly labeled product concepts across SaaS, mobile, e-commerce, web applications, and business software.',
  ],
  technologies: [
    'Technology Approach | Unique Lab',
    'Explore technology options and the decisions behind a maintainable digital product.',
  ],
  about: [
    'About Unique Lab',
    'Creative thinking, thoughtful design, and reliable engineering. Meet the philosophy behind Unique Lab.',
  ],
  insights: [
    'Product & Engineering Insights | Unique Lab',
    'Practical perspectives on planning, designing, and developing digital products.',
  ],
  contact: [
    'Start Your Project | Unique Lab',
    'Share your project goals, scope, and constraints with Unique Lab.',
  ],
  'privacy-policy': [
    'Privacy Policy Draft | Unique Lab',
    'A preliminary privacy notice for the Unique Lab website, pending owner review.',
  ],
  'terms-and-conditions': [
    'Terms and Conditions Draft | Unique Lab',
    'Preliminary website terms pending owner and legal review.',
  ],
};
