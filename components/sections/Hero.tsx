'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '@/data/personal';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ResumeModal } from '@/components/ui/ResumeModal';
import styles from './Hero.module.scss';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'exit' | 'enter'>('idle');
  const [dotHidden, setDotHidden] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let exitTimer: number | undefined;
    let enterTimer: number | undefined;
    let dotTimer: number | undefined;

    const interval = window.setInterval(() => {
      setDotHidden(true);
      setPhase('exit');

      exitTimer = window.setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.rotatingRoles.length);
        setPhase('enter');

        enterTimer = window.setTimeout(() => {
          setPhase('idle');
          dotTimer = window.setTimeout(() => {
            setDotHidden(false);
          }, 260);
        }, 30);
      }, 290);
    }, 2800);

    return () => {
      window.clearInterval(interval);
      if (exitTimer) window.clearTimeout(exitTimer);
      if (enterTimer) window.clearTimeout(enterTimer);
      if (dotTimer) window.clearTimeout(dotTimer);
    };
  }, []);

  const roleClass = [
    styles.roleSlide,
    phase === 'exit' ? styles.roleExit : '',
    phase === 'enter' ? styles.roleEnter : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <section id="home" className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.copyCol}>
            <p className={styles.eyebrow}>{PERSONAL_INFO.eyebrow}</p>

            <h1 className={styles.title}>
              <span className={styles.revealWrap}>
                <span className={styles.revealInnerPrimary}>
                  {PERSONAL_INFO.firstName}
                </span>
              </span>{' '}
              <span className={styles.revealWrap}>
                <span className={styles.revealInnerSecondary}>
                  {PERSONAL_INFO.lastName}
                </span>
              </span>
              <br />
              <span className={styles.roleMask}>
                <span className={roleClass}>
                  {PERSONAL_INFO.rotatingRoles[roleIndex]}
                </span>
                <span
                  className={`${styles.roleDot} ${dotHidden ? styles.roleDotHidden : ''}`}
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className={styles.summary}>{PERSONAL_INFO.heroSummary}</p>

            <div className={styles.ctaGroup}>
              <Button href="/projects" variant="primary" rightIcon="chevron_right">
                View My Projects
              </Button>
              <Button href="/contact" variant="secondary">
                Contact Me
              </Button>
              <Button
                variant="ghost"
                leftIcon="description"
                rightIcon="chevron_right"
                onClick={() => setResumeOpen(true)}
              >
                Resume
              </Button>
            </div>
          </div>

          <div className={styles.portraitCol}>
            <div className={styles.concentricStage}>
              <div className={styles.halo} aria-hidden="true" />
              <div className={styles.ringOuter} aria-hidden="true" />
              <div className={styles.ringMid} aria-hidden="true" />
              <div className={styles.ringLime} aria-hidden="true" />

              <div className={styles.bezel}>
                <div className={styles.imageCircle}>
                  <Image
                    src={PERSONAL_INFO.heroPortrait.src}
                    alt={PERSONAL_INFO.heroPortrait.alt}
                    fill
                    priority
                    sizes="(max-width: 640px) 208px, (max-width: 1024px) 320px, 340px"
                    className={styles.portraitImg}
                  />
                </div>
              </div>

              <div className={styles.perimeterBadgeTop}>
                <span className={styles.pulseDot} aria-hidden="true" />
                <span>{PERSONAL_INFO.availabilityLabel}</span>
              </div>

              <div className={styles.perimeterBadgeBottom}>
                <Icon
                  name="verified"
                  size={16}
                  className={styles.verifiedIcon}
                />
                <span>BCSIT · MERN · UI/UX</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
