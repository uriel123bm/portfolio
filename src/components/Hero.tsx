import { isFilled, LINKS } from '../content';
import { useLang } from '../i18n';
import { Terminal } from './Terminal';
import { StackDiagram } from './StackDiagram';
import { WaIcon } from './WaIcon';

export function Hero() {
  const { t } = useLang();
  const waHref = `${LINKS.whatsapp}?text=${encodeURIComponent(t.contact.waText)}`;

  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__grid">
          <div className="hero__main">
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
          {isFilled(LINKS.cv) && (
            <a className="btn btn--ghost" href={LINKS.cv} target="_blank" rel="noreferrer">
              {t.hero.cv}
            </a>
          )}
        </div>

        <div className="hero__links" data-hero-fade>
          <span className="hero__links-label">{t.hero.linksLabel}</span>
          <a href={`mailto:${LINKS.email}`}>{t.hero.email}</a>
          {isFilled(LINKS.linkedin) && (
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          <a href={LINKS.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>

        <p className="hero__status" data-hero-fade>
          <span className="pulse pulse--accent" aria-hidden="true" />
          {t.hero.status}
        </p>

          </div>

          <div className="hero__side">
        <Terminal />

        <StackDiagram />

        {t.hero.proof.length > 0 && (
          <ul className="hero__proof" data-hero-fade>
            {t.hero.proof.map((item) => (
              <li key={item.value}>
                {item.label && <span className="hero__proof-label">{item.label}</span>}
                <span className="hero__proof-value">{item.value}</span>
              </li>
            ))}
          </ul>
        )}

          </div>
        </div>
      </div>
    </section>
  );
}
