/**
 * Shared helpers for the newsletter functions (files starting with "_" are not published as endpoints).
 * Links in emails carry a signed token: base64url(JSON) + "." + HMAC-SHA256. The signing secret is NEWSLETTER_SECRET if set,
 * otherwise it is derived from RESEND_API_KEY (never sent anywhere). Rotating that value invalidates old links.
 */
const crypto = require('node:crypto');

const secret = () => process.env.NEWSLETTER_SECRET || (process.env.RESEND_API_KEY ? `rrg-newsletter:${process.env.RESEND_API_KEY}` : '');
const b64 = (s) => Buffer.from(s).toString('base64url');
const sign = (payload) => crypto.createHmac('sha256', secret()).update(payload).digest('base64url');

/** purpose: "confirm" (expires in 7 days) or "unsub" (no expiry). */
function makeToken(purpose, email, now = Date.now()) {
  const payload = b64(JSON.stringify({ p: purpose, e: email, t: now }));
  return `${payload}.${sign(payload)}`;
}

function readToken(token, purpose, now = Date.now()) {
  if (!secret() || typeof token !== 'string' || token.length > 600) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const good = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (good.length !== given.length || !crypto.timingSafeEqual(good, given)) return null;
  let data;
  try { data = JSON.parse(Buffer.from(payload, 'base64url').toString()); } catch { return null; }
  if (!data || data.p !== purpose || typeof data.e !== 'string') return null;
  if (purpose === 'confirm' && now - Number(data.t) > 7 * 24 * 60 * 60 * 1000) return null;
  return data.e;
}

/** Base address for links in emails. NEWSLETTER_BASE_URL wins; otherwise the host this request came to. */
function baseUrl(req) {
  if (process.env.NEWSLETTER_BASE_URL) return process.env.NEWSLETTER_BASE_URL.replace(/\/+$/, '');
  const host = String(req.headers?.['x-forwarded-host'] || req.headers?.host || '');
  return /^[a-z0-9.-]+(:\d+)?$/i.test(host) ? `https://${host}` : 'https://www.rfidresearchgroup.com';
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** A small black-and-white page, same look as the site, for the confirm and unsubscribe links. */
function page(res, status, title, body, form) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)} | RFID Research Group</title>
<style>body{margin:0;font:18px/1.6 system-ui,-apple-system,"Segoe UI",Arial,sans-serif;color:#111;background:#fff}main{max-width:34rem;margin:0 auto;padding:4rem 1.5rem}h1{font-size:1.75rem;margin:0 0 1rem}p{margin:0 0 1.5rem}button,a.b{display:inline-block;min-height:44px;padding:0 1.5rem;background:#111;color:#fff;border:1px solid #111;border-radius:4px;font:inherit;font-weight:600;cursor:pointer;text-decoration:none;line-height:44px}a.t{color:#111}</style></head><body><main><h1>${esc(title)}</h1><p>${esc(body)}</p>${form || ''}<p style="margin-top:2rem"><a class="t" href="/">Back to rfidresearchgroup.com</a></p></main></body></html>`;
  res.setHeader?.('Content-Type', 'text/html; charset=utf-8');
  res.setHeader?.('Cache-Control', 'no-store');
  res.setHeader?.('X-Robots-Tag', 'noindex');
  return res.status(status).send(html);
}

const tokenForm = (action, token, label) =>
  `<form method="post" action="${action}"><input type="hidden" name="t" value="${esc(token)}"><button type="submit">${esc(label)}</button></form>`;

/** Resend: set a contact's unsubscribed flag. The contact is addressed by email. */
async function setUnsubscribed(email, unsubscribed) {
  const response = await fetch(`https://api.resend.com/contacts/${encodeURIComponent(email)}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ unsubscribed }),
  });
  if (!response.ok) {
    let detail = '';
    try { const a = await response.json(); detail = [a.name, a.message].filter(Boolean).join(': ').slice(0, 300); } catch { /* none */ }
    throw new Error(`Resend answered ${response.status}${detail ? ` (${detail})` : ''}`);
  }
}

/** Both newsletter links work from a browser: GET shows a button, POST (the button, or a mail client's one-click) does the work. */
function bodyToken(req) {
  const b = req.body;
  if (b && typeof b === 'object' && typeof b.t === 'string') return b.t;
  if (typeof b === 'string') { try { return new URLSearchParams(b).get('t') || JSON.parse(b).t; } catch { return null; } }
  return null;
}

module.exports = { makeToken, readToken, baseUrl, page, tokenForm, setUnsubscribed, bodyToken, esc };
