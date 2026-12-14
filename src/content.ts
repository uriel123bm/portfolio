import generated from './generated/content.json';

export type Lang = 'he' | 'en';

/** קישורים אמיתיים בלבד. מה שריק = עוד לא סופק, והאתר פשוט לא יציג אותו. */
export const LINKS = {
  whatsapp: 'https://wa.me/972524357727',
  email: 'uriel123bm@gmail.com',
  github: 'https://github.com/uriel123bm',
  linkedin: 'https://www.linkedin.com/in/uriel-ben-marko/',
  cv: '/cv.pdf',
};

export type Project = {
  id: string;
  name: string;
  kind: string;
  desc: string;
  bullets?: string[];
  stack: string[];
  live?: string;
  liveLabel?: string;
  repo?: string;
  repoLabel?: string;
  image?: string;
  image800?: string;
  /** תמונת מוצר מעוצבת שרואים בשלמותה, בלי חיתוך */
  fit?: boolean;
  /** צילום אמיתי מהמוצר, מוצג מתחת לתמונה הראשית כהוכחה */
  proof?: { src: string; srcSmall: string; label: string; alt: string };
  featured?: boolean;
};

export type Content = {
  meta: { title: string; description: string; name: string };
  nav: {
    work: string;
    about: string;
    contact: string;
    cta: string;
    menu: string;
    close: string;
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
    cv: string;
    status: string;
    linksLabel: string;
    email: string;
    proof: { label: string; value: string }[];
    terminal: { cmd: string; out: string }[];
  };
  intro: { skip: string };
  marquee: string[];
  work: {
    kicker: string;
    title: string;
    live: string;
    repo: string;
    clientLabel: string;
    codeLabel: string;
    shotAlt: string;
  };
  projects: Project[];
  about: { kicker: string; title: string; paragraphs: string[]; facts: { label: string; value: string }[] };
  contact: { kicker: string; title: string; lead: string; cta: string; waText: string; emailLabel: string; note: string };
  footer: {
    tagline: string;
    links: string;
    a11yTitle: string;
    a11y: string;
    built: string;
    rights: string;
    toTop: string;
  };
};

