import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeading } from './SectionHeading';
import { AboutCardItem } from './AboutCardItem';
import styles from './About.module.css';

export function About() {
  const { t } = useLanguage();

  return (
    <section className={styles.section}>
      <SectionHeading eyebrow={t.about.eyebrow} heading={t.about.heading} />
      <div className={styles.grid}>
        {t.about.cards.map((card, index) => (
          <AboutCardItem key={card.title} card={card} delay={index * 0.1} />
        ))}
      </div>
    </section>
  );
}
