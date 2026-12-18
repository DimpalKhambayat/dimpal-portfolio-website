export interface SkillItem {
  id: string;
  title: string;
  levelLabel: string;
  description: string;
  accentGradient: string;
  category: 'Creative' | 'Technical' | 'Digital';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  focusAreas: string[];
  accentGradient: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  recipient: string;
  issuer: string;
  date: string;
  certificateNo: string;
  verifyDomain: string;
  image: string;
  imageAlt: string;
}

const BASE_URL = import.meta.env.BASE_URL;

export const STUDENT_PROFILE = {
  name: 'Dimpal Khambayat',
  fullName: 'Dimpal Vinod Khambayat',
  roleLine: 'Computer Engineering Student | Creative Learner | Aspiring Developer.',
  degree: 'First Year B.Tech Computer Engineering',
  college: 'Dr. D. Y. Patil College of Engineering and Innovation, Varale, Talegaon, Pune.',
  email: 'khambayatdimpal@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/dimpal-khambayat-590531432',
  instagramHandle: '@dimpal_creative_verse',
  instagramUrl: 'https://www.instagram.com/dimpal_creative_verse?gwpx=MzNneHFyZ2hlMW14',
  githubHandle: 'DimpalKhambayat',
  githubUrl: 'https://github.com/DimpalKhambayat',
  photoUrl: `${BASE_URL}assets/aistudio/file_00000000d3a081fabe39873ad8f033b1_5199e408.png`,
  heroBgUrl: `${BASE_URL}src/assets/images/hero_ce_tech_bg_1797606365363.jpg`,
};

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    levelLabel: 'Certified · Creative Craft',
    description:
      'Designing clean social visuals, posters, typography layouts, and mobile-first graphics with color balance and clarity.',
    accentGradient: 'from-purple-600 via-pink-500 to-orange-400',
    category: 'Creative',
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    levelLabel: 'Certified · Visual Storytelling',
    description:
      'Cutting, pacing, and assembling engaging short-form and YouTube-ready video stories with smooth transitions and sound.',
    accentGradient: 'from-pink-600 via-rose-500 to-amber-500',
    category: 'Creative',
  },
  {
    id: 'ai-tools',
    title: 'AI Tools',
    levelLabel: 'Certified · Productivity & Prompts',
    description:
      'Using modern AI & ChatGPT workflows responsibly to research concepts, organize ideas, and accelerate creative learning.',
    accentGradient: 'from-blue-600 via-indigo-500 to-purple-600',
    category: 'Digital',
  },
  {
    id: 'social-media',
    title: 'Social Media Content Creation',
    levelLabel: 'Certified · YouTube & Instagram',
    description:
      'Planning and crafting audience-friendly reels, thumbnails, captions, and consistent visual themes for digital platforms.',
    accentGradient: 'from-orange-500 via-pink-500 to-purple-600',
    category: 'Digital',
  },
  {
    id: 'c-programming',
    title: 'C Programming (Beginner)',
    levelLabel: 'Core CS · Building Logic',
    description:
      'Practicing structured programming fundamentals in C—variables, loops, functions, arrays, and problem-solving logic.',
    accentGradient: 'from-blue-600 via-cyan-500 to-indigo-600',
    category: 'Technical',
  },
  {
    id: 'web-development',
    title: 'Web Development (Learning)',
    levelLabel: 'Active Focus · HTML, CSS & JS',
    description:
      'Learning how modern websites are built from scratch using semantic HTML, responsive CSS layouts, and interactive JavaScript.',
    accentGradient: 'from-indigo-600 via-purple-600 to-pink-500',
    category: 'Technical',
  },
];

