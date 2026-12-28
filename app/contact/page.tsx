import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { SocialBrandIcon } from '@/components/ui/BrandIcons';
import { Icon } from '@/components/ui/Icon';
import { PERSONAL_INFO, SITE_CONFIG } from '@/data/personal';
import styles from './ContactPage.module.scss';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Jahid Musalman for software development internships, full-stack web projects, UI/UX design collaborations, or creative video production.',
  keywords: [
    'Contact Jahid Musalman',
    'Hire Full-Stack Developer Nepal',
    'UI/UX Internship Nepal',
    'Software Development Collaboration',
  ],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/contact`,
    title: `Contact | ${PERSONAL_INFO.name}`,
    description:
      'Send a direct message to Jahid Musalman regarding internships, entry-level roles, or project collaborations.',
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
    title: `Contact | ${PERSONAL_INFO.name}`,
    description:
      'Reach out to Jahid Musalman for software engineering, UI/UX design, or creative media collaborations.',
    images: [PERSONAL_INFO.heroPortrait.src],
  },
};

export default function ContactPage() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.leftCol}>
          <div className={styles.headerBlock}>
            <span className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              {PERSONAL_INFO.contact.eyebrow}
            </span>
            <h1 className={styles.title}>
              {PERSONAL_INFO.contact.pageHeadingPrefix}{' '}
              <span className={styles.accent}>
                {PERSONAL_INFO.contact.pageHeadingHighlight}
              </span>
            </h1>
            <p className={styles.lead}>{PERSONAL_INFO.contact.description}</p>
          </div>

          <div className={styles.infoCard}>
            <h2 className={styles.infoHeading}>Contact Information</h2>
            <div className={styles.infoList}>
              <div className={styles.infoRow}>
                <Icon
                  name="location_on"
                  size={18}
                  className={styles.accentIcon}
                />
                <span className={styles.infoText}>
                  {PERSONAL_INFO.collegeLocation}
                </span>
              </div>

              <a
                href={PERSONAL_INFO.contact.emailHref}
                className={styles.infoLink}
              >
                <Icon name="mail" size={18} className={styles.accentIcon} />
                <span className={styles.infoText}>
                  {PERSONAL_INFO.contact.emailDisplay}
                </span>
              </a>

              <a
                href={PERSONAL_INFO.contact.phoneHref}
                className={styles.infoLink}
              >
                <Icon name="call" size={18} className={styles.accentIcon} />
                <span className={styles.infoText}>
                  {PERSONAL_INFO.contact.phoneDisplay}
                </span>
              </a>
            </div>
          </div>

          <div className={styles.socialGroup}>
            <span className={styles.socialLabel}>Social Profiles</span>
            <div className={styles.socialList}>
              {PERSONAL_INFO.socialProfiles.map((profile) => (
                <a
                  key={profile.id}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.socialPill} ${
                    profile.id === 'linkedin' ? styles.socialPrimary : ''
                  }`}
                >
                  <SocialBrandIcon id={profile.id} />
                  <span>
                    {profile.label}
                    {profile.isPlaceholder ? ' [Placeholder]' : ''}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.formCol}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
