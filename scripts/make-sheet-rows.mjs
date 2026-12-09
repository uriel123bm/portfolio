// Builds the 2D array that seeds the content sheet, from the site's current copy.
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const root = new URL('..', import.meta.url).pathname
execFileSync('npx', ['esbuild', 'src/content.ts', '--format=esm', '--outfile=/tmp/gen-content.mjs', '--log-level=warning'], { cwd: root })
const mod = await import(pathToFileURL('/tmp/gen-content.mjs').href + '?t=' + Date.now())
const C = mod.content

const P = (i) => (c) => c.projects[i]
const spec = [
  ['hero.eyebrow', 'שורת הפתיחה הקטנה מעל הכותרת הגדולה', (c) => c.hero.eyebrow, '2-4 מילים.'],
  ['hero.line1', 'הכותרת הגדולה, שורה ראשונה', (c) => c.hero.lines[0], 'מילים ספורות. היא מוצגת ענק.'],
  ['hero.line2', 'הכותרת הגדולה, שורה שנייה', (c) => c.hero.lines[1] ?? '', 'המשך המשפט מהשורה הראשונה.'],
  ['hero.lead', 'הפסקה שמתחת לכותרת', (c) => c.hero.lead, 'שתיים-שלוש שורות. מה אתה עושה ולמי.'],
  ['hero.cta', 'הטקסט על כפתור הוואטסאפ', (c) => c.hero.cta, 'פעולה, למשל: דברו איתי בוואטסאפ'],
  ['hero.status', 'השורה עם הנקודה הירוקה', (c) => c.hero.status, 'משפט קצר על המצב שלך עכשיו.'],
  ['meta.title', 'כותרת הלשונית בדפדפן', (c) => c.meta.title, 'שם + פורטפוליו.'],
  ['meta.description', 'התיאור שגוגל מציג בתוצאות', (c) => c.meta.description, 'עד 160 תווים.'],
  ['about.title', 'הכותרת של סקשן "עליי"', (c) => c.about.title, 'שתי מילים.'],
  ['about.paragraph1', 'פסקה ראשונה ב"עליי"', (c) => c.about.paragraphs[0] ?? '', 'מי אתה ומה הרקע.'],
  ['about.paragraph2', 'פסקה שנייה ב"עליי"', (c) => c.about.paragraphs[1] ?? '', 'ניסיון, עבודה, מה למדת.'],
  ['contact.title', 'הכותרת של סקשן יצירת קשר', (c) => c.contact.title, 'קריאה לפעולה.'],
  ['contact.lead', 'הפסקה ביצירת קשר', (c) => c.contact.lead, 'מה יקרה אם יכתבו לך.'],
  ['contact.waText', 'ההודעה שמוכנה מראש בוואטסאפ', (c) => c.contact.waText, 'טקסט שיופיע אצל מי שלוחץ.'],
  ['links.linkedin', 'קישור לפרופיל LinkedIn', () => '', 'ריק = לא מוצג באתר.'],
  ['links.cv', 'קישור לקורות חיים (PDF)', () => '', 'ריק = לא מוצג באתר.'],
]
for (let i = 0; i < C.he.projects.length; i++) {
  const n = i + 1
  spec.push(
    [`project${n}.name`, `פרויקט ${n}: שם`, (c) => c.projects[i].name, ''],
    [`project${n}.kind`, `פרויקט ${n}: סוג`, (c) => c.projects[i].kind, 'למשל: אפליקציית ווב'],
    [`project${n}.desc`, `פרויקט ${n}: תיאור`, (c) => c.projects[i].desc, 'מה זה עושה ומה הטכנולוגיות.'],
    [`project${n}.stack`, `פרויקט ${n}: טכנולוגיות (מופרד בפסיק)`, (c) => c.projects[i].stack.join(', '), 'אותו טקסט לשני השפות.'],
    [`project${n}.live`, `פרויקט ${n}: קישור לאתר החי`, (c) => c.projects[i].live ?? '', 'ריק = מסומן "למילוי".'],
    [`project${n}.repo`, `פרויקט ${n}: קישור לקוד`, (c) => c.projects[i].repo ?? '', 'ריק = מסומן "למילוי".'],
    [`project${n}.image`, `פרויקט ${n}: קישור לתמונה`, () => '', 'העלה תמונה לתיקיית התמונות והדבק כאן את הקישור.'],
  )
}

const header = ['key', 'מה זה', 'עברית', 'English', 'טיפ']
const rows = [header, ...spec.map(([key, label, get]) => [
  key, label, String(get(C.he) ?? ''), String(get(C.en) ?? ''), '',
])]
// tips column filled separately so the spec stays readable
const tips = Object.fromEntries(spec.map(([k, , , tip]) => [k, tip]))
for (const r of rows.slice(1)) r[4] = tips[r[0]] ?? ''

writeFileSync('/downloads/sheet-rows.json', JSON.stringify(rows, null, 0))
writeFileSync('/downloads/sheet-rows-pretty.json', JSON.stringify(rows, null, 1))
console.log('rows:', rows.length - 1)
console.log('sample:', JSON.stringify(rows.slice(0, 3), null, 1))
console.log('keys:', rows.slice(1).map((r) => r[0]).join(' '))
