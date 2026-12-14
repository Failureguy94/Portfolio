import { HANDLES, UA, allowGet, fail, ok } from './_lib.js'

// Codeforces solved count: unique problems with an accepted submission.
// user.status returns every submission (hundreds of KB), so it is counted here and only the number is sent on.
export default async function handler(req, res) {
  if (!allowGet(req, res)) return
  const handle = HANDLES.codeforces
  try {
    const r = await fetch(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}`, {
      headers: { 'User-Agent': UA },
    })
    if (!r.ok) throw new Error(`Codeforces responded with HTTP ${r.status}`)
    const json = await r.json()
    if (json.status !== 'OK') throw new Error('Codeforces payload not OK')
    const solved = new Set()
    for (const s of json.result) {
      if (s.verdict !== 'OK') continue
      const p = s.problem || {}
      solved.add(p.contestId != null ? `${p.contestId}/${p.index}` : `${p.problemsetName ?? ''}/${p.name}`)
    }
    return ok(res, { handle, solved: solved.size })
  } catch (err) {
    return fail(res, 'codeforces', err)
  }
}
