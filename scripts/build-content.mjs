/**
 * שולף את טקסטי האתר מגיליון Google ומכין מהם קובץ JSON שהאתר קורא בזמן הבנייה.
 * אם השליפה נכשלת (אין אינטרנט, הגיליון לא זמין, פורמט שונה) — הבנייה ממשיכה
 * עם הטקסטים שבתוך הקוד, כדי שהאתר לא יישבר לעולם.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const sourceFile = root + 'content-source.json';
const outFile = root + 'src/generated/content.json';

const write = (payload) => {
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, JSON.stringify(payload, null, 2) + '\n');
};

/** CSV עם תאים שמכילים פסיקים, מרכאות ושבירות שורה. */
const parseCsv = (text) => {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else quoted = false;
      } else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (ch !== '\r') field += ch;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows;
};

/** קישור של Google Drive (או מזהה קובץ) הופך לכתובת תמונה שאפשר להציג באתר. */
const toImageUrl = (value) => {
  const v = (value || '').trim();
  if (!v) return '';
  if (/^https?:\/\//i.test(v) && !/drive\.google\.com|docs\.google\.com/i.test(v)) return v;
  const id =
    v.match(/\/d\/([-\w]{20,})/)?.[1] ||
    v.match(/[?&]id=([-\w]{20,})/)?.[1] ||
    (v.match(/^[-\w]{20,}$/)?.[0] ?? '');
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1400` : '';
};

const main = async () => {
  // CONTENT_SOURCE=off — בנייה שמתעלמת מהגיליון ומשתמשת בטקסטים שבתוך הקוד.
  if (process.env.CONTENT_SOURCE === 'off') {
    write({ source: 'disabled', fields: {} });
    console.log('[content] sheet layer disabled, using the copy in the code');
    return;
  }

  let cfg;
  try {
    cfg = JSON.parse(readFileSync(sourceFile, 'utf8'));
  } catch (err) {
    write({ source: 'fallback', fields: {}, error: 'content-source.json missing' });
    console.warn('[content] no content-source.json, using the copy in the code');
    return;
  }

  const url =
    `https://docs.google.com/spreadsheets/d/${cfg.spreadsheetId}/gviz/tq` +
    `?tqx=out:csv&sheet=${encodeURIComponent(cfg.sheetName)}`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = parseCsv(await res.text());

    const fields = {};
    for (const row of rows.slice(1)) {
      const key = (row[0] ?? '').trim();
      if (!key) continue;
      let he = (row[2] ?? '').trim();
      let en = (row[3] ?? '').trim();
      if (key.endsWith('.image')) {
        const img = toImageUrl(he || en);
        he = img;
        en = img;
      }
      const entry = {};
      if (he) entry.he = he;
      if (en) entry.en = en;
      if (Object.keys(entry).length) fields[key] = entry;
    }

    write({ source: 'sheet', fetchedAt: new Date().toISOString(), fields });
    console.log(`[content] ${Object.keys(fields).length} fields read from the sheet`);
  } catch (err) {
    write({
      source: 'fallback',
      fetchedAt: new Date().toISOString(),
      error: String((err && err.message) || err),
      fields: {},
    });
    console.warn('[content] sheet not reachable, using the copy in the code:', err.message);
  }
};

await main();