const base: Record<Lang, Content> = {
  he: {
    meta: {
      title: 'אוריאל בן מרקו | מפתח Full-Stack',
      description:
        'אוריאל בן מרקו, מפתח Full-Stack. בוגר תואר ראשון במדעי המחשב. פיתוח אתרים ואפליקציות ווב מקצה לקצה: React ו-TypeScript בצד הלקוח, Python, מסדי נתונים ופריסה.',
      name: 'אוריאל בן מרקו',
    },
    nav: {
      work: 'פרויקטים',
      about: 'אודות',
      contact: 'יצירת קשר',
      cta: 'וואטסאפ',
      menu: 'תפריט',
      close: 'סגירת תפריט',
      langLabel: 'החלפת שפה',
      motionOn: 'הפעלת אנימציות',
      motionOff: 'עצירת אנימציות',
      mainLabel: 'ניווט ראשי',
      skip: 'דלג לתוכן',
    },
    hero: {
      eyebrow: '',
      lines: ['אוריאל בן מרקו', 'מפתח Full-Stack'],
      lead: 'בוגר תואר ראשון במדעי המחשב ומפתח Full Stack. מפתח אתרים ואפליקציות מקצה לקצה, מבניית ממשקי משתמש ב־React וב־TypeScript, דרך פיתוח שירותי API ב־Python ועבודה עם מסדי נתונים, ועד לפריסה בסביבת ייצור',
      cta: 'שליחת הודעה בוואטסאפ',
      secondary: 'לפרויקטים',
      cv: 'קורות חיים',
      status: 'פתוח להזדמנויות בפיתוח תוכנה',
      linksLabel: 'אפשר גם כאן',
      email: 'אימייל',
      proof: [
        { label: 'פרויקט דגל', value: 'MADORO — אתר תדמית באוויר' },
        { label: 'פרויקטים באוויר', value: 'שלושה שאפשר לפתוח עכשיו' },
        { label: 'הדרכה', value: 'מדריך Python בתוכנית ניצנים' },
      ],
      terminal: [
        { cmd: 'whoami', out: 'Uriel Ben Marko — full-stack developer' },
        { cmd: 'ls ~/projects', out: 'madoro  calorie  together' },
        { cmd: 'cat stack.txt', out: 'React · TypeScript · Python · FastAPI · PostgreSQL' },
      ],
    },
    intro: { skip: 'דלג' },
    marquee: ['React', 'TypeScript', 'Python', 'FastAPI', 'Node.js', 'Django', 'PostgreSQL', 'Docker'],
    work: {
      kicker: '',
      title: 'פרויקטים נבחרים',
      live: 'לראות בפעולה',
      repo: 'קוד ב-GitHub',
      clientLabel: 'פרויקט דגל',
      codeLabel: 'מה נבנה',
      shotAlt: 'צילום מסך של הפרויקט',
    },
    projects: [
      {
        id: 'madoro',
        name: 'MADORO — אתר תדמית',
        kind: 'פרויקט דגל',
        featured: true,
        desc: 'אתר דו־לשוני בעברית ובאנגלית עבור MADORO, חברה להתקנת עמדות טעינה לרכב חשמלי. הפרויקט כלל אפיון עסקי, עיצוב, כתיבת תוכן, פיתוח, פריסה והקמת תשתית לקידום אורגני.',
        bullets: [
          'האתר תוכנן סביב מטרה עסקית ברורה: להפוך התעניינות בשירות לפנייה רלוונטית. דפי השירות מסבירים מה MADORO מציעה, וגלריית ההתקנות מציגה עבודות שבוצעו בפועל.',
          'המבקרים יכולים לפנות ישירות ב־WhatsApp במסלול המתאים להם, התקנה ביתית או פרויקט עסקי. החלוקה נותנת ל-MADORO הקשר כבר בתחילת השיחה ומאפשרת להתאים את המענה לסוג הפנייה.',
          'בעל העסק יכול לעדכן טקסטים ותמונות בגלריה באמצעות Google Sheets ו־Google Drive. העדכונים משולבים באתר בעת הפרסום, ללא צורך בשינוי הקוד. האתר כולל דפים שנוצרים מראש כ־HTML, תמונות WebP מותאמות לגודל המסך, תגיות hreflang לגרסאות השפה, נתונים מובנים על העסק, מפת אתר ואימות ב־Google Search Console.',
        ],
        stack: ['React', 'TypeScript', 'Vite', 'GSAP', 'Lenis', 'Puppeteer', 'Google Sheets', 'Google Drive', 'Vercel'],
        live: 'https://madoro-landing.vercel.app/',
        liveLabel: 'לאתר מדורו',
        image: '/img/projects/madoro.webp',
        image800: '/img/projects/madoro-800.webp',
      },
      {
        id: 'calorie',
        name: 'מחשבון קלוריות ומעקב תזונתי',
        kind: 'מוצר שלי',
        desc: 'פיתחתי אפליקציה בעברית למעקב יומי אחר קלוריות, חלבון, שתייה וצעדים. היא מחשבת ערכים תזונתיים למתכונים ומציעה יעד קלורי אישי לפי נתוני המשתמש ורמת הפעילות שלו.',
        bullets: [
          'React ו-TypeScript בצד הלקוח, FastAPI ו-PostgreSQL בשרת, התחברות JWT ו-PWA לנייד',
          'חישוב ערכים תזונתיים: מאגר מקומי, Open Food Facts ונפילה ל-AI',
          'CI על GitHub, בדיקות אוטומטיות ודיפלוי אוטומטי בכל מיזוג',
        ],
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'PWA'],
        live: 'https://calorie-calculato.vercel.app/',
        liveLabel: 'לפתיחת האפליקציה',
        repo: 'https://github.com/uriel123bm/Calorie_Calculato',
        repoLabel: 'קוד ב-GitHub',
        // צילום אמיתי מהאפליקציה. כשתמונת המוצר המעוצבת תהיה זמינה: image/image800
        // אל calorie-product.webp, ומוסיפים fit: true כדי להציג אותה בשלמותה.
        image: '/img/projects/calorie.webp',
        image800: '/img/projects/calorie-800.webp',
      },
      {
        id: 'together',
        name: 'Together — יומן משותף לזוגות',
        kind: 'אפליקציית ווב',
        desc: 'פיתחתי יומן שמאפשר לבני זוג לתאם משמרות, שיעורים ותוכניות משותפות במקום אחד. היומן תומך באירועים אישיים ומשותפים, באירועים חוזרים, בתזכורות ובהתראות על שינויים.',
        bullets: [
          'אירועים אישיים ומשותפים, אירועים חוזרים ותזכורות',
          'React ו-TypeScript בצד הלקוח, FastAPI ו-PostgreSQL בשרת, Web Push והרצה ב-Docker',
        ],
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'Web Push'],
        live: 'https://togetherapp.ddnsfree.com',
        liveLabel: 'לאתר Together',
        image: '/img/projects/together.webp',
        image800: '/img/projects/together-800.webp',
      },
    ],
    about: {
      kicker: '',
      title: 'אודות',
      paragraphs: [
        'אני בוגר תואר ראשון במדעי המחשב מהמכללה האקדמית אשקלון. בפרויקטים שלי פיתחתי ממשקי משתמש, שירותי API ומסדי נתונים, והעליתי את האפליקציות לשימוש בפועל.',
        'הדרכתי תלמידים ב-Python במסגרת תוכנית ניצנים, ובמשמר בתי המשפט ניהלתי צוות של 15 עובדים. ההדרכה וניהול הצוות חיזקו את היכולת שלי להסביר נושאים טכניים בצורה ברורה ולעבוד עם אנשים בעלי רקע שונה.',
      ],
      facts: [
        { label: 'השכלה', value: 'תואר ראשון (B.Sc.) במדעי המחשב, המכללה האקדמית אשקלון' },
        { label: 'הדרכה', value: 'מדריך Python בתוכנית ניצנים' },
        { label: 'עבודה עם אנשים', value: 'ממלא מקום קצין מתקן, משמר בתי המשפט — צוות של 15' },
        { label: 'פרויקט דגל', value: 'MADORO — אתר תדמית באוויר' },
        { label: 'טכנולוגיות', value: 'React · TypeScript · Python · FastAPI · Node.js · PostgreSQL · Docker' },
      ],
    },
    contact: {
      kicker: '',
      title: 'יצירת קשר',
      lead: 'להזדמנויות בתחום פיתוח התוכנה, לשיתופי פעולה או לשאלות על הפרויקטים, אפשר לפנות אליי במייל או בוואטסאפ.',
      cta: 'שליחת הודעה בוואטסאפ',
      waText: 'היי אוריאל, הגעתי מהפורטפוליו',
      emailLabel: 'שליחת מייל',
      note: '',
    },
    footer: {
      tagline: 'אוריאל בן מרקו | מפתח Full-Stack',
      links: 'קישורים',
      a11yTitle: 'הצהרת נגישות',
      a11y:
        'האתר נבנה כדי לעבוד עם קורא מסך, ניווט במקלדת וניגודיות תקינה, ומכבד את הגדרת "צמצום תנועה" של מערכת ההפעלה. נתקלתם בבעיה? כתבו לי ואתקן.',
      built: '',
      rights: 'כל הזכויות שמורות',
      toTop: 'חזרה למעלה',
    },
  },
  en: {
    meta: {
      title: 'Uriel Ben Marko | Full-Stack Developer',
      description:
        'Uriel Ben Marko, full-stack developer. B.Sc. in Computer Science. Websites and web apps end to end: React and TypeScript on the client, Python services, databases and deployment.',
      name: 'Uriel Ben Marko',
    },
    nav: {
      work: 'Projects',
      about: 'About',
      contact: 'Contact',
      cta: 'WhatsApp',
      menu: 'Menu',
      close: 'Close menu',
      langLabel: 'Switch language',
      motionOn: 'Turn animations on',
      motionOff: 'Turn animations off',
      mainLabel: 'Main navigation',
      skip: 'Skip to content',
    },
    hero: {
      eyebrow: '',
      lines: ['Uriel Ben Marko', 'Full-Stack Developer'],
      lead: 'A B.Sc. graduate in Computer Science and a Full Stack developer, building sites and applications end to end: from React and TypeScript user interfaces, through Python API services and databases, to deployment in production.',
      cta: 'Message me on WhatsApp',
      secondary: 'See projects',
      cv: 'CV',
      status: 'Open to software development opportunities',
      linksLabel: 'Also here',
      email: 'Email',
      proof: [
        { label: 'Featured project', value: 'MADORO — a business site in production' },
        { label: 'Live projects', value: 'Three you can open right now' },
        { label: 'Teaching', value: 'Python instructor, Nitzanim program' },
      ],
      terminal: [
        { cmd: 'whoami', out: 'Uriel Ben Marko — full-stack developer' },
        { cmd: 'ls ~/projects', out: 'madoro  calorie  together' },
        { cmd: 'cat stack.txt', out: 'React · TypeScript · Python · FastAPI · PostgreSQL' },
      ],
    },
    intro: { skip: 'Skip' },
    marquee: ['React', 'TypeScript', 'Python', 'FastAPI', 'Node.js', 'Django', 'PostgreSQL', 'Docker'],
    work: {
      kicker: '',
      title: 'Selected Projects',
      live: 'See it in action',
      repo: 'Code on GitHub',
      clientLabel: 'Featured project',
      codeLabel: 'What was built',
      shotAlt: 'project screenshot',
    },
    projects: [
      {
        id: 'madoro',
        name: 'MADORO — business website',
        kind: 'Featured project',
        featured: true,
        desc: 'A bilingual site in Hebrew and English for MADORO, a company that installs EV charging stations. The project covered business definition, design, copywriting, development, deployment, and setting up the groundwork for organic promotion.',
        bullets: [
          'The site was designed around a clear business goal: turning interest in the service into a relevant enquiry. The service pages explain what MADORO offers, and the installation gallery shows work that was actually carried out.',
          'Visitors can contact MADORO directly on WhatsApp through the path that fits them, a home installation or a business project. That split gives MADORO context at the start of the conversation and lets the response match the type of enquiry.',
          'The business owner can update texts and gallery images through Google Sheets and Google Drive. The updates are built into the site at publish time, with no code change. The site includes pages generated in advance as HTML, WebP images sized to the screen, hreflang tags for the language versions, structured data about the business, a sitemap, and verification in Google Search Console.',
        ],
        stack: ['React', 'TypeScript', 'Vite', 'GSAP', 'Lenis', 'Puppeteer', 'Google Sheets', 'Google Drive', 'Vercel'],
        live: 'https://madoro-landing.vercel.app/',
        liveLabel: 'Visit MADORO',
        image: '/img/projects/madoro.webp',
        image800: '/img/projects/madoro-800.webp',
      },
      {
        id: 'calorie',
        name: 'Calorie and nutrition tracker',
        kind: 'My own product',
        desc: "I built a Hebrew app for tracking calories, protein, water and steps every day. It calculates the nutrition values of recipes and suggests a personal calorie target from the user's details and activity level.",
        bullets: [
          'React and TypeScript on the client, FastAPI and PostgreSQL on the server, JWT auth and a PWA for mobile',
          'Nutrition lookup: a local dataset, Open Food Facts, and an AI fallback',
          'GitHub CI, automated tests, and an automatic deploy on every merge',
        ],
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'PWA'],
        live: 'https://calorie-calculato.vercel.app/',
        liveLabel: 'Open the app',
        repo: 'https://github.com/uriel123bm/Calorie_Calculato',
        repoLabel: 'Code on GitHub',
        // Real capture of the app. When the designed product shot is available: point
        // image/image800 at calorie-product.webp and add fit: true to show it uncropped.
        image: '/img/projects/calorie.webp',
        image800: '/img/projects/calorie-800.webp',
      },
      {
        id: 'together',
        name: 'Together — a shared calendar for couples',
        kind: 'Web app',
        desc: 'I built a calendar that lets couples coordinate shifts, classes and shared plans in one place. It supports personal and shared events, recurring events, reminders and alerts when something changes.',
        bullets: [
          'Personal and shared events, recurring events and reminders',
          'React and TypeScript on the client, FastAPI and PostgreSQL on the server, Web Push, running in Docker',
        ],
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'Web Push'],
        live: 'https://togetherapp.ddnsfree.com',
        liveLabel: 'Visit Together',
        image: '/img/projects/together.webp',
        image800: '/img/projects/together-800.webp',
      },
    ],
    about: {
      kicker: '',
      title: 'About',
      paragraphs: [
        'I hold a B.Sc. in Computer Science from Ashkelon Academic College. In my projects I built user interfaces, API services and databases, and took the apps through to real use.',
        'I taught Python to students in the Nitzanim program, and in the court security unit I managed a team of 15. Teaching and managing a team sharpened my ability to explain technical work clearly and to work with people from different backgrounds.',
      ],
      facts: [
        { label: 'Education', value: 'B.Sc. in Computer Science, Ashkelon Academic College' },
        { label: 'Teaching', value: 'Python instructor, Nitzanim program' },
        { label: 'Working with people', value: 'Acting facility officer, court security unit — a team of 15' },
        { label: 'Featured project', value: 'MADORO — a business site in production' },
        { label: 'Technologies', value: 'React · TypeScript · Python · FastAPI · Node.js · PostgreSQL · Docker' },
      ],
    },
    contact: {
      kicker: '',
      title: 'Contact',
      lead: 'For software development opportunities, collaborations or questions about the projects, email or WhatsApp.',
      cta: 'Send a WhatsApp message',
      waText: 'Hi Uriel, I found you through your portfolio',
      emailLabel: 'Send an email',
      note: '',
    },
    footer: {
      tagline: 'Uriel Ben Marko | Full-Stack Developer',
      links: 'Links',
      a11yTitle: 'Accessibility statement',
      a11y:
        'This site is built to work with a screen reader, keyboard navigation and proper contrast, and it respects the operating system\'s reduced-motion setting. Found a problem? Write to me and I will fix it.',
      built: '',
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