export const CURRENTLY_LEARNING = [
  {
    name: 'HTML',
    stage: 'Semantic Structure & Accessibility',
    detail: 'Building clean, well-structured web pages with semantic landmarks and readable layouts.',
  },
  {
    name: 'CSS',
    stage: 'Responsive Layouts & Styling',
    detail: 'Practicing Flexbox, Grid, gradients, and mobile-first styling across screen sizes.',
  },
  {
    name: 'JavaScript',
    stage: 'Interactive DOM Logic',
    detail: 'Learning core syntax, events, modals, and interactive behaviors for the web.',
  },
  {
    name: 'C Programming',
    stage: 'First-Year Engineering Foundation',
    detail: 'Strengthening algorithmic thinking, control flow, and foundational computer science concepts.',
  },
];

export const LEARNING_COURSES = [
  'Graphic Design',
  'Video Editing',
  'AI & ChatGPT',
  'YouTube Content Creation',
  'Instagram & Social Media',
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'herguard',
    title: 'HERGUARD – Women Safety App Concept',
    subtitle: 'Mobile Safety Concept · Emergency Alerts & Location Sharing',
    category: 'Safety & UI Concept',
    image: `${BASE_URL}src/assets/images/project_herguard_concept_1797606367231.jpg`,
    imageAlt: 'HERGUARD women safety mobile app concept showing SOS alert and live location interface',
    summary:
      'A human-centered safety app concept focused on rapid emergency alerts, real-time location sharing with trusted contacts, and clear high-contrast SOS actions during urgent situations.',
    highlights: [
      'One-tap emergency SOS trigger designed for fast access under stress',
      'Live location sharing workflow tailored for trusted family and friends',
      'Clean, accessible interface prioritizing clarity and high-contrast visual cues',
    ],
    focusAreas: ['UI/UX Concept', 'Personal Safety Workflow', 'Mobile-First Thinking'],
    accentGradient: 'from-pink-600 via-purple-600 to-blue-600',
  },
  {
    id: 'gui-application',
    title: 'GUI Application',
    subtitle: 'Desktop Interface · Menus, Dialogs & Widgets Combined',
    category: 'Software Interface Project',
    image: `${BASE_URL}src/assets/images/project_gui_application_1797606365451.jpg`,
    imageAlt: 'Desktop GUI application workspace illustrating structured menus, dialog boxes, and interactive widgets',
    summary:
      'An integrated graphical user interface project combining structured menu bars, interactive dialog panels, and input widgets into a single cohesive desktop application experience.',
    highlights: [
      'Unified top menu navigation paired with contextual action dialogs',
      'Modular input widgets including toggles, sliders, and structured property controls',
      'Consistent layout organization designed for intuitive user navigation',
    ],
    focusAreas: ['Menus & Dialogs', 'Widget Architecture', 'Interactive Layout'],
    accentGradient: 'from-blue-600 via-purple-600 to-orange-500',
  },
  {
    id: 'scratch-game',
    title: 'Scratch Game',
    subtitle: 'Space-Themed Interactive Game · Event & Motion Logic',
    category: 'Game Logic Project',
    image: `${BASE_URL}src/assets/images/project_scratch_space_game_1797606366974.jpg`,
    imageAlt: 'Space-themed 2D Scratch arcade game illustration with a starship, asteroids, and cosmic stars',
    summary:
      'A small space-themed game project built in Scratch to explore visual programming, sprite movement, collision detection, scoring loops, and playful cosmic visual design.',
    highlights: [
      'Player-controlled spacecraft navigating moving cosmic obstacles',
      'Event-driven game loops for scoring, lives, and collision feedback',
      'Vibrant space theme introducing core programming logic visually',
    ],
    focusAreas: ['Scratch Logic', 'Game Loop & Collisions', 'Creative Storytelling'],
    accentGradient: 'from-purple-600 via-pink-500 to-amber-500',
  },
];

