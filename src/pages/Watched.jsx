import { Link } from 'react-router-dom'
import { useLists } from '../lib/ListsContext'
import { useTitle } from '../lib/useTitle'
import DiaryEntry from '../ui/DiaryEntry'
import Poster from '../ui/Poster'

export default function Watched() {
  const { watched } = useLists()
  useTitle('Watched')
  return (
    <section className="wrap section">
      <div className="intro">
        <h1 className="wide">Watched</h1>
        <p>{watched.length ? 'Your film diary. Ratings and notes save as you type.' : 'You haven’t marked anything as watched yet.'}</p>
      </div>
      {watched.length === 0 && <p className="empty">Open a film you have seen and choose Mark as watched. You can then rate it and add a note. <Link to="/">Browse the collection</Link></p>}
      <ul className="diary">
        {watched.map((film) => (
          <li key={film.imdbID}>
            <Link to={`/film/${film.imdbID}`} tabIndex={-1} aria-hidden="true"><Poster film={film} /></Link>
            <div>
              <h2><Link to={`/film/${film.imdbID}`}>{film.Title}</Link> <span>{film.Year}</span></h2>
              <DiaryEntry entry={film} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
