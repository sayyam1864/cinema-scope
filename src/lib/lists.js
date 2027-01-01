// Plain functions that change the two lists. No React here, so they are easy to test.
export const EMPTY = { watchlist: [], watched: [] }

const summary = ({ imdbID, Title, Year, Type, Poster }) => ({ imdbID, Title, Year, Type, Poster })
const has = (list, id) => list.some((film) => film.imdbID === id)
const without = (list, id) => list.filter((film) => film.imdbID !== id)

export const statusOf = (lists, id) => (has(lists.watched, id) ? 'watched' : has(lists.watchlist, id) ? 'watchlist' : null)

export function listsReducer(lists, action) {
  const { type, film, id, today, changes } = action
  switch (type) {
    case 'add-to-watchlist':
      if (has(lists.watchlist, film.imdbID)) return lists
      return { ...lists, watchlist: [summary(film), ...lists.watchlist] }
    case 'mark-watched':
      if (has(lists.watched, film.imdbID)) return lists
      return {
        watchlist: without(lists.watchlist, film.imdbID),
        watched: [{ ...summary(film), watchedOn: today, stars: 0, note: '' }, ...lists.watched],
      }
    case 'edit-watched':
      return { ...lists, watched: lists.watched.map((film) => (film.imdbID === id ? { ...film, ...changes } : film)) }
    case 'remove':
      return { watchlist: without(lists.watchlist, id), watched: without(lists.watched, id) }
    default:
      return lists
  }
}

// Saved data can be missing, damaged or from an older version, so check it before using it.
export function readSaved(text) {
  try {
    const saved = JSON.parse(text)
    const clean = (list) =>
      Array.isArray(list) ? list.filter((film, i) => film?.imdbID && film.Title && list.findIndex((f) => f?.imdbID === film.imdbID) === i) : []
    return { watchlist: clean(saved?.watchlist), watched: clean(saved?.watched) }
  } catch {
    return EMPTY
  }
}
