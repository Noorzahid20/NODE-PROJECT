import { HOME_SKILL_TILES } from '@/data/skills';
import { Button } from '@/components/ui/Button';
import { SkillBrandIcon } from '@/components/ui/BrandIcons';
import styles from './Skills.module.scss';

export function Skills() {
  const codingTiles = HOME_SKILL_TILES.filter((t) => t.category === 'coding');
  const designTiles = HOME_SKILL_TILES.filter((t) => t.category === 'design');
  const videoTiles = HOME_SKILL_TILES.filter((t) => t.category === 'video');

  return (
    <section id="skills" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.copyCol}>
          <span className={styles.eyebrow}>Technical Inventory</span>
          <h2 className={styles.heading}>
            Let&apos;s Explore My{' '}
            <span className={styles.headingAccent}>Skills &amp; Stack</span>
          </h2>
          <p className={styles.description}>
            Honest breakdown distinguishing technologies I actively build with
            from areas I have explored and am currently deepening through BCSIT
            studies and projects.
          </p>
          <div className={styles.ctaWrap}>
            <Button href="/contact" variant="primary" rightIcon="chevron_right">
              Collaborate With Me
            </Button>
          </div>
        </div>

        <div className={styles.stackCol}>
          <div className={styles.group}>
            <div className={styles.groupHeader}>
              <span className={styles.groupEyebrow}>Coding · MERN Stack</span>
              <span className={styles.groupMeta}>Full-Stack Web</span>
            </div>

            <div className={styles.fourColGrid}>
              {codingTiles.map((tile) => (
                <div key={tile.id} className={styles.tile}>
                  <span className={styles.iconBox}>
                    <SkillBrandIcon id={tile.id} />
                  </span>
                  <span className={styles.tileName}>{tile.name}</span>
                  <span className={styles.tileBadge}>{tile.badge}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.splitRow}>
            <div className={styles.group}>
              <span className={styles.groupEyebrow}>UI &amp; UX Design</span>
              <div className={styles.twoColGrid}>
                {designTiles.map((tile) => (
                  <div key={tile.id} className={styles.tile}>
                    <span className={styles.iconBox}>
                      <SkillBrandIcon id={tile.id} />
                    </span>
                    <span className={styles.tileName}>{tile.name}</span>
                    <span className={styles.tileBadge}>{tile.badge}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.groupEyebrow}>
                Video Editing &amp; Motion
              </span>
              <div className={styles.twoColGrid}>
                {videoTiles.map((tile) => (
                  <div key={tile.id} className={styles.tile}>
                    <span className={styles.iconBox}>
                      <SkillBrandIcon id={tile.id} />
                    </span>
                    <span className={styles.tileName}>{tile.name}</span>
                    <span className={styles.tileBadge}>{tile.badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
