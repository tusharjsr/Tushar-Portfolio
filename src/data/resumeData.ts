export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  yearTag: string;
  type: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: 'erp' | 'hospital' | 'employee';
  index: string;
  title: string;
  shortTitle: string;
  company: string;
  period: string;
  status: string;
  category: string;
  image: string;
  imageAlt: string;
  tagline: string;
  stack: string[];
  bullets: string[];
  architecture: {
    layer: string;
    detail: string;
  }[];
  modules: string[];
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  description: string;
  items: string[];
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  index: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  badge: string;
  focus: string[];
}

export type PracticeFilterGroup = 'fullstack-apps' | 'frontend' | 'practice';

export interface PracticeProjectItem {
  id:
    | 'blog'
    | 'clothing'
    | 'finance'
    | 'kanban'
    | 'travel'
    | 'shopsy'
    | 'books'
    | 'foodie'
    | 'cars'
    | 'profile'
    | 'router'
    | 'calculator';
  index: string;
  title: string;
  categoryLabel: string;
  group: PracticeFilterGroup;
  summary: string;
  url: string;
  domainSlug: string;
  tone: 'light' | 'espresso';
  featured?: boolean;
}

export const PROFILE = {
  name: 'Tushar',
  monogram: 'T.',
  headlineRole: 'Frontend & Full Stack Developer',
  subHeadline: 'React.js · .NET Core · ASP.NET · REST APIs',
  location: 'New Delhi, India',
  timezone: 'Asia/Kolkata',
  phone: '+91-8743965441',
  phoneHref: 'tel:+918743965441',
  email: 'tusharjsr2@gmail.com',
  emailHref: 'mailto:tusharjsr2@gmail.com',
  availability: 'Available for impactful roles & collaborations',
  socials: [
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/tushar',
      href: 'https://www.linkedin.com',
      note: 'Update with your exact LinkedIn slug',
    },
    {
      label: 'GitHub',
      handle: 'github.com/tushar',
      href: 'https://github.com',
      note: 'Update with your exact GitHub handle',
    },
    {
      label: 'Portfolio',
      handle: 'tushar.dev',
      href: '#top',
      note: 'Live interactive showcase',
    },
  ],
  objective:
    'Frontend Full Stack Developer with hands-on experience building and maintaining responsive web applications using React.js, JavaScript, .NET Core, ASP.NET, REST APIs, Redux Toolkit, and modern frontend technologies. Experienced in frontend and backend development, API integration, CRUD operations, authentication, database integration, application troubleshooting, debugging, testing, deployment, and performance optimization. Strong problem-solving skills with experience supporting application implementation, resolving technical issues, and delivering reliable and scalable web applications.',
  objectiveHighlightedWords: new Set([
    'Frontend',
    'Full',
    'Stack',
    'React.js,',
    'JavaScript,',
    '.NET',
    'Core,',
    'ASP.NET,',
    'REST',
    'APIs,',
    'Redux',
    'Toolkit,',
    'authentication,',
    'database',
    'performance',
    'optimization.',
    'reliable',
    'scalable',
  ]),
  stats: [
    { value: '04', label: 'Industry Roles', detail: 'ERP, IT Services & E-Commerce' },
    { value: '03', label: 'Flagship Systems', detail: 'ERP, Healthcare & Workforce' },
    { value: '30+', label: 'Tech & Tools', detail: 'React, .NET Core & SQL Stack' },
    { value: 'E2E', label: 'Delivery Scope', detail: 'UI, APIs, Auth, Debug & Deploy' },
  ],
};

export const MARQUEE_ROW_ONE = [
  'React.js',
  'JavaScript (ES6+)',
  '.NET Core',
  'ASP.NET MVC',
  'Redux Toolkit',
  'Tailwind CSS',
  'REST APIs',
  'Entity Framework Core',
];

