import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isFilled } from '../content';
import { useLang, useMotion } from '../i18n';

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * אזור העבודות.
 * במסך רחב עם אנימציות דלוקות: הסקשן "ננעל" (pin) והכרטיסים נעים הצידה
 * בזמן שגוללים למטה — גלילה אופקית שנשלטת על ידי גלילה אנכית.
 * במסך צר / עם אנימציות כבויות: פשוט רשימה אנכית רגילה.
 */
export function Projects() {
  const { t, lang } = useLang();
  const { motionOn } = useMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  const [horizontal, setHorizontal] = useState(
    () =>
      typeof window !== 'undefined' &&
      motionOn &&
      !prefersReduced() &&
      window.matchMedia('(min-width: 1000px)').matches,
  );

  // מי מחליט אם הכרטיסים זזים הצידה: רוחב המסך + מצב האנימציות.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1000px)');
    const decide = () => setHorizontal(mq.matches && motionOn && !prefersReduced());
    decide();
    mq.addEventListener('change', decide);
    return () => mq.removeEventListener('change', decide);
  }, [motionOn]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    if (!horizontal) {
      // מצב אנכי: רק חשיפה עדינה לכל כרטיס.
      if (!motionOn || prefersReduced()) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          Array.from(track.children),
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.1,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: track, start: 'top 85%', once: true },
          },
        );
      }, section);
      return () => ctx.revert();
    }

    // מצב אופקי: מקבעים את הסקשן ומזיזים את המסילה שמאלה עד הסוף.
    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);
      const cards = Array.from(track.children) as HTMLElement[];

      // בעברית המסילה מתחילה בצד ימין ונשפכת שמאלה, ולכן הכיוון מתהפך.
      const rtl = () => getComputedStyle(section).direction === 'rtl';

      gsap.to(track, {
        x: () => (rtl() ? distance() : -distance()),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance() + window.innerHeight * 0.25}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: () => {
            if (!counterRef.current) return;
            // המספר נקבע לפי הכרטיס שהמרכז שלו הכי קרוב למרכז המסך.
            const mid = window.innerWidth / 2;
            let closest = 0;
            let best = Number.POSITIVE_INFINITY;
            cards.forEach((card, index) => {
              const rect = card.getBoundingClientRect();
              const distanceFromMiddle = Math.abs((rect.left + rect.right) / 2 - mid);
              if (distanceFromMiddle < best) {
                best = distanceFromMiddle;
                closest = index;
              }
            });
            counterRef.current.textContent = `${String(closest + 1).padStart(2, '0')} / ${String(
              cards.length,
            ).padStart(2, '0')}`;
          },
        },
      });
    }, section);

    ScrollTrigger.refresh();
    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [horizontal, motionOn, lang]);

  return (
    <section
      ref={sectionRef}
      className={`section work${horizontal ? ' work--h' : ''}`}
      id="work"
    >
      <div className="container work__head" data-reveal={horizontal ? undefined : true}>
        <div>
          <p className="kicker">{t.work.kicker}</p>
          <h2 className="section__title">{t.work.title}</h2>
        </div>
        <span className="work__counter" ref={counterRef} dir="ltr" aria-hidden="true">
          01 / {String(t.projects.length).padStart(2, '0')}
        </span>
      </div>

      <div className="work__viewport">
        <div className="work__track" ref={trackRef}>
          {t.projects.map((project, index) => (
            <article className="card" key={project.id}>
              <div className={`card__media${isFilled(project.image) ? ' card__media--img' : ''}`}>
                <span className="card__chrome" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="card__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {isFilled(project.image) ? (
                  <img
                    className="card__shot"
                    src={project.image}
                    alt={`${project.name} — ${t.work.shotAlt}`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="card__ph">{t.work.shotPlaceholder}</span>
                )}
                <span className="card__kind">{project.kind}</span>
              </div>

              <div className="card__body">
                <span className="card__eyebrow">{project.kind}</span>
                <h3 className="card__title">{project.name}</h3>
                <p className="card__desc">{project.desc}</p>

                <ul className="tags">
                  {project.stack.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>

                <div className="card__links">
                  {isFilled(project.live) && (
                    <a className="link" href={project.live} target="_blank" rel="noreferrer">
                      {t.work.live}
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {isFilled(project.repo) && (
                    <a className="link" href={project.repo} target="_blank" rel="noreferrer">
                      {t.work.repo}
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {!isFilled(project.live) && !isFilled(project.repo) && (
                    <span className="todo" title={project.pending}>
                      <b>{t.work.pendingLabel}</b>
                      {project.pending ?? t.work.pending}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <p className="container section__note" data-reveal={horizontal ? undefined : true}>
        {t.work.note}
      </p>
    </section>
  );
}
