import type { PricingPlan } from '../data/pricing';
import type { PricingTier } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { useBookingModal } from '../context/BookingModalContext';
import { useReveal } from '../hooks/useReveal';
import styles from './Pricing.module.css';

interface PricingCardProps {
  plan: PricingPlan;
  tier: PricingTier;
  delay: number;
}

export function PricingCard({ plan, tier, delay }: PricingCardProps) {
  const { t } = useLanguage();
  const { open: openBooking } = useBookingModal();
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={[styles.card, plan.highlight ? styles.highlight : '', visible ? styles.visible : ''].join(' ')}
      style={{ transitionDelay: `${delay}s` }}
    >
      {plan.highlight && <div className={styles.badge}>{t.pricing.mostBooked}</div>}

      <h3 className={styles.name}>{tier.name}</h3>
      <div className={styles.priceRow}>
        <span className={styles.price}>{plan.price}</span>
        <span className={styles.unit}>{tier.unit}</span>
      </div>

      {tier.features.map((feature) => (
        <div key={feature} className={styles.feature}>
          <span className={styles.check}>✓</span>
          {feature}
        </div>
      ))}

      <button
        type="button"
        className={plan.highlight ? styles.ctaHighlight : styles.cta}
        onClick={openBooking}
      >
        {t.pricing.selectPrefix} {tier.name}
      </button>
    </div>
  );
}
