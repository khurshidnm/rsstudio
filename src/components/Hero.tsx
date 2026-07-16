import { useLanguage } from '../i18n/LanguageContext';
import heroBg from '../assets/images/hero-bg.webp';
import styles from './Hero.module.css';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className={styles.hero}>
      <div className={styles.bgWrap}>
        <img src={heroBg} alt="RS Studio interior" className={styles.bgImage} />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          {t.hero.badge}
        </div>

        <h1 className={styles.heading}>
          {t.hero.h1a} {t.hero.h1b}
        </h1>

        <p className={styles.sub}>{t.hero.sub}</p>

        <div className={styles.actions}>
          <a href="#contact" className={styles.primaryBtn}>
            {t.nav.cta}
          </a>
          <a href="#equipment" className={styles.secondaryBtn}>
            {t.hero.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}
