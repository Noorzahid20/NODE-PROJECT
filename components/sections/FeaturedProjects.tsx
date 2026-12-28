'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { FEATURED_SHOWCASE, type ProjectCategory } from '@/data/projects';
import { Icon } from '@/components/ui/Icon';
import styles from './FeaturedProjects.module.scss';

const FILTER_OPTIONS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'uiux', label: 'UI/UX Design' },
  { id: 'video', label: 'Video & Motion' },
];

export function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>(
    'all'
  );

  const visibleItems =
    activeFilter === 'all'
      ? FEATURED_SHOWCASE
      : FEATURED_SHOWCASE.filter((item) => item.category === activeFilter);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headerBlock}>
          <span className={styles.eyebrow}>Portfolio Showcase</span>
          <h2 className={styles.heading}>
            Explore My{' '}
            <span className={styles.headingAccent}>Selected Focus</span> &amp;
            Works
          </h2>
          <div
            className={styles.filters}
            role="tablist"
            aria-label="Filter selected focus areas"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`${styles.filterBtn} ${
                    isActive ? styles.filterBtnActive : ''
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {visibleItems.map((item) => (
          <article key={item.id} className={styles.workRow}>
            <div
              className={`${styles.mediaCol} ${
                item.reverseLayout ? styles.reverseMedia : ''
              }`}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 550px"
                className={styles.mediaImg}
              />
            </div>

            <div
              className={`${styles.contentCol} ${
                item.reverseLayout ? styles.reverseContent : ''
              }`}
            >
              <span className={styles.category}>{item.eyebrow}</span>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemDesc}>{item.description}</p>
              <div className={styles.tags}>
                {item.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className={styles.ctaWrap}>
                <Link href="/projects" className={styles.arrowLink}>
                  <span className={styles.arrowCircle} aria-hidden="true">
                    <Icon name="arrow_outward" size={18} />
                  </span>
                  <span>{item.ctaLabel}</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
