import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang, useMotion } from '../i18n';

gsap.registerPlugin(ScrollTrigger);

/**
 * כל אנימציות הגלילה של העמוד במקום אחד.
 * שני כללים שחוזרים כאן:
 * 1. אם עצרת אנימציות (או שביקשת פחות תנועה במערכת) — לא רץ כלום, והתוכן גלוי כברירת מחדל.
 * 2. בסוף כל אנימציה מסירים את הסטייל האינלייני (clearProps), כדי ששום דבר לא יישאר שקוף בטעות.
 */
export function useScrollReveal() {
  const { motionOn } = useMotion();
  const { lang } = useLang();

  useEffect(() => {
    if (!motionOn) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      /* ---- הירו: שורות הכותרת עולות מלמטה, והתוכן נסוג לאט בגלילה ---- */
      gsap.fromTo(
        '[data-hero-line] > span',
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1.05,
          ease: 'power4.out',
          stagger: 0.09,
          delay: 0.05,
          clearProps: 'transform',
        },
      );

      gsap.fromTo(
        '[data-hero-fade]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.1,
          delay: 0.4,
          clearProps: 'transform,opacity',
        },
      );

      // פרלקסה: הגיבור זז קצת יותר לאט מהגלילה ומתעמעם, כמו מצלמה שמתרחקת.
      gsap.to('.hero__inner', {
        yPercent: -7,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      /* ---- חשיפה כללית לכל אלמנט שמסומן data-reveal ---- */
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        );
      });

      /* ---- פאנל צור קשר: גדל ונפתח עם הגלילה ---- */
      gsap.fromTo(
        '.panel',
        { scale: 0.965, opacity: 0.55 },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.panel',
            start: 'top 92%',
            end: 'top 55%',
            scrub: true,
          },
        },
      );
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => undefined);

    return () => ctx.revert();
  }, [motionOn, lang]);
}
