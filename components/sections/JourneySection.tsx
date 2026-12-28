import { PERSONAL_INFO } from '@/data/personal';
import { StarburstIcon } from '@/components/ui/BrandIcons';
import { Icon } from '@/components/ui/Icon';
import styles from './JourneySection.module.scss';

export function JourneySection() {
  return (
    <section id="journey" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.leftCol}>
          <div className={styles.starburstCircle}>
            <StarburstIcon size={64} className={styles.starburstIcon} />
          </div>
          <p className={styles.summary}>{PERSONAL_INFO.journeySummary}</p>
        </div>

        <div className={styles.rightCol}>
          <div className={styles.headerBlock}>
            <span className={styles.eyebrow}>My Journey</span>
            <h2 className={styles.heading}>
              Education &amp;{' '}
              <span className={styles.headingAccent}>Learning Milestones</span>
            </h2>
          </div>

          <div className={styles.card}>
            {PERSONAL_INFO.journeyMilestones.map((item) => (
              <div key={item.step} className={styles.milestone}>
                <span className={styles.iconCircle}>
                  <Icon name={item.icon} size={18} />
                </span>
                <div className={styles.milestoneBody}>
                  <span className={styles.stepLabel}>{item.step}</span>
                  <h3 className={styles.milestoneTitle}>{item.title}</h3>
                  <p className={styles.milestoneDesc}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
