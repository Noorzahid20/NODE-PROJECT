'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '@/data/personal';
import { JmMonogramLogo } from '@/components/ui/BrandIcons';
import { Icon } from '@/components/ui/Icon';
import styles from './Navbar.module.scss';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(ratio);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link
          href="/"
          className={styles.brandLogo}
          aria-label={`${PERSONAL_INFO.name} — Home`}
        >
          <span className={styles.logoBadge}>
            <JmMonogramLogo size={24} />
          </span>
          <span className={styles.logoNameViewport}>
            <span className={styles.brandName}>
              {PERSONAL_INFO.firstName}{' '}
              <span className={styles.brandAccent}>
                {PERSONAL_INFO.lastName}
              </span>
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className={styles.desktopNav}>
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <span role="status" className={styles.statusBadge}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span className={styles.statusText}>
              {PERSONAL_INFO.availabilityBadge}
            </span>
          </span>

          <Link
            href="/contact"
            aria-label="Go to contact page"
            className={styles.ctaCircle}
          >
            <Icon name="arrow_outward" size={18} />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className={styles.menuToggle}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-nav-drawer" className={styles.mobileDrawer}>
          <nav aria-label="Mobile navigation" className={styles.mobileNav}>
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}

      <div
        className={styles.progressBar}
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
      />
    </header>
  );
}