export const MARQUEE_ROW_TWO = [
  'SQL Server',
  'PostgreSQL',
  'MySQL',
  'ADO.NET',
  'Authentication',
  'CRUD Workflows',
  'Shopify & Liquid',
  'Performance Optimization',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend Technologies',
    shortLabel: 'Frontend',
    description: 'Crafting responsive, modular interfaces with predictable state management and smooth UX.',
    items: [
      'React.js',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Redux Toolkit',
      'React Router',
      'jQuery',
    ],
    featured: true,
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend & Frameworks',
    shortLabel: 'Backend & .NET',
    description: 'Building structured server workflows, enterprise modules, and clean RESTful services.',
    items: [
      '.NET Core',
      '.NET Framework',
      'ASP.NET',
      'ASP.NET MVC',
      'REST APIs',
    ],
    featured: true,
  },
  {
    id: 'databases',
    index: '03',
    title: 'Data Access & Databases',
    shortLabel: 'Databases',
    description: 'Reliable relational & non-relational persistence layers backed by ORM and native drivers.',
    items: [
      'Entity Framework Core',
      'ADO.NET',
      'MySQL',
      'SQL Server',
      'PostgreSQL',
      'NoSQL',
    ],
  },
  {
    id: 'languages',
    index: '04',
    title: 'Programming Languages',
    shortLabel: 'Languages',
    description: 'Strong multi-paradigm foundation powering both browser interfaces and system logic.',
    items: ['JavaScript (ES6+)', 'C', 'Core Java', 'Python'],
  },
  {
    id: 'application',
    index: '05',
    title: 'Application & Development',
    shortLabel: 'Capabilities',
    description: 'Core full-stack architectural disciplines applied across production applications.',
    items: [
      'API Integration',
      'Authentication',
      'CRUD',
      'Reusable Components',
      'Responsive UI',
    ],
  },
  {
    id: 'tools',
    index: '06',
    title: 'Development & Deployment',
    shortLabel: 'Tools & Deploy',
    description: 'Version control, API verification, cloud shipping, and collaborative engineering workflows.',
    items: [
      'Git',
      'GitHub',
      'GitLab',
      'Postman',
      'Netlify',
      'VS Code',
      'IntelliJ IDEA',
    ],
  },
];

