'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { PortfolioProject } from '@/data/projects';
import { Icon } from './Icon';
import styles from './ProjectInspectorModal.module.scss';

interface ProjectInspectorModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectInspectorModal({
  project,
  onClose,
}: ProjectInspectorModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(24);

  useEffect(() => {
    if (!project) return;
    setIsPlaying(true);
    setProgress(24);
  }, [project]);

  useEffect(() => {
    if (!project || project.modalType !== 'reel' || !isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev + 2) % 100);
    }, 250);
    return () => window.clearInterval(timer);
  }, [project, isPlaying]);

  useEffect(() => {
    if (!project) return;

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
  }, [project, onClose]);

  if (!project) return null;

  const ctaText =
    project.modalType === 'reel'
      ? 'Request Similar Edit'
      : project.modalType === 'design'
        ? 'Inquire About This Design'
        : 'Inquire About This Build';

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-inspector-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>
              {project.modalMetadata.subtitle}
            </span>
            <h3 id="project-inspector-title" className={styles.title}>
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className={styles.closeBtn}
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className={styles.stage}>
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className={`${styles.stageImg} ${
              project.modalType === 'reel' && isPlaying
                ? styles.stagePlaying
                : ''
            }`}
          />

          {project.modalType === 'reel' ? (
            <div className={styles.playerOverlay}>
              <div className={styles.progressTrack}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className={styles.playerControls}>
                <div className={styles.playControlsLeft}>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className={styles.playToggle}
                    aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                  >
                    <Icon name={isPlaying ? 'pause' : 'play_arrow'} size={18} />
                  </button>
                  <span className={styles.timecode}>
                    00:12 / {project.modalMetadata.duration ?? '00:45'}
                  </span>
                </div>
                <span className={styles.demoPill}>Demo Preview</span>
              </div>
            </div>
          ) : null}
        </div>

        <div className={styles.details}>
          <div className={styles.highlightBar}>
            {project.modalMetadata.highlightBar}
          </div>
          <div className={styles.notesRow}>
            <p className={styles.notes}>{project.modalMetadata.notes}</p>
            <Link href="/contact" onClick={onClose} className={styles.cta}>
              <span>{ctaText}</span>
              <Icon name="arrow_forward" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
