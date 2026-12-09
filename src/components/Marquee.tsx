import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang, useMotion } from '../i18n';

/**
 * פס הטקסט האינסופי, שמגיב למהירות הגלילה:
 * גוללים מהר — הפס מאיץ, עוצרים — הוא חוזר לקצב רגיל.
 * הטריק הבסיסי: כותבים את רשימת המילים פעמיים ומזיזים 50% ואז מתחילים שוב.
 */
export function Marquee() {
  const { t } = useLang();
  const { motionOn } = useMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !motionOn) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 26,
      ease: 'none',
      repeat: -1,
    });

    let settle = 0;
    const velocity = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const boost = gsap.utils.clamp(1, 5, 1 + Math.abs(self.getVelocity()) / 900);
        tween.timeScale(boost);
        window.clearTimeout(settle);
        settle = window.setTimeout(() => tween.timeScale(1), 220);
      },
    });

    return () => {
      window.clearTimeout(settle);
      velocity.kill();
      tween.kill();
      gsap.set(track, { xPercent: 0 });
    };
  }, [motionOn, t]);

  const words = [...t.marquee, ...t.marquee];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track" ref={trackRef}>
        {words.map((word, index) => (
          <span className="marquee__item" key={`${word}-${index}`}>
            {word}
            <span className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
