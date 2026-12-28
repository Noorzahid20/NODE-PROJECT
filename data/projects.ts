export type ProjectCategory = 'fullstack' | 'uiux' | 'video';

export interface FeaturedShowcaseItem {
  id: string;
  category: ProjectCategory;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  ctaLabel: string;
  reverseLayout?: boolean;
}

export interface PortfolioProject {
  id: string;
  category: ProjectCategory;
  categoryLabel: string;
  overlayTag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  // Editable placeholders — replace with real repository, Figma, or demo URLs when published
  repoUrl?: string;
  repoPlaceholder: string;
  liveUrl?: string;
  livePlaceholder: string;
  actionLabel: string;
  modalType: 'architecture' | 'design' | 'reel';
  modalMetadata: {
    subtitle: string;
    highlightBar: string;
    notes: string;
    duration?: string;
  };
}

export const FEATURED_SHOWCASE: FeaturedShowcaseItem[] = [
  {
    id: 'showcase-fullstack',
    category: 'fullstack',
    eyebrow: 'Full-Stack Engineering · MERN Stack',
    title: 'Web Application & REST API Architecture',
    description:
      'Building practical full-stack web applications with MongoDB, Express.js, React, and Node.js—connecting responsive interfaces to structured databases and clean RESTful APIs.',
    image: '/images/portfolio-web-development-project.webp',
    imageAlt: 'Full-stack MERN web application mockup on laptop and mobile',
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST APIs'],
    ctaLabel: 'Inquire About Full-Stack',
  },
  {
    id: 'showcase-uiux',
    category: 'uiux',
    eyebrow: 'UI/UX & Visual Design',
    title: 'Interactive Prototypes & Design Systems',
    description:
      'Designing intuitive digital product experiences in Figma and polished visual assets in Canva—with intentional typography, modular components, and consistent hierarchy across mobile and desktop.',
    image: '/images/ui-ux-design-project.webp',
    imageAlt: 'Minimalist mobile and tablet UI/UX design showcase',
    tags: ['Figma', 'Canva', 'Prototyping', 'Design Systems'],
    ctaLabel: 'Inquire About UI/UX',
    reverseLayout: true,
  },
  {
    id: 'showcase-video',
    category: 'video',
    eyebrow: 'Creative Media & Motion',
    title: 'Video Editing & After Effects VFX',
    description:
      'Combining narrative pacing in Adobe Premiere Pro with kinetic typography and motion graphics in After Effects to produce engaging product demos and visual stories.',
    image: '/images/creative-video-editing-project.webp',
    imageAlt: 'Creative video editing workstation and timeline',
    tags: ['Premiere Pro', 'After Effects', 'Color Grading', 'Motion VFX'],
    ctaLabel: 'Inquire About Video & VFX',
  },
];

