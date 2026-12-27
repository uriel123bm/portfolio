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
  /** שורת התוצאה: משפט קצר שאומר מה יצא מהפרויקט */
  outcome: string;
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
    stackLabel: string;
    stack: { label: string; tech: string }[];
    terminal: { cmd: string; out: string; outShort?: string }[];
  };
  intro: { skip: string };
  marquee: string[];
  work: {
    kicker: string;
    title: string;
    headNote: string[];
    live: string;
    repo: string;
    codeLabel: string;
    shotAlt: string;
  };
  projects: Project[];
  about: {
    kicker: string;
    title: string;
    headNote: string[];
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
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
      title: 'אוריאל בן מרקו - Full-Stack | AI Developer',
      description:
        'בוגר תואר ראשון במדעי המחשב ומפתח Full Stack. מפתח אתרים ואפליקציות מקצה לקצה',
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
      lines: ['אוריאל בן מרקו', 'Full-Stack | AI Developer'],
      lead: 'בוגר תואר ראשון במדעי המחשב ומפתח Full Stack ו־AI. עוסק בפיתוח אתרים ואפליקציות מקצה לקצה, משלב האפיון ועד לפריסה בסביבת ייצור. בעבודה על פרויקטים משלב חשיבה עסקית וטכנית, ומטמיע יכולות AI ואוטומציה בהתאם לצורכי המוצר והמשתמשים.',
      cta: 'שליחת הודעה בוואטסאפ',
      secondary: 'לפרויקטים',
      cv: 'קורות חיים',
      status: 'פתוח להזדמנויות בפיתוח תוכנה',
      linksLabel: 'אפשר גם כאן',
      email: 'אימייל',
      proof: [],
      stackLabel: 'איך זה בנוי',
      stack: [
        { label: 'דפדפן', tech: 'React + TypeScript' },
        { label: 'API', tech: 'FastAPI' },
        { label: 'בסיס נתונים', tech: 'PostgreSQL' },
        { label: 'שכבת AI', tech: 'OpenAI' },
      ],
      terminal: [
        { cmd: 'whoami', out: 'Uriel Ben Marko - Full-Stack | AI Developer', outShort: 'Uriel Ben Marko - Full-Stack | AI' },
        { cmd: 'ls ~/projects', out: 'madoro  calorie  together' },
        { cmd: 'cat stack.txt', out: 'React · TypeScript · Python · FastAPI · PostgreSQL' },
      ],
    },
    intro: { skip: 'דלג' },
    marquee: ['React', 'TypeScript', 'Python', 'FastAPI', 'Node.js', 'Django', 'PostgreSQL', 'Docker'],
    work: {
      kicker: '',
      title: 'פרויקטים',
      headNote: ['כל פרויקט כאן עלה לאוויר.', 'מהאפיון והעיצוב, דרך הקוד, ועד לפריסה.'],
      live: 'לראות בפעולה',
      repo: 'קוד ב-GitHub',
      codeLabel: 'מה נבנה',
      shotAlt: 'צילום מסך של הפרויקט',
    },
    projects: [
      {
        id: 'madoro',
        name: 'MADORO - אתר תדמית',
        kind: 'דף נחיתה ללקוח בתחום החשמל',
        featured: true,
        desc: 'אתר עבור MADORO, חברה להתקנת עמדות טעינה לרכב חשמלי. הפרויקט כלל אפיון עסקי, עיצוב, פיתוח, פריסה והקמת תשתית לקידום אורגני.',
        outcome: 'אתר חי ללקוח, ובעל העסק מעדכן אותו בלי לגעת בקוד',
        bullets: [
          'האתר תוכנן בחשיבה עסקית - להפוך התעניינות לפנייה רלוונטית',
          'דפי השירות מסבירים מה MADORO מציעה, והמבקרים יכולים לפנות ישירות ב-WhatsApp במסלול המתאים.',
          'בעל העסק מעדכן את האתר ללא שינוי הקוד.',
          'האתר כולל אימות ב-Google Search Console.',
          'React ו-TypeScript עם Vite',
        ],
        stack: ['React', 'TypeScript', 'Vite', 'GSAP', 'Lenis', 'Puppeteer', 'Google Sheets', 'Google Drive', 'Vercel'],
        live: 'https://madoro-landing.vercel.app/',
        liveLabel: 'לאתר - MADORO',
        image: '/img/projects/madoro.webp',
        image800: '/img/projects/madoro-800.webp',
      },
      {
        id: 'calorie',
        name: 'מחשבון קלוריות, מעקב תזונה ואימונים',
        kind: '',
        desc: 'אפליקציה למעקב תזונה יומי, שפותחה כמוצר עצמאי וניתנת להתקנה בנייד כ-PWA.',
        outcome: 'מוצר חי עם 446 בדיקות אוטומטיות בכל שינוי',
        bullets: [
          'האפליקציה מרכזת מעקב יומי אחר מאזן קלורי והתקדמות אימונים.',
          'חישוב ערכים תזונתיים בעזרת AI.',
          'יעד קלורי לפי שאלון מותאם (BMR/TDEE).',
          'צד לקוח - React וב-TypeScript, השרת ב-FastAPI עם PostgreSQL.',
        ],
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'JWT', 'PWA', 'GitHub Actions', 'Vercel'],
        live: 'https://calorie-calculato.vercel.app/',
        liveLabel: 'לפתיחת האפליקציה',
        repo: 'https://github.com/uriel123bm/Calorie_Calculato',
        repoLabel: 'קוד ב-GitHub',
        // תמונת המוצר המעוצבת שסופקה (1672x941). fit: true מציג אותה בשלמותה
        // בלי חיתוך, על רקע בגוון שלה.
        image: '/img/projects/calorie.webp',
        image800: '/img/projects/calorie-800.webp',
        fit: true,
      },
      {
        id: 'together',
        name: 'Together - יומן משותף',
        kind: 'אפליקציית ווב',
        desc: 'יומן משותף לזוגות או שותפים שמרכז הכל במקום אחד',
        outcome: 'רץ בייצור עם Docker וסנכרון בין בעלי היומן',
        bullets: [
          'ניהול יומן אישי ומשותף, אירועים חוזרים ותזכורות, סנכרון בין בעלי היומן.',
          'הצד הלקוח ב-React ו-TypeScript, השרת ב-FastAPI עם PostgreSQL, ארוז ב-Docker.',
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
      headNote: ['פחות הצהרות, יותר מה שאפשר לבדוק.', 'השכלה, ניסיון בניהול ובהוראה, ועבודה מול לקוחות.'],
      paragraphs: [
        'בוגר תואר ראשון במדעי המחשב.',
        'במהלך הפרויקטים עסקתי בפיתוח מקצה לקצה, אפיון המוצר, בניית ממשקי משתמש ושירותי API, דרך תכנון מסדי נתונים, ועד לפריסת האפליקציות בסביבת ייצור.',
        'במסגרת תוכנית ניצנים הדרכתי סטודנטים ב-Python, ובמשמר בתי המשפט ניהלתי צוות של 15 עובדים.',
        'הניסיון בפיתוח חיזק את היכולת שלי להבין את הצורך שמאחורי כל פיצ\'ר, לתעדף את מה שחשוב למשתמשים ולהוביל פתרון משלב האפיון ועד לשימוש בפועל.',
        'הניסיון בהדרכה ובניהול חיזק את יכולתי להסביר נושאים טכניים בבהירות ולעבוד עם אנשים בעלי רקע מגוון.',
      ],
      facts: [
        {
          label: 'השכלה',
          value:
            'תואר ראשון (B.Sc.) במדעי המחשב, המכללה האקדמית אשקלון\nLinux Admin | RT-College\nML-AI Developer | RT-College',
        },
        { label: 'עבודה עם אנשים', value: 'ממלא מקום מנהל - משמר בתי המשפט' },
        { label: 'שירות ללקוחות', value: 'נותן שירות בתחום הפיתוח אתרים ואוטומציות ללקוחות' },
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
      tagline: 'אוריאל בן מרקו - Full-Stack | AI Developer',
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
      title: 'Uriel Ben Marko - Full-Stack | AI Developer',
      description:
        'A B.Sc. graduate in Computer Science and a Full Stack developer, building sites and applications end to end',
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
      lines: ['Uriel Ben Marko', 'Full-Stack | AI Developer'],
      lead: 'A B.Sc. graduate in Computer Science and a Full Stack and AI developer. Works on sites and applications end to end, from product definition through to deployment in production. On projects, combines business and technical thinking and brings in AI and automation capabilities to fit the product and its users.',
      cta: 'Message me on WhatsApp',
      secondary: 'See projects',
      cv: 'CV',
      status: 'Open to software development opportunities',
      linksLabel: 'Also here',
      email: 'Email',
      proof: [],
      stackLabel: 'How it is built',
      stack: [
        { label: 'Browser', tech: 'React + TypeScript' },
        { label: 'API', tech: 'FastAPI' },
        { label: 'Database', tech: 'PostgreSQL' },
        { label: 'AI layer', tech: 'OpenAI' },
      ],
      terminal: [
        { cmd: 'whoami', out: 'Uriel Ben Marko - Full-Stack | AI Developer', outShort: 'Uriel Ben Marko - Full-Stack | AI' },
        { cmd: 'ls ~/projects', out: 'madoro  calorie  together' },
        { cmd: 'cat stack.txt', out: 'React · TypeScript · Python · FastAPI · PostgreSQL' },
      ],
    },
    intro: { skip: 'Skip' },
    marquee: ['React', 'TypeScript', 'Python', 'FastAPI', 'Node.js', 'Django', 'PostgreSQL', 'Docker'],
    work: {
      kicker: '',
      title: 'Projects',
      headNote: ['Every project here is live.', 'From definition and design, through the code, to deployment.'],
      live: 'See it in action',
      repo: 'Code on GitHub',
      codeLabel: 'What was built',
      shotAlt: 'project screenshot',
    },
    projects: [
      {
        id: 'madoro',
        name: 'MADORO - business website',
        kind: 'Client landing page - electrical sector',
        featured: true,
        desc: 'A site for MADORO, a company that installs EV charging stations. The project covered business definition, design, development, deployment, and setting up the groundwork for organic promotion.',
        outcome: 'A live client site, and the owner updates it without touching code',
        bullets: [
          'The site was designed with business thinking - turning interest into a relevant enquiry.',
          'The service pages explain what MADORO offers, and visitors can contact MADORO directly on WhatsApp through the path that fits.',
          'The business owner updates the site with no code change.',
          'The site includes verification in Google Search Console.',
          'React and TypeScript with Vite',
        ],
        stack: ['React', 'TypeScript', 'Vite', 'GSAP', 'Lenis', 'Puppeteer', 'Google Sheets', 'Google Drive', 'Vercel'],
        live: 'https://madoro-landing.vercel.app/',
        liveLabel: 'Visit MADORO',
        image: '/img/projects/madoro.webp',
        image800: '/img/projects/madoro-800.webp',
      },
      {
        id: 'calorie',
        name: 'Calorie, nutrition and training tracker',
        kind: '',
        desc: 'A daily nutrition tracking app, built as an independent product and installable on a phone as a PWA.',
        outcome: 'A live product with 446 automated tests on every change',
        bullets: [
          'The app brings daily tracking of calorie balance and training progress into one place.',
          'Nutrition values calculated with AI.',
          'A calorie goal from a tailored questionnaire (BMR/TDEE).',
          'Client in React and TypeScript, server in FastAPI with PostgreSQL.',
        ],
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'JWT', 'PWA', 'GitHub Actions', 'Vercel'],
        live: 'https://calorie-calculato.vercel.app/',
        liveLabel: 'Open the app',
        repo: 'https://github.com/uriel123bm/Calorie_Calculato',
        repoLabel: 'Code on GitHub',
        // The designed product shot he supplied (1672x941). fit: true shows it
        // uncropped on a background in its own tone.
        image: '/img/projects/calorie.webp',
        image800: '/img/projects/calorie-800.webp',
        fit: true,
      },
      {
        id: 'together',
        name: 'Together - a shared calendar',
        kind: 'Web app',
        desc: 'A shared calendar for couples or partners that brings everything together in one place.',
        outcome: 'Runs in production with Docker and sync between owners',
        bullets: [
          'Managing a personal and shared calendar, recurring events and reminders, and sync between the calendar owners.',
          'The client in React and TypeScript, the server in FastAPI with PostgreSQL, packaged in Docker.',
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
      headNote: ['Less talk, more that can be checked.', 'Education, management and teaching experience, and client work.'],
      paragraphs: [
        'I hold a B.Sc. in Computer Science.',
        'Across my projects I worked end to end: product definition, building user interfaces and API services, database design, through to deploying the applications in a production environment.',
        'As part of the Nitzanim program I taught students Python, and in the court security unit I managed a team of 15 employees.',
        'The development work sharpened my ability to understand the need behind each feature, to prioritise what matters to users, and to lead a solution from definition through to actual use.',
        'The teaching and management experience sharpened my ability to explain technical subjects clearly and to work with people from a wide range of backgrounds.',
      ],
      facts: [
        {
          label: 'Education',
          value:
            'B.Sc. in Computer Science, Ashkelon Academic College\nLinux Admin | RT-College\nML-AI Developer | RT-College',
        },
        { label: 'Working with people', value: 'Acting manager, court security unit' },
        { label: 'Client work', value: 'Provides services in development, websites and automations to clients' },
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
      tagline: 'Uriel Ben Marko - Full-Stack | AI Developer',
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


/** הטקסטים של האתר חיים בקוד בלבד (שכבת הגיליון הוסרה). */
export const content: Record<Lang, Content> = {
  he: base.he,
  en: base.en,
};

export const isFilled = (value?: string) => Boolean(value && value.trim().length > 0);
