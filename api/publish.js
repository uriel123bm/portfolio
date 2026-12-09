/**
 * נקודת הפרסום. הדף שולח קוד, השרת בודק אותו ומפעיל בנייה מחדש ב-Vercel.
 * שום סוד לא נמצא בקובץ הזה: הקוד, הטוקן ומזהי הפרויקט מגיעים ממשתני הסביבה.
 *
 * שני מסלולים:
 *  1. DEPLOY_HOOK_URL — אם הפרויקט מחובר לריפו GitHub, זו הדרך הנקייה.
 *  2. אחרת — מפעילים בנייה מחדש של הבנייה האחרונה בפרודקשן דרך ה-API.
 */
const json = (res, status, body) => {
  res.statusCode = status;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.end(JSON.stringify(body));
};

const readBody = (req) =>
  new Promise((resolve) => {
    if (req.body && typeof req.body === 'object') return resolve(req.body);
    if (typeof req.body === 'string') {
      try { return resolve(JSON.parse(req.body)); } catch { return resolve({}); }
    }
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; });
    req.on('end', () => {
      try { resolve(JSON.parse(raw || '{}')); } catch { resolve({}); }
    });
    req.on('error', () => resolve({}));
  });

const redeploy = async () => {
  const token = process.env.VERCEL_TOKEN || '';
  const projectId = process.env.VERCEL_PROJECT_ID || '';
  const teamId = process.env.VERCEL_TEAM_ID || '';
  if (!token || !projectId) throw new Error('not_configured');

  const q = `?teamId=${teamId}`;
  const auth = { authorization: `Bearer ${token}` };

  const listRes = await fetch(
    `https://api.vercel.com/v6/deployments?projectId=${projectId}&target=production&limit=1${teamId ? `&teamId=${teamId}` : ''}`,
    { headers: auth },
  );
  if (!listRes.ok) throw new Error(`list_failed_${listRes.status}`);
  const list = await listRes.json();
  const previous = list.deployments?.[0]?.uid;
  if (!previous) throw new Error('no_previous_deployment');

  const createRes = await fetch(`https://api.vercel.com/v13/deployments${q}${teamId ? '&' : '?'}forceNew=1`, {
    method: 'POST',
    headers: { ...auth, 'content-type': 'application/json' },
    body: JSON.stringify({
      name: 'portfolio',
      project: projectId,
      target: 'production',
      deploymentId: previous,
    }),
  });
  const created = await createRes.json().catch(() => ({}));
  if (!createRes.ok) throw new Error(created?.error?.message || `create_failed_${createRes.status}`);
  return { deployment: created.id, url: created.url };
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'method' });

  const expected = process.env.PUBLISH_CODE || '';
  if (!expected) return json(res, 500, { ok: false, error: 'not_configured' });

  const body = await readBody(req);
  if (String(body.code || '').trim() !== expected) return json(res, 401, { ok: false, error: 'bad_code' });

  try {
    const hook = process.env.DEPLOY_HOOK_URL || '';
    if (hook) {
      const r = await fetch(hook, { method: 'POST' });
      if (!r.ok) return json(res, 502, { ok: false, error: 'hook_failed', status: r.status });
      return json(res, 200, { ok: true, mode: 'hook', startedAt: new Date().toISOString() });
    }
    const out = await redeploy();
    return json(res, 200, { ok: true, mode: 'redeploy', ...out, startedAt: new Date().toISOString() });
  } catch (err) {
    return json(res, 502, { ok: false, error: 'publish_failed', detail: String(err.message || err).slice(0, 200) });
  }
}
