'use client';

import Link from 'next/link';
import { PERSONAL_INFO } from '@/data/personal';
import { JmMonogramLogo, SocialBrandIcon } from '@/components/ui/BrandIcons';
import { Icon } from '@/components/ui/Icon';
import styles from './Footer.module.scss';

const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
] as const;

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandGroup}>
          <span className={styles.badge}>
            <JmMonogramLogo size={24} />
          </span>
          <div>
            <p className={styles.brandTitle}>{PERSONAL_INFO.name}</p>
            <p className={styles.brandSubtitle}>{PERSONAL_INFO.roleShort}</p>
          </div>
        </div>

        <div className={styles.linksRow}>
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </Link>
          ))}

          <span className={styles.divider} aria-hidden="true" />

          {PERSONAL_INFO.socialProfiles.map((profile) => (
            <a
              key={profile.id}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialLink} ${
                profile.id === 'linkedin' ? styles.socialPrimary : ''
              }`}
              title={
                profile.isPlaceholder
                  ? `${profile.label} (${profile.note ?? 'Update URL in data/personal.ts'})`
                  : `${PERSONAL_INFO.name} on ${profile.label}`
              }
            >
              <SocialBrandIcon id={profile.id} />
              <span>{profile.label}</span>
            </a>
          ))}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            title="Scroll to top"
            className={styles.topButton}
            style={{ border: 'none', cursor: 'pointer' }}
          >
            <Icon name="arrow_upward" size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
