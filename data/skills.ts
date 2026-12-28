export interface FocusArea {
  number: string;
  title: string;
  description: string;
  href: string;
}

export interface ServiceDiscipline {
  title: string;
  description: string;
  icon:
    | 'web'
    | 'dns'
    | 'stacks'
    | 'design_services'
    | 'devices'
    | 'movie_edit';
}

export interface SkillTile {
  id: 'mongodb' | 'expressjs' | 'react' | 'nodejs' | 'figma' | 'canva' | 'premiere' | 'aftereffects';
  name: string;
  badge: string;
  category: 'coding' | 'design' | 'video';
}

export interface SkillCategoryItem {
  name: string;
  subtitle: string;
  tier: string;
  highlightTier?: boolean;
}

export interface SkillCategoryGroup {
  eyebrow: string;
  icon: 'code' | 'palette' | 'terminal';
  items: SkillCategoryItem[];
}

export const FOCUS_AREAS: FocusArea[] = [
  {
    number: '01.',
    title: 'MERN Stack Development',
    description:
      'Building full-stack web apps with React frontends, Express.js, and Node.js.',
    href: '/projects',
  },
  {
    number: '02.',
    title: 'MongoDB & REST APIs',
    description:
      'Structuring MongoDB databases, backend routes, and reliable API integrations.',
    href: '/services',
  },
  {
    number: '03.',
    title: 'UI/UX Prototyping in Figma',
    description:
      'Designing clean interfaces, interactive user flows, and cohesive design systems.',
    href: '/projects',
  },
  {
    number: '04.',
    title: 'Visual Design in Canva',
    description:
      'Creating polished brand graphics, layouts, and presentation visuals in Canva.',
    href: '/services',
  },
  {
    number: '05.',
    title: 'Video Editing in Premiere Pro',
    description:
      'Crafting narrative cuts, beat-synced reels, and color-graded edits in Premiere Pro.',
    href: '/projects',
  },
  {
    number: '06.',
    title: 'Motion & VFX in After Effects',
    description:
      'Producing kinetic typography, smooth transitions, and motion graphics in After Effects.',
    href: '/services',
  },
];

export const CORE_DISCIPLINES: ServiceDiscipline[] = [
  {
    title: 'Frontend Development',
    description:
      'Building responsive, accessible interfaces with React, Next.js, TypeScript, and modular CSS/SCSS—focused on clean component architecture.',
    icon: 'web',
  },
  {
    title: 'Backend Development',
    description:
      'Structuring Node.js and Express.js server routes, RESTful APIs, validation logic, and MongoDB database schemas.',
    icon: 'dns',
  },
  {
    title: 'Full-Stack Web Development',
    description:
      'Connecting frontend user experiences with backend APIs and databases end to end using the MERN stack.',
    icon: 'stacks',
  },
  {
    title: 'UI/UX & Product Design',
    description:
      'Wireframing, interactive prototyping, and building cohesive design systems in Figma and Canva for web and mobile products.',
    icon: 'design_services',
  },
  {
    title: 'Responsive Web Design',
    description:
      'Ensuring layouts, typography, and interactive controls adapt cleanly across mobile phones, tablets, laptops, and desktops.',
    icon: 'devices',
  },
  {
    title: 'Creative Media Production',
    description:
      'Video editing, product walkthroughs, and motion graphics crafted in Adobe Premiere Pro and After Effects.',
    icon: 'movie_edit',
  },
];

export const HOME_SKILL_TILES: SkillTile[] = [
  { id: 'mongodb', name: 'MongoDB', badge: 'Database', category: 'coding' },
  { id: 'expressjs', name: 'Express.js', badge: 'Backend', category: 'coding' },
  { id: 'react', name: 'React', badge: 'Frontend', category: 'coding' },
  { id: 'nodejs', name: 'Node.js', badge: 'Runtime', category: 'coding' },
  { id: 'figma', name: 'Figma', badge: 'UI / Prototypes', category: 'design' },
  { id: 'canva', name: 'Canva', badge: 'Visual Design', category: 'design' },
  { id: 'premiere', name: 'Premiere Pro', badge: 'Video Editing', category: 'video' },
  { id: 'aftereffects', name: 'After Effects', badge: 'Motion VFX', category: 'video' },
];

export const SERVICE_SKILL_GROUPS: SkillCategoryGroup[] = [
  {
    eyebrow: '01 · Web & Full-Stack',
    icon: 'code',
    items: [
      {
        name: 'React & Next.js',
        subtitle: 'Component UI & App Router',
        tier: 'Frontend',
        highlightTier: true,
      },
      {
        name: 'Node.js & Express.js',
        subtitle: 'REST APIs & server routing',
        tier: 'Backend',
        highlightTier: true,
      },
      {
        name: 'MongoDB',
        subtitle: 'Document schemas & queries',
        tier: 'Database',
        highlightTier: true,
      },
    ],
  },
  {
    eyebrow: '02 · Design & Media',
    icon: 'palette',
    items: [
      {
        name: 'Figma & Canva',
        subtitle: 'UI/UX prototypes & brand systems',
        tier: 'Design',
        highlightTier: true,
      },
      {
        name: 'Adobe Premiere Pro',
        subtitle: 'Narrative cuts & color grading',
        tier: 'Video',
        highlightTier: true,
      },
      {
        name: 'Adobe After Effects',
        subtitle: 'Motion graphics & kinetic type',
        tier: 'Motion',
        highlightTier: true,
      },
    ],
  },
  {
    eyebrow: '03 · Systems & Exploring',
    icon: 'terminal',
    items: [
      {
        name: 'Linux / Ubuntu',
        subtitle: 'CLI & dev environment setup',
        tier: 'Systems',
        highlightTier: false,
      },
      {
        name: 'Python & JavaScript',
        subtitle: 'Core programming & scripting',
        tier: 'Languages',
        highlightTier: false,
      },
      {
        name: 'AI & Automation',
        subtitle: 'Exploring intelligent workflows',
        tier: 'Exploring',
        highlightTier: false,
      },
    ],
  },
];
