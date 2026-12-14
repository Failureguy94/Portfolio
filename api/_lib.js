// Shared by the /api functions. Files starting with "_" are not deployed as routes.
//
// The functions only ever fetch these accounts: they ignore any handle in the request,
// so nobody can use them to scrape other profiles on this site's quota.
// Keep in step with the handles in src/data/cp.json.
export const HANDLES = {
  codeforces: 'Sarthak14313',
  codechef: 'sarthak14313',
  leetcode: 'sarthak0703y',
}

export const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'

/** Same-origin GET only (no CORS headers). Returns false after answering anything else. */
export function allowGet(req, res) {
  if (req.method === 'GET' || req.method === 'HEAD') return true
  res.setHeader('Allow', 'GET, HEAD')
  res.status(405).json({ error: 'Method not allowed' })
  return false
}

/** Live numbers: cached at the edge for an hour, served stale for a day while it refreshes. */
export function ok(res, body) {
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
  return res.status(200).json({ ...body, source: 'live' })
}

/** Upstream failure: the reason goes to the function log, never to the caller. */
export function fail(res, name, err) {
  console.error(`[api/${name}]`, err)
  res.setHeader('Cache-Control', 'no-store')
  return res.status(502).json({ error: `${name} is unavailable`, source: 'fallback' })
}
