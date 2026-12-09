import { isFilled, LINKS } from '../content';
import { useLang } from '../i18n';

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  const name = t.meta.name;

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <p className="footer__name">{name}</p>
          <p className="footer__meta">{t.hero.status}</p>
        </div>

        <nav className="footer__links" aria-label={t.footer.links}>
          <a href={LINKS.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {isFilled(LINKS.linkedin) ? (
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          ) : (
            <span className="todo todo--sm">
              <b>LinkedIn</b>
              {t.work.pending}
            </span>
          )}
          <a href={`mailto:${LINKS.email}`}>{t.contact.emailLabel}</a>
          <a href={LINKS.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </nav>

        <details className="a11y">
          <summary>{t.footer.a11yTitle}</summary>
          <p>{t.footer.a11y}</p>
        </details>
      </div>

      <div className="container footer__bottom">
        <span>
          © {year} {name}
        </span>
        <span>{t.footer.built}</span>
        <a href="#top">{t.footer.toTop} ↑</a>
      </div>
    </footer>
  );
}
