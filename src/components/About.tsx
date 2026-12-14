import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLang, useMotion } from '../i18n';

/** מפצל פסקה למילים, כדי שאפשר יהיה להאיר אותן אחת-אחת בגלילה. */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, index) => (
        <span className="w" key={`${word}-${index}`}>
          {word}{' '}
        </span>
      ))}
    </>
  );
}

export function About() {
  const { t, lang } = useLang();
  const { motionOn } = useMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // אפקט "קריאה בגלילה": כל מילה עוברת מאפור ללבן לפי מיקום הגלילה.
  useEffect(() => {
    if (!motionOn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about__text .w',
        { opacity: 0.18 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.4,
          scrollTrigger: {
            trigger: '.about__text',
            start: 'top 80%',
            end: 'bottom 60%',
            scrub: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, [motionOn, lang]);

  return (
    <section ref={sectionRef} className="section section--about" id="about">
      <div className="container about">
        <header className="section__head" data-reveal>
          {t.about.kicker && <p className="kicker">{t.about.kicker}</p>}
          <h2 className="section__title">{t.about.title}</h2>
        </header>

        <div className="about__grid">
          <figure className="about__portrait" data-reveal>
            <img
              src="/img/portrait.webp"
              width={640}
              height={640}
              alt={lang === 'he' ? 'אוריאל בן מרקו, מפתח Full-Stack' : 'Uriel Ben Marko, Full-Stack developer'}
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div className="about__text" data-reveal>
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>
                <Words text={paragraph} />
              </p>
            ))}
          </div>

          <dl className="facts" data-reveal>
            {t.about.facts.map((fact) => (
              <div className="facts__row" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
