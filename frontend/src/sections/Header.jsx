import { useEffect, useRef, useState } from 'react';
import Logo from '../components/Logo';
import LangToggle from '../components/LangToggle';
import Icon from '../components/Icon';
import StatusPill from '../components/StatusPill';
import { useLang } from '../hooks/useLang';
import { useScrolled } from '../hooks/useScrolled';
import { useActiveSection } from '../hooks/useActiveSection';
import { lockScroll } from '../utils/scrollLock';
import { ADDRESS, BOOKING_URL, DIRECTIONS_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/business';

const LINKS = ['services', 'experience', 'team', 'gallery', 'reviews', 'visit'];

export default function Header() {
  const { t } = useLang();
  const scrolled = useScrolled(40);
  const active = useActiveSection(LINKS);
  const [open, setOpen] = useState(false);
  const unlockRef = useRef(null);

  useEffect(() => {
    if (open) unlockRef.current = lockScroll();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      unlockRef.current?.();
      unlockRef.current = null;
    };
  }, [open]);

  // Close the menu, unlock scrolling, then scroll to the section.
  // scroll-padding-top (reset.css) keeps it clear of the fixed header.
  const goTo = (e, id) => {
    e.preventDefault();
    unlockRef.current?.();
    setOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${id}`);
    });
  };

  return (
    <header className={`header ${scrolled ? 'header--solid' : ''} ${open ? 'header--open' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="header__brand" onClick={() => setOpen(false)}>
          <Logo variant="badge" height={44} />
          <span className="header__name">
            Brazuka's
            <small>Barbershop · Cork</small>
          </span>
        </a>

        <nav className="header__nav" aria-label="Main">
          {LINKS.map((id) => (
            <a key={id} href={`#${id}`} className={`header__link ${active === id ? 'is-active' : ''}`}>
              {t(`nav.${id}`)}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <LangToggle className="header__lang" />
          <a className="btn btn--small btn--accent header__book" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            <span className="btn__label">{t('nav.book')}</span>
            <Icon name="external" size={16} className="btn__icon" />
          </a>
          <button
            type="button"
            className="header__burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
            <span className="sr-only">{open ? t('nav.close') : t('nav.menu')}</span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="mobile-menu__nav" aria-label="Mobile">
          <ol className="mobile-menu__list">
            {LINKS.map((id, i) => (
              <li key={id} className="mobile-menu__row" style={{ '--i': i }}>
                <a
                  href={`#${id}`}
                  className={`mobile-menu__link ${active === id ? 'is-active' : ''}`}
                  aria-current={active === id ? 'location' : undefined}
                  onClick={(e) => goTo(e, id)}
                >
                  <span className="mobile-menu__n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mobile-menu__text">
                    <span className="mobile-menu__name">{t(`nav.${id}`)}</span>
                    <span className="mobile-menu__caption">{t(`nav.captions.${id}`)}</span>
                  </span>
                  <Icon name="arrow" size={20} className="mobile-menu__arrow" />
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mobile-menu__footer" style={{ '--i': LINKS.length }}>
          <StatusPill className="mobile-menu__status" />
          <a className="mobile-menu__meta" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
            <Icon name="pin" size={18} />
            <span>
              {ADDRESS.line1}, {ADDRESS.line2}
              <small>{t('nav.directions')}</small>
            </span>
          </a>
          <a className="mobile-menu__meta" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            <Icon name="instagram" size={18} />
            <span>{INSTAGRAM_HANDLE}</span>
          </a>
          <div className="mobile-menu__actions">
            <LangToggle />
            <a className="btn btn--light btn--block mobile-menu__book" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              <span className="btn__label">{t('nav.book')}</span>
              <Icon name="external" size={16} className="btn__icon" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
