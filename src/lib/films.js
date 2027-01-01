import films from '../data/films.json' with { type: 'json' }

export const catalogue = films
export const GENRES = ['Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Drama', 'Fantasy', 'Horror', 'Sci-Fi', 'Thriller']

const byId = new Map(films.map((film) => [film.imdbID, film]))
export const findFilm = (id) => byId.get(id)

export const byNewest = [...films].sort((a, b) => Date.parse(b.Released) - Date.parse(a.Released))
export const byRating = [...films].sort((a, b) => b.imdbRating - a.imdbRating || a.Title.localeCompare(b.Title))

export const inGenre = (list, genre) => (genre ? list.filter((film) => film.Genre.split(', ').includes(genre)) : list)

export function searchCatalogue(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return films.filter((film) => words.every((word) => film.Title.toLowerCase().includes(word)))
}

// These posters still look like a film still when cropped to a 2.39:1 screen.
// `focus` is how far down the poster the crop sits.
const FEATURES = [
  { id: 'tt3281548', focus: 25 }, // Little Women
  { id: 'tt0120737', focus: 25 }, // The Fellowship of the Ring
  { id: 'tt0335119', focus: 25 }, // Girl with a Pearl Earring
  { id: 'tt0080684', focus: 27 }, // The Empire Strikes Back
  { id: 'tt0209144', focus: 24 }, // Memento
  { id: 'tt0114709', focus: 23 }, // Toy Story
  { id: 'tt0316654', focus: 20 }, // Spider-Man 2
  { id: 'tt0365748', focus: 27 }, // Shaun of the Dead
  { id: 'tt8772262', focus: 22 }, // Midsommar
  { id: 'tt0120338', focus: 17 }, // Titanic
]

export function featureFor(date) {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000)
  const feature = FEATURES[day % FEATURES.length]
  return { film: findFilm(feature.id), focus: feature.focus }
}

// OMDb posters are 300px wide. The same address serves larger sizes.
export const posterAt = (url, width) => url.replace(/\._V1.*$/, `._V1_SX${width}.jpg`)
