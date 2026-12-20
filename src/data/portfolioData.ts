export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface DoorItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  accentColor: string;
  accentGlow: string;
  borderTint: string;
  topics: string[];
  workflowSteps: string[];
  relatedProjectIds: string[];
}

export interface ProjectFeature {
  label: string;
  status: 'implemented' | 'prototype';
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  featureBreakdown?: ProjectFeature[];
  technologies: string[];
  accentTheme: 'blue' | 'violet' | 'emerald';
  architectureSummary: string;
  implementationNote: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  accentHex: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  type: 'Internship' | 'Certification';
  title: string;
  domain: string;
  description: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  period: string;
  detail: string;
  score: string;
}

export const PERSONAL_INFO = {
  name: 'Akash Singh',
  initials: 'AS',
  title: 'AI-Based Web Developer',
  identityLine: 'AI / ML • WEB DEVELOPMENT • COMPUTER VISION',
  identityTags: ['AI/ML Enthusiast', 'Web Developer', 'Problem Solver'],
  location: 'Bhopal, Madhya Pradesh, India',
  email: 'akash243846@gmail.com',
  phone: '+91 8878932351',
  phoneHref: 'tel:+918878932351',
  linkedin: 'https://www.linkedin.com/in/akash-singh-429136330',
  availability: 'Available for Opportunities',
  heroHeading: "Hello, I'm Akash Singh.",
  heroHeadline: 'Building Intelligent Digital Experiences.',
  heroSubtext:
    'AI-Based Web Developer passionate about Artificial Intelligence, Machine Learning, and creating meaningful digital products.',
  personalIntro: [
    "Hi, I'm Akash Singh, an AI/ML enthusiast and AI-based web developer passionate about building intelligent applications, exploring emerging technologies, and transforming innovative ideas into practical digital experiences.",
    'I enjoy working with Python, Machine Learning, Computer Vision, Generative AI, and modern web technologies.',
  ],
  aboutParagraphs: [
    "I'm a B.Tech student specializing in Artificial Intelligence and Machine Learning at Oriental College of Technology, Bhopal.",
    'My interests include Artificial Intelligence, Machine Learning, Computer Vision, Generative AI, and modern web development.',
    'I enjoy experimenting with new technologies, solving programming challenges, and developing practical projects that combine intelligent systems with useful user experiences.',
  ],
  aboutHighlights: [
    'B.Tech AIML Student',
    'Current CGPA: 7.40',
    'Python & C++',
    'Machine Learning',
    'Computer Vision',
    'Web Development',
  ],
  footerTagline: 'Building the Future, One Project at a Time.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'explore', label: 'Expertise', href: '#explore' },
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const INTERACTIVE_DOORS: DoorItem[] = [
  {
    id: 'door-ai',
    number: 'DOOR 01',
    title: 'ARTIFICIAL INTELLIGENCE',
    shortTitle: 'Artificial Intelligence',
    tagline: 'From statistical models to generative intelligence',
    description:
      'Designing practical machine learning pipelines and intelligent application backends that transform structured and unstructured data into clear decisions.',
    accentColor: '#60a5fa',
    accentGlow: 'rgba(59, 130, 246, 0.28)',
    borderTint: 'rgba(96, 165, 250, 0.35)',
    topics: ['Machine Learning', 'Deep Learning', 'Generative AI', 'AI Applications'],
    workflowSteps: [
      'Feature exploration & dataset preparation with Pandas',
      'Model training & evaluation in Scikit-learn',
      'API integration with Python web services',
    ],
    relatedProjectIds: ['placement-prediction'],
  },
  {
    id: 'door-cv',
    number: 'DOOR 02',
    title: 'COMPUTER VISION',
    shortTitle: 'Computer Vision',
    tagline: 'Teaching software to perceive visual environments',
    description:
      'Building real-time visual analysis workflows using OpenCV and YOLO object detection for spatial counting, filtering, and responsive monitoring.',
    accentColor: '#38bdf8',
    accentGlow: 'rgba(56, 189, 248, 0.28)',
    borderTint: 'rgba(56, 189, 248, 0.35)',
    topics: ['OpenCV', 'YOLO', 'Image Processing', 'Object Detection'],
    workflowSteps: [
      'Frame preprocessing, filtering & image enhancement',
      'YOLO-based object detection & lane vehicle counting',
      'Density evaluation feeding real-time dashboards',
    ],
    relatedProjectIds: ['traffic-control'],
  },
  {
    id: 'door-web',
    number: 'DOOR 03',
    title: 'WEB DEVELOPMENT',
    shortTitle: 'Web Development',
    tagline: 'Interfaces that bridge AI models and real users',
    description:
      'Crafting clean frontends and Python-powered FastAPI/Flask APIs that turn complex algorithms into intuitive, responsive digital products.',
    accentColor: '#818cf8',
    accentGlow: 'rgba(129, 140, 248, 0.28)',
    borderTint: 'rgba(129, 140, 248, 0.35)',
    topics: ['React', 'JavaScript', 'HTML', 'CSS', 'FastAPI', 'Flask'],
    workflowSteps: [
      'Semantic responsive UI engineering',
      'FastAPI / Flask REST endpoints for model inference',
      'Interactive analytics & control dashboards',
    ],
    relatedProjectIds: ['traffic-control', 'placement-prediction'],
  },
  {
    id: 'door-genai',
    number: 'DOOR 04',
    title: 'GENERATIVE AI & AUTOMATION',
    shortTitle: 'GenAI & Automation',
    tagline: 'Streamlining workflows with structured prompting and tools',
    description:
      'Combining prompt engineering, modern AI tools, and n8n workflow orchestration to automate repetitive processes and accelerate problem-solving.',
    accentColor: '#a78bfa',
    accentGlow: 'rgba(167, 139, 250, 0.28)',
    borderTint: 'rgba(167, 139, 250, 0.35)',
    topics: ['Prompt Engineering', 'AI Tools', 'Workflow Automation', 'n8n'],
    workflowSteps: [
      'Structured prompt design & context conditioning',
      'Automated multi-step workflow orchestration in n8n',
      'Integrating AI helpers into practical user interfaces',
    ],
    relatedProjectIds: ['placement-prediction'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'traffic-control',
    number: '01',
    title: 'INTELLIGENT TRAFFIC LIGHT CONTROL SYSTEM',
    category: 'AI/ML | Computer Vision | IoT',
    description:
      'An intelligent traffic management system designed to optimize traffic signal timing based on vehicle density and traffic flow analysis.',
    features: [
      'YOLO-based vehicle detection and counting',
      'Traffic density analysis',
      'Dynamic traffic signal timing',
      'Traffic flow prediction',
      'Interactive web dashboard',
      'Traffic monitoring visualization',
    ],
    technologies: [
      'Python',
      'YOLO',
      'Ultralytics',
      'OpenCV',
      'Machine Learning',
      'FastAPI',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    accentTheme: 'blue',
    architectureSummary:
      'Video streams are processed via OpenCV and Ultralytics YOLO to count vehicles per lane, compute lane congestion ratios, dynamically adapt signal phases via FastAPI, and visualize traffic telemetry on an interactive web dashboard.',
    implementationNote:
      'Animated visual concept preview illustrating multi-lane YOLO detection and adaptive signal phasing.',
  },
  {
    id: 'placement-prediction',
    number: '02',
    title: 'PLACEMENT PREDICTION SYSTEM',
    category: 'Machine Learning | Web Development',
    description:
      'A machine learning-based web application designed to predict student placement chances using academic performance and skill-related information.',
    features: [
      'Student information input',
      'CGPA and aptitude analysis',
      'Coding skills and internship data',
      'Random Forest',
      'Logistic Regression',
      'Interactive prediction dashboard',
    ],
    technologies: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'FastAPI',
      'Flask',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    accentTheme: 'violet',
    architectureSummary:
      'Structured student inputs (CGPA, aptitude indicators, coding skills, and internship history) are cleaned with Pandas and evaluated through Scikit-learn classification pipelines (Random Forest & Logistic Regression) served via Python web endpoints.',
    implementationNote:
      'Animated visual preview demonstrating feature pipeline flow across Random Forest and Logistic Regression workflows.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    accentHex: '#60a5fa',
    description: 'Core languages for algorithmic problem solving, ML pipelines, and backend logic.',
    items: ['Python', 'C++'],
  },
  {
    id: 'aiml',
    label: 'AI / ML',
    accentHex: '#38bdf8',
    description: 'Applied machine learning, neural modeling, computer vision, and generative AI systems.',
    items: [
      'Machine Learning',
      'Deep Learning',
      'Generative AI',
      'Computer Vision',
      'OpenCV',
      'YOLO',
    ],
  },
  {
    id: 'web',
    label: 'Web Development',
    accentHex: '#818cf8',
    description: 'Responsive web interfaces paired with high-speed Python backend APIs.',
    items: ['HTML', 'CSS', 'JavaScript', 'FastAPI', 'Flask'],
  },
  {
    id: 'tools',
    label: 'Tools',
    accentHex: '#a78bfa',
    description: 'Data processing, workflow automation, database querying, and engineering environments.',
    items: ['VS Code', 'n8n', 'SQL', 'Scikit-learn', 'Pandas'],
  },
  {
    id: 'additional',
    label: 'Additional',
    accentHex: '#c084fc',
    description: 'Analytical foundations and prompt craftsmanship across technical domains.',
    items: ['Prompt Engineering', 'Data Structures & Algorithms', 'Problem Solving'],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'img-proc-internship',
    type: 'Internship',
    title: 'Image Processing Internship',
    domain: 'Python & OpenCV',
    description:
      'Completed an internship focused on image processing using Python and OpenCV.',
    highlights: [
      'Image enhancement',
      'Image filtering',
      'Object detection',
      'Real-world image processing',
      'Computer vision applications',
    ],
  },
  {
    id: 'tcs-yp',
    type: 'Certification',
    title: 'TCS Young Professional Course',
    domain: 'Professional Readiness & Career Skills',
    description:
      'Completed the TCS Young Professional Course focusing on workplace readiness, communication, and structured problem-solving.',
    highlights: ['Professional Communication', 'Workplace Readiness', 'Analytical Thinking'],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'btech-aiml',
    institution: 'Oriental College of Technology, Bhopal',
    qualification: 'B.Tech — Artificial Intelligence & Machine Learning',
    period: '2024–2028',
    detail: 'Currently in 3rd Year',
    score: 'CGPA: 7.40',
  },
  {
    id: 'class-xii',
    institution: 'MP Board',
    qualification: 'Class XII (Higher Secondary)',
    period: '2023',
    detail: 'Senior Secondary Education',
    score: '91%',
  },
  {
    id: 'class-x',
    institution: 'MP Board',
    qualification: 'Class X (High School)',
    period: '2021',
    detail: 'Secondary Education',
    score: '88%',
  },
];

export const ABILITY_CARD_BACK_SKILLS = [
  'Python',
  'C++',
  'Machine Learning',
  'Computer Vision',
  'Generative AI',
  'Web Development',
];
