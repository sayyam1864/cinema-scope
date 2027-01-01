import { afterEach, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { GET as search } from '../api/search.js'
import { GET as movie } from '../api/movie.js'

const realFetch = globalThis.fetch
let asked
const omdbSays = (body) => {
  asked = []
  globalThis.fetch = async (url) => {
    asked.push(new URL(url))
    return new Response(JSON.stringify(body))
  }
}
const call = (handler, path) => handler(new Request(`http://localhost${path}`))

beforeEach(() => { process.env.OMDB_API_KEY = 'secret-key' })
afterEach(() => { globalThis.fetch = realFetch })

test('search returns films and series, without the key', async () => {
  omdbSays({ Response: 'True', totalResults: '12', Search: [
    { imdbID: 'tt1160419', Title: 'Dune', Year: '2021', Type: 'movie', Poster: 'N/A' },
    { imdbID: 'tt0000001', Title: 'Dune game', Year: '1992', Type: 'game', Poster: 'N/A' },
  ] })
  const response = await call(search, '/api/search?q=dune')
  const text = await response.text()
  assert.equal(response.status, 200)
  assert.deepEqual(JSON.parse(text), { films: [{ imdbID: 'tt1160419', Title: 'Dune', Year: '2021', Type: 'movie', Poster: '' }], more: true })
  assert.ok(!text.includes('secret-key'))
  assert.equal(asked[0].searchParams.get('apikey'), 'secret-key')
})

test('search text cannot add its own OMDb options', async () => {
  omdbSays({ Response: 'False', Error: 'Movie not found!' })
  await call(search, `/api/search?q=${encodeURIComponent('dune&i=tt1&apikey=x')}`)
  assert.equal(asked[0].searchParams.get('s'), 'dune&i=tt1&apikey=x')
  assert.equal(asked[0].searchParams.get('i'), null)
})

test('no matches is a normal answer, not an error', async () => {
  omdbSays({ Response: 'False', Error: 'Movie not found!' })
  const response = await call(search, '/api/search?q=zzzzzz')
  assert.equal(response.status, 200)
  assert.equal((await response.json()).reason, 'not-found')
})

test('bad input is refused without asking OMDb', async () => {
  omdbSays({})
  for (const path of ['/api/search', '/api/search?q=a', '/api/search?q=dune&page=0', '/api/search?q=dune&page=x'])
    assert.equal((await call(search, path)).status, 400, path)
  for (const path of ['/api/movie', '/api/movie?id=abc', '/api/movie?id=tt1%26s=x'])
    assert.equal((await call(movie, path)).status, 400, path)
  assert.equal(asked.length, 0)
})

test('a missing key or used-up limit gives 503 and is not cached', async () => {
  delete process.env.OMDB_API_KEY
  assert.equal((await call(search, '/api/search?q=dune')).status, 503)
  process.env.OMDB_API_KEY = 'secret-key'
  omdbSays({ Response: 'False', Error: 'Request limit reached!' })
  const response = await call(movie, '/api/movie?id=tt1160419')
  assert.equal(response.status, 503)
  assert.equal(response.headers.get('cache-control'), 'no-store')
})

test('a dropped request is tried once more', async () => {
  let calls = 0
  globalThis.fetch = async () => {
    calls++
    if (calls === 1) throw new TypeError('fetch failed')
    return new Response(JSON.stringify({ Response: 'True', totalResults: '0', Search: [] }))
  }
  assert.equal((await call(search, '/api/search?q=dune')).status, 200)
  assert.equal(calls, 2)
  globalThis.fetch = async () => { calls++; throw new TypeError('fetch failed') }
  assert.equal((await call(search, '/api/search?q=dune')).status, 503)
  assert.equal(calls, 4)
})
