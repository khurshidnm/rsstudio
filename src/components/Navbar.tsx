import { useState } from 'react';
import { useLanguage, LANG_CODES } from '../i18n/LanguageContext';
import { useBookingModal } from '../context/BookingModalContext';
import logo from '../assets/images/logo.svg';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { href: '#equipment', key: 'equipment' as const },
  { href: '#pricing', key: 'pricing' as const },
  { href: '#gallery', key: 'gallery' as const },
  { href: '#contact', key: 'contact' as const },
];

export function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const { open: openBooking } = useBookingModal();
  const [menuOpen, setMenuOpen] = useState(false);

  const langSwitch = (
    <div className={styles.langSwitch}>
      {LANG_CODES.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={code === lang ? styles.langBtnActive : styles.langBtn}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <nav className={styles.nav}>
      <img src={logo} alt="RS Studio — аренда подкаст студии в Ташкенте" className={styles.logo} />

      <div className={styles.center}>
        {NAV_LINKS.map((link) => (
          <a key={link.key} href={link.href} className={styles.link}>
            {t.nav[link.key]}
          </a>
        ))}
        {langSwitch}
      </div>

      <div className={styles.rightGroup}>
        <button type="button" className={styles.cta} onClick={openBooking}>
          {t.nav.cta}
        </button>
        <button
          type="button"
          className={styles.menuToggle}
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {NAV_LINKS.map((link) => (
            <a key={link.key} href={link.href} className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
              {t.nav[link.key]}
            </a>
          ))}
          {langSwitch}
        </div>
      )}
    </nav>
  );
}
