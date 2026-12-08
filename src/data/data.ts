export type ProjectCategory = 'All' | 'AI' | 'Full-Stack' | 'IoT';

export interface SkillGroup {
  id: string;
  category: string;
  subtitle: string;
  iconName:
    | 'Code2'
    | 'Globe'
    | 'Smartphone'
    | 'Sparkles'
    | 'BrainCircuit'
    | 'Database'
    | 'Wrench';
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  mode?: string;
  period: string;
  current?: boolean;
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  scope: 'Personal Project' | 'Quantex Product';
  description: string;
  tech: string[];
  previewImage: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  kind: 'Certification' | 'Achievement';
  detail: string;
}

export const CONTACT_CONFIG = {
  recipientEmail: 'majeti.srujana99@gmail.com',
  // FormSubmit AJAX endpoint delivers form submissions directly to recipientEmail.
  // On the very first submission, FormSubmit sends a one-time activation email to recipientEmail.
  formEndpoint: 'https://formsubmit.co/ajax/majeti.srujana99@gmail.com',
  inquiryTopics: [
    'Full-Stack Role',
    'Generative AI Project',
    'Collaboration',
    'General Inquiry',
  ],
};

export const PROFILE = {
  name: 'Majeti Lakshmi Srujana',
  shortName: 'Srujana Majeti',
  roleTitle: 'Software Developer (Full-Stack + Generative AI)',
  rotatingRoles: [
    'Software Developer',
    'Full-Stack Engineer',
    'Generative AI Builder',
  ],
  oneLinePitch:
    'Building scalable full-stack platforms and grounded Generative AI systems end to end.',
  location: 'Rajamahendravaram, India',
  email: 'majeti.srujana99@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lakshmi-srujana-majeti-479627288/',
  github: 'https://github.com/LakshmisrujanaMajeti',
  resumePlaceholderNote:
    'Place your PDF resume at public/resume.pdf to enable direct download.',
  summary:
    'Software engineer with hands-on experience in full-stack development using Python (FastAPI), React.js and Node.js, plus Generative AI experience with LangChain and RAG. Delivers enterprise applications end to end and builds reliable, scalable solutions to real-world problems.',
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2022–2026',
    institution:
      'International School of Technology and Sciences for Women, Rajanagaram',
    cgpa: '8.5',
  },
  stats: [
    { label: 'Client Projects at Quantex', value: '6+' },
    { label: 'Engineering Roles', value: '5' },
    { label: 'B.Tech CGPA', value: '8.5' },
  ],
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Languages',
    subtitle: 'Core programming & backend APIs',
    iconName: 'Code2',
    items: ['Python (FastAPI, Flask)', 'Java', 'JavaScript'],
  },
  {
    id: 'web',
    category: 'Web',
    subtitle: 'Frontend interfaces & server runtimes',
    iconName: 'Globe',
    items: [
      'React.js',
      'Node.js',
      'Express.js',
      'REST APIs',
      'HTML',
      'CSS',
      'Bootstrap',
      'Tailwind CSS',
    ],
  },
  {
    id: 'mobile',
    category: 'Mobile',
    subtitle: 'Cross-platform & Android tooling',
    iconName: 'Smartphone',
    items: ['Flutter', 'Android Studio'],
  },
  {
    id: 'genai',
    category: 'Generative AI',
    subtitle: 'Grounded retrieval & orchestration',
    iconName: 'Sparkles',
    items: ['LangChain', 'RAG', 'LLMs'],
  },
  {
    id: 'ml',
    category: 'ML (Basics)',
    subtitle: 'Classical ML & data manipulation',
    iconName: 'BrainCircuit',
    items: ['Scikit-learn', 'NumPy', 'Pandas'],
  },
  {
    id: 'databases',
    category: 'Databases',
    subtitle: 'Relational & document data stores',
    iconName: 'Database',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Supabase'],
  },
  {
    id: 'tools',
    category: 'Tools',
    subtitle: 'Version control, notebooks & AI IDEs',
    iconName: 'Wrench',
    items: [
      'Git',
      'GitHub',
      'Streamlit',
      'Google Colab',
      'VS Code',
      'Antigravity',
      'Codex',
      'Kiro',
      'Qoder',
    ],
  },
];

