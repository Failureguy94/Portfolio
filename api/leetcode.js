import { HANDLES, UA, allowGet, fail, ok } from './_lib.js'

export default async function handler(req, res) {
  if (!allowGet(req, res)) return

  const username = HANDLES.leetcode
  // server-side only: never taken from the request
  const sessionToken = process.env.LEETCODE_SESSION || ''

  const query = `query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      submitStats: submitStatsGlobal {
        acSubmissionNum { difficulty count }
      }
      profile { ranking reputation }
    }
    userContestRanking(username: $username) {
      rating
    }
    userContestRankingHistory(username: $username) {
      attended
      rating
      contest { title startTime }
    }
  }`

  const headers = {
    'Content-Type': 'application/json',
    'User-Agent': UA,
  }
  if (sessionToken) {
    headers['Cookie'] = `LEETCODE_SESSION=${sessionToken}`
  }

  try {
    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers,
      body: JSON.stringify({ query, variables: { username } }),
    })

    if (!response.ok) {
      throw new Error(`LeetCode responded with HTTP ${response.status}`)
    }

    const json = await response.json()
    const stats = json?.data?.matchedUser?.submitStats?.acSubmissionNum || []
    const ranking = json?.data?.matchedUser?.profile?.ranking || null

    // contest rating after each contest the user actually took part in
    const contestHistory = (json?.data?.userContestRankingHistory || [])
      .filter((c) => c.attended && c.contest)
      .map((c) => ({ t: c.contest.startTime, rating: Math.round(c.rating), name: c.contest.title }))

    const contestRating = json?.data?.userContestRanking?.rating
    const rating = contestRating ? Math.round(contestRating) : null

    let solved = 0
    let easy = 0
    let medium = 0
    let hard = 0

    for (const item of stats) {
      if (item.difficulty === 'All') solved = item.count
      if (item.difficulty === 'Easy') easy = item.count
      if (item.difficulty === 'Medium') medium = item.count
      if (item.difficulty === 'Hard') hard = item.count
    }

    return ok(res, {
      handle: username,
      solved,
      easy,
      medium,
      hard,
      ranking,
      rating,
      contestHistory,
    })
  } catch (err) {
    return fail(res, 'leetcode', err)
  }
}
