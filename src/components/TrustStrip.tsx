import { useLanguage } from '../i18n/LanguageContext';
import styles from './TrustStrip.module.css';

export function TrustStrip() {
  const { t } = useLanguage();

  return (
    <section className={styles.section}>
      <div className={styles.row}>
        {t.trust.map((item) => (
          <span key={item} className={styles.item}>
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
