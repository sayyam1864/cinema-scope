import { Link } from 'react-router-dom'
import { statusOf } from '../lib/lists'
import { useLists } from '../lib/ListsContext'
import Poster from './Poster'

const STATUS = { watched: 'Watched', watchlist: 'On your watchlist' }

export default function FilmGrid({ films, ranked = false }) {
  const lists = useLists()
  const List = ranked ? 'ol' : 'ul'
  return (
    <List className="grid">
      {films.map((film) => {
        const status = statusOf(lists, film.imdbID)
        return (
          <li key={film.imdbID}>
            <Link className="tile" to={`/film/${film.imdbID}`}>
              <Poster film={film} />
              <span className="tile-title">{film.Title}</span>
              <span className="tile-facts">
                {film.Year}{' '}
                {film.Type === 'series' && <span>Series</span>}
                {film.imdbRating && <span className="rating">{film.imdbRating}<span className="sr"> out of 10 on IMDb</span></span>}
              </span>
              {status && <span className={`status status-${status}`}>{STATUS[status]}</span>}
            </Link>
          </li>
        )
      })}
    </List>
  )
}
