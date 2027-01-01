import { Link } from 'react-router-dom'
import { useLists } from '../lib/ListsContext'
import { useTitle } from '../lib/useTitle'
import Poster from '../ui/Poster'

export default function Watchlist() {
  const { watchlist, markWatched, remove } = useLists()
  useTitle('Watchlist')
  return (
    <section className="wrap section">
      <div className="intro">
        <h1 className="wide">Watchlist</h1>
        <p>{watchlist.length ? 'Films and series you want to watch, newest additions first.' : 'Your watchlist is empty.'}</p>
      </div>
      {watchlist.length === 0 && <p className="empty">Open any film and choose Add to watchlist. <Link to="/top">See the highest rated films</Link></p>}
      <ul className="grid">
        {watchlist.map((film) => (
          <li key={film.imdbID}>
            <Link className="tile" to={`/film/${film.imdbID}`}>
              <Poster film={film} />
              <span className="tile-title">{film.Title}</span>
              <span className="tile-facts">{film.Year}{film.Type === 'series' && <span>Series</span>}</span>
            </Link>
            <div className="tile-actions">
              <button type="button" className="link" onClick={() => markWatched(film)}>Mark as watched</button>
              <button type="button" className="link" aria-label={`Remove ${film.Title}`} onClick={() => remove(film.imdbID)}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
