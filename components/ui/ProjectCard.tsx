'use client';

import Image from 'next/image';
import type { PortfolioProject } from '@/data/projects';
import { Icon } from './Icon';
import styles from './ProjectCard.module.scss';

interface ProjectCardProps {
  project: PortfolioProject;
  onInspect: (project: PortfolioProject) => void;
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const triggerIcon =
    project.modalType === 'reel' ? 'play_arrow' : 'open_in_full';

  return (
    <article className={styles.card}>
      <div className={styles.mediaWrap}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
          className={styles.mediaImg}
        />
        <div className={styles.mediaOverlay}>
          <span className={styles.overlayBadge}>{project.overlayTag}</span>
          <button
            type="button"
            onClick={() => onInspect(project)}
            className={styles.inspectButton}
            aria-label={`Inspect ${project.title}`}
          >
            <Icon name={triggerIcon} size={18} />
          </button>
        </div>
      </div>

      <div className={styles.body}>
        <span className={styles.category}>{project.categoryLabel}</span>
        <h2 className={styles.title}>{project.title}</h2>
        <p className={styles.description}>{project.description}</p>
      </div>

      <div className={styles.tags}>
        {project.technologies.map((tech) => (
          <span key={tech} className={styles.tag}>
            {tech}
          </span>
        ))}
      </div>

      <div className={styles.footer}>
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.repoLink}
          >
            GitHub Repo
          </a>
        ) : (
          <span className={styles.placeholderText}>{project.repoPlaceholder}</span>
        )}

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.actionBtn}
          >
            <span>{project.actionLabel}</span>
            <Icon name="arrow_outward" size={16} />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onInspect(project)}
            className={styles.actionBtn}
          >
            <span>{project.actionLabel}</span>
            <Icon name="arrow_outward" size={16} />
          </button>
        )}
      </div>
    </article>
  );
}
