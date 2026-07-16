import type { EquipmentCategoryKey, EquipmentLine } from '../data/equipment';
import { useReveal } from '../hooks/useReveal';
import styles from './Equipment.module.css';

const CATEGORY_ICON: Record<EquipmentCategoryKey, string> = {
  cameras: '🎥',
  lighting: '💡',
  audio: '🎙️',
  grip: '🎬',
};

interface EquipmentCardProps {
  categoryKey: EquipmentCategoryKey;
  name: string;
  items: EquipmentLine[];
  delay: number;
}

export function EquipmentCard({ categoryKey, name, items, delay }: EquipmentCardProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={[styles.card, visible ? styles.visible : ''].join(' ')}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className={styles.thumb} aria-hidden="true">
        <span>{CATEGORY_ICON[categoryKey]}</span>
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{name}</h3>
        {items.map((item) => (
          <div key={item.label} className={styles.line}>
            <span className={styles.label}>{item.label}</span>
            <span className={styles.qty}>{item.qty}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
