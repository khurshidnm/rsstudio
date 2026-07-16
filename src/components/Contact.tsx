import { useLanguage } from '../i18n/LanguageContext';
import { useReveal } from '../hooks/useReveal';
import { TelegramIcon, InstagramIcon, MapPinIcon } from './icons/SocialIcons';
import { ContactButtons } from './ContactButtons';
import { PHONE_E164, PHONE_DISPLAY, MAP_URL, TELEGRAM_URL, INSTAGRAM_URL } from '../data/contactInfo';
import styles from './Contact.module.css';

export function Contact() {
  const { t } = useLanguage();
  const info = useReveal<HTMLDivElement>();
  const panel = useReveal<HTMLDivElement>();

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.grid}>
        <div ref={info.ref} className={[styles.info, info.visible ? styles.visible : ''].join(' ')}>
          <span className={styles.eyebrow}>{t.contact.eyebrow}</span>
          <h2 className={styles.heading}>{t.contact.heading}</h2>
          <p className={styles.sub}>{t.contact.sub}</p>

          <div className={styles.rows}>
            <div className={styles.row}>
              <span className={styles.rowIcon}>☎</span>
              <div>
                <div className={styles.rowLabel}>{t.contact.phoneLabel}</div>
                <a href={`tel:${PHONE_E164}`} className={styles.rowLink}>
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className={styles.row}>
              <span className={styles.rowIcon}>✉</span>
              <div>
                <div className={styles.rowLabel}>{t.contact.emailLabel}</div>
                <a href="mailto:info@rsstudio.uz" className={styles.rowLink}>
                  info@rsstudio.uz
                </a>
              </div>
            </div>

            <div className={styles.row}>
              <span className={styles.rowIcon}>⚑</span>
              <div>
                <div className={styles.rowLabel}>{t.contact.addressLabel}</div>
                <div className={styles.rowValue}>{t.contact.address}</div>
                <a href={MAP_URL} target="_blank" rel="noopener" className={styles.mapLink}>
                  <MapPinIcon size={14} /> {t.contact.showOnMap}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={panel.ref}
          className={[styles.panel, panel.visible ? styles.visible : ''].join(' ')}
          style={{ transitionDelay: '0.12s' }}
        >
          <h3 className={styles.panelHeading}>{t.contact.panelHeading}</h3>
          <p className={styles.panelSub}>{t.contact.panelSub}</p>

          <ContactButtons />

          <div className={styles.divider} />

          <div className={styles.followLabel}>{t.contact.followLabel}</div>
          <div className={styles.followRow}>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener" className={styles.followBtnTelegram}>
              <TelegramIcon size={18} /> {t.contact.telegramChannel}
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className={styles.followBtnInstagram}>
              <InstagramIcon size={18} /> {t.contact.instagram}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
