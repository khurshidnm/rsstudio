import { useLanguage } from '../i18n/LanguageContext';
import { TelegramIcon } from './icons/SocialIcons';
import { PHONE_E164, TELEGRAM_URL } from '../data/contactInfo';
import styles from './Contact.module.css';

export function ContactButtons() {
  const { t } = useLanguage();

  return (
    <>
      <a href={TELEGRAM_URL} target="_blank" rel="noopener" className={styles.telegramBtn}>
        <TelegramIcon size={22} /> {t.contact.telegramBtn}
      </a>

      <a href={`tel:${PHONE_E164}`} className={styles.callBtn}>
        <span className={styles.btnIcon}>☎</span> {t.contact.callBtn}
      </a>
    </>
  );
}
