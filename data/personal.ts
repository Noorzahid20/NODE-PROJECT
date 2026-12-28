export interface SocialProfile {
  id: 'linkedin' | 'github' | 'discord';
  label: string;
  href: string;
  isPlaceholder: boolean;
  note?: string;
}

export interface JourneyMilestone {
  step: string;
  tag: string;
  timeframe: string;
  title: string;
  description: string;
  icon: 'school' | 'code' | 'layers' | 'movie_edit';
}

export interface VisionItem {
  title: string;
  description: string;
  icon: 'rocket_launch' | 'handshake' | 'hub';
}

export interface AboutPillar {
  title: string;
  description: string;
  icon: 'psychology' | 'terminal' | 'rocket_launch';
}

export const SITE_CONFIG = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  siteName: 'Jahid Musalman — Personal Portfolio',
  shortTitle: 'Jahid Musalman',
  titleTemplate: '%s | Jahid Musalman',
} as const;

export const PERSONAL_INFO = {
  name: 'Jahid Musalman',
  firstName: 'Jahid',
  lastName: 'Musalman',
  initials: 'JM',
  availabilityBadge: 'OPEN TO WORK',
  availabilityLabel: 'Open to Work',
  availabilityDetail: 'Open to Internships & Roles',
  eyebrow: "Hello, I'm",
  rotatingRoles: [
    'Full-Stack Dev',
    'MERN Builder',
    'UI/UX Designer',
    'Video Editor',
    'BCSIT Student',
  ],
  heroSummary:
    'BCSIT student at Medhavi College, Nepal. I build practical web applications, design intuitive digital interfaces, and tell clear stories through video editing.',
  roleShort: 'BCSIT Student • Medhavi College, Nepal',
  degree: 'Bachelor of Computer System and Information Technology (BCSIT)',
  college: 'Medhavi College',
  collegeLocation: 'Medhavi College, Kathmandu, Nepal',
  locationShort: 'Kathmandu, Nepal',
  basedIn: 'Nepal (Medhavi College)',
  studyTimelinePlaceholder: '[Start Year – Expected Graduation]',
  heroPortrait: {
    src: '/images/jahid-musalman-profile.webp',
    alt: 'Portrait of Jahid Musalman, BCSIT student and aspiring full-stack developer',
    width: 900,
    height: 1198,
  },
  aboutPreviewPortrait: {
    src: '/images/jahid-musalman-studio-portrait.webp',
    alt: 'Jahid Musalman outdoor mountain portrait in Nepal',
    width: 900,
    height: 1125,
  },
  aboutPagePortrait: {
    src: '/images/jahid-musalman-about-portrait.webp',
    alt: 'Jahid Musalman — BCSIT student and aspiring full-stack developer portrait',
    width: 896,
    height: 1200,
  },
  aboutPreview: {
    eyebrow: 'About Me',
    headingPrefix: 'Practical',
    headingHighlight: 'Problem Solutions',
    headingSuffix: 'Across Code & Design',
    description:
      "I'm Jahid Musalman, a BCSIT student at Medhavi College, Nepal. I bridge full-stack engineering with thoughtful UI/UX design and creative video storytelling—building MERN web applications, designing interfaces in Figma and Canva, and crafting motion stories in Premiere Pro and After Effects.",
    highlights: [
      'MERN Full-Stack Development',
      'UI/UX Design (Figma & Canva)',
      'Video & VFX (Premiere & AE)',
      'AI & Linux Environments',
    ],
  },
  aboutPage: {
    badge: 'About Me · BCSIT Student & Builder',
    headingLine1: 'Bridging Code,',
    headingHighlight: 'UI/UX Design',
    headingLine2: '& Visual Storytelling',
    introParagraph:
      "I'm Jahid Musalman, a Bachelor of Computer System and Information Technology (BCSIT) student at Medhavi College, Nepal. My curiosity sits at the intersection of full-stack web development, human-centered product design, and creative video production.",
    secondaryParagraph:
      'Rather than treating engineering, design, and media as separate silos, I approach them as connected parts of building useful digital experiences—from how interfaces feel to how backend APIs and databases organize information.',
    pillars: [
      {
        title: 'Approach to Learning',
        description:
          'Curiosity-driven and practical. I learn best by breaking down how applications work end to end, experimenting in Linux environments, and turning concepts into working interfaces.',
        icon: 'psychology',
      },
      {
        title: 'Technical Interests',
        description:
          'Full-stack JavaScript & TypeScript, REST APIs, database modeling, responsive UI systems, Linux/Ubuntu workflows, and practical AI & automation applications.',
        icon: 'terminal',
      },
      {
        title: 'Goals & Aspirations',
        description:
          'Seeking internships, entry-level roles, and mentorship where I can contribute to real codebases, collaborate with experienced engineers, and grow into a versatile product builder.',
        icon: 'rocket_launch',
      },
    ] satisfies AboutPillar[],
  },
  journeySummary:
    'Combining formal BCSIT studies with hands-on experimentation across MERN web development, Figma systems, and Premiere Pro / After Effects storytelling.',
  journeyMilestones: [
    {
      step: '01 · Currently Pursuing',
      tag: 'Academic Foundation',
      timeframe: '[Start Year – Expected Graduation]',
      title: 'BCSIT',
      description:
        'Bachelor of Computer System and Information Technology • Medhavi College, Nepal',
      icon: 'school',
    },
    {
      step: '02 · Core Track',
      tag: 'Engineering Track',
      timeframe: 'Ongoing',
      title: 'MERN Stack Development',
      description:
        'MongoDB, Express.js, React, Node.js & REST APIs with clean frontend-to-backend data flow.',
      icon: 'code',
    },
    {
      step: '03 · Design Practice',
      tag: 'Design Practice',
      timeframe: 'Ongoing',
      title: 'UI/UX & Visual Design',
      description:
        'Figma Prototyping, modular design systems, responsive layouts & Canva visual assets.',
      icon: 'layers',
    },
    {
      step: '04 · Creative Media',
      tag: 'Creative Media',
      timeframe: 'Ongoing',
      title: 'Video Editing & Motion',
      description:
        'Premiere Pro narrative storytelling, pacing, color grading & After Effects VFX.',
      icon: 'movie_edit',
    },
  ] satisfies JourneyMilestone[],
  visionItems: [
    {
      title: 'Short-Term Goal',
      description:
        'Secure an internship or entry-level position where I can apply my BCSIT foundation, contribute to real codebases, and learn from experienced engineers.',
      icon: 'rocket_launch',
    },
    {
      title: 'What I Bring',
      description:
        'A bridge between engineering, UI/UX design, and creative media—paired with adaptability, curiosity, and a habit of hands-on experimentation.',
      icon: 'handshake',
    },
    {
      title: 'Long-Term Vision',
      description:
        'Grow into a versatile technology professional building scalable full-stack software, intelligent AI-powered systems, and thoughtful digital products.',
      icon: 'hub',
    },
  ] satisfies VisionItem[],
  contact: {
    eyebrow: 'Get in Touch',
    headingPrefix: "Let's Talk About",
    headingHighlight: 'Opportunities',
    headingSuffix: '& Projects',
    pageHeadingPrefix: "Let's Work",
    pageHeadingHighlight: 'Together',
    description:
      'Open to internships, entry-level full-stack or UI/UX roles, mentorship, and technical or creative collaborations.',
    audiences: [
      'Recruiters & Technology Companies',
      'Developers & UI/UX Designers',
      'Mentors & Industry Professionals',
      'Creative & Product Collaborators',
    ],
    // Editable placeholders — update in data/personal.ts with your verified contact channels
    emailDisplay: 'hello@jahidmusalman.dev [Placeholder]',
    emailHref: 'mailto:hello@jahidmusalman.dev',
    phoneDisplay: '+977 980-000-0000 [Placeholder]',
    phoneHref: 'tel:+9779800000000',
  },
  socialProfiles: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/jahid-musalman-341465406/',
      isPlaceholder: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/',
      isPlaceholder: true,
      note: '[Update GitHub URL]',
    },
    {
      id: 'discord',
      label: 'Discord',
      href: 'https://discord.com/',
      isPlaceholder: true,
      note: '[Update Discord Invite]',
    },
  ] satisfies SocialProfile[],
  resumeHighlights: {
    headline: 'BCSIT Student & Full-Stack Builder · Medhavi College, Nepal',
    educationSummary:
      'Focused on full-stack web engineering, database systems, interface design, and visual storytelling.',
    focusBullets: [
      {
        label: 'Full-Stack Web:',
        detail: 'MERN apps, MongoDB & REST APIs',
      },
      {
        label: 'UI/UX Design:',
        detail: 'Figma prototyping & Canva visual systems',
      },
      {
        label: 'Video & Motion:',
        detail: 'Premiere Pro editing & After Effects VFX',
      },
    ],
    tools: [
      'MongoDB',
      'Express.js',
      'React',
      'Node.js',
      'Next.js',
      'TypeScript',
      'REST APIs',
      'Figma',
      'Canva',
      'Premiere Pro',
      'After Effects',
      'Linux / Ubuntu',
    ],
  },
} as const;
