/**
 * Verified data module for MSK Institute About Page & Founder Profile (Er. Sumit Kumar).
 *
 * Verification Policy:
 * - Only verified facts from the repository and founder portfolio (mrsumitkumar.github.io) are published.
 * - Conflicting or unverified metrics (e.g. student counts 1,200+ vs 200+, experience 8+ vs 4+ years,
 *   education B.Tech vs BCA, 98% success rate, 500+ certificates, 5,000+ MAU) are omitted from public
 *   display and tracked for owner confirmation.
 */

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  employmentType: 'Founder' | 'Freelance' | 'Full-Time';
  period: string;
  location: string;
  isCurrent?: boolean;
  responsibilities: string[];
  stack?: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface FounderProject {
  id: string;
  name: string;
  category: 'EdTech' | 'E-Commerce' | 'FinTech' | 'Healthcare' | 'Enterprise' | 'Hospitality';
  filterTags: ('Django' | 'React' | 'Flask')[];
  shortDescription: string;
  problemSolved: string;
  role: string;
  techStack: string[];
  keyFeatures: string[];
  imageUrl?: string;
  imageAlt?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
}

export const FOUNDER_PROFILE = {
  name: 'Er. Sumit Kumar',
  designation: 'Founder & Lead Technical Trainer',
  positioning: 'Founder of MSK Institute | Full-Stack Developer | Software Engineer | Technology Educator | Entrepreneur',
  location: 'Shikohabad, Uttar Pradesh, India',
  photoUrl: '/assets/img/instructors/sumit-kumar.webp',
  photoAlt: 'Er. Sumit Kumar, Founder of MSK Institute and Full-Stack Developer in Shikohabad',
  quote: 'Ratta maarne ke bajaye practical code build karo.',
  intro:
    'Er. Sumit Kumar is a Full-Stack Developer, Software Engineer, and Technology Educator based in Shikohabad, Uttar Pradesh. Starting his career as a software instructor, he founded MSK Institute to give learners in Tier-2 and Tier-3 cities access to practical, project-based programming education and full-stack software development skills.',
  links: {
    linkedin: 'https://www.linkedin.com/in/mrsumitkumar/',
    github: 'https://github.com/mrsumitkumar',
    portfolio: 'https://mrsumitkumar.github.io/',
    email: 'mskshikohabad@gmail.com',
  },
} as const;

export const CAREER_TIMELINE: ExperienceEntry[] = [
  {
    id: 'msk-institute',
    organization: 'MSK Institute',
    role: 'Founder & Lead Developer',
    employmentType: 'Founder',
    period: 'Oct 2023 – Present',
    location: 'Shikohabad, India (Offline & Live Online)',
    isCurrent: true,
    responsibilities: [
      'Founded MSK Institute to deliver 100% practical computer and coding education in Hindi and English.',
      'Built the MSK Institute web platform featuring structured courses, free tutorials, coding tools, and verifiable certificates.',
      'Mentoring students across Python, Full-Stack Web Development, SQL, and NIELIT computer programs.',
    ],
    stack: ['Python', 'Django', 'React', 'Next.js', 'PostgreSQL'],
  },
  {
    id: 'e-kharidari',
    organization: 'E-Kharidari',
    role: 'Full-Stack Developer (Freelance)',
    employmentType: 'Freelance',
    period: 'Sep 2025 – Jan 2026',
    location: 'Remote (Freelance)',
    responsibilities: [
      'Built a production e-commerce platform using React and Django REST Framework.',
      'Implemented JWT authentication, dynamic shopping cart, checkout flow, and an admin management dashboard.',
    ],
    stack: ['React', 'Django REST Framework', 'PostgreSQL', 'JWT'],
  },
  {
    id: 'easywayearn-mlm',
    organization: 'EasyWayEarn MLM',
    role: 'Full-Stack Developer (Freelance)',
    employmentType: 'Freelance',
    period: 'Nov 2024 – Feb 2025',
    location: 'Remote (Freelance)',
    responsibilities: [
      'Developed a multi-level referral and commission management platform with Django.',
      'Integrated mobile recharge APIs (M-Robotics) and the Paytm payment gateway for secure digital transactions.',
    ],
    stack: ['Django', 'M-Robotics API', 'Paytm Gateway', 'PostgreSQL'],
  },
  {
    id: 'ess-institute',
    organization: 'ESS Institute',
    role: 'Software Instructor',
    employmentType: 'Full-Time',
    period: 'Jul 2022 – Dec 2023',
    location: 'India',
    responsibilities: [
      'Taught Python programming, web development fundamentals, and core software concepts to students.',
      'Guided learners through hands-on coding exercises and practical project submissions.',
    ],
    stack: ['Python', 'HTML5', 'CSS3', 'JavaScript'],
  },
];