export const TECH_MARQUEE_ITEMS = [
  'Python',
  'FastAPI',
  'React.js',
  'Node.js',
  'LangChain',
  'RAG',
  'LLMs',
  'MySQL',
  'PostgreSQL',
  'MongoDB',
  'Supabase',
  'Tailwind CSS',
  'Flutter',
  'Express.js',
  'Scikit-learn',
  'Streamlit',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'quantex',
    role: 'Software Developer',
    company: 'Quantex Intelligence Systems Pvt Ltd',
    period: 'June 2026 – Present',
    current: true,
    summary:
      'Delivering end-to-end enterprise SaaS, command control, IoT companion, media, and civic web platforms across education, civil supplies, IoT, media, and events.',
    bullets: [
      'Smart School Management System: SaaS platform for K-12 to higher education, 17 RBAC roles, smart-wallet campus ID system',
      'Civil Supplies Command Control Center: real-time monitoring and control dashboard (React.js, FastAPI, MySQL)',
      'Smart Zoop Band: wearable companion platform with IoT/Bluetooth (React.js, Node.js, MongoDB)',
      'NEXUS Play: TV news and media app (React.js, Node.js, MongoDB)',
      'Event Management Application: end-to-end event planning (React.js, FastAPI, MySQL)',
      'Digital Wallet: student ID transactions and payments',
      'Online Attendance Management System (React.js, FastAPI, MySQL)',
      'Recruitment Examination Portal (React.js, FastAPI, MySQL)',
      'OPD Hospital Management System: Outpatient clinical platform with patient registration, visit queue & triage, prescriptions, lab/pharmacy orders, billing, PDF booklet generation, and patient portal (FastAPI, PostgreSQL, Supabase)',
    ],
    stack: ['React.js', 'FastAPI', 'Node.js', 'MySQL', 'PostgreSQL', 'MongoDB', 'Supabase'],
  },
  {
    id: 'infosys',
    role: 'Machine Learning Intern',
    company: 'Infosys Springboard',
    mode: 'Remote',
    period: 'Feb 2026 – Mar 2026',
    summary:
      'Built and deployed a multimodal deep learning emotion classification system.',
    bullets: [
      'Cat Emotion Recognition System using a multimodal CNN + LSTM architecture',
      'Achieved ~85% accuracy across emotion classification benchmarks',
      'Deployed interactive inference interface with Streamlit',
    ],
    stack: ['Python', 'CNN + LSTM', 'Streamlit'],
  },
  {
    id: 'sug',
    role: 'Generative AI Developer Intern',
    company: 'SUG Creative',
    mode: 'Hybrid',
    period: 'Aug 2025 – May 2026',
    summary:
      'Engineered Retrieval-Augmented Generation and LLM workflows for production creative and analytical tasks.',
    bullets: [
      'Designed LangChain, RAG, and LLM pipelines for automated content generation',
      'Built document analysis workflows and domain-grounded conversational chatbots',
    ],
    stack: ['Python', 'LangChain', 'RAG', 'LLMs'],
  },
  {
    id: 'anedium',
    role: 'Full Stack Developer Intern',
    company: 'Anedium Pvt Ltd',
    mode: 'Remote',
    period: 'Sep 2024 – Dec 2024',
    summary:
      'Contributed modular frontend architecture and API integrations on a MERN web application.',
    bullets: [
      'Engineered reusable React components for consistent UI delivery',
      'Integrated REST APIs across client views and backend services in a MERN stack',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'amaravathi',
    role: 'Full Stack Developer Intern',
    company: 'Amaravathi Software Innovations Pvt Ltd',
    mode: 'Remote',
    period: 'May 2024 – Aug 2024',
    summary:
      'Developed automated identity verification and real-time lab allocation tooling.',
    bullets: [
      'Built student verification combining QR codes and facial recognition',
      'Created a real-time face-recognition admin dashboard for campus lab allocation',
    ],
    stack: ['React.js', 'Python', 'Facial Recognition', 'QR'],
  },
];

