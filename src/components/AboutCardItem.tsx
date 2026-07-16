import type { AboutCard } from '../i18n/translations';
import { useReveal } from '../hooks/useReveal';
import styles from './About.module.css';

interface AboutCardItemProps {
  card: AboutCard;
  delay: number;
}

export function AboutCardItem({ card, delay }: AboutCardItemProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={[styles.card, visible ? styles.visible : ''].join(' ')}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className={styles.icon}>{card.icon}</div>
      <h3 className={styles.title}>{card.title}</h3>
      <p className={styles.desc}>{card.desc}</p>
    </div>
  );
}
