import { useEffect, useRef, useState } from 'react';
import { LINKS } from '../content';
import { useLang, useMotion } from '../i18n';
import { WaIcon } from './WaIcon';

export function Nav() {
  const { t, lang, toggleLang } = useLang();
  const { motionOn, toggleMotion } = useMotion();
  const [scrolled, setScrolled] = useState(false);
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

  const links = [
    { href: '#work', label: t.nav.work },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a className="nav__brand" href="#top" aria-label={t.meta.title}>
          <span className="nav__mark" aria-hidden="true">
            אב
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

          <a className="btn btn--sm btn--primary" href={LINKS.whatsapp} target="_blank" rel="noreferrer">
            <WaIcon />
            <span>{t.nav.cta}</span>
          </a>
        </div>
      </div>

      <span className="nav__progress" ref={progressRef} aria-hidden="true" />
    </header>
  );
}
