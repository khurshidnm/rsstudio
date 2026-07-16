import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useBookingModal } from '../context/BookingModalContext';
import { ContactButtons } from './ContactButtons';
import styles from './BookingModal.module.css';

export function BookingModal() {
  const { t } = useLanguage();
  const { isOpen, close } = useBookingModal();

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className={styles.closeBtn} aria-label="Close" onClick={close}>
          ×
        </button>

        <h3 id="booking-modal-title" className={styles.title}>
          {t.nav.cta}
        </h3>
        <p className={styles.sub}>{t.contact.panelSub}</p>

        <div className={styles.actions}>
          <ContactButtons />
        </div>
      </div>
    </div>
  );
}
