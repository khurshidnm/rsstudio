import { useLanguage } from '../i18n/LanguageContext';
import { PRICING_PLANS } from '../data/pricing';
import { SectionHeading } from './SectionHeading';
import { PricingCard } from './PricingCard';
import styles from './Pricing.module.css';

export function Pricing() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeading eyebrow={t.pricing.eyebrow} heading={t.pricing.heading} />
        <div className={styles.grid}>
          {PRICING_PLANS.map((plan, index) => (
            <PricingCard key={plan.key} plan={plan} tier={t.pricing[plan.key]} delay={index * 0.1} />
          ))}
        </div>
        <p className={styles.note}>{t.pricing.note}</p>
      </div>
    </section>
  );
}
