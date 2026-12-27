import type { ReactNode } from 'react';

/**
 * כותרת סקשן בשתי עמודות: הכותרת הגדולה בצד ההתחלה,
 * ובצד השני שורה או שתיים קצרות שמוצמדות לתחתית.
 * אותו דפוס בכל סקשן, והוא מתהפך לבד בין עברית לאנגלית.
 */
export function SectionHead({
  title,
  note,
  aside,
  className = '',
}: {
  title: string;
  note?: string[];
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`shead${className ? ` ${className}` : ''}`} data-reveal>
      <h2 className="section__title">{title}</h2>
      <div className="shead__aside">
        {aside}
        {note && note.length > 0 && (
          <p className="shead__note">
            {note.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}
