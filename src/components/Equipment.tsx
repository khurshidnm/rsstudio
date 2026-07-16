import { useLanguage } from '../i18n/LanguageContext';
import { EQUIPMENT_CATEGORIES } from '../data/equipment';
import { SectionHeading } from './SectionHeading';
import { EquipmentCard } from './EquipmentCard';
import styles from './Equipment.module.css';

export function Equipment() {
  const { t } = useLanguage();

  return (
    <section id="equipment" className={styles.section}>
      <SectionHeading eyebrow={t.equipment.eyebrow} heading={t.equipment.heading} description={t.equipment.sub} />
      <div className={styles.grid}>
        {EQUIPMENT_CATEGORIES.map((category, index) => (
          <EquipmentCard
            key={category.key}
            categoryKey={category.key}
            name={t.equipment.categories[category.key]}
            items={category.items}
            delay={index * 0.08}
          />
        ))}
      </div>
    </section>
  );
}
