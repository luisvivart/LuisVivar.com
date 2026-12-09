import { Github, Linkedin } from 'lucide-react';

import {
  ExperienceDetails,
  FeaturedProject,
  Principle,
  ProjectDetails,
  SkillGroup,
} from '@/lib/types';

export const RESUME_URL = '/files/Luis Vivar - Resume.pdf';
export const EMAIL = 'info@luisvivar.com';

export const EXTERNAL_LINKS = {
  LINKEDIN: 'https://linkedin.com/in/luisvivart',
  GITHUB: 'https://github.com/luisvivart',
};

export const NAV_LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Approach', href: '/#approach' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
];

export const SOCIAL_LINKS = [
  { icon: Linkedin, label: 'LinkedIn', url: EXTERNAL_LINKS.LINKEDIN },
  { icon: Github, label: 'GitHub', url: EXTERNAL_LINKS.GITHUB },
];

export const FEATURED_PROJECT: FeaturedProject = {
  name: 'Duel Tavern',
  tagline: 'Play card games over webcam, with your real cards recognized by camera and by voice.',
  description:
    'A live product I designed, built and run alone. Players sit at a virtual table, their cameras show their real boards, and the app identifies cards from the video feed and from what players say, then keeps a shared game log and board state for everyone at the table. I built it by directing AI coding agents within an architecture and rules I set.',
  stats: [
    { value: 'Solo', label: 'Product, design, engineering and operations' },
    { value: '150', label: 'Commits in the first five weeks' },
    { value: '5', label: 'Languages, for the UI and voice recognition' },
    { value: '2–4', label: 'Players per table, plus spectators' },
  ],
  technologies: [
    'React',
    'Node.js',
    'Socket.IO',
    'WebRTC',
    'Python',
    'FastAPI',
    'YOLO',
    'Hugging Face',
    'Cloudflare',
    'Claude Code',
  ],
  liveUrl: 'https://dueltavern.com',
  codeUrl: 'https://github.com/dueltavern/card-recognition',
  codeLabel: 'Card recognition code',
  caseStudyUrl: '/work/duel-tavern',
  video: {
    src: '/projects/duel-tavern/card-scan.mp4',
    poster: '/projects/duel-tavern/card-scan-poster.webp',
  },
};

export const PROJECTS: ProjectDetails[] = [
  {
    name: 'SpaceX launch outcome prediction',
    description:
      'IBM data science capstone: collected and scraped SpaceX launch data, explored it with SQL and maps, trained models to predict landing success, and built an interactive dashboard of launch sites and payloads.',
    technologies: ['Python', 'scikit-learn', 'pandas', 'SQL', 'Folium', 'Dash'],
    url: 'https://github.com/luisvivart/SpaceX-Mission-Success-Analysis',
    year: '2024',
  },
];

export const PRINCIPLES: Principle[] = [
  {
    title: 'Invariants before features',
    description:
      'On Duel Tavern, one rule outranks everything: players stay connected. Every change, mine or an agent’s, is checked against whether it could drop someone from a table.',
  },
  {
    title: 'Agents get a brief, not a wish',
    description:
      'I write rules for every project, at work and on Duel Tavern. On Duel Tavern they give coding agents a role for each task (UX designer, QA, refactorer), the product’s voice and the code style, so what they produce fits the product.',
  },
  {
    title: 'I own the architecture',
    description:
      'I set the system’s boundaries: peer-to-peer video, a Node server for shared state, a separate Python service for vision. Agents work inside those boundaries, and I review what they ship.',
  },
  {
    title: 'Staging before users',
    description:
      'Changes run on a staging environment before they reach players, and notable ones are recorded in a changelog. Moving fast with AI only works if production stays boring.',
  },
];

export const EXPERIENCES: ExperienceDetails[] = [
  {
    company: 'Juvare',
    position: 'Technical Implementation Analyst',
    startDate: new Date(2022, 7),
    currentlyWorkHere: true,
    summary: [
      'Cut ticket turnaround from 3 days to half a day with Claude Code and Juvare’s proprietary AI agent skills: it scaffolds each interface from the platform’s architecture and past builds, and I review its output and fix the data bindings and API connectors it gets wrong.',
      'Built the WebEOC board U.S. Capitol Police command staff and field officers used live at the 2025 presidential inauguration to report and track each stage of the motorcade in real time.',
      'Build front-end interfaces and REST integrations that give federal agencies self-service access to their databases, including ArcGIS integrations that sync data to maps in real time.',
      'Meet with agency clients weekly to scope changes and new requirements, and support their teams in person during activations and trainings.',
    ],
  },
  {
    company: 'The 3rd Eye',
    position: 'Front End Developer (Contract)',
    startDate: new Date(2021, 9),
    endDate: new Date(2022, 11),
    summary: [
      'Set up analytics, conversion tracking and form-to-CRM integrations for healthcare clients’ campaigns, working with the marketing and engineering teams on how each fit the client’s stack.',
      'Built HTML5 display ads with custom code in Google Web Designer, and managed clients’ CMS websites.',
    ],
  },
  {
    company: 'Dan Marino Foundation',
    position: 'Software Developer',
    startDate: new Date(2020, 7),
    endDate: new Date(2021, 8),
    summary: [
      'Built the foundation’s WordPress donations portal with a payment gateway and client- and server-side validation, bringing in $20,000 in donations.',
      'Automated campaign reporting from Google Analytics data, cleaned with SQL, into reports for upper management that contributed to a 20% increase in lead generation.',
    ],
  },
  {
    company: 'Grant Cardone Enterprises',
    position: 'Junior Developer',
    startDate: new Date(2018, 7),
    endDate: new Date(2020, 7),
    summary: [
      'Built KPI dashboards on Salesforce CRM data that 30+ sales reps used to track their cold-calling results.',
      'Extended them into client-facing dashboards for a white-labeled sales course, letting client managers track student completion.',
    ],
  },
];

export const EDUCATION = ['M.S. Data Science', 'B.A. Data Visualization'];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'AI & ML',
    skills: [
      'LLM Integration',
      'LangChain & LangGraph',
      'Computer Vision (YOLO, OpenCV)',
      'Hugging Face Transformers',
      'PyTorch',
      'Speech Interfaces',
      'Local Models (Ollama, LM Studio, ComfyUI)',
      'scikit-learn',
    ],
  },
  {
    label: 'Engineering',
    skills: [
      'TypeScript',
      'React & Next.js',
      'Node.js',
      'Python & FastAPI',
      'WebRTC & Socket.IO',
      'REST APIs',
      'SQL & XSL',
      'ArcGIS Integrations',
    ],
  },
  {
    label: 'Workflow',
    skills: [
      'Claude Code: Agent Skills & Project Rules',
      'AI Coding Agents',
      'Cloudflare',
      'Git',
      'Staging & Release',
      'R & Data Visualization',
    ],
  },
];