export const CERTIFICATES_LIST: CertificateItem[] = [
  {
    id: 'cert-graphic-design',
    title: 'Mobile Graphic Designing',
    recipient: 'Dimpal Vinod Khambayat',
    issuer: 'Physics Wallah × N.S.D.C (Earne₹s)',
    date: '01 Oct 2026',
    certificateNo: '000602',
    verifyDomain: 'https://www.pw.live/earners',
    image: `${BASE_URL}assets/aistudio/SAVE_20261218_200746_1ced4fa4.jpg`,
    imageAlt: 'Certificate for Mobile Graphic Designing awarded to Dimpal Vinod Khambayat by Physics Wallah and NSDC',
  },
  {
    id: 'cert-ai-chatgpt',
    title: 'AI & ChatGPT',
    recipient: 'Dimpal Vinod Khambayat',
    issuer: 'Physics Wallah × N.S.D.C (Earne₹s)',
    date: '01 Oct 2026',
    certificateNo: '000603',
    verifyDomain: 'https://www.pw.live/earners',
    image: `${BASE_URL}assets/aistudio/SAVE_20261218_200758_6effb26a.jpg`,
    imageAlt: 'Certificate for AI & ChatGPT awarded to Dimpal Vinod Khambayat by Physics Wallah and NSDC',
  },
  {
    id: 'cert-video-editing',
    title: 'Mobile Video Editing',
    recipient: 'Dimpal Vinod Khambayat',
    issuer: 'Physics Wallah × N.S.D.C (Earne₹s)',
    date: '01 Oct 2026',
    certificateNo: '000604',
    verifyDomain: 'https://www.pw.live/earners',
    image: `${BASE_URL}assets/aistudio/SAVE_20261218_200804_2f63abca.jpg`,
    imageAlt: 'Certificate for Mobile Video Editing awarded to Dimpal Vinod Khambayat by Physics Wallah and NSDC',
  },
  {
    id: 'cert-youtube-creation',
    title: 'YouTube Content Creation',
    recipient: 'Dimpal Vinod Khambayat',
    issuer: 'Physics Wallah × N.S.D.C (Earne₹s)',
    date: '01 Oct 2026',
    certificateNo: '000605',
    verifyDomain: 'https://www.pw.live/earners',
    image: `${BASE_URL}assets/aistudio/SAVE_20261218_200752_3e1a04da.jpg`,
    imageAlt: 'Certificate for YouTube Content Creation awarded to Dimpal Vinod Khambayat by Physics Wallah and NSDC',
  },
  {
    id: 'cert-instagram-social',
    title: 'Instagram & Social Media',
    recipient: 'Dimpal Vinod Khambayat',
    issuer: 'Physics Wallah × N.S.D.C (Earne₹s)',
    date: '01 Oct 2026',
    certificateNo: '002B62',
    verifyDomain: 'https://www.pw.live/earners',
    image: `${BASE_URL}assets/aistudio/file_0000000008288211b6b4a99fb527a6cb_01cea0a0.png`,
    imageAlt: 'Certificate for Instagram & Social Media awarded to Dimpal Vinod Khambayat by Physics Wallah and NSDC',
  },
];

export const EDUCATION_TIMELINE = [
  {
    period: '2026 – Present',
    title: 'First Year B.Tech in Computer Engineering',
    institution: 'Dr. D. Y. Patil College of Engineering and Innovation, Varale, Talegaon, Pune',
    detail:
      'Building a strong foundation in computer engineering principles, C programming, problem-solving, and modern web technologies while balancing creative digital media skills.',
    isCurrent: true,
  },
  {
    period: 'Oct 2026',
    title: 'Creative & Digital Skill Certifications',
    institution: 'Physics Wallah × N.S.D.C (Earne₹s)',
    detail:
      'Completed five skill-oriented certifications in Mobile Graphic Designing, AI & ChatGPT, Mobile Video Editing, YouTube Content Creation, and Instagram & Social Media.',
    isCurrent: false,
  },
  {
    period: 'Prior Academic Foundation',
    title: 'Higher Secondary & School Education',
    institution: 'Pre-Engineering Academic Track',
    detail:
      'Developed curiosity in mathematics, logical reasoning, and visual creativity that inspired pursuing Computer Engineering.',
    isCurrent: false,
  },
];
