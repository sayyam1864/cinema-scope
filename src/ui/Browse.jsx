import { useSearchParams } from 'react-router-dom'
import { GENRES, inGenre } from '../lib/films'
import FilmGrid from './FilmGrid'

const STEP = 20

// A list of films with genre buttons. The choice is kept in the address, so Back and sharing work.
export default function Browse({ films, ranked }) {
  const [params, setParams] = useSearchParams()
  const genre = GENRES.includes(params.get('genre')) ? params.get('genre') : ''
  const show = Math.max(STEP, Number(params.get('show')) || STEP)
  const found = inGenre(films, genre)

  const update = (changes) => {
    const next = Object.fromEntries(Object.entries({ genre, show, ...changes }).filter(([, value]) => value && value !== STEP))
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <div className="genres" role="group" aria-label="Filter by genre">
        {['', ...GENRES].map((name) => (
          <button key={name} type="button" aria-pressed={genre === name} onClick={() => update({ genre: name, show: STEP })}>
            {name || 'All films'}
          </button>
        ))}
      </div>
      <FilmGrid films={found.slice(0, show)} ranked={ranked} />
      <div className="more">
        <p>Showing {Math.min(show, found.length)} of {found.length} films</p>
        {show < found.length && (
          <button type="button" className="button" onClick={() => update({ show: show + STEP })}>Show more films</button>
        )}
      </div>
    </>
  )
}
