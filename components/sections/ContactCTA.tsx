import { PERSONAL_INFO } from '@/data/personal';
import { ContactForm } from '@/components/ContactForm';
import { Icon } from '@/components/ui/Icon';
import styles from './ContactCTA.module.scss';

export function ContactCTA() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.leftCol}>
          <div className={styles.headerBlock}>
            <span className={styles.eyebrow}>{PERSONAL_INFO.contact.eyebrow}</span>
            <h2 className={styles.heading}>
              {PERSONAL_INFO.contact.headingPrefix}{' '}
              <span className={styles.headingAccent}>
                {PERSONAL_INFO.contact.headingHighlight}
              </span>{' '}
              {PERSONAL_INFO.contact.headingSuffix}
            </h2>
            <p className={styles.description}>
              {PERSONAL_INFO.contact.description}
            </p>
          </div>

          <div className={styles.audienceList}>
            {PERSONAL_INFO.contact.audiences.map((item) => (
              <div key={item} className={styles.audienceItem}>
                <Icon
                  name="check_circle"
                  size={18}
                  className={styles.accentIcon}
                />
                <span className={styles.audienceText}>{item}</span>
              </div>
            ))}
          </div>

          <div className={styles.detailsBlock}>
            <h3 className={styles.detailsHeading}>Contact Details</h3>
            <div className={styles.detailsList}>
              <div className={styles.detailRow}>
                <Icon
                  name="location_on"
                  size={18}
                  className={styles.accentIcon}
                />
                <span className={styles.detailText}>
                  {PERSONAL_INFO.collegeLocation}
                </span>
              </div>

              <a
                href={PERSONAL_INFO.contact.emailHref}
                className={styles.detailLink}
              >
                <Icon name="mail" size={18} className={styles.accentIcon} />
                <span className={styles.detailText}>
                  {PERSONAL_INFO.contact.emailDisplay}
                </span>
              </a>

              <a
                href={PERSONAL_INFO.contact.phoneHref}
                className={styles.detailLink}
              >
                <Icon name="call" size={18} className={styles.accentIcon} />
                <span className={styles.detailText}>
                  {PERSONAL_INFO.contact.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.formCol}>
          <ContactForm
            nameLabel="Full Name"
            emailLabel="Email Address"
            messageRows={4}
          />
        </div>
      </div>
    </section>
  );
}
