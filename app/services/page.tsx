import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { PERSONAL_INFO, SITE_CONFIG } from '@/data/personal';
import { CORE_DISCIPLINES, SERVICE_SKILL_GROUPS } from '@/data/skills';
import styles from './ServicesPage.module.scss';

export const metadata: Metadata = {
  title: 'Services & Technical Skills',
  description:
    'Frontend development, backend development, full-stack MERN architecture, UI/UX product design, responsive web design, and creative media production by Jahid Musalman.',
  keywords: [
    'Frontend Development',
    'Backend Development',
    'Full-Stack Development',
    'UI/UX Design',
    'Responsive Web Design',
    'Product Design',
    'Creative Media Production',
    'Jahid Musalman Skills',
  ],
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.siteUrl}/services`,
    title: `Services & Technical Skills | ${PERSONAL_INFO.name}`,
    description:
      'Disciplines and verified technical stack across React, Next.js, Node.js, MongoDB, Figma, Canva, Premiere Pro, and After Effects.',
    images: [
      {
        url: '/images/portfolio-web-development-project.webp',
        width: 1200,
        height: 896,
        alt: 'Full-stack web development and UI/UX services by Jahid Musalman',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Services & Technical Skills | ${PERSONAL_INFO.name}`,
    description:
      'Disciplines and technical stack across full-stack web development, UI/UX design, and creative media.',
    images: ['/images/portfolio-web-development-project.webp'],
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* Intro Header */}
      <section className={styles.heroSection}>
        <div className={styles.heroInner}>
          <span className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            Capabilities &amp; Technical Stack
          </span>
          <h1 className={styles.title}>
            Services &amp; <span className={styles.accent}>Technical Skills</span>
          </h1>
          <p className={styles.lead}>
            An honest overview of the disciplines I work across—spanning
            full-stack web development, UI/UX and responsive product design, and
            creative media production.
          </p>
        </div>
      </section>

      {/* Core Disciplines */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>What I Offer</span>
            <h2 className={styles.sectionTitle}>
              Core <span className={styles.accent}>Disciplines</span>
            </h2>
          </div>

          <div className={styles.disciplinesGrid}>
            {CORE_DISCIPLINES.map((service) => (
              <article key={service.title} className={styles.disciplineCard}>
                <span className={styles.iconBox}>
                  <Icon name={service.icon} size={20} />
                </span>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Organized Skill Categories */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Technical Inventory</span>
            <h2 className={styles.sectionTitle}>
              Tools &amp; <span className={styles.accent}>Technologies</span>
            </h2>
          </div>

          <div className={styles.categoriesGrid}>
            {SERVICE_SKILL_GROUPS.map((group) => (
              <div key={group.eyebrow} className={styles.categoryCard}>
                <div className={styles.categoryTop}>
                  <h3 className={styles.categoryEyebrow}>{group.eyebrow}</h3>
                  <Icon
                    name={group.icon}
                    size={20}
                    className={styles.categoryIcon}
                  />
                </div>
                <ul className={styles.skillList}>
                  {group.items.map((skill) => (
                    <li key={skill.name} className={styles.skillRow}>
                      <div>
                        <p className={styles.skillName}>{skill.name}</p>
                        <p className={styles.skillSub}>{skill.subtitle}</p>
                      </div>
                      <span
                        className={`${styles.tierPill} ${
                          skill.highlightTier ? styles.tierHighlight : ''
                        }`}
                      >
                        {skill.tier}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <div className={styles.ctaBanner}>
            <div className={styles.ctaCopy}>
              <span className={styles.ctaEyebrow}>Ready to Collaborate</span>
              <h2 className={styles.ctaHeading}>
                Have a project, role, or creative idea in mind?
              </h2>
              <p className={styles.cardDesc}>
                Explore my project gallery or send a message directly through
                the contact page.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Button href="/projects" variant="secondaryHigh">
                View Projects
              </Button>
              <Button href="/contact" variant="primary" rightIcon="chevron_right">
                Contact Me
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
