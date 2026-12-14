import { isFilled, LINKS } from '../content';
import { useLang } from '../i18n';
import { WaIcon } from './WaIcon';

export function Contact() {
  const { t } = useLang();
  const waHref = `${LINKS.whatsapp}?text=${encodeURIComponent(t.contact.waText)}`;

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="panel" data-reveal>
          {t.contact.kicker && <p className="kicker">{t.contact.kicker}</p>}
          <h2 className="panel__title">{t.contact.title}</h2>
          <p className="panel__lead">{t.contact.lead}</p>

          <div className="panel__actions">
            <a className="btn btn--primary btn--lg" href={waHref} target="_blank" rel="noreferrer">
              <WaIcon />
              <span>{t.contact.cta}</span>
            </a>
            <a className="btn btn--ghost" href={`mailto:${LINKS.email}`}>
              {t.contact.emailLabel}: {LINKS.email}
            </a>
            {isFilled(LINKS.cv) && (
              <a className="btn btn--ghost" href={LINKS.cv} target="_blank" rel="noreferrer">
                קורות חיים
              </a>
            )}
          </div>

          <div className="panel__links">
            {isFilled(LINKS.linkedin) && (
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            )}
            <a href={LINKS.github} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href={`tel:+972524357727`} dir="ltr">
              052-435-7727
            </a>
          </div>

          {t.contact.note && <p className="panel__note">{t.contact.note}</p>}
        </div>
      </div>
    </section>
  );
}
