import generated from './generated/content.json';

export type Lang = 'he' | 'en';

/** קישורים אמיתיים בלבד. מה שריק = עוד לא סופק, והאתר יציג "למילוי" במקום קישור שבור. */
export const LINKS = {
  whatsapp: 'https://wa.me/972524357727',
  email: 'uriel123bm@gmail.com',
  github: 'https://github.com/uriel123bm',
  linkedin: '', // TODO: קישור לפרופיל LinkedIn
  cv: '', // TODO: קישור לקורות חיים (PDF)
};

export type Project = {
  id: string;
  name: string;
  kind: string;
  desc: string;
  stack: string[];
  live?: string;
  repo?: string;
  pending?: string;
  image?: string;
};

export type Content = {
  meta: { title: string; description: string; name: string };
  nav: {
    work: string;
    about: string;
    contact: string;
    cta: string;
    langLabel: string;
    motionOn: string;
    motionOff: string;
    mainLabel: string;
    skip: string;
  };
  hero: {
    eyebrow: string;
    lines: string[];
    lead: string;
    cta: string;
    secondary: string;
    status: string;
  };
  marquee: string[];
  work: {
    kicker: string;
    title: string;
    note: string;
    live: string;
    repo: string;
    pendingLabel: string;
    pending: string;
    shotPlaceholder: string;
    shotAlt: string;
  };
  projects: Project[];
  about: { kicker: string; title: string; paragraphs: string[]; facts: { label: string; value: string }[] };
  contact: { kicker: string; title: string; lead: string; cta: string; waText: string; emailLabel: string; note: string };
  footer: { links: string; a11yTitle: string; a11y: string; built: string; rights: string; toTop: string };
};

