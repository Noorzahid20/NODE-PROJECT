import { PERSONAL_INFO } from '@/data/personal';
import { Icon } from '@/components/ui/Icon';
import styles from './VisionSection.module.scss';

export function VisionSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headerBlock}>
          <span className={styles.eyebrow}>Looking Ahead</span>
          <h2 className={styles.heading}>
            Career Vision &amp;{' '}
            <span className={styles.headingAccent}>Opportunities</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {PERSONAL_INFO.visionItems.map((item) => (
            <article key={item.title} className={styles.card}>
              <span className={styles.iconBox}>
                <Icon name={item.icon} size={20} />
              </span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
