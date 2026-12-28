'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { PERSONAL_INFO } from '@/data/personal';
import { Icon } from './Icon';
import { Button } from './Button';
import styles from './ResumeModal.module.scss';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>
        <div className={styles.header}>
          <div className={styles.headerIdentity}>
            <div className={styles.monogram} aria-hidden="true">
              {PERSONAL_INFO.initials}
            </div>
            <div>
              <div className={styles.titleRow}>
                <h2 id="resume-modal-title" className={styles.title}>
                  {PERSONAL_INFO.name}
                </h2>
                <span className={styles.pill}>
                  <span className={styles.pillDot} aria-hidden="true" />
                  <span>{PERSONAL_INFO.availabilityLabel}</span>
                </span>
              </div>
              <p className={styles.subtitle}>
                {PERSONAL_INFO.resumeHighlights.headline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className={styles.closeBtn}
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.twoCol}>
            <div className={styles.box}>
              <div className={styles.boxHeader}>
                <Icon name="school" size={18} />
                <h3 className={styles.boxHeading}>Education</h3>
              </div>
              <div>
                <p className={styles.degree}>{PERSONAL_INFO.degree}</p>
                <p className={styles.muted}>
                  {PERSONAL_INFO.college}, Nepal {PERSONAL_INFO.studyTimelinePlaceholder}
                </p>
              </div>
              <p className={styles.muted}>
                {PERSONAL_INFO.resumeHighlights.educationSummary}
              </p>
            </div>

            <div className={styles.box}>
              <div className={styles.boxHeader}>
                <Icon name="layers" size={18} />
                <h3 className={styles.boxHeading}>Focus Areas</h3>
              </div>
              <ul className={styles.bulletList}>
                {PERSONAL_INFO.resumeHighlights.focusBullets.map((item) => (
                  <li key={item.label} className={styles.bulletItem}>
                    <Icon
                      name="check_circle"
                      size={16}
                      className={styles.bulletIcon}
                    />
                    <span>
                      <strong>{item.label}</strong> {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.box}>
            <div className={styles.boxHeader}>
              <Icon name="terminal" size={18} />
              <h3 className={styles.boxHeading}>Core Tools &amp; Technologies</h3>
            </div>
            <div className={styles.toolsWrap}>
              {PERSONAL_INFO.resumeHighlights.tools.map((tool) => (
                <span key={tool} className={styles.toolChip}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <p className={styles.muted}>
            Want the complete PDF resume or a project walkthrough?
          </p>
          <div className={styles.footerActions}>
            <Button variant="secondary" size="sm" onClick={onClose}>
              Close
            </Button>
            <Link
              href="/contact"
              onClick={onClose}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1.25rem',
                borderRadius: '12px',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-on-primary)',
                fontSize: '0.875rem',
                fontWeight: 600,
              }}
            >
              <span>Request Full PDF</span>
              <Icon name="arrow_forward" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
