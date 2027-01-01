import { test } from 'node:test'
import assert from 'node:assert/strict'
import { EMPTY, listsReducer, readSaved, statusOf } from '../src/lib/lists.js'

const film = (n) => ({ imdbID: `tt000000${n}`, Title: `Film ${n}`, Year: '2000', Type: 'movie', Poster: '', Plot: 'not saved' })
const run = (...actions) => actions.reduce(listsReducer, EMPTY)
const add = (n) => ({ type: 'add-to-watchlist', film: film(n) })
const watch = (n) => ({ type: 'mark-watched', film: film(n), today: '2027-01-01' })

test('a film can only be added to the watchlist once, even with other films in the list', () => {
  const lists = run(add(1), add(2), add(3), add(1), add(2))
  assert.deepEqual(lists.watchlist.map((f) => f.Title), ['Film 3', 'Film 2', 'Film 1'])
})

test('a film can only be marked as watched once', () => {
  assert.equal(run(watch(1), watch(2), watch(3), watch(1)).watched.length, 3)
})

test('marking a film as watched takes it off the watchlist', () => {
  const lists = run(add(1), add(2), watch(1))
  assert.deepEqual(lists.watchlist.map((f) => f.Title), ['Film 2'])
  assert.equal(statusOf(lists, film(1).imdbID), 'watched')
})

test('ratings and notes change only the chosen film', () => {
  const lists = run(watch(1), watch(2), { type: 'edit-watched', id: film(1).imdbID, changes: { stars: 4, note: 'Good' } })
  assert.deepEqual(lists.watched.map((f) => [f.Title, f.stars, f.note]), [['Film 2', 0, ''], ['Film 1', 4, 'Good']])
})

test('lists come back after a refresh', () => {
  const lists = run(add(1), watch(2))
  assert.deepEqual(readSaved(JSON.stringify(lists)), lists)
})

test('missing or damaged saved data gives empty or cleaned lists', () => {
  assert.deepEqual(readSaved(null), { watchlist: [], watched: [] })
  assert.deepEqual(readSaved('{broken'), EMPTY)
  assert.equal(readSaved(JSON.stringify({ watchlist: [film(1), film(1), null, {}] })).watchlist.length, 1)
})
