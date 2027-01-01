import { askOmdb, reply } from './_omdb.js'

const FIELDS = ['imdbID', 'Title', 'Year', 'Type', 'Poster', 'Genre', 'Director', 'Writer', 'Actors', 'Plot', 'imdbRating', 'Runtime', 'Released', 'Language', 'Country']

// GET /api/movie?id=tt0120338
export async function GET(request) {
  const id = new URL(request.url).searchParams.get('id') ?? ''
  if (!/^tt\d{7,10}$/.test(id)) return reply({ error: 'bad-id' }, 400)

  const { data, error } = await askOmdb({ i: id, plot: 'full' })
  if (error === 'unavailable') return reply({ error }, 503)
  if (error) return reply({ error }, 404)
  return reply(Object.fromEntries(FIELDS.map((field) => [field, data[field] && data[field] !== 'N/A' ? data[field] : ''])))
}
