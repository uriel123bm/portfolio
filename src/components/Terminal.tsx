import { useEffect, useState } from 'react';
import { useLang, useMotion } from '../i18n';

/**
 * טרמינל קצר בפתיחה: מקליד שלוש פקודות אמיתיות על הפרויקטים.
 * הוא דקורטיבי בלבד (aria-hidden) — הכותרת והכפתורים לא מחכים לו,
 * ובמצב תנועה מופחתת כל הטקסט מוצג מיד.
 */
export function Terminal() {
  const { t, lang } = useLang();
  const { motionOn } = useMotion();
  const lines = t.hero.terminal;
  const [line, setLine] = useState(0);
  const [char, setChar] = useState(0);

  useEffect(() => {
    let alreadyPlayed = false;
    try {
      alreadyPlayed = window.sessionStorage.getItem('portfolio.intro') === 'done';
    } catch {
      alreadyPlayed = false;
    }
    if (!motionOn || alreadyPlayed) {
      setLine(lines.length);
      setChar(0);
      return;
    }
    let cancelled = false;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    const type = (l: number, c: number) => {
      if (cancelled) return;
      if (l >= lines.length) return;
      const cmd = lines[l].cmd;
      if (c < cmd.length) {
        setLine(l);
        setChar(c + 1);
        later(() => type(l, c + 1), 26 + Math.random() * 34);
      } else {
        setLine(l);
        setChar(cmd.length);
        later(() => type(l + 1, 0), 430);
      }
    };

    setLine(0);
    setChar(0);
    later(() => type(0, 0), 420);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [motionOn, lang, lines]);

  return (
    <div className="term" aria-hidden="true">
      <div className="term__bar">
        <span className="term__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="term__title">~/portfolio</span>
      </div>
      <div className="term__body">
        {lines.map((item, index) => {
          const done = index < line;
          const active = index === line;
          const typed = done ? item.cmd : active ? item.cmd.slice(0, char) : '';
          const rest = item.cmd.slice(typed.length);
          const showOut = done || (active && char >= item.cmd.length);
          return (
            <div className="term__row" key={item.cmd}>
              <span className="term__line">
                <span className="term__prompt">$</span>
                <span className="term__cmd">
                  {typed}
                  <span className="term__ghost">{rest}</span>
                </span>
                {active && <span className="term__caret" />}
              </span>
              <span className={`term__out${showOut ? ' is-shown' : ''}`} dir="auto">
                <span className="term__outFull">{item.out}</span>
                {item.outShort ? <span className="term__outShort">{item.outShort}</span> : null}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
