import type { ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  description?: ReactNode;
  className?: string;
}

export function SectionHeading({ eyebrow, heading, description, className }: SectionHeadingProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={[styles.wrap, visible ? styles.visible : '', className].filter(Boolean).join(' ')}
    >
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2 className={styles.heading}>{heading}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
