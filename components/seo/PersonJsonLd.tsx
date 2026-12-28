import { PERSONAL_INFO, SITE_CONFIG } from '@/data/personal';

export function PersonJsonLd() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PERSONAL_INFO.name,
    url: SITE_CONFIG.siteUrl,
    image: `${SITE_CONFIG.siteUrl}${PERSONAL_INFO.heroPortrait.src}`,
    jobTitle: 'Full-Stack Web Developer, UI/UX Designer & Creative Media Producer',
    description: PERSONAL_INFO.heroSummary,
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: PERSONAL_INFO.college,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Kathmandu',
        addressCountry: 'NP',
      },
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kathmandu',
      addressCountry: 'NP',
    },
    knowsAbout: [
      'Full-Stack Web Development',
      'Frontend Development',
      'Backend Development',
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'UI/UX Design',
      'Product Design',
      'Figma',
      'Creative Media Production',
      'Video Editing',
    ],
    sameAs: PERSONAL_INFO.socialProfiles
      .filter((profile) => !profile.isPlaceholder)
      .map((profile) => profile.href),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
    />
  );
}
