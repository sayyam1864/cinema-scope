import { useId } from 'react'
import { useLists } from '../lib/ListsContext'

export default function DiaryEntry({ entry }) {
  const { editWatched, remove } = useLists()
  const id = useId()
  const edit = (changes) => editWatched(entry.imdbID, changes)

  return (
    <div className="entry">
      <div className="entry-row">
        <label htmlFor={`${id}-date`}>Watched on</label>
        <input id={`${id}-date`} type="date" value={entry.watchedOn} onChange={(event) => edit({ watchedOn: event.target.value })} />
      </div>
      <div className="entry-row">
        <span id={`${id}-stars`}>Your rating</span>
        <div className="stars" role="group" aria-labelledby={`${id}-stars`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              className={n <= entry.stars ? 'on' : ''}
              aria-pressed={n === entry.stars}
              aria-label={n === 1 ? '1 star' : `${n} stars`}
              onClick={() => edit({ stars: n === entry.stars ? 0 : n })}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.8.8-5 4.6 1.3 6.7-6-3.3-6 3.3 1.3-6.7-5-4.6 6.8-.8z" /></svg>
            </button>
          ))}
        </div>
      </div>
      <div className="entry-note">
        <label htmlFor={`${id}-note`}>Your note</label>
        <textarea id={`${id}-note`} rows="2" maxLength={500} placeholder="What did you think of it?" value={entry.note} onChange={(event) => edit({ note: event.target.value })} />
      </div>
      <button type="button" className="link" onClick={() => remove(entry.imdbID)}>Remove from watched</button>
    </div>
  )
}
