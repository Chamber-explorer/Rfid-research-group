/**
 * Newsletter sign-up (Vercel serverless function, POST /api/subscribe).
 *
 * Adds the visitor to the Resend contact list. Settings come from environment variables in Vercel, never from the page:
 *   RESEND_API_KEY      required. Same key as the contact form.
 *   RESEND_SEGMENT_ID   optional. A Resend segment (list) to add the contact to. Without it the contact is added to
 *                       the account's contacts and can still be mailed with a Broadcast to everyone.
 *
 * Consent: the request must say the visitor ticked the consent box. Unsubscribe: every Broadcast sent from Resend
 * can carry its own unsubscribe link ({{{RESEND_UNSUBSCRIBE_URL}}} in the Broadcast), and Resend then marks the
 * contact unsubscribed and stops mailing them. Spam protection is the same as the contact form: same-site check,
 * hidden field, minimum fill time, format and length checks, and a per-address rate limit (in function memory).
 */
const MIN_FILL_MS = 3000;
const MAX_AGE_MS = 24 * 60 * 60 * 1000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const hits = new Map();

const oneLine = (value) => String(value ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

function tooMany(ip, now) {
  const recent = (hits.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) { hits.set(ip, recent); return true; }
  recent.push(now); hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

async function handler(req, res) {
  const reply = (status, body) => res.status(status).json(body);

  if (req.method === 'GET') {
    return reply(200, { ok: true, deployed: true, configured: Boolean(process.env.RESEND_API_KEY), segment: Boolean(process.env.RESEND_SEGMENT_ID) });
  }
  if (req.method !== 'POST') {
    if (res.setHeader) res.setHeader('Allow', 'GET, POST');
    return reply(405, { ok: false, error: 'method' });
  }

  const origin = String(req.headers?.origin || '');
  let originHost = '';
  try { originHost = new URL(origin).host; } catch { /* leave empty */ }
  const host = String(req.headers?.['x-forwarded-host'] || req.headers?.host || '');
  if (!originHost || originHost !== host) return reply(403, { ok: false, error: 'origin' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }
  if (!body || typeof body !== 'object') return reply(400, { ok: false, error: 'invalid' });

  if (String(body.website ?? '').trim()) return reply(200, { ok: true }); // honeypot: pretend it worked

  const now = Date.now();
  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt) || now - startedAt < MIN_FILL_MS || now - startedAt > MAX_AGE_MS) {
    return reply(400, { ok: false, error: 'timing' });
  }

  const email = oneLine(body.email).toLowerCase();
  if (!email || email.length > 254 || !EMAIL.test(email)) return reply(400, { ok: false, error: 'invalid' });
  if (body.consent !== true) return reply(400, { ok: false, error: 'consent' });

  const ip = String(req.headers?.['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (tooMany(ip, now)) return reply(429, { ok: false, error: 'rate' });

  const key = process.env.RESEND_API_KEY;
  if (!key) { console.error('subscribe: RESEND_API_KEY is not set'); return reply(503, { ok: false, error: 'not-configured' }); }

  const payload = { email, unsubscribed: false };
  if (process.env.RESEND_SEGMENT_ID) payload.segments = [{ id: process.env.RESEND_SEGMENT_ID.trim() }];

  try {
    const response = await fetch('https://api.resend.com/contacts', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      let detail = '';
      try { const a = await response.json(); detail = [a.name, a.message].filter(Boolean).join(': ').slice(0, 300); } catch { /* no body */ }
      // An address that is already on the list is not an error for the visitor, and we do not reveal who is subscribed.
      if (response.status === 409 || /already exist/i.test(detail)) return reply(200, { ok: true });
      console.error(`subscribe: Resend answered ${response.status}${detail ? ` (${detail})` : ''}`);
      return reply(502, { ok: false, error: 'send' });
    }
  } catch (error) {
    console.error(`subscribe: Resend not reachable (${String((error && error.message) || error).slice(0, 200)})`);
    return reply(502, { ok: false, error: 'send' });
  }
  return reply(200, { ok: true });
}

module.exports = handler;
module.exports.hits = hits;
