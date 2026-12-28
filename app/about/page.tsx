import type { Metadata } from 'next';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { PERSONAL_INFO, SITE_CONFIG } from '@/data/personal';
import styles from './AboutPage.module.scss';

export const metadata: Metadata = {
  title: 'About Me',
  description:
    'Learn about Jahid Musalman—a BCSIT student at Medhavi College, Nepal pursuing full-stack software development, UI/UX product design, and creative media production.',
  keywords: [
    'About Jahid Musalman',
    'BCSIT Student Nepal',
    'Medhavi College',
    'Full-Stack Developer',
    'UI/UX Designer',
    'Software Development Journey',
  ],
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    type: 'profile',
    url: `${SITE_CONFIG.siteUrl}/about`,
    title: `About Me | ${PERSONAL_INFO.name}`,
    description:
      'Background, learning philosophy, technical interests, and career goals of Jahid Musalman.',
    images: [
      {
        url: PERSONAL_INFO.aboutPagePortrait.src,
        width: PERSONAL_INFO.aboutPagePortrait.width,
        height: PERSONAL_INFO.aboutPagePortrait.height,
        alt: PERSONAL_INFO.aboutPagePortrait.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `About Me | ${PERSONAL_INFO.name}`,
    description:
      'Background, learning philosophy, and technical interests of Jahid Musalman.',
    images: [PERSONAL_INFO.aboutPagePortrait.src],
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero / Personal Introduction */}
      <section className={styles.heroSection}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <span className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              {PERSONAL_INFO.aboutPage.badge}
            </span>
            <h1 className={styles.title}>
              {PERSONAL_INFO.aboutPage.headingLine1}{' '}
              <span className={styles.accent}>
                {PERSONAL_INFO.aboutPage.headingHighlight}
              </span>{' '}
              {PERSONAL_INFO.aboutPage.headingLine2}
            </h1>
            <p className={styles.lead}>
              {PERSONAL_INFO.aboutPage.introParagraph}
            </p>
            <p className={styles.bodyCopy}>
              {PERSONAL_INFO.aboutPage.secondaryParagraph}
            </p>

            <div className={styles.ctaRow}>
              <Button href="/projects" variant="primary" rightIcon="chevron_right">
                View My Projects
              </Button>
              <Button href="/contact" variant="secondary">
                Get in Touch
              </Button>
            </div>
          </div>

          <div className={styles.portraitCol}>
            <div className={styles.portraitCardWrap}>
              <div className={styles.portraitFrame}>
                <Image
                  src={PERSONAL_INFO.aboutPagePortrait.src}
                  alt={PERSONAL_INFO.aboutPagePortrait.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 384px"
                  className={styles.portraitImg}
                />
              </div>
              <div className={styles.metaCard}>
                <div>
                  <span className={styles.metaLabel}>Location</span>
                  <p className={styles.metaValue}>
                    {PERSONAL_INFO.locationShort}
                  </p>
                </div>
                <div>
                  <span className={styles.metaLabel}>College</span>
                  <p className={styles.metaValue}>{PERSONAL_INFO.college}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Background & Education Journey */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Background &amp; Journey</span>
            <h2 className={styles.sectionTitle}>
              Education &amp;{' '}
              <span className={styles.accent}>Learning Path</span>
            </h2>
          </div>

          <div className={styles.twoColGrid}>
            {PERSONAL_INFO.journeyMilestones.map((milestone) => (
              <article key={milestone.tag} className={styles.milestoneCard}>
                <div className={styles.milestoneTop}>
                  <span className={styles.tag}>{milestone.tag}</span>
                  <span className={styles.timeframePill}>
                    {milestone.timeframe}
                  </span>
                </div>
                <h3 className={styles.cardTitle}>
                  {milestone.title === 'BCSIT'
                    ? 'BCSIT — Medhavi College, Nepal'
                    : milestone.title}
                </h3>
                <p className={styles.cardDesc}>{milestone.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Approach, Technical Interests & Goals */}
      <section className={styles.section}>
        <div className={styles.threeColGrid}>
          {PERSONAL_INFO.aboutPage.pillars.map((pillar) => (
            <article key={pillar.title} className={styles.pillarCard}>
              <span className={styles.iconBox}>
                <Icon name={pillar.icon} size={20} />
              </span>
              <h2 className={styles.cardTitle}>{pillar.title}</h2>
              <p className={styles.cardDesc}>{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <div className={styles.ctaBanner}>
            <div className={styles.ctaCopy}>
              <span className={styles.ctaEyebrow}>Open to Opportunities</span>
              <h2 className={styles.ctaHeading}>
                Want to collaborate or discuss an internship?
              </h2>
              <p className={styles.cardDesc}>
                Available for full-stack web projects, UI/UX design
                collaborations, and creative media work.
              </p>
            </div>
            <Button
              href="/contact"
              variant="primary"
              rightIcon="chevron_right"
              fullWidthMobile
            >
              Contact Me
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
