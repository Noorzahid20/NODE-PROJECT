import Link from 'next/link';
import { FOCUS_AREAS } from '@/data/skills';
import { Icon } from '@/components/ui/Icon';
import styles from './ServicesOverview.module.scss';

export function ServicesOverview() {
  return (
    <section id="services" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headerBlock}>
          <span className={styles.eyebrow}>What I Do</span>
          <h2 className={styles.heading}>
            Multidisciplinary{' '}
            <span className={styles.headingAccent}>Focus Areas</span> for Digital
            Products
          </h2>
        </div>

        <div className={styles.grid}>
          {FOCUS_AREAS.map((area) => (
            <Link key={area.number} href={area.href} className={styles.card}>
              <div className={styles.cardLeft}>
                <span className={styles.number}>{area.number}</span>
                <div>
                  <h3 className={styles.cardTitle}>{area.title}</h3>
                  <p className={styles.cardDesc}>{area.description}</p>
                </div>
              </div>
              <span className={styles.arrowCircle} aria-hidden="true">
                <Icon name="arrow_outward" size={18} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
