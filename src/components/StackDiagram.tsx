import { useLang } from '../i18n';

/**
 * דיאגרמת השכבות בהירו: דפדפן → API → בסיס נתונים → שכבת AI.
 * בנויה כ-divים ו-CSS בלבד (בלי תמונה, SVG או תלות חדשה), ולכן חדה בכל גודל.
 * החצים הם פינה של שתי מסגרות שמסובבת 45°, והם מתהפכים עם כיוון הטקסט.
 */
export function StackDiagram() {
  const { t } = useLang();

  return (
    <ol className="stack" aria-label={t.hero.stackLabel} data-hero-fade>
      {t.hero.stack.map((node) => (
        <li className="stack__node" key={node.label}>
          <span className="stack__label">{node.label}</span>
          <span className="stack__tech">
            {node.tech}
          </span>
        </li>
      ))}
    </ol>
  );
}