export const PROJECT_FILTERS: ProjectCategory[] = [
  'All',
  'AI',
  'Full-Stack',
  'IoT',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'docassist',
    title: 'DocAssist',
    category: 'AI',
    scope: 'Personal Project',
    description:
      'AI Document Q&A system built to ground answers strictly in source documents, significantly reducing hallucination during knowledge retrieval.',
    tech: ['Python', 'SQL', 'LangChain', 'RAG'],
    previewImage: '/previews/docassist.svg',
    githubUrl: 'https://github.com/LakshmisrujanaMajeti/DocAssist',
  },
  {
    id: 'intervai',
    title: 'IntervAI',
    category: 'AI',
    scope: 'Personal Project',
    description:
      'Voice Interview Evaluation platform that analyzes spoken responses and scores clarity, grammar, and confidence with visual feedback dashboards.',
    tech: ['Python', 'NLP', 'ML'],
    previewImage: '/previews/intervai.svg',
    githubUrl: 'https://github.com/LakshmisrujanaMajeti/InterviewML',
  },
  {
    id: 'github-zen',
    title: 'GitHub Zen',
    category: 'Full-Stack',
    scope: 'Personal Project',
    description:
      'Repository Management Platform featuring GitHub OAuth sign-in, fast repository listing, pull request inspection, and inline commenting.',
    tech: ['React.js', 'FastAPI', 'GitHub OAuth', 'TanStack Query'],
    previewImage: '/previews/github-zen.svg',
    githubUrl: 'https://github.com/LakshmisrujanaMajeti/github-zen',
  },
  {
    id: 'smart-school',
    title: 'Smart School Management',
    category: 'Full-Stack',
    scope: 'Quantex Product',
    description:
      'Multi-tenant SaaS platform spanning K-12 to higher education with 17 granular RBAC roles and an integrated smart-wallet campus ID system.',
    tech: ['React.js', 'FastAPI', 'MySQL', 'RBAC', 'Digital Wallet'],
    previewImage: '/previews/smart-school.svg',
    githubUrl:
      'https://github.com/LakshmisrujanaMajeti/Smart-school-management-system',
    liveUrl: 'https://smartsch.netlify.app/',
  },
  {
    id: 'civil-supplies',
    title: 'Civil Supplies Command Center',
    category: 'Full-Stack',
    scope: 'Quantex Product',
    description:
      'Real-time monitoring and operational control dashboard engineered for tracking civil supplies workflows and live status telemetry.',
    tech: ['React.js', 'FastAPI', 'MySQL'],
    previewImage: '/previews/civil-supplies.svg',
  },
  {
    id: 'zoop-band',
    title: 'Smart Zoop Band',
    category: 'IoT',
    scope: 'Quantex Product',
    description:
      'Wearable companion web platform integrating IoT and Bluetooth device connectivity for synced telemetry and user management.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'IoT / Bluetooth'],
    previewImage: '/previews/zoop-band.svg',
  },
  {
    id: 'nexus-play',
    title: 'NEXUS Play',
    category: 'Full-Stack',
    scope: 'Quantex Product',
    description:
      'TV news and media streaming web application backed by structured content pipelines and responsive playback views.',
    tech: ['React.js', 'Node.js', 'MongoDB'],
    previewImage: '/previews/nexus-play.svg',
    githubUrl: 'https://github.com/LakshmisrujanaMajeti/Nexus',
  },
  {
    id: 'event-mgmt',
    title: 'Event Management',
    category: 'Full-Stack',
    scope: 'Quantex Product',
    description:
      'End-to-end event planning and coordination application handling scheduling, registrations, and operational workflows.',
    tech: ['React.js', 'FastAPI', 'MySQL'],
    previewImage: '/previews/event-mgmt.svg',
  },
  {
    id: 'online-attendance',
    title: 'Online Attendance',
    category: 'Full-Stack',
    scope: 'Quantex Product',
    description:
      'Web-based attendance management system built for structured tracking, reporting, and administrative oversight.',
    tech: ['React.js', 'FastAPI', 'MySQL'],
    previewImage: '/previews/attendance.svg',
  },
  {
    id: 'recruitment-exam',
    title: 'Recruitment Exam Portal',
    category: 'Full-Stack',
    scope: 'Quantex Product',
    description:
      'Online assessment and recruitment examination portal supporting candidate registration, timed exams, automatic evaluation, and result management.',
    tech: ['React.js', 'FastAPI', 'MySQL'],
    previewImage: '/previews/recruitment-exam.svg',
    liveUrl: 'https://contest.quantexintelsystems.com/',
  },
  {
    id: 'opd-hospital',
    title: 'OPD Hospital Management System',
    category: 'Full-Stack',
    scope: 'Quantex Product',
    description:
      'Outpatient hospital management platform covering patient registration, visit queue & triage, clinical records, prescriptions, lab & pharmacy orders, billing, PDF booklet generation, and patient portal.',
    tech: ['FastAPI', 'PostgreSQL', 'Supabase', 'Mobile & Web'],
    previewImage: '/previews/opd-hospital.svg',
    githubUrl: 'https://github.com/LakshmisrujanaMajeti/doctor',
  },
];

export const CERTIFICATIONS_AND_HIGHLIGHTS: CertificationItem[] = [
  {
    id: 'quantex-delivery',
    title: '6+ Client Projects Delivered at Quantex',
    issuer: 'Quantex Intelligence Systems Pvt Ltd',
    kind: 'Achievement',
    detail:
      'Shipped production systems across education, civil supplies, IoT wearables, media, and event operations.',
  },
  {
    id: 'tech-fest-lead',
    title: 'Technical Support Lead',
    issuer: 'College Tech Fest',
    kind: 'Achievement',
    detail:
      'Led technical support operations and troubleshooting for campus-wide technology events.',
  },
  {
    id: 'hackerrank',
    title: 'Python and SQL',
    issuer: 'HackerRank',
    kind: 'Certification',
    detail:
      'Verified proficiency in Python programming fundamentals and relational SQL querying.',
  },
  {
    id: 'gfg-ai',
    title: 'Mastering AI and ChatGPT',
    issuer: 'GeeksforGeeks',
    kind: 'Certification',
    detail:
      'Completed practical training on modern AI workflows, prompt engineering, and LLM applications.',
  },
  {
    id: 'python-hackathon',
    title: 'Python Hackathon Participation',
    issuer: 'Hackathon Credential',
    kind: 'Certification',
    detail:
      'Collaborated under timed constraints to design and prototype Python-based software solutions.',
  },
  {
    id: 'aicte',
    title: 'AICTE Approved Certifications',
    issuer: 'AICTE',
    kind: 'Certification',
    detail:
      'Completed nationally recognized technical certifications approved by AICTE.',
  },
];
