export const DEPARTMENTS = [
  {
    id: 'technical',
    name: 'Technical team',
    badgeLabel: 'TECHNICAL',
    trackId: 'core_builder',
    trackName: 'CORE BUILDER',
    slideTag: 'Slide 16:9 - 4',
    badgeBgColor: '#cbe7e7',
    badgeAccentColor: '#0d9488',
    tagline:
      'building websites, apps and tools for the club and the college.',
    tools: [
      'React / Next.js',
      'TypeScript',
      'Node.js & Python',
      'Docker & Kubernetes',
      'PostgreSQL',
      'Tailwind CSS',
      'Git & CI/CD'
    ],
    perks: [
      'Top-tier dev hardware & cloud compute stipends',
      'Mentorship from senior software engineers & tech leads',
      'Hands-on architecture reviews and real production scale',
      'Hackathons, open-source sponsorship, and Matrix gear'
    ],
    roles: [
      {
        id: 'fullstack-dev',
        title: 'Full Stack Engineer',
        type: 'Full-time',
        openPositions: 3,
        experienceLevel: 'Intermediate',
        tags: ['React', 'TypeScript', 'Node.js', 'Tailwind'],
        summary:
          'Build high-performance web applications, responsive user interfaces, and resilient backend endpoints.',
        responsibilities: [
          'Design and implement fluid frontend interfaces and robust microservices',
          'Optimize rendering performance, bundle sizes, and state synchronization',
          'Participate in code reviews and collaborate closely with product designers'
        ],
        requirements: [
          'Strong proficiency in modern TypeScript, React, and REST/GraphQL APIs',
          'Familiarity with SQL/NoSQL databases and component-driven architecture',
          'Passion for clean code, automated testing, and developer ergonomics'
        ]
      },
      {
        id: 'systems-architect',
        title: 'Systems & Cloud Architect',
        type: 'Full-time',
        openPositions: 2,
        experienceLevel: 'Advanced',
        tags: ['DevOps', 'Docker', 'Kubernetes', 'Cloud Infra'],
        summary:
          'Own the infrastructure, deployment automation, and scaling reliability of the Matrix ecosystem.',
        responsibilities: [
          'Design resilient cloud topologies with automated rollouts and zero-downtime deployments',
          'Implement observability, logging, and performance alert systems',
          'Harden cluster security and streamline developer environments'
        ],
        requirements: [
          'Experience configuring Linux server environments and container orchestration',
          'Proficiency with CI/CD automation pipelines and infrastructure as code',
          'Deep understanding of networking protocols, latency, and caching strategies'
        ]
      },
      {
        id: 'ai-automation',
        title: 'AI & Automation Specialist',
        type: 'Fellowship',
        openPositions: 2,
        experienceLevel: 'Intermediate',
        tags: ['Python', 'LLMs', 'Prompt Engineering', 'LangChain'],
        summary:
          'Pioneer next-generation generative AI integrations, internal agent tooling, and autonomous workflows.',
        responsibilities: [
          'Build practical LLM-powered tools to accelerate Matrix team operations',
          'Evaluate model performance, fine-tuning opportunities, and prompt architectures',
          'Integrate intelligent recommendations into core member workflows'
        ],
        requirements: [
          'Comfortable working with modern AI APIs and Python/TypeScript SDKs',
          'Knowledge of vector embeddings, context management, and safety guardrails',
          'Creative problem solver eager to prototype rapidly'
        ]
      }
    ]
  },

  {
    id: 'design',
    name: 'Design team',
    badgeLabel: 'DESIGN',
    trackId: 'core_builder',
    trackName: 'CORE BUILDER',
    slideTag: 'Slide 16:9 - 4',
    badgeBgColor: '#f9cea6',
    badgeAccentColor: '#ea580c',
    tagline:
      "posters, banners and visuals for college events and the club's pages.",
    tools: [
      'Figma',
      'Adobe Creative Suite',
      'Spline 3D',
      'After Effects',
      'Rive Motion',
      'Pen & Paper Doodling'
    ],
    perks: [
      'Design software subscriptions & high-res monitor allowance',
      'Direct ownership of product aesthetic and brand evolution',
      'Creative freedom to experiment with custom animations and tactile design',
      'Collaboration with world-class engineers to bring designs to pixel perfection'
    ],
    roles: [
      {
        id: 'ui-ux-designer',
        title: 'UI/UX & Product Designer',
        type: 'Full-time',
        openPositions: 2,
        experienceLevel: 'Intermediate',
        tags: ['Figma', 'Design Systems', 'User Research', 'Prototyping'],
        summary:
          'Lead end-to-end user journeys, create design tokens, and deliver intuitive, accessible digital experiences.',
        responsibilities: [
          'Craft wireframes, interactive prototypes, and modular Figma design systems',
          'Conduct user testing sessions to uncover friction and validate design decisions',
          'Collaborate with front-end engineers during design handover and QA passes'
        ],
        requirements: [
          'Proven portfolio demonstrating high-fidelity UI design and user flow clarity',
          'Deep appreciation for typography, visual hierarchy, spacing, and micro-interactions',
          'Strong communication skills to articulate design rationales'
        ]
      },
      {
        id: 'brand-motion-artist',
        title: 'Brand & Motion Designer',
        type: 'Part-time',
        openPositions: 2,
        experienceLevel: 'Intermediate',
        tags: ['Motion', 'After Effects', 'Illustration', '3D'],
        summary:
          'Bring the Matrix brand to life through playful illustrations, animated graphics, and cinematic promotional videos.',
        responsibilities: [
          'Create distinctive brand illustrations, badge stickers, and graphic assets',
          'Produce kinetic motion graphics and animated teasers for product launches',
          'Maintain visual brand guidelines across digital, social, and print media'
        ],
        requirements: [
          'Portfolio showing fluid 2D/3D motion graphics and illustration versatility',
          'Proficiency with After Effects, Premiere, Illustrator, or 3D tools (Blender/Spline)',
          'Eye for timing, easing, and playful storytelling'
        ]
      }
    ]
  },

  {
    id: 'pr_outreach',
    name: 'PR and outreach team',
    badgeLabel: 'PR & OUTREACH',
    trackId: 'voice_of_the_matrix',
    trackName: 'VOICE OF THE MATRIX',
    slideTag: 'Slide 16:9 - 5',
    badgeBgColor: '#fbe9c4',
    badgeAccentColor: '#ca8a04',
    tagline:
      'spreading the word, building partnerships and connecting the club with students and the wider college.',
    tools: [
      'Notion',
      'HubSpot / CRM',
      'Discord & Slack',
      'Google Workspace',
      'Eventbrite & Luma',
      'Public Speaking'
    ],
    perks: [
      'Travel and networking stipends for major tech conferences',
      'Direct interaction with ecosystem leaders, founders, and sponsors',
      'Exclusive event hosting budgets and community swag kits',
      'Leadership training in public relations and strategic communications'
    ],
    roles: [
      {
        id: 'community-lead',
        title: 'Ecosystem & Community Lead',
        type: 'Full-time',
        openPositions: 2,
        experienceLevel: 'Intermediate',
        tags: ['Community', 'Discord', 'Event Hosting', 'Moderation'],
        summary:
          'Nurture an energetic, supportive community of developers, designers, and innovators passionate about The Matrix.',
        responsibilities: [
          'Organize virtual town halls, workshops, demo days, and office hours',
          'Foster daily engagement, discussions, and welcome rituals in community channels',
          'Gather community feedback and advocate for user needs to core builders'
        ],
        requirements: [
          'Experience cultivating active online or campus technical communities',
          'Empathetic communicator with natural enthusiasm and moderation tact',
          'Resourcefulness in organizing engaging virtual and physical gatherings'
        ]
      },
      {
        id: 'partnerships-lead',
        title: 'Strategic Partnerships & Sponsorships',
        type: 'Part-time',
        openPositions: 1,
        experienceLevel: 'Advanced',
        tags: ['Partnerships', 'Fundraising', 'Outreach', 'Negotiation'],
        summary:
          'Establish win-win collaborations with tech corporations, venture studios, university clubs, and event sponsors.',
        responsibilities: [
          'Identify and pitch prospective sponsors and academic collaborators',
          'Draft partnership agreements and ensure fulfillment of mutual deliverables',
          'Represent The Matrix at flagship conferences, career fairs, and symposiums'
        ],
        requirements: [
          'Demonstrated track record in outreach, sponsorship acquisition, or business dev',
          'Professional demeanor, exceptional pitch presentation skills, and follow-through',
          'Strong network within technology, startup, or educational circles'
        ]
      }
    ]
  },

  {
    id: 'social_media',
    name: 'Social media team',
    badgeLabel: 'SOCIAL MEDIA',
    trackId: 'voice_of_the_matrix',
    trackName: 'VOICE OF THE MATRIX',
    slideTag: 'Slide 16:9 - 5',
    badgeBgColor: '#d4dcf7',
    badgeAccentColor: '#4f46e5',
    tagline:
      "running the club's pages, planning posts and growing our online community.",
    tools: [
      'X / Twitter',
      'LinkedIn Creator',
      'CapCut & Premiere',
      'Canva / Figma',
      'Buffer / Hootsuite',
      'Analytics Dashboards'
    ],
    perks: [
      'Dedicated creative equipment & mobile production gear',
      'Creative autonomy to pioneer viral trends and unique voice',
      'Access to exclusive product leaks and behind-the-scenes engineering',
      'Performance bonuses based on audience growth and engagement milestones'
    ],
    roles: [
      {
        id: 'content-creator',
        title: 'Short-Form Video & Content Creator',
        type: 'Full-time',
        openPositions: 2,
        experienceLevel: 'Intermediate',
        tags: ['Reels', 'TikTok', 'Video Editing', 'Storytelling'],
        summary:
          'Film, script, and edit high-velocity short-form tech reels, day-in-the-life clips, and product breakdowns.',
        responsibilities: [
          'Script and produce 3-5 high-engagement reels/TikToks per week highlighting Matrix projects',
          'Monitor trending audio, memes, and tech culture formats to jump on relevant conversations',
          'Collaborate with developers to explain intricate technical concepts simply and humorously'
        ],
        requirements: [
          'Proven portfolio of published reels, shorts, or TikToks with strong audience retention',
          'Fast-paced editing skills (CapCut, Premiere, or DaVinci Resolve)',
          'High energy on-camera presence or creative voiceover capability'
        ]
      },
      {
        id: 'growth-copywriter',
        title: 'Tech Copywriter & Growth Hacker',
        type: 'Part-time',
        openPositions: 2,
        experienceLevel: 'Intermediate',
        tags: ['X / Threads', 'LinkedIn', 'Copywriting', 'SEO & Viral Hooks'],
        summary:
          'Write irresistible hooks, insightful technical threads, and launch announcements that drive massive clicks.',
        responsibilities: [
          'Draft engaging daily updates, thought leadership articles, and developer memes',
          'Optimize post distribution times, hashtag strategies, and audience engagement loops',
          'Analyze engagement analytics to continuously refine our content playbook'
        ],
        requirements: [
          'Exceptional writing skill with the ability to explain tech jargon clearly',
          'Deep understanding of Twitter/X algorithms, LinkedIn engagement, and viral psychology',
          'Data-driven mindset with obsession over CTR, impressions, and follower sentiment'
        ]
      }
    ]
  },

  {
    id: 'event',
    name: 'Event team',
    badgeLabel: 'EVENT',
    trackId: 'experience_creators',
    trackName: 'EXPERIENCE CREATORS',
    badgeBgColor: '#fde047',
    badgeAccentColor: '#ca8a04',
    tagline:
      'planning, coordinating and running the events we host.',
    tools: [
      'Luma & Eventbrite',
      'Notion Logistics',
      'Venue Management',
      'Audio / Visual Setup',
      'Budget Planning'
    ],
    perks: [
      'VIP access to major tech summits & conferences',
      'Event hosting budgets and exclusive Matrix team merchandise',
      'Hands-on experience managing large-scale live productions'
    ],
    roles: []
  },

  {
    id: 'photography',
    name: 'Photography team',
    badgeLabel: 'PHOTOGRAPHY',
    trackId: 'experience_creators',
    trackName: 'EXPERIENCE CREATORS',
    badgeBgColor: '#fbcfe8',
    badgeAccentColor: '#db2777',
    tagline:
      "capturing events and moments, and building the club's visual memory.",
    tools: [
      'Notion Editorial',
      'Grammarly Pro',
      'DaVinci / Premiere',
      'Podcast Recording Setup',
      'Substack & Medium'
    ],
    perks: [
      'Creative editorial freedom on topics you are passionate about',
      'Production gear and software subscriptions',
      'Byline exposure to thousands of readers worldwide'
    ],
    roles: []
  },

  {
    id: 'editing',
    name: 'Editing team',
    badgeLabel: 'EDITING',
    trackId: 'experience_creators',
    trackName: 'EXPERIENCE CREATORS',
    badgeBgColor: '#fbcfe8',
    badgeAccentColor: '#db2777',
    tagline:
      'event highlights, reels and promo videos that tell our story.',
    tools: [
      'Notion Editorial',
      'Grammarly Pro',
      'DaVinci / Premiere',
      'Podcast Recording Setup',
      'Substack & Medium'
    ],
    perks: [
      'Creative editorial freedom on topics you are passionate about',
      'Production gear and software subscriptions',
      'Byline exposure to thousands of readers worldwide'
    ],
    roles: []
  },

  {
    id: 'finance',
    name: 'Finance team',
    badgeLabel: 'FINANCE',
    trackId: 'the_backbone',
    trackName: 'THE BACKBONE',
    badgeBgColor: '#bbf7d0',
    badgeAccentColor: '#16a34a',
    tagline:
      'managing budgets, sponsorships and expenses so every event runs smoothly.',
    tools: [
      'QuickBooks',
      'Excel / Sheets',
      'Stripe & Banking APIs',
      'Financial Modeling',
      'Budget Auditing'
    ],
    perks: [
      'Direct experience managing real organization capital',
      'Sponsorship negotiation exposure with industry sponsors',
      'Mentorship from corporate finance and fintech leads'
    ],
    roles: []
  }
];


export const MATRIX_STATS = [
  { label: 'Core Departments', value: '4' },
  { label: 'Open Positions', value: '15+' },
  { label: 'Global Members', value: '120+' },
  { label: 'Accepted Tracks', value: '100% Remote' }
];

export const MATRIX_PERKS_GENERAL = [
  {
    title: 'Learn it. Then build it.',
    desc:
      'Skip the theory-only route and turn ideas into real projects.'
  },
  {
    title: 'Your work, your proof.',
    desc:
      'Every design, video and project you make here becomes a portfolio piece.'
  },
  {
    title: 'Level up with legends.',
    desc:
      'Learn from seniors, trade ideas with peers, and hear from industry experts.'
  },
  {
    title: 'Be part of the buzz.',
    desc:
      'Help plan and run events people actually talk about.'
  },
  {
    title: 'Come curious, leave confident.',
    desc:
      'No experience needed, just the spark to try.'
  }
];