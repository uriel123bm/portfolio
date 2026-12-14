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
        { label: '', value: 'MADORO — אתר תדמית באוויר' },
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
      title: 'פרויקטים',
      live: 'לראות בפעולה',
      repo: 'קוד ב-GitHub',
      codeLabel: 'מה נבנה',
      shotAlt: 'צילום מסך של הפרויקט',
    },
    projects: [
      {
        id: 'madoro',
        name: 'MADORO — אתר תדמית',
        kind: 'דף נחיתה ללקוח בתחום החשמל',
        featured: true,
        desc: 'אתר דו־לשוני בעברית ובאנגלית עבור MADORO, חברה להתקנת עמדות טעינה לרכב חשמלי. הפרויקט כלל אפיון עסקי, עיצוב, כתיבת תוכן, פיתוח, פריסה והקמת תשתית לקידום אורגני.',
        bullets: [
          'האתר תוכנן סביב מטרה עסקית ברורה: להפוך התעניינות בשירות לפנייה רלוונטית. דפי השירות מסבירים מה MADORO מציעה, וגלריית ההתקנות מציגה עבודות שבוצעו בפועל.',
          'המבקרים יכולים לפנות ישירות ב־WhatsApp במסלול המתאים להם, התקנה ביתית או פרויקט עסקי. החלוקה נותנת ל-MADORO הקשר כבר בתחילת השיחה ומאפשרת להתאים את המענה לסוג הפנייה.',
          'בעל העסק יכול לעדכן טקסטים ותמונות בגלריה באמצעות Google Sheets ו־Google Drive. העדכונים משולבים באתר בעת הפרסום, ללא צורך בשינוי הקוד. האתר כולל דפים שנוצרים מראש כ־HTML, תמונות WebP מותאמות לגודל המסך, תגיות hreflang לגרסאות השפה, נתונים מובנים על העסק, מפת אתר ואימות ב־Google Search Console.',
        ],
        stack: ['React', 'TypeScript', 'Vite', 'GSAP', 'Lenis', 'Puppeteer', 'Google Sheets', 'Google Drive', 'Vercel'],
        live: 'https://madoro-landing.vercel.app/',
        liveLabel: 'לאתר - MADORO',
        image: '/img/projects/madoro.webp',
        image800: '/img/projects/madoro-800.webp',
      },
      {
        id: 'calorie',
        name: 'מחשבון קלוריות ומעקב תזונתי',
        kind: 'מוצר עצמאי',
        desc: 'אפליקציית ווב בעברית למעקב תזונתי יומי, שפותחה ומתוחזקת מקצה לקצה כמוצר עצמאי.',
        bullets: [
          'האפליקציה מרכזת מעקב יומי אחר קלוריות, חלבון, פחמימות, שומן, שתייה וצעדים, ומציגה התקדמות מול יעד יומי.',
          'מחשבון מתכונים מנתח רכיבים ומחשב ערכים תזונתיים למנה ולמתכון כולו, ויעד קלורי אישי נגזר מנתוני המשתמש ורמת הפעילות (BMR/TDEE).',
          'הצד הלקוח נבנה ב-React וב-TypeScript, השרת ב-FastAPI עם PostgreSQL והתחברות JWT, והאפליקציה נארזת כ-PWA לנייד. הבנייה והבדיקות רצות ב-CI, והפריסה מתבצעת אוטומטית בכל מיזוג.',
        ],
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'JWT', 'PWA', 'GitHub Actions', 'Vercel'],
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
        desc: 'יומן משותף לזוגות, שמרכז במקום אחד משמרות, שיעורים ותוכניות משותפות.',
        bullets: [
          'היומן מנהל אירועים אישיים ומשותפים, אירועים חוזרים ותזכורות, ומתריע על שינויים כדי ששני הצדדים יישארו מסונכרנים.',
          'הצד הלקוח נבנה ב-React וב-TypeScript, השרת ב-FastAPI עם PostgreSQL, ההתראות נשלחות ב-Web Push והאפליקציה רצה ב-Docker.',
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
        'בוגר תואר ראשון במדעי המחשב.',
        'בפיתוח הפרויקטים שלי עסקתי בפיתוח מקצה לקצה, איפיון המוצר, בניית ממשקי משתמש ושירותי API, דרך תכנון מסדי נתונים, ועד לפריסת האפליקציות בסביבת ייצור.',
        'במסגרת ניצנים הדרכתי תלמידים סטודנטים ב־Python, ובמשמר בתי המשפט ניהלתי צוות של 15 עובדים.',
        'הניסיון בפיתוח חיזק את היכולת שלי להבין את הצורך שמאחורי כל פיצ\'ר, לתעדף את מה שחשוב למשתמשים ולהוביל פתרון משלב האפיון ועד לשימוש בפועל.',
        'הניסיון בהדרכה ובניהול חיזק את יכולתי להסביר נושאים טכניים בבהירות ולעבוד עם אנשים בעלי רקע מגוון.',
      ],
      facts: [
        {
          label: 'השכלה',
          value:
            'תואר ראשון (B.Sc.) במדעי המחשב, המכללה האקדמית אשקלון\nלימודי Linux Admin | מכללת RT\nלימודי ML-AI Developer | מכללת RT',
        },
        { label: 'הדרכה', value: 'מדריך Python בתוכנית ניצנים' },
        { label: 'עבודה עם אנשים', value: 'ממלא מקום מנהל - משמר בתי המשפט' },
        { label: 'שירות ללקוחות', value: 'נותן שירות בתחום הפיתוח והאתרים ללקוחות' },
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
        { label: '', value: 'MADORO — a business site in production' },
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
      title: 'Projects',
      live: 'See it in action',
      repo: 'Code on GitHub',
      codeLabel: 'What was built',
      shotAlt: 'project screenshot',
    },
    projects: [
      {
        id: 'madoro',
        name: 'MADORO — business website',
        kind: 'Client landing page - electrical sector',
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
        kind: 'Independent product',
        desc: 'A Hebrew web app for daily nutrition tracking, developed and maintained end to end as an independent product.',
        bullets: [
          'The app brings daily tracking of calories, protein, carbohydrates, fat, water and steps into one place, and shows progress against a daily target.',
          'A recipe calculator analyses ingredients and works out the nutrition values for a serving and for the whole recipe, and a personal calorie target is derived from the user details and activity level (BMR/TDEE).',
          'The client is built in React and TypeScript, the server in FastAPI with PostgreSQL and JWT authentication, and the app ships as a mobile PWA. Builds and tests run in CI, and deployment is automatic on every merge.',
        ],
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'JWT', 'PWA', 'GitHub Actions', 'Vercel'],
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
        desc: 'A shared calendar for couples, bringing shifts, classes and shared plans together in one place.',
        bullets: [
          'The calendar manages personal and shared events, recurring events and reminders, and alerts both sides when something changes so they stay in sync.',
          'The client is built in React and TypeScript, the server in FastAPI with PostgreSQL, notifications are delivered with Web Push, and the app runs in Docker.',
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
        'I hold a B.Sc. in Computer Science.',
        'In my project work I covered development end to end: product definition, building user interfaces and API services, database design, through to deploying the applications in a production environment.',
        'In the Nitzanim program I taught students Python, and in the court security unit I managed a team of 15 employees.',
        'The development work sharpened my ability to understand the need behind each feature, to prioritise what matters to users, and to lead a solution from definition through to actual use.',
        'The teaching and management experience sharpened my ability to explain technical subjects clearly and to work with people from a wide range of backgrounds.',
      ],
      facts: [
        {
          label: 'Education',
          value:
            'B.Sc. in Computer Science, Ashkelon Academic College\nLinux Admin studies | RT College\nML-AI Developer studies | RT College',
        },
        { label: 'Teaching', value: 'Python instructor, Nitzanim program' },
        { label: 'Working with people', value: 'Acting manager, court security unit' },
        { label: 'Client work', value: 'Provides development and website services to clients' },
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


/** הטקסטים של האתר חיים בקוד בלבד (שכבת הגיליון הוסרה). */
export const content: Record<Lang, Content> = {
  he: base.he,
  en: base.en,
};

export const isFilled = (value?: string) => Boolean(value && value.trim().length > 0);
