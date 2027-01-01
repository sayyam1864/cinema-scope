import { askOmdb, reply } from './_omdb.js'

const PAGE_SIZE = 10

// GET /api/search?q=dune&page=1
export async function GET(request) {
  const params = new URL(request.url).searchParams
  const q = (params.get('q') ?? '').trim()
  const page = Number(params.get('page') ?? 1)
  if (q.length < 2 || q.length > 80) return reply({ error: 'bad-search' }, 400)
  if (!Number.isInteger(page) || page < 1 || page > 100) return reply({ error: 'bad-page' }, 400)

  const { data, error } = await askOmdb({ s: q, page: String(page) })
  if (error === 'unavailable') return reply({ error }, 503)
  if (error) return reply({ films: [], more: false, reason: error })

  const films = data.Search.filter((film) => film.Type === 'movie' || film.Type === 'series').map(
    ({ imdbID, Title, Year, Type, Poster }) => ({ imdbID, Title, Year, Type, Poster: Poster === 'N/A' ? '' : Poster }),
  )
  return reply({ films, more: page * PAGE_SIZE < Number(data.totalResults) })
}
