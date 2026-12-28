import Image from 'next/image';
import { PERSONAL_INFO } from '@/data/personal';
import { Icon } from '@/components/ui/Icon';
import styles from './AboutPreview.module.scss';

export function AboutPreview() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.copyCol}>
          <div className={styles.headerBlock}>
            <span className={styles.eyebrow}>
              {PERSONAL_INFO.aboutPreview.eyebrow}
            </span>
            <h2 className={styles.heading}>
              {PERSONAL_INFO.aboutPreview.headingPrefix}{' '}
              <span className={styles.headingAccent}>
                {PERSONAL_INFO.aboutPreview.headingHighlight}
              </span>{' '}
              {PERSONAL_INFO.aboutPreview.headingSuffix}
            </h2>
            <p className={styles.body}>
              {PERSONAL_INFO.aboutPreview.description}
            </p>
          </div>

          <div className={styles.highlights}>
            {PERSONAL_INFO.aboutPreview.highlights.map((item) => (
              <div key={item} className={styles.highlightItem}>
                <Icon name="check" size={18} className={styles.checkIcon} />
                <span className={styles.highlightText}>{item}</span>
              </div>
            ))}
          </div>

          <div className={styles.infoStrip}>
            <div className={styles.infoItem}>
              <span className={styles.infoCircle}>
                <Icon name="location_on" size={18} />
              </span>
              <div>
                <p className={styles.infoLabel}>Based In</p>
                <p className={styles.infoValue}>{PERSONAL_INFO.basedIn}</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoCircle}>
                <Icon name="work" size={18} />
              </span>
              <div>
                <p className={styles.infoLabel}>Availability</p>
                <p className={styles.infoValue}>
                  {PERSONAL_INFO.availabilityDetail}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.portraitCol}>
          <div className={styles.portraitWrap}>
            <Image
              src={PERSONAL_INFO.aboutPreviewPortrait.src}
              alt={PERSONAL_INFO.aboutPreviewPortrait.alt}
              fill
              sizes="(max-width: 640px) 100vw, 384px"
              className={styles.portraitImg}
            />
            <div className={styles.floatingBadges}>
              <span className={styles.floatChip}>
                <Icon
                  name="design_services"
                  size={16}
                  className={styles.chipIcon}
                />
                <span>UI/UX &amp; Product Design</span>
              </span>
              <span className={styles.floatChipDelay}>
                <Icon name="terminal" size={16} className={styles.chipIcon} />
                <span>Full-Stack &amp; Creative Media</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