export const TECHNICAL_SKILLS: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core languages for software & web engineering',
    skills: ['Python', 'JavaScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    subtitle: 'Responsive, accessible user interfaces',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'backend',
    title: 'Backend Frameworks',
    subtitle: 'APIs, business logic & ORM architecture',
    skills: ['Django', 'Django REST Framework', 'Flask', 'SQLAlchemy'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational data modeling & optimization',
    skills: ['PostgreSQL', 'MySQL', 'SQLite'],
  },
  {
    id: 'devops',
    title: 'DevOps & Infrastructure',
    subtitle: 'Containerization, servers & version control',
    skills: ['Docker', 'Git', 'GitHub', 'Linux', 'Nginx', 'Cloud VPS'],
  },
  {
    id: 'specializations',
    title: 'Architecture & Integrations',
    subtitle: 'Production systems & security workflows',
    skills: [
      'REST API Development',
      'JWT Authentication',
      'Payment Gateway Integration',
      'Database Optimization',
      'CI/CD',
      'Web Application Development',
      'Software Architecture',
    ],
  },
];

export const FOUNDER_PROJECTS: FounderProject[] = [
  {
    id: 'msk-learning-platform',
    name: 'MSK Learning Platform',
    category: 'EdTech',
    filterTags: ['Django', 'React'],
    shortDescription:
      'Interactive educational platform powering MSK Institute with structured courses, free tutorials, student dashboards, and verifiable digital certificates.',
    problemSolved:
      'Students needed a single bilingual learning portal combining structured syllabi, interactive code practice, and authentic certificate verification.',
    role: 'Founder & Lead Full-Stack Developer',
    techStack: ['Next.js', 'React', 'Django', 'PostgreSQL', 'Tailwind CSS'],
    keyFeatures: [
      'Course catalog, live batch schedules, and structured tutorial reader',
      'Student learning dashboard and progress tracking',
      'Public digital certificate verification system',
    ],
    imageUrl: '/brand/screenshot-desktop.png',
    imageAlt: 'MSK Institute Learning Platform desktop interface',
    liveDemoUrl: 'https://www.mskinstitute.in/',
  },
  {
    id: 'e-kharidari',
    name: 'E-Kharidari',
    category: 'E-Commerce',
    filterTags: ['React', 'Django'],
    shortDescription:
      'Full-stack e-commerce web application built with React, Django REST Framework, and PostgreSQL for online product browsing and order management.',
    problemSolved:
      'Provided a unified digital storefront with secure user authentication, real-time cart state, and centralized inventory & order administration.',
    role: 'Full-Stack Developer (Freelance)',
    techStack: ['React', 'Django REST Framework', 'PostgreSQL', 'JWT'],
    keyFeatures: [
      'JWT-based user authentication and role-based access',
      'Dynamic shopping cart and streamlined checkout flow',
      'Admin dashboard for catalog, orders, and analytics',
    ],
  },
  {
    id: 'easywayearn',
    name: 'EasyWayEarn',
    category: 'FinTech',
    filterTags: ['Django'],
    shortDescription:
      'Multi-level referral and utility platform integrating mobile recharge APIs, Paytm payment gateway, and automated commission tracking.',
    problemSolved:
      'Automated multi-tier commission calculations and integrated third-party recharge and payment workflows in one reliable backend.',
    role: 'Full-Stack Developer (Freelance)',
    techStack: ['Django', 'M-Robotics API', 'Paytm Gateway', 'PostgreSQL'],
    keyFeatures: [
      'Mobile recharge integration via M-Robotics API',
      'Paytm payment gateway for secure wallet transactions',
      'Multi-level referral tree and commission ledger',
    ],
  },
  {
    id: 'hospital-management-system',
    name: 'Hospital Management System',
    category: 'Healthcare',
    filterTags: ['Django'],
    shortDescription:
      'Healthcare operations platform managing patient records, appointment scheduling, billing, and pharmacy workflows.',
    problemSolved:
      'Replaced manual paper registers with structured digital patient histories, doctor schedules, and integrated billing.',
    role: 'Lead Backend & Full-Stack Developer',
    techStack: ['Python', 'Django', 'PostgreSQL', 'Bootstrap'],
    keyFeatures: [
      'Digital patient registration and medical visit records',
      'Doctor appointment scheduling and OPD queue tracking',
      'Integrated patient billing and pharmacy inventory module',
    ],
  },
  {
    id: 'inventory-management-system',
    name: 'Inventory Management System',
    category: 'Enterprise',
    filterTags: ['Flask'],
    shortDescription:
      'Operations tool for small and medium businesses featuring stock tracking, automated billing, supplier records, and reporting.',
    problemSolved:
      'Eliminated manual stock mismatches and billing delays for retail and wholesale operations.',
    role: 'Full-Stack Developer',
    techStack: ['Python', 'Flask', 'SQLAlchemy', 'JavaScript', 'SQLite'],
    keyFeatures: [
      'Real-time stock level tracking and low-inventory alerts',
      'Automated invoice generation and supplier management',
      'Structured sales and stock movement reports',
    ],
  },
  {
    id: 'restaurant-pos-system',
    name: 'Restaurant POS System',
    category: 'Hospitality',
    filterTags: ['Flask'],
    shortDescription:
      'Point-of-sale web application handling table orders, kitchen operations, billing, and ingredient inventory deduction.',
    problemSolved:
      'Connected front-of-house table billing with kitchen order preparation to reduce order errors and speed up service.',
    role: 'Full-Stack Developer',
    techStack: ['Python', 'Flask', 'SQLite', 'JavaScript'],
    keyFeatures: [
      'Table management and quick order billing interface',
      'Real-time kitchen order display workflow',
      'Automatic inventory deduction on completed orders',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ms-career-essentials',
    title: 'Career Essentials in Software Development',
    issuer: 'Microsoft & LinkedIn',
    category: 'Software Engineering',
  },
  {
    id: 'anaconda-ml',
    title: 'Machine Learning with Python',
    issuer: 'Anaconda',
    category: 'Python & Data',
  },
  {
    id: 'docker-foundations',
    title: 'Docker Foundations Professional Certificate',
    issuer: 'Docker',
    category: 'DevOps & Containers',
  },
  {
    id: 'ubuntu-linux',
    title: 'Ubuntu Linux Professional Certificate',
    issuer: 'Canonical',
    category: 'Systems & Linux',
  },
  {
    id: 'ms-excel',
    title: 'Excel Essential Training',
    issuer: 'Microsoft',
    category: 'Productivity & Data',
  },
];

export const TEACHING_PILLARS = [
  {
    title: '100% Practical-First Learning',
    description:
      'Students learn by writing and debugging real code from day one rather than memorizing textbook definitions.',
  },
  {
    title: 'Learn by Building Real Projects',
    description:
      'Every track emphasizes building working web apps, databases, and automation scripts that solve real problems.',
  },
  {
    title: 'Direct Personal Mentorship',
    description:
      'Focused batch sizes allow Er. Sumit Kumar to review code, clear doubts individually, and guide career choices.',
  },
  {
    title: 'Hindi & English Support',
    description:
      'Concepts are explained clearly in simple Hindi and English so learners from any background build strong fundamentals.',
  },
  {
    title: 'Live Coding & Debugging',
    description:
      'Classroom sessions walk through real error messages, architecture decisions, and step-by-step problem solving.',
  },
  {
    title: 'Career Guidance & Digital Resources',
    description:
      'Structured study material, online coding tools, and verifiable digital certificates support long-term career growth.',
  },
] as const;

export const CAMPUS_FACILITIES = [
  {
    title: 'Dedicated Computer Workstations',
    description:
      'Individual desktop systems configured for Python, VS Code, web development, SQL databases, and office applications.',
  },
  {
    title: 'Internet Connectivity',
    description:
      'Reliable broadband access for GitHub workflows, package management, cloud deployments, and online documentation.',
  },
  {
    title: 'Projector & Demonstration Facilities',
    description:
      'Large-screen live code demonstrations so students can follow architecture and debugging step by step.',
  },
  {
    title: 'Study Material & Practical Lab Environment',
    description:
      'Structured notes, reference guides, and a focused offline lab environment in Adarsh Nagar, Shikohabad.',
  },
] as const;
