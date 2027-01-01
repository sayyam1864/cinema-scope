import { statusOf } from '../lib/lists'
import { useLists } from '../lib/ListsContext'
import DiaryEntry from './DiaryEntry'

export default function FilmActions({ film }) {
  const lists = useLists()
  const status = statusOf(lists, film.imdbID)
  const entry = lists.watched.find((item) => item.imdbID === film.imdbID)

  return (
    <div className="actions" aria-live="polite">
      {status === 'watched' ? (
        <DiaryEntry entry={entry} />
      ) : (
        <div className="buttons">
          {status === 'watchlist' ? (
            <button type="button" className="button" onClick={() => lists.remove(film.imdbID)}>Remove from watchlist</button>
          ) : (
            <button type="button" className="button button-main" onClick={() => lists.addToWatchlist(film)}>Add to watchlist</button>
          )}
          <button type="button" className={`button ${status === 'watchlist' ? 'button-main' : ''}`} onClick={() => lists.markWatched(film)}>
            Mark as watched
          </button>
        </div>
      )}
    </div>
  )
}