const base: Record<Lang, Content> = {
  he: {
    meta: {
      title: 'אוריאל בן מרקו — פורטפוליו',
      description:
        'אוריאל בן מרקו — בוגר מדעי המחשב (התמחות AI), בונה אפליקציות ווב מקצה לקצה ב-React, TypeScript ו-Python.',
      name: 'אוריאל בן מרקו',
    },
    nav: {
      work: 'עבודות',
      about: 'עליי',
      contact: 'צור קשר',
      cta: 'וואטסאפ',
      langLabel: 'החלפת שפה',
      motionOn: 'הפעלת אנימציות',
      motionOff: 'עצירת אנימציות',
      mainLabel: 'ניווט ראשי',
      skip: 'דלג לתוכן',
    },
    hero: {
      eyebrow: 'פורטפוליו · 2026',
      lines: ['בונה אפליקציות', 'ווב מקצה לקצה.'],
      lead: 'בוגר מדעי המחשב עם התמחות ב-AI. React ו-TypeScript בצד הלקוח, Python בצד השרת, ומוצר שלם שעולה לאוויר: מהמסך הראשון ועד הדאטהבייס.',
      cta: 'דברו איתי בוואטסאפ',
      secondary: 'לעבודות',
      status: 'מחפש תפקיד ראשון בפיתוח',
    },
    marquee: ['React', 'TypeScript', 'Python', 'FastAPI', 'Node.js', 'Django', 'PostgreSQL', 'Docker'],
    work: {
      kicker: 'עבודות נבחרות',
      title: 'דברים שבניתי',
      note: 'כל פרויקט כאן אמיתי. מה שמקושר מוביל לאתר חי או לריפו, ומה שעוד אין לו קישור מסומן "למילוי".',
      live: 'לאתר החי',
      repo: 'קוד ב-GitHub',
      pendingLabel: 'למילוי',
      pending: 'קישור יתווסף',
      shotPlaceholder: 'מקום לצילום מסך של הפרויקט',
      shotAlt: 'צילום מסך של הפרויקט',
    },
    projects: [
      {
        id: 'calorie',
        name: 'מחשבון קלוריות',
        kind: 'אפליקציית ווב',
        desc: 'אפליקציית תזונה בעברית עם מעקב יומי אחרי קלוריות, חלבון, מים וצעדים, מחשבון מתכונים שמזהה ערכים תזונתיים אוטומטית, ותוכנית קלוריות אישית לפי BMR/TDEE. React ו-TypeScript בצד הלקוח, FastAPI בשרת, התחברות עם JWT, ו-PWA שעובד גם בנייד.',
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
        live: 'https://calorie-calculato.vercel.app/',
        repo: 'https://github.com/uriel123bm/Calorie_Calculato',
      },
      {
        id: 'together',
        name: 'Together — יומן לזוגות',
        kind: 'מוצר חי',
        desc: 'יומן משותף לזוגות שמרכז במקום אחד משמרות, שיעורים ותוכניות משותפות. ניהול אירועים אישיים ומשותפים, אירועים חוזרים, תזכורות והתראות על שינויים. React ו-TypeScript בצד הלקוח, FastAPI ו-PostgreSQL בשרת, Web Push להתראות, והכול ארוז ב-Docker.',
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'Web Push'],
        live: 'https://togetherapp.ddnsfree.com',
        // TODO: הריפו של הפרויקט פרטי. כשיהיה ציבורי מוסיפים כאן repo.
      },
      {
        id: 'faces',
        name: 'זיהוי פנים',
        kind: 'פרויקט בצוות',
        desc: 'מערכת לזיהוי פנים ב-Python ו-Django, שפיתחתי והובלתי בצוות של ארבעה סטודנטים.',
        stack: ['Python', 'Django'],
        pending: 'וידאו או קישור לריפו',
      },
    ],
    about: {
      kicker: 'עליי',
      title: 'מי אני',
      paragraphs: [
        'בוגר B.Sc. במדעי המחשב עם התמחות בפיתוח AI, במכללה האקדמית אשקלון. את רוב מה שאני יודע עשיתי בפרויקטים: React בצד הלקוח, Python בצד השרת, ו-Docker ו-MongoDB בדרך.',
        'במקביל ללימודים לימדתי Python בתוכנית ניצנים, ועבדתי כממלא מקום קצין מתקן במשמר בתי המשפט עם צוות של 15 אנשים. ללמד אנשים זה מה שלימד אותי להסביר קוד.',
      ],
      facts: [
        { label: 'השכלה', value: 'B.Sc. מדעי המחשב, התמחות AI — המכללה האקדמית אשקלון' },
        { label: 'הוראה', value: 'מדריך Python, תוכנית ניצנים (2024–2026)' },
        { label: 'עכשיו', value: 'מחפש תפקיד ראשון בפיתוח תוכנה' },
        { label: 'כלים', value: 'React · TypeScript · Python · Node.js · Docker' },
      ],
    },
    contact: {
      kicker: 'צור קשר',
      title: 'בואו נדבר',
      lead: 'מחפשים מפתח ג\'וניור, רוצים להתייעץ על פרויקט, או סתם לשאול שאלה? הוואטסאפ פתוח.',
      cta: 'שלחו הודעה בוואטסאפ',
      waText: 'היי אוריאל, הגעתי מהפורטפוליו',
      emailLabel: 'אימייל',
      note: 'עונה בדרך כלל באותו יום.',
    },
    footer: {
      links: 'קישורים',
      a11yTitle: 'הצהרת נגישות',
      a11y:
        'האתר נבנה כדי לעבוד עם קורא מסך, ניווט במקלדת וניגודיות תקינה, ומכבד את הגדרת "צמצום תנועה" של מערכת ההפעלה. נתקלתם בבעיה? כתבו לי ואתקן.',
      built: 'נבנה עם Vite, React, TypeScript ו-GSAP',
      rights: 'כל הזכויות שמורות',
      toTop: 'חזרה למעלה',
    },
  },
  en: {
    meta: {
      title: 'Uriel Ben Marko — Portfolio',
      description:
        'Uriel Ben Marko — Computer Science graduate (AI specialization) building web apps end to end with React, TypeScript and Python.',
      name: 'Uriel Ben Marko',
    },
    nav: {
      work: 'Work',
      about: 'About',
      contact: 'Contact',
      cta: 'WhatsApp',
      langLabel: 'Switch language',
      motionOn: 'Turn animations on',
      motionOff: 'Turn animations off',
      mainLabel: 'Main navigation',
      skip: 'Skip to content',
    },
    hero: {
      eyebrow: 'Portfolio · 2026',
      lines: ['I build web apps', 'end to end.'],
      lead: 'Computer Science graduate with an AI specialization. React and TypeScript on the client, Python on the server, and a whole product that actually ships: from the first screen to the database.',
      cta: 'Message me on WhatsApp',
      secondary: 'See the work',
      status: 'Looking for a first developer role',
    },
    marquee: ['React', 'TypeScript', 'Python', 'FastAPI', 'Node.js', 'Django', 'PostgreSQL', 'Docker'],
    work: {
      kicker: 'Selected work',
      title: 'Things I built',
      note: 'Every project here is real. What is linked goes to a live site or a repo, and anything still missing a link is marked "to add".',
      live: 'Live site',
      repo: 'Code on GitHub',
      pendingLabel: 'To add',
      pending: 'Link coming',
      shotPlaceholder: 'Screenshot goes here',
      shotAlt: 'project screenshot',
    },
    projects: [
      {
        id: 'calorie',
        name: 'Calorie Calculator',
        kind: 'Web app',
        desc: 'A Hebrew nutrition app with a daily tracker for calories, protein, water and steps, a recipe calculator that resolves nutrition values automatically, and a personal calorie plan from BMR/TDEE. React and TypeScript on the client, FastAPI on the server, JWT auth, and a PWA that works on mobile.',
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
        live: 'https://calorie-calculato.vercel.app/',
        repo: 'https://github.com/uriel123bm/Calorie_Calculato',
      },
      {
        id: 'together',
        name: 'Together — a calendar for couples',
        kind: 'Live product',
        desc: 'A shared calendar for couples that puts shifts, classes and shared plans in one place. Personal and shared events, recurring events, reminders and change notifications. React and TypeScript on the client, FastAPI and PostgreSQL on the server, Web Push for notifications, all of it running in Docker.',
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'Web Push'],
        live: 'https://togetherapp.ddnsfree.com',
        // TODO: the project repo is private. Add repo here once it is public.
      },
      {
        id: 'faces',
        name: 'Face Recognition',
        kind: 'Team project',
        desc: 'A face recognition system in Python and Django that I built and led with a team of four students.',
        stack: ['Python', 'Django'],
        pending: 'Video or repo link',
      },
    ],
    about: {
      kicker: 'About',
      title: 'Who I am',
      paragraphs: [
        'B.Sc. in Computer Science with a specialization in AI development, from Ashkelon Academic College. Most of what I know came from building things: React on the client, Python on the server, Docker and MongoDB along the way.',
        'Alongside my degree I taught Python in the Nitzanim program, and worked as an acting facility officer at the Israeli Court Guard with a team of 15 people. Teaching is what taught me to explain code.',
      ],
      facts: [
        { label: 'Education', value: 'B.Sc. Computer Science, AI specialization — Ashkelon Academic College' },
        { label: 'Teaching', value: 'Python instructor, Nitzanim program (2024–2026)' },
        { label: 'Now', value: 'Looking for a first software role' },
        { label: 'Tools', value: 'React · TypeScript · Python · Node.js · Docker' },
      ],
    },
    contact: {
      kicker: 'Contact',
      title: 'Let\'s talk',
      lead: 'Hiring a junior developer, need a second opinion on a project, or just have a question? WhatsApp is open.',
      cta: 'Send a WhatsApp message',
      waText: 'Hi Uriel, I found you through your portfolio',
      emailLabel: 'Email',
      note: 'Usually replies the same day.',
    },
    footer: {
      links: 'Links',
      a11yTitle: 'Accessibility statement',
      a11y:
        'This site is built to work with screen readers, keyboard navigation and proper contrast, and it respects the operating system\'s reduce-motion setting. Found a problem? Write to me and I will fix it.',
      built: 'Built with Vite, React, TypeScript and GSAP',
      rights: 'All rights reserved',
      toTop: 'Back to top',
    },
  },
};


