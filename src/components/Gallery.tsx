import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeading } from './SectionHeading';
import { useReveal } from '../hooks/useReveal';
import gallery1 from '../assets/images/gallery-1.webp';
import gallery2 from '../assets/images/gallery-2.webp';
import gallery3 from '../assets/images/gallery-3.webp';
import styles from './Gallery.module.css';

const PHOTOS = [
  { src: gallery1, span: styles.large },
  { src: gallery2, span: styles.small },
  { src: gallery3, span: styles.small },
];

export function Gallery() {
  const { t } = useLanguage();

  return (
    <section id="gallery" className={styles.section}>
      <SectionHeading eyebrow={t.gallery.eyebrow} heading={t.gallery.heading} />
      <div className={styles.grid}>
        {PHOTOS.map((photo, index) => (
          <GalleryTile key={photo.src} src={photo.src} className={photo.span} delay={index * 0.05} />
        ))}
      </div>
    </section>
  );
}

function GalleryTile({ src, className, delay }: { src: string; className: string; delay: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={[styles.tile, className, visible ? styles.visible : ''].join(' ')}
      style={{ transitionDelay: `${delay}s` }}
    >
      <img src={src} alt="RS Studio" className={styles.img} />
    </div>
  );
}
