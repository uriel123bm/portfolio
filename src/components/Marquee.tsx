import { useEffect, useRef, useState, type ReactElement } from 'react';
import { useLang, useMotion } from '../i18n';

/**
 * פס הטקסט האינסופי: זז לבד, נגרר עם העכבר או האצבע, וממשיך עם מומנטום.
 * המנגנון: הרשימה משוכפלת מספיק פעמים כדי לכסות פעמיים את רוחב המסך ועוד עותק אחד,
 * וההיסט מנורמל למודולו של אורך עותק אחד — כך אין תפר ואין קפיצה בשני הכיוונים.
 * כל התנועה היא transform בלבד, ב-rAF אחד, בלי לגעת ב-layout.
 */
export function Marquee() {
  const { t } = useLang();
  const { motionOn } = useMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(3);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const reduced =
      !motionOn || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let seq = 0; // רוחב עותק אחד
    let offset = 0; // px, שלילי = שמאלה
    let velocity = 0; // px/ms
    let dragging = false;
    let pointerId: number | null = null;
    let lastX = 0;
    let lastT = 0;
    let raf = 0;
    let prevT = 0;
    let started = false;

    const measure = () => {
      const w = track.scrollWidth;
      seq = copies > 0 ? w / copies : w;
      // מספיק עותקים כדי לכסות פעמיים את המסך ועוד עותק שלם
      const need = Math.max(3, Math.ceil((wrap.clientWidth * 2) / Math.max(seq, 1)) + 1);
      if (need !== copies) {
        setCopies(need);
        return false;
      }
      return true;
    };

    /**
     * בכיוון RTL המסילה נשענת על הקצה הימני, ולכן ההיסט נשמר בטווח [0, seq):
     * כך הפס תמיד מכסה את כל רוחב החלון, והקפיצה בגלישה היא בדיוק עותק שלם.
     */
    const normalize = (value: number) => {
      if (!seq) return value;
      return ((value % seq) + seq) % seq;
    };

    const paint = () => {
      track.style.transform = `translate3d(${offset.toFixed(2)}px,0,0)`;
    };

    let drift = 0; // px per second, מחושב אחרי המדידה
    let boost = 1; // האצה זמנית כשגוללים מהר, כמו קודם
    let boostTimer = 0;
    let lastScrollY = window.scrollY;
    let lastScrollT = performance.now();

    const tick = (now: number) => {
      const dt = prevT ? Math.min(now - prevT, 64) : 16;
      prevT = now;
      if (!dragging) {
        if (Math.abs(velocity) > 0.005) {
          offset += velocity * dt;
          velocity *= Math.pow(0.94, dt / 16); // חיכוך
        } else {
          velocity = 0;
          offset += (drift * boost * dt) / 1000;
        }
        offset = normalize(offset);
        paint();
      }
      raf = window.requestAnimationFrame(tick);
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      dragging = true;
      pointerId = event.pointerId;
      lastX = event.clientX;
      lastT = event.timeStamp;
      velocity = 0;
      wrap.classList.add('is-dragging');
      try {
        wrap.setPointerCapture(event.pointerId);
      } catch {
        /* noop */
      }
    };

    const onMove = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointerId) return;
      const dx = event.clientX - lastX;
      const dt = Math.max(event.timeStamp - lastT, 1);
      offset = normalize(offset + dx);
      velocity = (dx / dt) * (reduced ? 0 : 1); // px per ms
      lastX = event.clientX;
      lastT = event.timeStamp;
      paint();
    };

    const onUp = (event: PointerEvent) => {
      if (!dragging || (pointerId !== null && event.pointerId !== pointerId)) return;
      dragging = false;
      pointerId = null;
      wrap.classList.remove('is-dragging');
      // מומנטום נבלם בהדרגה ומתמזג חזרה לקצב האוטומטי
      if (reduced) velocity = 0;
      velocity = Math.max(-2.5, Math.min(2.5, velocity));
    };

    const onResize = () => {
      if (measure()) {
        drift = reduced ? 0 : -(seq / 26);
        offset = normalize(offset);
        paint();
      }
    };

    const init = () => {
      if (!measure()) return; // יחזור אחרי setCopies
      drift = reduced ? 0 : -(seq / 26);
      if (!started) {
        started = true;
        offset = 0;
        paint();
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      const now = performance.now();
      const dy = window.scrollY - lastScrollY;
      const dt = Math.max(now - lastScrollT, 1);
      lastScrollY = window.scrollY;
      lastScrollT = now;
      boost = Math.min(5, 1 + (Math.abs(dy) / dt) * 0.6);
      window.clearTimeout(boostTimer);
      boostTimer = window.setTimeout(() => {
        boost = 1;
      }, 220);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    init();
    const mo = new ResizeObserver(() => onResize());
    mo.observe(wrap);
    wrap.addEventListener('pointerdown', onDown);
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerup', onUp);
    wrap.addEventListener('pointercancel', onUp);

    return () => {
      started = false;
      window.cancelAnimationFrame(raf);
      mo.disconnect();
      window.clearTimeout(boostTimer);
      window.removeEventListener('scroll', onScroll);
      wrap.removeEventListener('pointerdown', onDown);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerup', onUp);
      wrap.removeEventListener('pointercancel', onUp);
      wrap.classList.remove('is-dragging');
      track.style.transform = '';
    };
  }, [motionOn, t, copies]);

  const items: ReactElement[] = [];
  for (let copy = 0; copy < copies; copy += 1) {
    t.marquee.forEach((word, index) => {
      items.push(
        <span className="marquee__item" key={`${copy}-${word}-${index}`} aria-hidden="true">
          {word}
          <span className="marquee__dot" />
        </span>,
      );
    });
  }

  return (
    <div className="marquee" aria-hidden="true" ref={wrapRef}>
      <div className="marquee__track" ref={trackRef}>
        {items}
      </div>
    </div>
  );
}
