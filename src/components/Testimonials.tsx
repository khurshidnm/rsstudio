import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeading } from './SectionHeading';
import { useReveal } from '../hooks/useReveal';
import type { TestimonialItem } from '../i18n/translations';
import styles from './Testimonials.module.css';

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <SectionHeading eyebrow={t.testimonials.eyebrow} heading={t.testimonials.heading} />
        <div className={styles.grid}>
          {t.testimonials.items.map((item, index) => (
            <TestimonialCard key={item.avatarId} item={item} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ item, delay }: { item: TestimonialItem; delay: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const initial = item.name.trim().charAt(0).toUpperCase();

  return (
    <div
      ref={ref}
      className={[styles.card, visible ? styles.visible : ''].join(' ')}
      style={{ transitionDelay: `${delay}s` }}
    >
      <p className={styles.quote}>&ldquo;{item.quote}&rdquo;</p>
      <div className={styles.author}>
        <div className={styles.avatar} aria-hidden="true">
          {initial}
        </div>
        <div>
          <div className={styles.name}>{item.name}</div>
          <div className={styles.role}>{item.role}</div>
        </div>
      </div>
    </div>
  );
}
