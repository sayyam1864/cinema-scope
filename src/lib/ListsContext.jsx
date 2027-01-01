import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { EMPTY, listsReducer, readSaved } from './lists'

const KEY = 'cinema-scope-lists'
const ListsContext = createContext(null)

function load() {
  try {
    return readSaved(localStorage.getItem(KEY))
  } catch {
    return EMPTY // storage is blocked, for example in some private windows
  }
}

const localDate = (now = new Date()) =>
  [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-')

export function ListsProvider({ children }) {
  const [lists, dispatch] = useReducer(listsReducer, null, load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lists))
    } catch {
      // The lists still work until the page is closed.
    }
  }, [lists])

  const value = useMemo(
    () => ({
      ...lists,
      addToWatchlist: (film) => dispatch({ type: 'add-to-watchlist', film }),
      markWatched: (film) => dispatch({ type: 'mark-watched', film, today: localDate() }),
      editWatched: (id, changes) => dispatch({ type: 'edit-watched', id, changes }),
      remove: (id) => dispatch({ type: 'remove', id }),
    }),
    [lists],
  )
  return <ListsContext.Provider value={value}>{children}</ListsContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLists = () => useContext(ListsContext)