export const ARCHITECTURE_TIERS = [
  {
    id: 'ui',
    step: '01',
    label: 'Interface Layer',
    headline: 'Responsive, Component-Driven UI',
    tools: ['React.js', 'Tailwind CSS', 'HTML5 / CSS3', 'jQuery'],
    responsibility:
      'Translates complex business workflows into accessible, reusable UI components optimized across desktop and mobile viewports.',
  },
  {
    id: 'state',
    step: '02',
    label: 'State & Navigation',
    headline: 'Predictable Client Architecture',
    tools: ['Redux Toolkit', 'React Router', 'JavaScript (ES6+)'],
    responsibility:
      'Centralizes shared app state, role-based routes, filtering, caching, and seamless optimistic feedback across dashboards.',
  },
  {
    id: 'api',
    step: '03',
    label: 'Integration Bridge',
    headline: 'Secure API & Auth Contracts',
    tools: ['REST APIs', 'Authentication', 'Postman', 'Appwrite'],
    responsibility:
      'Connects views to backend services with validated CRUD operations, session authentication, and clear error handling.',
  },
  {
    id: 'server',
    step: '04',
    label: 'Application Core',
    headline: 'Enterprise .NET Backend Logic',
    tools: ['.NET Core', '.NET Framework', 'ASP.NET', 'ASP.NET MVC'],
    responsibility:
      'Implements resilient business rules, workflow endpoints, troubleshooting hooks, and maintainable service layers.',
  },
  {
    id: 'data',
    step: '05',
    label: 'Persistence Layer',
    headline: 'Structured Data Access',
    tools: ['EF Core', 'ADO.NET', 'SQL Server', 'PostgreSQL', 'MySQL', 'NoSQL'],
    responsibility:
      'Models records, enforces integrity, and powers fast search, attendance logs, medical histories, and ERP reporting.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '4th-quarter',
    index: '01',
    role: 'Implementation Engineer',
    company: '4th Quarter Technologies Pvt. Ltd.',
    period: 'August 2026 – Present',
    yearTag: '2026 — NOW',
    type: 'Full-Time · Current Role',
    current: true,
    summary:
      'Driving software implementation, full-stack feature development, root-cause debugging, and deployment across live enterprise workflows using .NET and React.js.',
    highlights: [
      'Support software implementation, development, testing, troubleshooting, and deployment using .NET, .NET Core, C, React.js, and REST APIs.',
      'Develop and integrate application features, CRUD operations, authentication, and API-based workflows.',
      'Debug technical issues, perform root-cause analysis, and collaborate with development and QA teams for reliable application delivery.',
    ],
    stack: ['.NET', '.NET Core', 'C', 'React.js', 'REST APIs', 'Auth & CRUD', 'QA Collaboration'],
  },
  {
    id: 'pixel-mascot-dev',
    index: '02',
    role: 'Front-end Web Developer',
    company: 'Pixel Mascot – IT Services',
    period: 'November 2025 – July 2026',
    yearTag: '2025 — 2026',
    type: 'Full-Time · Promoted from Intern',
    summary:
      'Engineered scalable client-facing React.js applications with Redux Toolkit state architecture, reusable design patterns, and end-to-end production delivery.',
    highlights: [
      'Built responsive and user-focused web applications using React.js, JavaScript, Tailwind CSS, Redux Toolkit, and REST APIs.',
      'Developed reusable UI components, integrated APIs, implemented application workflows, and managed client-side state using Redux Toolkit.',
      'Troubleshot frontend issues, optimized application performance and responsiveness, and supported testing, deployment, and production delivery.',
      'Collaborated on product requirements and delivered maintainable frontend solutions for client-facing web applications.',
    ],
    stack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Redux Toolkit', 'REST APIs', 'Performance'],
  },
  {
    id: 'pixel-mascot-intern',
    index: '03',
    role: 'Web Development Intern',
    company: 'Pixel Mascot – IT Services',
    period: 'July 2025 – October 2025',
    yearTag: '2025',
    type: 'Internship · Frontend Track',
    summary:
      'Built modular frontend views, connected backend APIs, resolved UI defects, and elevated cross-device usability — earning transition into a full-time developer role.',
    highlights: [
      'Developed responsive UI components and frontend features using React.js, JavaScript, Tailwind CSS, HTML5, and CSS3.',
      'Integrated APIs, fixed application issues, and supported testing and deployment of web applications.',
      'Assisted in improving UI responsiveness, usability, and overall frontend application quality.',
    ],
    stack: ['React.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'API Integration'],
  },
  {
    id: 'crh',
    index: '04',
    role: 'Front-end Web Developer',
    company: 'Cosmetic Raw Hub (CRH)',
    period: 'January 2025 – July 2025',
    yearTag: '2025',
    type: 'Full-Time · E-Commerce',
    summary:
      'Customized and optimized responsive storefront experiences on Shopify with Liquid templates, frontend API/app integrations, and conversion-friendly UI upgrades.',
    highlights: [
      'Developed and customized responsive e-commerce interfaces using JavaScript, HTML5, CSS3, Shopify, and Liquid.',
      'Implemented frontend customizations, API/app integrations, and UI improvements to enhance usability and e-commerce workflows.',
      'Troubleshot website issues and optimized storefront functionality, responsiveness, and overall user experience.',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Shopify', 'Liquid', 'E-Commerce APIs'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'erp',
    index: '01',
    title: 'Enterprise Resource Planning (ERP) Application',
    shortTitle: 'Enterprise ERP Platform',
    company: '4th Quarter Technology',
    period: 'Sep 2026 – Present',
    status: 'Live Production',
    category: 'Enterprise Systems · Full Stack',
    image: './images/project-erp.jpg',
    imageAlt: 'Enterprise Resource Planning dashboard displayed on a dark studio monitor',
    tagline:
      'Active development and implementation of a mission-critical live ERP system streamlining business workflows, data pipelines, and operational modules.',
    stack: ['.NET Framework', 'jQuery', 'REST APIs', 'HTML5', 'CSS3'],
    bullets: [
      'Contributing to the development and implementation of a live ERP application, supporting business workflows and application enhancements.',
      'Working on frontend components, API integration, data handling, and troubleshooting to maintain application functionality and usability.',
      'Supporting bug fixes, feature updates, and workflow improvements to enhance the overall user experience.',
    ],
    architecture: [
      { layer: 'Frontend Modules', detail: 'Dynamic jQuery views, semantic HTML5 tables, responsive CSS3 layouts' },
      { layer: 'API Layer', detail: 'REST API consumption, structured payload handling, validation checks' },
      { layer: 'Core Runtime', detail: '.NET Framework business logic, enterprise workflow orchestration' },
      { layer: 'Maintenance', detail: 'Root-cause troubleshooting, targeted bug fixes & live feature rollouts' },
    ],
    modules: ['Business Workflows', 'API Data Handling', 'Live Troubleshooting', 'Feature Enhancements'],
  },
  {
    id: 'hospital',
    index: '02',
    title: 'Hospital Management & Appointment Booking System',
    shortTitle: 'Hospital & Appointment Suite',
    company: 'Pixel Mascot – IT Services',
    period: 'Completed in 2025',
    status: 'Shipped 2025',
    category: 'Healthcare Platform · React + Redux',
    image: './images/project-hospital-v2.jpg',
    imageAlt: 'Hospital Management and Appointment Booking System dashboard on a dark studio monitor',
    tagline:
      'End-to-end responsive healthcare application uniting patient registration, doctor directories, real-time appointment scheduling, and medical record CRUD.',
    stack: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'Redux Toolkit', 'Appwrite', 'REST APIs'],
    bullets: [
      'Designed and developed a responsive healthcare management application with patient registration, doctor management, appointment scheduling, authentication, medical records, and CRUD workflows.',
      'Built reusable UI components, centralized application state with Redux Toolkit, integrated REST APIs, and developed responsive dashboards for different workflows.',
      'Improved application usability and performance through reusable frontend patterns, efficient state management, responsive layouts, and optimized component implementation.',
    ],
    architecture: [
      { layer: 'UI System', detail: 'Reusable React.js component library styled with Tailwind CSS' },
      { layer: 'State Store', detail: 'Centralized Redux Toolkit slices for patients, doctors & schedules' },
      { layer: 'Auth & Backend', detail: 'Appwrite backend services + REST APIs with secure role authentication' },
      { layer: 'Clinical CRUD', detail: 'Patient onboarding, slot scheduling & structured medical records' },
    ],
    modules: ['Patient Registration', 'Doctor Directory', 'Appointment Booking', 'Medical Records'],
  },
  {
    id: 'employee',
    index: '03',
    title: 'Employee Management & Attendance System',
    shortTitle: 'Workforce & Attendance Hub',
    company: 'Pixel Mascot – IT Services',
    period: 'Completed in 2025',
    status: 'Shipped 2025',
    category: 'Workforce SaaS · React + Redux',
    image: './images/project-employee.jpg',
    imageAlt: 'Employee Management and Attendance System dashboard on a dark frameless display',
    tagline:
      'Modern workforce operations platform empowering teams with employee lifecycle CRUD, daily attendance tracking, instant search, and multi-facet filtering.',
    stack: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'Redux Toolkit', 'Appwrite', 'REST APIs'],
    bullets: [
      'Developed a responsive workforce management application with employee management, attendance tracking, CRUD operations, search, and filtering.',
      'Implemented reusable components, centralized state management, API integration, authentication, and responsive dashboards for efficient business workflows.',
      'Focused on maintainable frontend architecture, usability, responsiveness, and performance optimization across application features.',
    ],
    architecture: [
      { layer: 'Directory Engine', detail: 'Real-time search, multi-filter tables & department status grouping' },
      { layer: 'State & Flow', detail: 'Redux Toolkit store syncing employee profiles & daily attendance logs' },
      { layer: 'Security', detail: 'Authenticated admin workflows backed by Appwrite & REST endpoints' },
      { layer: 'UX Craft', detail: 'Maintainable component architecture built for speed and responsiveness' },
    ],
    modules: ['Employee CRUD', 'Attendance Tracking', 'Search & Filtering', 'Admin Dashboards'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bca',
    index: '01',
    degree: 'Bachelor of Computer Application',
    institution: 'Shyamlal College, Shahdara',
    location: 'Delhi, India',
    period: '2021 – 2025',
    badge: 'Undergraduate Degree · BCA',
    focus: [
      'Software Engineering & Web Technologies',
      'Database Management Systems (SQL)',
      'Data Structures, OOP & Core Programming',
      'Application Architecture & Networks',
    ],
  },
  {
    id: 'diploma',
    index: '02',
    degree: 'Diploma in Computer Application and Programming',
    institution: 'Ministry of MSME-TDC, Govt. of India',
    location: 'New Delhi, India',
    period: '2021 – 2022',
    badge: 'Govt. of India Certified Diploma',
    focus: [
      'Core Programming Logic & Problem Solving',
      'Computer Applications & Office Systems',
      'Structured Development Fundamentals',
      'Hands-on Practical Implementation',
    ],
  },
];

export const PRACTICE_PROJECTS: PracticeProjectItem[] = [
  {
    id: 'blog',
    index: '01',
    title: 'Blog Application',
    categoryLabel: 'Full-Stack Project',
    group: 'fullstack-apps',
    summary: 'Full-stack publishing platform with rich posts, auth & content flows.',
    url: 'https://tushar-blog-project.netlify.app/',
    domainSlug: 'tushar-blog-project.netlify.app',
    tone: 'espresso',
    featured: true,
  },
  {
    id: 'clothing',
    index: '02',
    title: 'Clothing Brand',
    categoryLabel: 'Front-end Project',
    group: 'frontend',
    summary: 'Sustain Style — editorial fashion storefront & lookbook experience.',
    url: 'https://tushar-sustain-style.netlify.app/',
    domainSlug: 'tushar-sustain-style.netlify.app',
    tone: 'light',
    featured: true,
  },
  {
    id: 'finance',
    index: '03',
    title: 'Finance Dashboard',
    categoryLabel: 'Web Application',
    group: 'fullstack-apps',
    summary: 'Personal analytics dashboard tracking spending, metrics & trends.',
    url: 'https://tushar-personal-dashboard.netlify.app/',
    domainSlug: 'tushar-personal-dashboard.netlify.app',
    tone: 'espresso',
    featured: true,
  },
  {
    id: 'kanban',
    index: '04',
    title: 'Kanban Board',
    categoryLabel: 'Web Application',
    group: 'fullstack-apps',
    summary: 'Interactive column-based task board for streamlined workflow planning.',
    url: 'https://tushar-kanban-board.netlify.app/',
    domainSlug: 'tushar-kanban-board.netlify.app',
    tone: 'light',
  },
  {
    id: 'travel',
    index: '05',
    title: 'Travel Application',
    categoryLabel: 'Front-end Project',
    group: 'frontend',
    summary: 'Destination discovery & trip showcase built with responsive layouts.',
    url: 'https://tushar-travel.netlify.app/',
    domainSlug: 'tushar-travel.netlify.app',
    tone: 'espresso',
  },
  {
    id: 'shopsy',
    index: '06',
    title: 'Shopsy Application',
    categoryLabel: 'Front-end Project',
    group: 'frontend',
    summary: 'Modern e-commerce shopping UI with product highlights & offers.',
    url: 'https://tushar-shopsy.netlify.app/',
    domainSlug: 'tushar-shopsy.netlify.app',
    tone: 'light',
  },
  {
    id: 'books',
    index: '07',
    title: 'Books Store Application',
    categoryLabel: 'Front-end Project',
    group: 'frontend',
    summary: 'Online bookstore catalog interface with curated shelves & previews.',
    url: 'https://tushar-books-store.netlify.app/',
    domainSlug: 'tushar-books-store.netlify.app',
    tone: 'light',
  },
  {
    id: 'foodie',
    index: '08',
    title: 'Foodie Application',
    categoryLabel: 'Front-end Project',
    group: 'frontend',
    summary: 'Foodie Zone — appetizing restaurant menu & ordering storefront UI.',
    url: 'https://tushar-foodie-zone.netlify.app/',
    domainSlug: 'tushar-foodie-zone.netlify.app',
    tone: 'espresso',
  },
  {
    id: 'cars',
    index: '09',
    title: 'Cars Rental',
    categoryLabel: 'Front-end Project',
    group: 'frontend',
    summary: 'Fleet browsing & vehicle booking showcase with responsive grids.',
    url: 'https://tushar-cars-rental.netlify.app/',
    domainSlug: 'tushar-cars-rental.netlify.app',
    tone: 'light',
  },
  {
    id: 'profile',
    index: '10',
    title: 'Profile Card',
    categoryLabel: 'Practice Project',
    group: 'practice',
    summary: 'Clean developer identity card focused on layout balance & polish.',
    url: 'https://tushar-profile-card.netlify.app/',
    domainSlug: 'tushar-profile-card.netlify.app',
    tone: 'espresso',
  },
  {
    id: 'router',
    index: '11',
    title: 'React-Router',
    categoryLabel: 'Practice Project',
    group: 'practice',
    summary: 'Multi-page SPA routing architecture demonstrating nested navigation.',
    url: 'https://tushar-react-router.netlify.app/',
    domainSlug: 'tushar-react-router.netlify.app',
    tone: 'light',
  },
  {
    id: 'calculator',
    index: '12',
    title: 'Calculator',
    categoryLabel: 'Practice Project',
    group: 'practice',
    summary: 'Precision arithmetic calculator built with clean state handling.',
    url: 'https://tushar-calculator-application.netlify.app/',
    domainSlug: 'tushar-calculator-application.netlify.app',
    tone: 'espresso',
  },
];

export const NAV_SECTIONS = [
  { id: 'hero', num: '01', label: 'Index' },
  { id: 'about', num: '02', label: 'Objective' },
  { id: 'skills', num: '03', label: 'Stack' },
  { id: 'experience', num: '04', label: 'Experience' },
  { id: 'projects', num: '05', label: 'Projects' },
  { id: 'practice', num: '06', label: 'Practice' },
  { id: 'education', num: '07', label: 'Education' },
  { id: 'contact', num: '08', label: 'Contact' },
];
