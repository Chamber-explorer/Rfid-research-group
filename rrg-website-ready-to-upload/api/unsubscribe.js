/** Newsletter unsubscribe (GET /api/unsubscribe?t=... shows a button; POST unsubscribes, also used for one-click List-Unsubscribe). */
const { readToken, page, tokenForm, setUnsubscribed, bodyToken } = require('./_lib.js');

async function handler(req, res) {
  const token = req.method === 'POST' ? (bodyToken(req) || String(req.query?.t ?? '')) : String(req.query?.t ?? '');
  const email = readToken(token, 'unsub');
  const bad = () => page(res, 400, 'This link is not valid', 'The unsubscribe link is invalid. Email marketing@rfidresearchgroup.com and we will remove you.');
  if (req.method === 'GET') {
    return email
      ? page(res, 200, 'Unsubscribe', `Stop sending the RRG newsletter to ${email}?`, tokenForm('/api/unsubscribe', token, 'Unsubscribe'))
      : bad();
  }
  if (req.method !== 'POST') { res.setHeader?.('Allow', 'GET, POST'); return res.status(405).json({ ok: false, error: 'method' }); }
  if (!email) return bad();
  try {
    await setUnsubscribed(email, true);
  } catch (error) {
    console.error(`unsubscribe: ${String(error.message || error).slice(0, 300)}`);
    return page(res, 502, 'Something went wrong', 'We could not unsubscribe you just now. Please try again, or email marketing@rfidresearchgroup.com.');
  }
  return page(res, 200, 'You are unsubscribed', 'You will not receive the RRG newsletter any more.');
}
module.exports = handler;
