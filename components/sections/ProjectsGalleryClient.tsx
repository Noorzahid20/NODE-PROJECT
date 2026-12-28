'use client';

import { useState } from 'react';
import {
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
} from '@/data/projects';
import { Button } from '@/components/ui/Button';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { ProjectInspectorModal } from '@/components/ui/ProjectInspectorModal';
import styles from '@/app/projects/ProjectsPage.module.scss';

export function ProjectsGalleryClient() {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>(
    'all'
  );
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const visibleProjects =
    activeCategory === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <>
      <section className={styles.heroSection}>
        <div className={styles.heroInner}>
          <div className={styles.headerCopy}>
            <span className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              Portfolio Gallery · Editable Project Slots
            </span>
            <h1 className={styles.title}>
              Selected{' '}
              <span className={styles.accent}>Projects &amp; Works</span>
            </h1>
            <p className={styles.lead}>
              A centralized gallery across full-stack web development, UI/UX
              design systems, and creative video production. Replace the
              editable placeholders in <code>data/projects.ts</code> with your
              published repositories, Figma links, and demo reels.
            </p>
          </div>

          <div
            className={styles.filters}
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const count =
                category.id === 'all'
                  ? PORTFOLIO_PROJECTS.length
                  : PORTFOLIO_PROJECTS.filter(
                      (item) => item.category === category.id
                    ).length;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`${styles.filterBtn} ${
                    isActive ? styles.filterBtnActive : ''
                  }`}
                >
                  {category.id === 'all'
                    ? `${category.label} (${count})`
                    : category.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.gridSection}>
        <div className={styles.gridInner}>
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <div className={styles.ctaBanner}>
            <div className={styles.ctaCopy}>
              <span className={styles.ctaEyebrow}>Next Step</span>
              <h2 className={styles.ctaHeading}>
                Interested in collaborating on a build?
              </h2>
              <p className={styles.ctaDesc}>
                Reach out for internships, entry-level developer roles, UI/UX
                design, or video editing collaborations.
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

      <ProjectInspectorModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
