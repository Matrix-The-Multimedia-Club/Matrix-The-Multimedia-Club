
export const DEPARTMENTS = [
  // 1. TECHNICAL
  {
    id: 'technical',
    name: 'Technical Team',
    badgeLabel: 'TECHNICAL',
    trackId: 'core_builder',
    trackName: 'CORE BUILDERS',
    slideTag: 'Slide 16:9 - 4',
    badgeBgColor: '#cbe7e7',
    badgeAccentColor: '#0d9488',
    tagline: 'Building websites, apps and digital tools for the club and college.',
    description:
      'The Technical Team builds and maintains websites, applications and tools for Matrix and college events. Members work on real projects, learn development technologies and collaborate to bring ideas to life.',
    tools: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Node.js', 'Git & GitHub'],
    perks: [
      'Work on real websites and applications',
      'Learn by building projects with other students',
      'Get practical experience with modern development tools',
      'Build projects for your portfolio'
    ],
    roles: [
      {
        id: 'frontend-developer',
        title: 'Frontend Developer',
        type: 'Team Member',
        openPositions: 3,
        experienceLevel: 'Beginner',
        tags: ['HTML', 'CSS', 'JavaScript', 'React'],
        summary: 'Build responsive and interactive websites for Matrix and college events.',
        responsibilities: [
          'Create website pages and reusable UI components',
          'Make websites responsive for mobile and desktop',
          'Work with designers to implement website layouts'
        ],
        requirements: [
          'Basic knowledge of HTML, CSS and JavaScript',
          'Interest in learning React',
          'Willingness to learn and work in a team'
        ]
      },
      {
        id: 'backend-developer',
        title: 'Backend Developer',
        type: 'Team Member',
        openPositions: 2,
        experienceLevel: 'Beginner',
        tags: ['Node.js', 'APIs', 'Firebase', 'Databases'],
        summary: 'Help build the logic and services that power websites and applications.',
        responsibilities: [
          'Learn to create and connect APIs',
          'Work with databases and authentication',
          'Help integrate frontend features with backend services'
        ],
        requirements: [
          'Basic programming knowledge',
          'Interest in backend development',
          'Willingness to learn APIs and databases'
        ]
      }
    ]
  },

  // 2. DESIGN
  {
    id: 'design',
    name: 'Design Team',
    badgeLabel: 'DESIGN',
    trackId: 'core_builder',
    trackName: 'CORE BUILDERS',
    slideTag: 'Slide 16:9 - 4',
    badgeBgColor: '#f9cea6',
    badgeAccentColor: '#ea580c',
    tagline: 'Turning ideas into posters, graphics and memorable visual experiences.',
    description:
      'The Design Team creates the visual identity of Matrix. From event posters and social media creatives to banners and merchandise, members bring ideas to life through design.',
    tools: ['Canva', 'Figma', 'Photoshop', 'Illustrator', 'Typography', 'Color Theory'],
    perks: [
      'Create designs for real college events',
      'Build a creative portfolio',
      'Learn design tools and visual communication',
      'Experiment with different creative styles'
    ],
    roles: [
      {
        id: 'graphic-designer',
        title: 'Graphic Designer',
        type: 'Team Member',
        openPositions: 3,
        experienceLevel: 'Beginner',
        tags: ['Canva', 'Posters', 'Social Media', 'Graphics'],
        summary: 'Design posters, banners and graphics for club activities and events.',
        responsibilities: [
          'Create posters and promotional graphics',
          'Design social media posts and announcements',
          'Follow the club visual style and design guidelines'
        ],
        requirements: [
          'Basic familiarity with Canva or any design tool',
          'Interest in visual design and creativity',
          'Willingness to experiment and improve'
        ]
      },
      {
        id: 'ui-designer',
        title: 'UI Designer',
        type: 'Team Member',
        openPositions: 2,
        experienceLevel: 'Beginner',
        tags: ['Figma', 'UI Design', 'Wireframes'],
        summary: 'Design layouts and interfaces for websites and digital products.',
        responsibilities: [
          'Create basic website and app layouts',
          'Explore colors, typography and spacing',
          'Work with developers to bring designs to life'
        ],
        requirements: [
          'Basic knowledge of Figma is helpful',
          'Interest in websites and app interfaces',
          'Creative thinking and attention to detail'
        ]
      }
    ]
  },

  // 3. CONTENT
  {
    id: 'content',
    name: 'Content Team',
    badgeLabel: 'CONTENT',
    trackId: 'experience_creators',
    trackName: 'EXPERIENCE CREATORS',
    slideTag: 'Slide 16:9 - 5',
    badgeBgColor: '#ddd6fe',
    badgeAccentColor: '#7c3aed',
    tagline: 'Finding the right words to tell the stories behind everything we do.',
    description:
      'The Content Team handles the writing and storytelling behind Matrix. Members create captions, event descriptions, announcements, articles and other written content that communicate the club’s activities.',
    tools: ['Google Docs', 'Notion', 'Grammarly', 'Copywriting', 'Storytelling'],
    perks: [
      'Improve writing and communication skills',
      'Write for real events and club activities',
      'Explore creative writing and storytelling',
      'Build a writing portfolio'
    ],
    roles: [
      {
        id: 'content-writer',
        title: 'Content Writer',
        type: 'Team Member',
        openPositions: 3,
        experienceLevel: 'Beginner',
        tags: ['Writing', 'Storytelling', 'Research'],
        summary: 'Write clear and engaging content for Matrix activities and events.',
        responsibilities: [
          'Write event descriptions and announcements',
          'Prepare short articles and event recaps',
          'Research topics and turn ideas into engaging content'
        ],
        requirements: [
          'Good basic writing skills',
          'Interest in storytelling and communication',
          'Willingness to research and learn'
        ]
      },
      {
        id: 'copywriter',
        title: 'Creative Copywriter',
        type: 'Team Member',
        openPositions: 2,
        experienceLevel: 'Beginner',
        tags: ['Captions', 'Creative Writing', 'Communication'],
        summary: 'Create catchy captions, taglines and promotional text.',
        responsibilities: [
          'Write captions for social media posts',
          'Create taglines and promotional messages',
          'Work with designers and the social media team'
        ],
        requirements: [
          'Interest in creative writing',
          'Ability to communicate ideas clearly',
          'Basic understanding of social media'
        ]
      }
    ]
  },

  // 4. PHOTOGRAPHY
  {
    id: 'photography',
    name: 'Photography Team',
    badgeLabel: 'PHOTOGRAPHY',
    trackId: 'experience_creators',
    trackName: 'EXPERIENCE CREATORS',
    slideTag: 'Slide 16:9 - 5',
    badgeBgColor: '#fbcfe8',
    badgeAccentColor: '#db2777',
    tagline: 'Capturing the people, moments and memories that make every event special.',
    description:
      'The Photography Team captures events, workshops, meetups and everyday campus moments. Members learn photography basics while documenting the activities and people of Matrix.',
    tools: ['DSLR / Mobile Photography', 'Lightroom', 'Composition', 'Lighting', 'Photo Editing'],
    perks: [
      'Photograph real college events and activities',
      'Learn framing, lighting and composition',
      'Build a photography portfolio',
      'Work with a creative team'
    ],
    roles: [
      {
        id: 'event-photographer',
        title: 'Event Photographer',
        type: 'Team Member',
        openPositions: 3,
        experienceLevel: 'Beginner',
        tags: ['Photography', 'Events', 'Composition'],
        summary: 'Capture important moments during club events and college activities.',
        responsibilities: [
          'Take photographs during events and workshops',
          'Capture candid moments and group photographs',
          'Organize and share event photographs with the team'
        ],
        requirements: [
          'Interest in photography',
          'A smartphone or camera',
          'Basic understanding of framing is helpful'
        ]
      },
      {
        id: 'photo-editor',
        title: 'Photo Editor',
        type: 'Team Member',
        openPositions: 2,
        experienceLevel: 'Beginner',
        tags: ['Lightroom', 'Color Correction', 'Photo Editing'],
        summary: 'Improve photographs through basic editing and color correction.',
        responsibilities: [
          'Select and organize event photographs',
          'Edit brightness, contrast and colors',
          'Prepare photographs for social media and archives'
        ],
        requirements: [
          'Interest in photo editing',
          'Basic familiarity with editing apps is helpful',
          'Attention to detail'
        ]
      }
    ]
  },

  // 5. EDITING
  {
    id: 'editing',
    name: 'Editing Team',
    badgeLabel: 'EDITING',
    trackId: 'experience_creators',
    trackName: 'EXPERIENCE CREATORS',
    slideTag: 'Slide 16:9 - 5',
    badgeBgColor: '#fed7aa',
    badgeAccentColor: '#ea580c',
    tagline: 'Turning raw footage into engaging videos, reels and event highlights.',
    description:
      'The Editing Team transforms raw photos and video footage into polished visual content. Members work on event highlights, promotional videos, reels and behind-the-scenes edits.',
    tools: ['CapCut', 'DaVinci Resolve', 'Premiere Pro', 'Video Editing', 'Audio Editing'],
    perks: [
      'Edit videos for actual college events',
      'Learn video editing and storytelling',
      'Experiment with transitions and effects',
      'Build a video editing portfolio'
    ],
    roles: [
      {
        id: 'video-editor',
        title: 'Video Editor',
        type: 'Team Member',
        openPositions: 3,
        experienceLevel: 'Beginner',
        tags: ['Video Editing', 'CapCut', 'DaVinci Resolve'],
        summary: 'Edit event footage into short videos and highlights.',
        responsibilities: [
          'Edit event recordings and highlight videos',
          'Add transitions, music and basic effects',
          'Prepare videos in formats suitable for social media'
        ],
        requirements: [
          'Interest in video editing',
          'Basic knowledge of any editing software is helpful',
          'Creativity and willingness to practice'
        ]
      },
      {
        id: 'reels-editor',
        title: 'Reels & Short-Form Editor',
        type: 'Team Member',
        openPositions: 2,
        experienceLevel: 'Beginner',
        tags: ['Reels', 'Short Videos', 'Transitions'],
        summary: 'Create short and engaging videos for Instagram and other platforms.',
        responsibilities: [
          'Edit short promotional reels',
          'Add subtitles, music and engaging transitions',
          'Collaborate with the content and social media teams'
        ],
        requirements: [
          'Interest in short-form video content',
          'Basic editing knowledge is helpful',
          'Awareness of social media video trends'
        ]
      }
    ]
  },

  // 6. SOCIAL MEDIA
  {
    id: 'social_media',
    name: 'Social Media Team',
    badgeLabel: 'SOCIAL MEDIA',
    trackId: 'voice_of_the_matrix',
    trackName: 'VOICE OF THE MATRIX',
    slideTag: 'Slide 16:9 - 6',
    badgeBgColor: '#d4dcf7',
    badgeAccentColor: '#4f46e5',
    tagline: 'Managing our online presence and keeping the Matrix community connected.',
    description:
      'The Social Media Team manages the club’s social media pages. Members plan posts, schedule announcements, interact with followers and help grow the online community.',
    tools: ['Instagram', 'LinkedIn', 'Canva', 'Content Calendars', 'Social Media Insights'],
    perks: [
      'Learn social media management',
      'Understand audience engagement and analytics',
      'Help promote real club events',
      'Work with creative and outreach teams'
    ],
    roles: [
      {
        id: 'social-media-manager',
        title: 'Social Media Coordinator',
        type: 'Team Member',
        openPositions: 2,
        experienceLevel: 'Beginner',
        tags: ['Instagram', 'LinkedIn', 'Planning'],
        summary: 'Help manage the club’s social media pages and posting schedule.',
        responsibilities: [
          'Plan and schedule social media posts',
          'Coordinate with content and design teams',
          'Keep pages updated with club activities'
        ],
        requirements: [
          'Basic familiarity with Instagram and LinkedIn',
          'Good communication skills',
          'Organized and consistent working habits'
        ]
      },
      {
        id: 'social-media-researcher',
        title: 'Social Media & Trends Researcher',
        type: 'Team Member',
        openPositions: 2,
        experienceLevel: 'Beginner',
        tags: ['Trends', 'Research', 'Engagement'],
        summary: 'Find relevant trends and ideas to make the club’s social media more engaging.',
        responsibilities: [
          'Research trending formats and content ideas',
          'Suggest creative post and reel concepts',
          'Observe engagement and suggest improvements'
        ],
        requirements: [
          'Active interest in social media',
          'Creativity and curiosity',
          'Willingness to research trends'
        ]
      }
    ]
  },

  // 7. PR & OUTREACH
  {
    id: 'pr_outreach',
    name: 'PR & Outreach Team',
    badgeLabel: 'PR & OUTREACH',
    trackId: 'voice_of_the_matrix',
    trackName: 'VOICE OF THE MATRIX',
    slideTag: 'Slide 16:9 - 6',
    badgeBgColor: '#fbe9c4',
    badgeAccentColor: '#ca8a04',
    tagline: 'Connecting with students, communities, speakers and potential collaborators.',
    description:
      'The PR & Outreach Team builds connections between Matrix and the wider college community. Members help with promotions, communication, collaborations and reaching out to speakers and partners.',
    tools: ['Email', 'Google Workspace', 'LinkedIn', 'Communication', 'Research'],
    perks: [
      'Improve communication and networking skills',
      'Interact with speakers and other communities',
      'Get experience in event promotion',
      'Learn teamwork and professional communication'
    ],
    roles: [
      {
        id: 'outreach-coordinator',
        title: 'Outreach Coordinator',
        type: 'Team Member',
        openPositions: 3,
        experienceLevel: 'Beginner',
        tags: ['Communication', 'Networking', 'Outreach'],
        summary: 'Help connect the club with students, communities and other organizations.',
        responsibilities: [
          'Reach out to student communities and clubs',
          'Share event information and announcements',
          'Help coordinate collaborations'
        ],
        requirements: [
          'Good communication skills',
          'Confidence in approaching and talking to people',
          'Willingness to learn professional communication'
        ]
      },
      {
        id: 'partnership-assistant',
        title: 'Partnership & Sponsorship Assistant',
        type: 'Team Member',
        openPositions: 2,
        experienceLevel: 'Beginner',
        tags: ['Research', 'Communication', 'Partnerships'],
        summary: 'Help research potential collaborators and support sponsorship activities.',
        responsibilities: [
          'Research potential sponsors and collaborators',
          'Help prepare outreach messages and presentations',
          'Maintain basic records of outreach activities'
        ],
        requirements: [
          'Interest in networking and partnerships',
          'Basic research and writing skills',
          'Professional and responsible attitude'
        ]
      }
    ]
  },

  // 8. EVENTS
  {
    id: 'event',
    name: 'Events Team',
    badgeLabel: 'EVENTS',
    trackId: 'experience_creators',
    trackName: 'EXPERIENCE CREATORS',
    slideTag: 'Slide 16:9 - 5',
    badgeBgColor: '#fde047',
    badgeAccentColor: '#ca8a04',
    tagline: 'Planning and managing events that bring students together.',
    description:
      'The Events Team helps plan and execute workshops, meetups, competitions and college activities. Members handle coordination, registrations, logistics and on-ground event management.',
    tools: ['Google Sheets', 'Notion', 'Event Planning', 'Coordination', 'Registration Tools'],
    perks: [
      'Get hands-on event management experience',
      'Work with students and event speakers',
      'Improve teamwork and problem-solving skills',
      'Be involved in organizing college activities'
    ],
    roles: [
      {
        id: 'event-coordinator',
        title: 'Event Coordinator',
        type: 'Team Member',
        openPositions: 3,
        experienceLevel: 'Beginner',
        tags: ['Planning', 'Coordination', 'Teamwork'],
        summary: 'Help plan and coordinate club events and activities.',
        responsibilities: [
          'Assist with event planning and preparation',
          'Coordinate with different teams',
          'Help manage event schedules and tasks'
        ],
        requirements: [
          'Organized and responsible',
          'Good teamwork and communication skills',
          'Interest in organizing events'
        ]
      },
      {
        id: 'event-operations',
        title: 'Event Operations Volunteer',
        type: 'Team Member',
        openPositions: 3,
        experienceLevel: 'Beginner',
        tags: ['Logistics', 'Registration', 'On-ground Management'],
        summary: 'Help manage registrations, venues and on-ground event activities.',
        responsibilities: [
          'Assist with participant registrations',
          'Help arrange event spaces and equipment',
          'Guide participants during events'
        ],
        requirements: [
          'Responsible and punctual',
          'Comfortable interacting with people',
          'Willingness to help during events'
        ]
      }
    ]
  },

  // 9. FINANCE
  {
    id: 'finance',
    name: 'Finance Team',
    badgeLabel: 'FINANCE',
    trackId: 'the_backbone',
    trackName: 'THE BACKBONE',
    slideTag: 'Slide 16:9 - 7',
    badgeBgColor: '#bbf7d0',
    badgeAccentColor: '#16a34a',
    tagline: 'Keeping track of budgets, expenses and resources behind every event.',
    description:
      'The Finance Team supports the club by maintaining budgets, tracking expenses and organizing basic financial records. Members learn practical budgeting and planning while supporting club activities.',
    tools: ['Microsoft Excel', 'Google Sheets', 'Budgeting', 'Record Keeping'],
    perks: [
      'Learn basic budgeting and expense tracking',
      'Work with real event budgets',
      'Improve spreadsheet and organizational skills',
      'Understand how club activities are financially planned'
    ],
    roles: [
      {
        id: 'finance-coordinator',
        title: 'Finance Coordinator',
        type: 'Team Member',
        openPositions: 2,
        experienceLevel: 'Beginner',
        tags: ['Budgeting', 'Planning', 'Excel'],
        summary: 'Help prepare and maintain budgets for club events.',
        responsibilities: [
          'Help estimate event expenses',
          'Maintain basic budget records',
          'Coordinate with event organizers about requirements'
        ],
        requirements: [
          'Basic knowledge of mathematics',
          'Familiarity with Excel or Google Sheets is helpful',
          'Honest and responsible attitude'
        ]
      },
      {
        id: 'finance-assistant',
        title: 'Finance & Records Assistant',
        type: 'Team Member',
        openPositions: 2,
        experienceLevel: 'Beginner',
        tags: ['Spreadsheets', 'Record Keeping', 'Organization'],
        summary: 'Maintain expense records and help organize financial information.',
        responsibilities: [
          'Record event-related expenses',
          'Organize bills and basic financial documents',
          'Help prepare expense summaries'
        ],
        requirements: [
          'Basic spreadsheet knowledge',
          'Attention to detail',
          'Responsible handling of information'
        ]
      }
    ]
  }
];

export const MATRIX_STATS = [
  { label: 'Teams', value: '9' },
  { label: 'Learning Opportunities', value: 'Beginner Friendly' },
  { label: 'Work Style', value: 'Team Projects' },
  { label: 'Experience Required', value: 'Not Required' }
];

export const MATRIX_PERKS_GENERAL = [
  {
    title: 'Learn by Doing',
    desc: 'Work on real club projects and learn new skills along the way.'
  },
  {
    title: 'Build Your Portfolio',
    desc: 'Turn your designs, websites, videos and other work into portfolio projects.'
  },
  {
    title: 'Grow Together',
    desc: 'Learn from seniors, collaborate with peers and share what you know.'
  },
  {
    title: 'Explore New Things',
    desc: 'Try different roles, discover your interests and develop new skills.'
  },
  {
    title: 'Make Campus Memories',
    desc: 'Be part of workshops, events and activities that bring students together.'
  }
];
