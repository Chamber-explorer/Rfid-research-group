/** Newsletter confirmation (GET /api/confirm?t=..., POST to confirm). GET only shows a button, so mail scanners that open links cannot subscribe anyone. */
const { readToken, page, tokenForm, setUnsubscribed, bodyToken } = require('./_lib.js');

async function handler(req, res) {
  const token = req.method === 'POST' ? bodyToken(req) : String(req.query?.t ?? '');
  const email = readToken(token, 'confirm');
  const bad = () => page(res, 400, 'This link is not valid', 'The confirmation link is invalid or has expired. Please subscribe again from the Contact us page.');
  if (req.method === 'GET') {
    return email
      ? page(res, 200, 'Confirm your subscription', `Confirm that ${email} should receive the RRG newsletter.`, tokenForm('/api/confirm', token, 'Confirm subscription'))
      : bad();
  }
  if (req.method !== 'POST') { res.setHeader?.('Allow', 'GET, POST'); return res.status(405).json({ ok: false, error: 'method' }); }
  if (!email) return bad();
  try {
    await setUnsubscribed(email, false);
  } catch (error) {
    console.error(`confirm: ${String(error.message || error).slice(0, 300)}`);
    return page(res, 502, 'Something went wrong', 'We could not complete your subscription. Please try the link again in a few minutes.');
  }
  return page(res, 200, 'You are subscribed', 'Thank you. Your email address is confirmed and you will receive the RRG newsletter. Every email includes an unsubscribe link.');
}
module.exports = handler;
