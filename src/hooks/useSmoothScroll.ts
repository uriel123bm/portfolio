import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../i18n';

/**
 * גלילה חלקה (Lenis) שמחוברת ל-GSAP ScrollTrigger.
 * Lenis לא מחליף את הגלילה של הדפדפן — הוא "מחליק" אותה,
 * ולכן עוגנים, מקלדת וקורא מסך ממשיכים לעבוד כרגיל.
 * כשהופעלה עצירת אנימציות, או שהמשתמש ביקש פחות תנועה, לא נטען בכלל.
 */
export function useSmoothScroll() {
  const { motionOn } = useMotion();

  useEffect(() => {
    if (!motionOn) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      anchors: true,
      autoRaf: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // הפריסה משתנה ברגע שהגלילה החלקה נדלקת, ולכן מחשבים מחדש נקודות התחלה.
    const refresh = () => ScrollTrigger.refresh();
    requestAnimationFrame(refresh);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      ScrollTrigger.refresh();
    };
  }, [motionOn]);
}
