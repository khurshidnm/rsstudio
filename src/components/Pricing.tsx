import { useLanguage } from '../i18n/LanguageContext';
import { useBookingModal } from '../context/BookingModalContext';
import { useReveal } from '../hooks/useReveal';
import { PRICING_ITEMS } from '../data/pricing';
import { SectionHeading } from './SectionHeading';
import styles from './Pricing.module.css';

export function Pricing() {
  const { t } = useLanguage();
  const { open: openBooking } = useBookingModal();
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeading eyebrow={t.pricing.eyebrow} heading={t.pricing.heading} />

        <div ref={ref} className={[styles.panel, visible ? styles.visible : ''].join(' ')}>
          {PRICING_ITEMS.map((item) => {
            const tier = t.pricing.items[item.key];
            return (
              <div key={item.key} className={styles.row}>
                <div className={styles.rowText}>
                  <span className={styles.rowName}>{tier.name}</span>
                  <span className={styles.rowDesc}>{tier.desc}</span>
                </div>
                <div className={styles.rowPrice}>
                  <span className={styles.price}>{item.price}</span>
                  <span className={styles.unit}>{tier.unit}</span>
                </div>
              </div>
            );
          })}
        </div>

        <p className={styles.note}>{t.pricing.note}</p>

        <div className={styles.ctaWrap}>
          <button type="button" className={styles.cta} onClick={openBooking}>
            {t.nav.cta}
          </button>
        </div>
      </div>
    </section>
  );
}
