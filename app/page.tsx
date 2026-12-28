import type { Metadata } from 'next';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { Hero } from '@/components/sections/Hero';
import { JourneySection } from '@/components/sections/JourneySection';
import { ServicesOverview } from '@/components/sections/ServicesOverview';
import { Skills } from '@/components/sections/Skills';
import { VisionSection } from '@/components/sections/VisionSection';
import { PERSONAL_INFO, SITE_CONFIG } from '@/data/personal';

export const metadata: Metadata = {
  title: `${PERSONAL_INFO.name} — Full-Stack Web Developer, UI/UX Designer & Builder`,
  description:
    'Explore the personal portfolio of Jahid Musalman—BCSIT student at Medhavi College, Nepal specializing in full-stack MERN web development, UI/UX design, and creative media production.',
  keywords: [
    'Jahid Musalman',
    'Personal Portfolio',
    'Full-Stack Web Developer',
    'Software Developer',
    'UI/UX Design',
    'Web Development Nepal',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/`,
    title: `${PERSONAL_INFO.name} — Full-Stack Web Developer & UI/UX Designer`,
    description:
      'Practical web applications, clean UI/UX design systems, and creative video storytelling by Jahid Musalman.',
    images: [
      {
        url: PERSONAL_INFO.heroPortrait.src,
        width: PERSONAL_INFO.heroPortrait.width,
        height: PERSONAL_INFO.heroPortrait.height,
        alt: PERSONAL_INFO.heroPortrait.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PERSONAL_INFO.name} — Full-Stack Web Developer & UI/UX Designer`,
    description:
      'Practical web applications, clean UI/UX design systems, and creative video storytelling.',
    images: [PERSONAL_INFO.heroPortrait.src],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <JourneySection />
      <ServicesOverview />
      <Skills />
      <FeaturedProjects />
      <VisionSection />
      <ContactCTA />
    </>
  );
}
