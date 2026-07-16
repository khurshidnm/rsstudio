import { useLanguage } from '../i18n/LanguageContext';
import logo from '../assets/images/logo.svg';
import { TelegramIcon, InstagramIcon } from './icons/SocialIcons';
import styles from './Footer.module.css';

const PHONE_E164 = '+998998997476';
const PHONE_DISPLAY = '+998 99 899 74 76';
const TELEGRAM_URL = 'https://t.me/rsstudio_uz';
const INSTAGRAM_URL = 'https://www.instagram.com/rsstudio_uz/';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <img src={logo} alt="RS Studio" className={styles.logo} />
          <p className={styles.tagline}>{t.footer.tagline}</p>
        </div>

        <div className={styles.columns}>
          <div className={styles.column}>
            <span className={styles.columnTitle}>{t.footer.studioLabel}</span>
            <a href="#equipment" className={styles.columnLink}>
              {t.nav.equipment}
            </a>
            <a href="#pricing" className={styles.columnLink}>
              {t.nav.pricing}
            </a>
          </div>

          <div className={styles.column}>
            <span className={styles.columnTitle}>{t.footer.contactLabel}</span>
            <a href={`tel:${PHONE_E164}`} className={styles.columnLink}>
              {PHONE_DISPLAY}
            </a>
            <a href="mailto:info@rsstudio.uz" className={styles.columnLink}>
              info@rsstudio.uz
            </a>
            <span className={styles.columnText}>{t.contact.address}</span>
          </div>

          <div className={styles.column}>
            <span className={styles.columnTitle}>{t.footer.followLabel}</span>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener" className={styles.columnLinkIcon}>
              <TelegramIcon size={16} /> Telegram
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className={styles.columnLinkIcon}>
              <InstagramIcon size={16} /> Instagram
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>{t.footer.copyright}</div>
    </footer>
  );
}