/* ---- שכבת תוכן מגיליון Google -------------------------------------------
 * כל ערך שהתקבל מהגיליון מחליף את ברירת המחדל שמעל.
 * תא ריק בגיליון = נשאר הטקסט המקורי, כדי שהאתר לא יציג שורה ריקה.
 * אם שליפת הגיליון נכשלה בזמן הבנייה, כל הערכים נשארים כמו שהם.
 */
type GenField = { he?: string; en?: string };
type Gen = { source?: string; fetchedAt?: string; fields?: Record<string, GenField> };

const gen = (generated as Gen) ?? {};
const genFields = gen.fields ?? {};

const fromSheet = (key: string, lang: Lang): string => (genFields[key]?.[lang] ?? '').trim();

const pick = (key: string, lang: Lang, fallback: string): string => fromSheet(key, lang) || fallback;

const pickShared = (key: string, fallback: string): string => {
  const field = genFields[key];
  return ((field?.he ?? '').trim() || (field?.en ?? '').trim()) || fallback;
};

LINKS.linkedin = pickShared('links.linkedin', LINKS.linkedin);
LINKS.cv = pickShared('links.cv', LINKS.cv);

const withOverrides = (lang: Lang): Content => {
  const c: Content = structuredClone(base[lang]);
  c.hero.eyebrow = pick('hero.eyebrow', lang, c.hero.eyebrow);
  c.hero.lines = [
    pick('hero.line1', lang, c.hero.lines[0]),
    pick('hero.line2', lang, c.hero.lines[1] ?? ''),
  ];
  c.hero.lead = pick('hero.lead', lang, c.hero.lead);
  c.hero.cta = pick('hero.cta', lang, c.hero.cta);
  c.hero.status = pick('hero.status', lang, c.hero.status);
  c.meta.title = pick('meta.title', lang, c.meta.title);
  c.meta.description = pick('meta.description', lang, c.meta.description);
  c.about.title = pick('about.title', lang, c.about.title);
  c.about.paragraphs = [
    pick('about.paragraph1', lang, c.about.paragraphs[0] ?? ''),
    pick('about.paragraph2', lang, c.about.paragraphs[1] ?? ''),
  ].filter((p) => p.trim().length > 0);
  c.contact.title = pick('contact.title', lang, c.contact.title);
  c.contact.lead = pick('contact.lead', lang, c.contact.lead);
  c.contact.waText = pick('contact.waText', lang, c.contact.waText);
  c.projects = c.projects.map((project, index) => {
    const n = index + 1;
    const stack = pickShared(`project${n}.stack`, project.stack.join(', '));
    return {
      ...project,
      name: pick(`project${n}.name`, lang, project.name),
      kind: pick(`project${n}.kind`, lang, project.kind),
      desc: pick(`project${n}.desc`, lang, project.desc),
      stack: stack.split(',').map((tool) => tool.trim()).filter(Boolean),
      live: pickShared(`project${n}.live`, project.live ?? '') || undefined,
      repo: pickShared(`project${n}.repo`, project.repo ?? '') || undefined,
      image: pickShared(`project${n}.image`, project.image ?? '') || undefined,
    };
  });
  return c;
};

export const content: Record<Lang, Content> = {
  he: withOverrides('he'),
  en: withOverrides('en'),
};

/** מאיפה הגיעו הטקסטים בבנייה הזאת: sheet או fallback. */
export const contentSource = { source: gen.source ?? 'none', fetchedAt: gen.fetchedAt ?? '' };

export const isFilled = (value?: string) => Boolean(value && value.trim().length > 0);
