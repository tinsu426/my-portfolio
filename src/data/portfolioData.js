// Centralized portfolio content for Tinsae Abebaw.
// Missing links / optional details are marked with empty strings or editable placeholder comments
// so they can be updated in one place without inventing details.

export const PERSONAL_INFO = {
  firstName: 'Tinsae',
  lastName: 'Abebaw',
  fullName: 'Tinsae Abebaw',
  initials: 'TA',
  greeting: "Hello! I'm",
  tagline: 'MERN Stack · UI/UX · Graphic Design · AI',
  institution: 'Bahir Dar University',
  degree: 'Software Engineering Student',
  location: 'Bahir Dar, Ethiopia',
  email: 'tinsaeabebaw2@gmail.com',
  
 resumeUrl: '/Tinsae_CV.pdf',
  availability: 'Open to  freelance projects,internships & collaborations',
  roles: [
    'Full-Stack Developer',
    'UI/UX Designer',
    'Graphic Designer',
    'AI Enthusiast',
  ],
  heroBio:
    'Software Engineering student at Bahir Dar University specializing in the MERN stack, creative graphic design, and intuitive UI/UX — turning ideas into clean, scalable, and memorable digital experiences.',
  aboutStatement:
    "I'm a Software Engineering student at Bahir Dar University combining full-stack engineering with visual design craft. Using MongoDB, Express.js, React.js, and Node.js alongside modern design tools, I build responsive, user-focused web applications and explore how artificial intelligence can elevate everyday digital products.",
  aboutStory:
    'My journey started at the intersection of curiosity for how software works and a love for clean visual storytelling. Over time, building academic and personal projects taught me to bridge both worlds — engineering reliable backends and APIs while obsessing over typography, layout balance, and seamless user flows.',
  aboutQuote:
    'Great digital products happen when clean engineering and thoughtful design work together without friction.',
  goals:
    'I am focused on deepening my expertise in full-stack MERN architecture, crafting human-centered UI/UX systems, and integrating practical AI capabilities into real-world web applications.',
  socials: {
    github: 'https://github.com/tinsu426',
    linkedin: 'https://www.linkedin.com/in/tinsae-abebaw-9862273bb/',
    behance: 'https://www.behance.net/tensaeabebaw',
    instagram: 'https://www.instagram.com/tinsu2327/',
  },
};

