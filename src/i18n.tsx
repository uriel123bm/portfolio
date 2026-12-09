import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { content, type Content, type Lang } from './content';

type LangCtx = { lang: Lang; setLang: (lang: Lang) => void; toggleLang: () => void; t: Content };
type MotionCtx = { motionOn: boolean; toggleMotion: () => void };

const LangContext = createContext<LangCtx | null>(null);
const MotionContext = createContext<MotionCtx | null>(null);

const LANG_KEY = 'portfolio.lang';
const MOTION_KEY = 'portfolio.motion';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = typeof localStorage === 'undefined' ? null : localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'he';
  });

  const [motionOn, setMotionOn] = useState<boolean>(() => {
    const saved = typeof localStorage === 'undefined' ? null : localStorage.getItem(MOTION_KEY);
    if (saved === 'off') return false;
    if (saved === 'on') return true;
    return !prefersReducedMotion();
  });

  // שפה וכיווניות יושבות על <html>, כדי שכל הדף (כולל קורא מסך) יתהפך ולא רק קומפוננטה אחת.
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'he' ? 'rtl' : 'ltr';
    document.title = content[lang].meta.title;
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.motion = motionOn ? 'on' : 'off';
    localStorage.setItem(MOTION_KEY, motionOn ? 'on' : 'off');
  }, [motionOn]);

  const toggleLang = useCallback(() => setLang((current) => (current === 'he' ? 'en' : 'he')), []);
  const toggleMotion = useCallback(() => setMotionOn((current) => !current), []);

  const langValue = useMemo(
    () => ({ lang, setLang, toggleLang, t: content[lang] }),
    [lang, toggleLang],
  );
  const motionValue = useMemo(() => ({ motionOn, toggleMotion }), [motionOn, toggleMotion]);

  return (
    <LangContext.Provider value={langValue}>
      <MotionContext.Provider value={motionValue}>{children}</MotionContext.Provider>
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <Providers>');
  return ctx;
}

export function useMotion() {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error('useMotion must be used inside <Providers>');
  return ctx;
}
