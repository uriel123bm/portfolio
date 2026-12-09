import { LINKS } from '../content';
import { useLang } from '../i18n';
import { WaIcon } from './WaIcon';

export function Hero() {
  const { t } = useLang();
  const waHref = `${LINKS.whatsapp}?text=${encodeURIComponent(t.contact.waText)}`;

  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <p className="eyebrow" data-hero-fade>
          <span className="pulse" aria-hidden="true" />
          {t.hero.eyebrow}
        </p>

        <h1 className="hero__title">
          {t.hero.lines.map((line) => (
            <span className="hero__line" data-hero-line key={line}>
              <span>{line}</span>
            </span>
          ))}
        </h1>

        <p className="hero__lead" data-hero-fade>
          {t.hero.lead}
        </p>

        <div className="hero__actions" data-hero-fade>
          <a className="btn btn--primary" href={waHref} target="_blank" rel="noreferrer">
            <WaIcon />
            <span>{t.hero.cta}</span>
          </a>
          <a className="btn btn--ghost" href="#work">
            {t.hero.secondary}
          </a>
        </div>

        <p className="hero__status" data-hero-fade>
          <span className="pulse pulse--accent" aria-hidden="true" />
          {t.hero.status}
        </p>
      </div>
    </section>
  );
}
