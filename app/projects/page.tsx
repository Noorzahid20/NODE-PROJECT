import type { Metadata } from 'next';
import { ProjectsGalleryClient } from '@/components/sections/ProjectsGalleryClient';
import { PERSONAL_INFO, SITE_CONFIG } from '@/data/personal';

export const metadata: Metadata = {
  title: 'Projects & Portfolio',
  description:
    'Browse full-stack MERN concepts, UI/UX Figma design systems, and creative video editing & motion reels by Jahid Musalman.',
  keywords: [
    'Jahid Musalman Projects',
    'Full-Stack MERN Portfolio',
    'UI/UX Case Studies',
    'Video Editing Demo Reels',
    'Web Development Projects',
  ],
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/projects`,
    title: `Projects & Portfolio | ${PERSONAL_INFO.name}`,
    description:
      'Filterable project gallery spanning full-stack web builds, UI/UX design systems, and creative media reels.',
    images: [
      {
        url: '/images/fullstack-taskflow-workspace.webp',
        width: 1200,
        height: 896,
        alt: 'Full-stack web development and UI/UX portfolio projects by Jahid Musalman',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Projects & Portfolio | ${PERSONAL_INFO.name}`,
    description:
      'Filterable project gallery spanning full-stack web builds, UI/UX design systems, and creative media reels.',
    images: ['/images/fullstack-taskflow-workspace.webp'],
  },
};

export default function ProjectsPage() {
  return <ProjectsGalleryClient />;
}
