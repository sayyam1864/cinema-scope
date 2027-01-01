// Talks to the OMDb API. The key stays on the server and is never sent to the browser.
const DAY = 60 * 60 * 24

export function reply(body, status = 200) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8' }
  // Good answers are cached for a day, so repeated searches don't use up the daily limit.
  headers['Cache-Control'] = status === 200 ? `public, s-maxage=${DAY}, stale-while-revalidate=${DAY}` : 'no-store'
  return new Response(JSON.stringify(body), { status, headers })
}

export async function askOmdb(params) {
  const key = process.env.OMDB_API_KEY
  if (!key) return { error: 'unavailable' }
  const url = new URL('https://www.omdbapi.com/')
  url.search = new URLSearchParams({ ...params, apikey: key })
  // OMDb sometimes drops a request, so try once more before giving up.
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(5000) })
      const data = await response.json()
      if (data.Response === 'True') return { data }
      if (/not found|incorrect imdb id/i.test(data.Error)) return { error: 'not-found' }
      if (/too many results/i.test(data.Error)) return { error: 'too-many' }
      console.error('OMDb refused the request:', data.Error)
      return { error: 'unavailable' } // for example, the daily limit is used up
    } catch (error) {
      console.error(`OMDb did not answer (attempt ${attempt}):`, error.cause?.code ?? error.name)
    }
  }
  return { error: 'unavailable' }
}