export const ABOUT_HIGHLIGHTS = [
  { label: 'Core Stack', value: 'MERN', detail: 'MongoDB · Express · React · Node' },
  { label: 'Internships', value: '3', detail: 'OIBSIP · ATC Africa · Alyah' },
  { label: 'Featured Builds', value: '4', detail: 'Full-Stack, AI & Web Apps' },
  { label: 'Education', value: 'BDU', detail: 'Software Engineering Student' },
];

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend',
    title: 'Frontend Development',
    description:
      'Building fast, accessible, and responsive user interfaces with smooth motion and modern component architecture.',
    icon: 'Layout',
    level: 'Core Focus',
    progress: 90,
    skills: [
      'React.js',
      'Next.js',
      'JavaScript (ES6+)',
      'TypeScript',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Framer Motion',
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    title: 'Backend Development',
    description:
      'Developing structured REST APIs, real-time communication layers, and server-side logic for full-stack apps.',
    icon: 'Server',
    level: 'Core Focus',
    progress: 82,
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Socket.io',
      'Authentication & JWT',
      'PHP',
    ],
  },
  {
    id: 'database',
    label: 'Database',
    title: 'Database Technologies',
    description:
      'Designing clean schemas and managing reliable persistent data across NoSQL and relational databases.',
    icon: 'Database',
    level: 'Proficient',
    progress: 80,
    skills: [
      'MongoDB',
      'Mongoose',
      'MySQL',
      'Schema Design',
      'CRUD Operations',
      'Local Storage',
    ],
  },
  {
    id: 'languages',
    label: 'Languages',
    title: 'Programming Languages',
    description:
      'Strong academic and practical foundation across web scripting, object-oriented, and query languages.',
    icon: 'Code2',
    level: 'Proficient',
    progress: 84,
    skills: [
      'JavaScript',
      'TypeScript',
      'Python',
      'Java',
      'C++',
      'PHP',
      'SQL',
    ],
  },
  {
    id: 'graphic-design',
    label: 'Graphic Design',
    title: 'Graphic Design',
    description:
      'Crafting memorable visual identities, clean marketing assets, and balanced typographic compositions.',
    icon: 'Palette',
    level: 'Creative Craft',
    progress: 88,
    skills: [
      'Adobe Illustrator',
      'Adobe Photoshop',
      'Canva',
      'Logo Design',
      'Brand Identity',
      'Social Media Design',
      'Typography',
    ],
  },
  {
    id: 'ui-ux',
    label: 'UI/UX',
    title: 'UI/UX Design',
    description:
      'Translating user needs into intuitive wireframes, interactive prototypes, and scalable design systems.',
    icon: 'PenTool',
    level: 'Creative Craft',
    progress: 85,
    skills: [
      'Figma',
      'Wireframing',
      'Interactive Prototyping',
      'Design Systems',
      'User Flows',
      'Responsive Design',
      'Usability Principles',
    ],
  },
  {
    id: 'ai',
    label: 'AI & Tech',
    title: 'AI & Emerging Tech',
    description:
      'Exploring intelligent web experiences, prompt engineering, and modern AI-assisted development workflows.',
    icon: 'Sparkles',
    level: 'Growing Interest',
    progress: 74,
    skills: [
      'LLM Integration',
      'Prompt Engineering',
      'AI-Assisted Workflows',
      'Conversational Interfaces',
      'Modern Web APIs',
      'Continuous Learning',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'pulsechat',
    number: '01',
    title: 'PulseChat',
    subtitle: 'Real-Time Chat Application',
    category: 'Full-Stack · Real-Time',
    summary:
      'A modern real-time messaging application designed for fast, responsive one-on-one and group conversations with instant delivery and online presence indicators.',
    overview:
      'PulseChat is built to deliver a smooth, distraction-free real-time messaging experience. It pairs a modern dark-themed React interface with an Express and Node.js backend, MongoDB message persistence, and WebSocket-driven live updates.',
    features: [
      'Real-time instant messaging & live updates',
      'User authentication & profile management',
      'Online / offline presence status indicators',
      'Clean dark-mode responsive chat interface',
      'Persistent conversation history with PostgreSqlDB',
      'Typing indicators & smooth message scroll',
    ],
    techStack: ['PostgreSqlDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io', 'Tailwind CSS'],
    contribution:
      'Designed the interface, structured the full-stack MERN architecture, and built real-time messaging flows focused on responsiveness and visual clarity.',
    images: ['/images/pulsechat-preview.jpg'],
    // Editable placeholders — replace with actual repository / live URLs when ready
    
    githubUrl: 'https://github.com/tinsu426/real-time-chat',
liveUrl: '',
statusNote: '',
  },
  {
    id: 'adey-delivery',
    number: '02',
    title: 'ADEY DELIVERY',
    subtitle: 'Food Delivery System',
    category: 'Full-Stack · E-Commerce',
    summary:
      'A responsive online food ordering and delivery web platform allowing customers to explore traditional and fast-food menus, manage carts, and place orders effortlessly.',
    overview:
      'Adey Delivery simplifies browsing local meals and placing orders online through a clean, mobile-friendly workflow — featuring category filtering (Fast Food, Traditional, Desserts), a live shopping cart, checkout summary, and account authentication.',
    features: [
      'Responsive menu browsing with category filters',
      'User registration & login system',
      'Interactive shopping cart & quantity controls',
      'Checkout workflow with live order summary',
      'Delivery fee & subtotal calculation',
      'Order management backed by MySQL',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    contribution:
      'Designed the UI, built responsive layouts, implemented interactive cart features, and developed the ordering workflow with PHP and MySQL.',
    images: [
      '/images/adey-home.jpg',
      '/images/adey-menu.jpg',
      '/images/adey-cart.jpg',
    ],
    githubUrl: 'https://github.com/tinsu426/food-delivery--system',
    liveUrl: '',
    statusNote: 'Real project screenshots & verified GitHub repository',
  },
  {
    id: 'ai-hospital',
    number: '03',
    title: 'AI Hospital Question Management System',
    subtitle: 'Intelligent Healthcare Q&A Platform',
    category: 'AI · Full-Stack Web App',
    summary:
      'An AI-assisted healthcare question management interface helping organize patient inquiries, prioritize urgent questions, and streamline response workflows.',
    overview:
      'Built to explore practical AI integration in healthcare communication, this system focuses on clear triage views, structured question categorization, and an intuitive dashboard that keeps urgent patient questions easy to review and answer.',
    features: [
      'Structured patient question submission & tracking',
      'Priority-based inquiry triage workflow',
      'AI-assisted suggested response workspace',
      'Clean analytics & response overview panels',
      'Accessible, calm healthcare-focused UI design',
      'Responsive desktop & tablet dashboard layout',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'AI Integration', 'Tailwind CSS'],
    contribution:
      'Conceptualized the UX workflow, designed the dashboard interface, and structured the full-stack and AI-assisted inquiry architecture.',
    images: [
      '/images/image.jpg',
      '/images/image 1.jpg',
      '/images/image 2.jpg',
      '/images/image 3.jpg',
    ],
    githubUrl: 'https://github.com/tinsu426/AI-Hospital-Queue-Patient-Flow-Manager',
    liveUrl: '',
    statusNote: '',
  },
  {
  id: 'rich-bingo-bot',
  number: '04',
  title: 'RICH BINGO BOT',
  subtitle: 'Telegram Bingo Gaming Platform',
  category: 'Python · Telegram Mini App',

  summary:
    'An interactive Telegram Bingo gaming platform featuring live multiplayer rooms, real-time game updates, user wallets, referral rewards, and transaction management.',

  overview:
    'RICH BINGO BOT combines a Telegram bot with a responsive Mini App and a PostgreSQL-powered backend. Users can access Bingo rooms, participate in live games, manage their balances, track transactions, and invite friends through a referral system.',

  features: [
    'Telegram Bot integration and Mini App',
    'Live Bingo rooms with synchronized game updates',
    'Multiple Main and VIP Bingo rooms',
    'Real-time player counts and prize pool tracking',
    'PostgreSQL database integration',
    'Main, Bonus, and VIP wallet management',
    'Deposit and withdrawal request management',
    'Referral system and rewards tracking',
    'Player profiles and leaderboard',
    'English and Amharic language support',
  ],

  techStack: [
    'Python',
    'Flask',
    'PostgreSQL',
    'HTML5',
    'CSS3',
    'JavaScript',
    'Telegram Bot API',
    'python-telegram-bot',
    'Psycopg2',
  ],

  contribution:
    'Developed the Telegram bot, Flask backend, PostgreSQL database integration, responsive Mini App interface, live Bingo room functionality, wallet management, and transaction features.',

  images: [
  '/images/bingo 1.jpg',
  '/images/bingo 2.jpg',
  '/images/bingo 5.jpg',
  '/images/bingo 4.jpg',
],
  githubUrl: 'https://github.com/tinsu426/RICH-BINGO-BOT',
  liveUrl: '',

  statusNote: '',
},
];

export const EXPERIENCES = [
  {
    id: 'alyah',
    role: 'UI/UX Design Intern',
    organization: 'Alyah Company',
    duration: '2 Months',
    // Editable placeholder — add exact month/year dates if desired
    period: 'Internship · 2 Months',
    type: 'UI/UX Design',
    description:
      'Focused on user interface design, layout hierarchy, wireframing, and crafting cleaner, user-friendly digital experiences while collaborating on visual polish and usability improvements.',
    highlights: ['Wireframing & Layouts', 'UI Visual Systems', 'Usability Thinking'],
  },
  {
    id: 'atc-africa',
    role: 'Software Development Intern',
    organization: 'ATC Africa',
    duration: '2 Months',
    period: 'Internship · 2 Months',
    type: 'Internship',
    description:
      'Gained practical industry exposure contributing to real-world web and software tasks, strengthening problem-solving habits, collaborative workflows, and modern development practices.',
    highlights: ['Team Collaboration', 'Web Development', 'Problem Solving'],
  },
  {
    id: 'oibsip',
    role: 'Web Development Intern',
    organization: 'OIBSIP',
    duration: '2 Months',
    period: 'Internship · 2 Months',
    type: 'Internship',
    description:
      'Completed a hands-on 2-month internship building responsive web interfaces and strengthening core frontend and full-stack fundamentals through structured project deliverables.',
    highlights: ['Responsive UI', 'Frontend Projects', 'Clean Code Habits'],
  },
  {
    id: 'bdu',
    role: 'B.Sc. in Software Engineering',
    organization: 'Bahir Dar University',
    duration: 'Ongoing',
    period: 'Education · Current',
    type: 'Academic',
    description:
      'Studying Software Engineering with a strong focus on software architecture, databases, full-stack web development (MERN), data structures, and emerging artificial intelligence technologies.',
    highlights: ['Software Engineering', 'Database Systems', 'MERN & AI Focus'],
  },
];

export const SERVICES = [
  {
    id: 'fullstack',
    number: '01',
    title: 'Full-Stack Web Development',
    icon: 'Layers',
    description:
      'End-to-end web applications built with the MERN stack (MongoDB, Express.js, React.js, Node.js), structured REST APIs, and clean database architecture.',
    deliverables: ['MERN Applications', 'REST APIs', 'Auth & Dashboards', 'Database Integration'],
  },
  {
    id: 'responsive',
    number: '02',
    title: 'Responsive Website Development',
    icon: 'MonitorSmartphone',
    description:
      'Modern, fast-loading websites tailored for mobile, tablet, and desktop screens with smooth animations, clean code, and strong attention to performance.',
    deliverables: ['Mobile-First Layouts', 'Landing Pages', 'Framer Motion UI', 'Cross-Browser Polish'],
  },
  {
    id: 'graphic-design',
    number: '03',
    title: 'Graphic Design',
    icon: 'Palette',
    description:
      'Distinctive visual designs that strengthen brand presence — from crisp logos and typography systems to social media campaigns and promotional visuals.',
    deliverables: ['Logo & Brand Identity', 'Social Media Graphics', 'Posters & Flyers', 'Visual Assets'],
  },
  {
    id: 'ui-ux',
    number: '04',
    title: 'UI/UX Design',
    icon: 'PenTool',
    description:
      'User-centered digital interfaces designed for clarity and ease of use, combining wireframing, interactive prototyping, and cohesive design systems.',
    deliverables: ['Wireframes & Flows', 'Figma Prototypes', 'Design Systems', 'Interface Redesigns'],
  },
];
