import { useEffect, useRef, useState } from 'react';
import { useLang, useMotion } from '../i18n';

const STORAGE_KEY = 'portfolio.intro';

/**
 * מסך הפתיחה: טרמינל בודד במרכז המסך, שלוש שורות שנכתבות בזו אחר זו,
 * ואז החלון עולה ונעלם ומגלה את ההירו.
 * אף פעם לא חוסם: כל גלילה, הקשה, לחיצה או מקש מעלים אותו מיד,
 * יש כפתור דילוג, ויש גג זמן קשיח. במצב תנועה מופחתת הוא מוצג שלם ובלי הקלדה.
 */
const LINES = [
  { kind: 'cmd' as const, text: 'uriel.init()' },
  { kind: 'out' as const, text: 'compiling services...' },
  { kind: 'out' as const, text: 'hello, world' },
];

export function Intro() {
  const { t } = useLang();
  const { motionOn } = useMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(STORAGE_KEY) !== 'done';
  });
  const [leaving, setLeaving] = useState(false);
  const [line, setLine] = useState(0);
  const [char, setChar] = useState(0);
  const [armed, setArmed] = useState(false);
  const leavingRef = useRef(false);

  // יציאה מהמסך: מסומן, ננעל, ומשוחרר מהדף.
  const leave = () => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    setLeaving(true);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, 'done');
    } catch {
      /* מצב פרטי */
    }
    window.setTimeout(() => setVisible(false), 760);
    window.setTimeout(() => {
      document.documentElement.dataset.intro = 'done';
    }, 240);
    window.setTimeout(() => {
      document.documentElement.dataset.intro = 'done';
    }, 240);
  };

  // הקלדה, או מצב סופי במצב תנועה מופחתת.
  useEffect(() => {
    if (!visible) return;
    if (!motionOn) {
      setLine(LINES.length);
      const id = window.setTimeout(leave, 650);
      return () => window.clearTimeout(id);
    }
    let cancelled = false;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    const type = (l: number, c: number) => {
      if (cancelled || leavingRef.current) return;
      if (l >= LINES.length) {
        later(leave, 480);
        return;
      }
      const text = LINES[l].text;
      if (c < text.length) {
        setLine(l);
        setChar(c + 1);
        later(() => type(l, c + 1), 16 + Math.random() * 20);
      } else {
        setLine(l);
        setChar(text.length);
        later(() => type(l + 1, 0), 220);
      }
    };

    later(() => type(0, 0), 260);
    // גג זמן: גם אם משהו נתקע, המסך עולה לבד.
    const ceiling = window.setTimeout(leave, 4200);
    const armTimer = window.setTimeout(() => setArmed(true), 500);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      window.clearTimeout(ceiling);
      window.clearTimeout(armTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, motionOn]);

  // כל אינטראקציה מעלה את המסך.
  useEffect(() => {
    if (!visible || leaving) return;
    const onAny = () => leave();
    window.addEventListener('wheel', onAny, { passive: true });
    window.addEventListener('touchstart', onAny, { passive: true });
    window.addEventListener('keydown', onAny);
    window.addEventListener('click', onAny);
    return () => {
      window.removeEventListener('wheel', onAny);
      window.removeEventListener('touchstart', onAny);
      window.removeEventListener('keydown', onAny);
      window.removeEventListener('click', onAny);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, leaving]);

  if (!visible) return null;

  return (
    <div className={`intro${leaving ? ' intro--leaving' : ''}`} role="presentation">
      <div className="intro__stage">
        <div className="intro__term" aria-hidden="true">
          <div className="intro__bar">
            <span className="intro__dots">
              <i />
              <i />
              <i />
            </span>
            <span className="intro__title">uriel: zsh</span>
          </div>
          <div className="intro__body">
            {LINES.map((item, index) => {
              const done = index < line;
              const active = index === line;
              const typed = done ? item.text : active ? item.text.slice(0, char) : '';
              const rest = item.text.slice(typed.length);
              return (
                <p className={`intro__line intro__line--${index}`} key={item.text}>
                  <span className="intro__sigil">{item.kind === 'cmd' ? '$' : '>'}</span>
                  <span className="intro__text">
                    {typed}
                    <span className="intro__ghost">{rest}</span>
                  </span>
                  {active && <span className="intro__caret" />}
                </p>
              );
            })}
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`intro__skip${armed ? ' is-armed' : ''}`}
        onClick={leave}
      >
        {t.intro.skip}
      </button>
    </div>
  );
}