/**
 * Centralized portfolio projects data.
 * Note: Replace placeholder URLs and descriptions with verified public repositories,
 * Figma case studies, and published demo reels when ready.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'taskflow-workspace',
    category: 'fullstack',
    categoryLabel: 'Full-Stack Web App',
    overlayTag: 'MERN · JWT Auth',
    title: 'TaskFlow — Collaborative Workspace',
    description:
      'Full-stack MERN project board concept featuring REST API endpoints, JWT authentication, and structured MongoDB task schemas.',
    image: '/images/fullstack-taskflow-workspace.webp',
    imageAlt: 'TaskFlow MERN productivity workspace dashboard thumbnail',
    technologies: ['React', 'Express.js', 'MongoDB'],
    repoPlaceholder: '[GitHub Repo Placeholder]',
    livePlaceholder: '[Live Demo Placeholder]',
    actionLabel: 'Architecture',
    modalType: 'architecture',
    modalMetadata: {
      subtitle: 'MongoDB · Express.js · React · Node.js',
      highlightBar:
        'POST /api/auth/login · GET /api/boards · PATCH /api/tasks/:id',
      notes:
        'Concept architecture featuring role-based JWT authentication, optimistic React board state updates, Mongoose task schemas, and Express validation middleware.',
    },
  },
  {
    id: 'mern-storefront',
    category: 'fullstack',
    categoryLabel: 'Full-Stack · E-Commerce',
    overlayTag: 'Storefront · API',
    title: 'MERN Storefront & Order Engine',
    description:
      'Responsive product catalog, persistent cart state, and Express.js order lifecycle endpoints backed by MongoDB.',
    image: '/images/fullstack-commerce-storefront.webp',
    imageAlt: 'Modern MERN e-commerce storefront and cart architecture thumbnail',
    technologies: ['Node.js', 'MongoDB', 'REST APIs'],
    repoPlaceholder: '[GitHub Repo Placeholder]',
    livePlaceholder: '[Live Demo Placeholder]',
    actionLabel: 'Architecture',
    modalType: 'architecture',
    modalMetadata: {
      subtitle: 'React · Node.js · Express.js · MongoDB',
      highlightBar: 'GET /api/products · POST /api/cart · POST /api/orders',
      notes:
        'Catalog filtering blueprint with MongoDB aggregation pipelines, persistent cart state, and structured order lifecycle tracking endpoints.',
    },
  },
  {
    id: 'modular-rest-gateway',
    category: 'fullstack',
    categoryLabel: 'Backend & APIs',
    overlayTag: 'REST · Express',
    title: 'Modular REST API & Auth Gateway',
    description:
      'Structured Express.js backend blueprint with request validation, centralized error handling, and clean JSON contracts.',
    image: '/images/fullstack-rest-api-gateway.webp',
    imageAlt: 'Modular REST API gateway and developer hub thumbnail',
    technologies: ['Express.js', 'Node.js', 'JWT'],
    repoPlaceholder: '[GitHub Repo Placeholder]',
    livePlaceholder: '[Live Demo Placeholder]',
    actionLabel: 'Architecture',
    modalType: 'architecture',
    modalMetadata: {
      subtitle: 'Node.js · Express.js · MongoDB · Validation',
      highlightBar:
        'GET /api/v1/health · POST /api/v1/tokens · GET /api/v1/metrics',
      notes:
        'Clean controller/service layering, centralized error handling, request rate limiting, and structured JSON response contracts.',
    },
  },
  {
    id: 'modular-ui-system',
    category: 'uiux',
    categoryLabel: 'UI/UX · Design System',
    overlayTag: 'Figma · Tokens',
    title: 'Modular UI Component System',
    description:
      'Token-driven Figma library with dark-mode surface stepping, accessible contrast pairs, and responsive Auto Layout frames.',
    image: '/images/ui-ux-design-project.webp',
    imageAlt: 'Modular UI/UX component system in Figma thumbnail',
    technologies: ['Figma', 'Design Tokens', 'Auto Layout'],
    repoPlaceholder: '[Figma Link Placeholder]',
    livePlaceholder: '[Prototype Placeholder]',
    actionLabel: 'Case Study',
    modalType: 'design',
    modalMetadata: {
      subtitle: 'Figma · Auto Layout · Design Tokens',
      highlightBar:
        'Typography Scale · Semantic Color Tokens · 24+ Component Variants',
      notes:
        'Built with responsive Auto Layout frames, accessible contrast pairs, and reusable button, card, and form input variants.',
    },
  },
  {
    id: 'responsive-dashboard-flow',
    category: 'uiux',
    categoryLabel: 'Product Interface',
    overlayTag: 'Web + Mobile',
    title: 'Responsive Product Dashboard Flow',
    description:
      'End-to-end interactive Figma prototype connecting desktop analytics views with companion mobile workflows.',
    image: '/images/portfolio-web-development-project.webp',
    imageAlt: 'Responsive web and mobile application UI prototype thumbnail',
    technologies: ['Prototyping', 'Responsive', 'UX Flows'],
    repoPlaceholder: '[Figma Link Placeholder]',
    livePlaceholder: '[Prototype Placeholder]',
    actionLabel: 'Case Study',
    modalType: 'design',
    modalMetadata: {
      subtitle: 'Figma · Interactive Prototyping · User Flows',
      highlightBar:
        'Wireframes · Clickable Prototype · Desktop & Mobile Views',
      notes:
        'Streamlined onboarding and analytics hierarchy designed to reduce visual clutter across desktop and mobile viewports.',
    },
  },
  {
    id: 'visual-brand-kit',
    category: 'uiux',
    categoryLabel: 'Visual Design',
    overlayTag: 'Canva · Brand',
    title: 'Visual Brand & Presentation Kit',
    description:
      'Polished Canva brand kits, social launch graphics, and pitch deck layouts aligned with digital product UI.',
    image: '/images/ui-product-walkthrough-demo-reel.webp',
    imageAlt: 'Visual brand presentation and UI showcase graphics thumbnail',
    technologies: ['Canva', 'Visual Brand', 'Layouts'],
    repoPlaceholder: '[Canva Link Placeholder]',
    livePlaceholder: '[Brand Deck Placeholder]',
    actionLabel: 'Case Study',
    modalType: 'design',
    modalMetadata: {
      subtitle: 'Canva · Figma · Social & Pitch Templates',
      highlightBar: 'Pitch Deck Layouts · Feature Cards · Launch Graphics',
      notes:
        'Cohesive brand templates built in Canva and Figma so product teams can ship launch visuals consistently.',
    },
  },
  {
    id: 'kinetic-typography-reel',
    category: 'video',
    categoryLabel: 'Motion Graphics · VFX',
    overlayTag: '00:45 · 60fps',
    title: 'Kinetic Typography & VFX Reel',
    description:
      'Masked line-rise titles, speed-ramped transitions, and beat-synced motion graphics built in After Effects and Premiere Pro.',
    image: '/images/motion-vfx-kinetic-typography-reel.webp',
    imageAlt: 'Kinetic typography and After Effects VFX reel thumbnail',
    technologies: ['After Effects', 'Premiere Pro', 'Sound Design'],
    repoPlaceholder: '[Reel URL Placeholder]',
    livePlaceholder: '[Video Link Placeholder]',
    actionLabel: 'Watch Reel',
    modalType: 'reel',
    modalMetadata: {
      subtitle: 'After Effects · Premiere Pro',
      highlightBar: '00:45 · 60fps Motion Graphics Preview',
      duration: '00:45',
      notes:
        'Masked line-rise typography, speed-ramped transitions, optical glow accents, and sound-synced keyframes.',
    },
  },
  {
    id: 'ui-walkthrough-demo',
    category: 'video',
    categoryLabel: 'Product Showcase',
    overlayTag: '01:12 · 4K',
    title: 'UI & Product Walkthrough Edit',
    description:
      'Software launch trailer combining Figma screen captures, smooth UI camera pans, and feature callout graphics.',
    image: '/images/ui-product-walkthrough-demo-reel.webp',
    imageAlt: 'UI and product walkthrough demo video edit thumbnail',
    technologies: ['Premiere Pro', 'UI Callouts', 'Pacing'],
    repoPlaceholder: '[Reel URL Placeholder]',
    livePlaceholder: '[Video Link Placeholder]',
    actionLabel: 'Watch Reel',
    modalType: 'reel',
    modalMetadata: {
      subtitle: 'Premiere Pro · After Effects · Figma',
      highlightBar: '01:12 · 4K Product Launch Walkthrough',
      duration: '01:12',
      notes:
        '3D UI screen pans, cursor callouts, smooth zoom-ins on key features, and clean lower-third feature badges.',
    },
  },
  {
    id: 'tech-story-color-grade',
    category: 'video',
    categoryLabel: 'Narrative & Color',
    overlayTag: '01:35 · 24fps',
    title: 'Tech Story & Color Grade Edit',
    description:
      'Story-driven developer spotlight balancing clean dialogue pacing, B-roll rhythm, and moody cinematic color grading.',
    image: '/images/tech-story-color-grade-reel.webp',
    imageAlt: 'Tech documentary and narrative video edit thumbnail',
    technologies: ['Premiere Pro', 'Color Grading', 'Story Cut'],
    repoPlaceholder: '[Reel URL Placeholder]',
    livePlaceholder: '[Video Link Placeholder]',
    actionLabel: 'Watch Reel',
    modalType: 'reel',
    modalMetadata: {
      subtitle: 'Premiere Pro · Lumetri Color',
      highlightBar: '01:35 · 24fps Narrative Story Cut',
      duration: '01:35',
      notes:
        'A-roll / B-roll narrative cut, dialogue cleanup, filmic Lumetri color grade, and subtle ambient underscore.',
    },
  },
];

export const PROJECT_CATEGORIES: {
  id: 'all' | ProjectCategory;
  label: string;
}[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'uiux', label: 'UI/UX Design' },
  { id: 'video', label: 'Video & Motion' },
];
