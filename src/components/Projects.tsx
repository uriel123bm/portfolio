import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isFilled } from '../content';
import { useLang, useMotion } from '../i18n';
import { SectionHead } from './SectionHead';

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// שומר על מילה עם מקף (למשל כ-PWA) כיחידה אחת, כדי שלא תישבר בסוף שורה
const keepHyphenated = (text: string) =>
  text.split(/(\S+-\S+)/g).map((part, i) =>
    part.includes('-') ? (
      <span key={i} className="nw">
        {part}
      </span>
    ) : (
      part
    ),
  );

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
      <div className="container work__head">
        <SectionHead
          title={t.work.title}
          note={t.work.headNote}
          aside={
            <span className="work__counter" ref={counterRef} dir="ltr" aria-hidden="true">
              01 / {String(t.projects.length).padStart(2, '0')}
            </span>
          }
        />
      </div>

      <div className="work__viewport">
        <div className="work__track" ref={trackRef}>
          {t.projects.map((project, index) => (
            <article className={`card${project.proof ? ' card--proof' : ''}`} key={project.id}>
              <div
                className={`card__media${isFilled(project.image) ? ' card__media--img' : ' card__media--plain'}${
                  project.fit ? ' card__media--fit' : ''
                }`}
                style={
                  project.fit && isFilled(project.image)
                    ? ({ '--shot': `url("${project.image}")` } as React.CSSProperties)
                    : undefined
                }
              >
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
                    srcSet={
                      isFilled(project.image800)
                        ? `${project.image800} 800w, ${project.image} 1600w`
                        : undefined
                    }
                    sizes="(min-width: 1000px) 46vw, 100vw"
                    width={1600}
                    height={1000}
                    alt={`${project.name} - ${t.work.shotAlt}`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                ) : (
                  <span className="card__monogram" aria-hidden="true">
                    {project.name.slice(0, 2)}
                  </span>
                )}
                {project.kind && <span className="card__kind">{project.kind}</span>}
              </div>

              {project.proof && (
                <figure className="card__proof">
                  <img
                    src={project.proof.src}
                    srcSet={`${project.proof.srcSmall} 400w, ${project.proof.src} 800w`}
                    sizes="140px"
                    width={400}
                    height={250}
                    alt={project.proof.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{project.proof.label}</figcaption>
                </figure>
              )}

              <div className="card__body">
                {project.kind && <span className="card__eyebrow">{project.kind}</span>}
                <h3 className="card__title">{project.name}</h3>
                <p className="card__desc">{keepHyphenated(project.desc)}</p>

                <p className="card__outcome">{project.outcome}</p>

                {project.bullets && project.bullets.length > 0 && (
                  <div className="card__built">
                    <span className="card__built-label">{t.work.codeLabel}</span>
                    <ul className="card__bullets">
                      {project.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <ul className="tags">
                  {project.stack.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>

                <div className="card__links">
                  {isFilled(project.live) && (
                    <a className="link" href={project.live} target="_blank" rel="noreferrer">
                      {project.liveLabel ?? t.work.live}
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {isFilled(project.repo) && (
                    <a className="link" href={project.repo} target="_blank" rel="noreferrer">
                      {project.repoLabel ?? t.work.repo}
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
