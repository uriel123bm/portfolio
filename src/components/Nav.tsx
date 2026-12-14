import { useEffect, useRef, useState } from 'react';
import { LINKS } from '../content';
import { useLang, useMotion } from '../i18n';
import { WaIcon } from './WaIcon';

export function Nav() {
  const { t, lang, toggleLang } = useLang();
  const { motionOn, toggleMotion } = useMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      setScrolled(window.scrollY > 12);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // תפריט המובייל נסגר ב-Escape, בגלילה ובבחירת קישור.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { href: '#work', label: t.nav.work },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className={`nav${scrolled || open ? ' nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a className="nav__brand" href="#top" aria-label={t.meta.title} onClick={() => setOpen(false)}>
          <span className="nav__mark" aria-hidden="true">
            {lang === 'he' ? 'אב' : 'UB'}
          </span>
          <span className="nav__name">{t.meta.name}</span>
        </a>

        <nav className="nav__links" aria-label={t.nav.mainLabel}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="chip"
            onClick={toggleMotion}
            aria-label={motionOn ? t.nav.motionOff : t.nav.motionOn}
            title={motionOn ? t.nav.motionOff : t.nav.motionOn}
          >
            <span aria-hidden="true">{motionOn ? '❙❙' : '▶'}</span>
          </button>

          <button
            type="button"
            className="chip chip--lang"
            onClick={toggleLang}
            aria-label={t.nav.langLabel}
            title={t.nav.langLabel}
          >
            {lang === 'he' ? 'EN' : 'עב'}
          </button>

          <a className="btn btn--sm btn--primary nav__cta" href={LINKS.whatsapp} target="_blank" rel="noreferrer">
            <WaIcon />
            <span>{t.nav.cta}</span>
          </a>

          <button
            type="button"
            className="chip chip--menu"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? t.nav.close : t.nav.menu}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span aria-hidden="true">{open ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      <div className="nav__mobile" id="mobile-menu" hidden={!open}>
        <nav className="container nav__mobile-links" aria-label={t.nav.mainLabel}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href={`mailto:${LINKS.email}`} onClick={() => setOpen(false)}>
            {t.hero.email}
          </a>
        </nav>
      </div>

      <span className="nav__progress" ref={progressRef} aria-hidden="true" />
    </header>
  );
}
