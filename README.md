<div align="center">

# Cinema Scope

**Find films and series, keep a watchlist, and write a short diary of what you have seen.**

![React](https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![OMDb](https://img.shields.io/badge/Data-OMDb%20API-8C1738)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

**[Open the live site](https://cinema-scope-orpin.vercel.app)**

<img src="docs/screenshots/home.jpg" alt="Home page: velvet curtains around a widescreen picture of today's film" width="900">

</div>

## What you can do

- **Search** any film or series on OMDb. Results appear as you type.
- **Browse** a collection of 100 films by genre, by release date (Latest) or by rating (IMDb top).
- **Keep a watchlist** and move films to Watched when you have seen them.
- **Write a diary**: the date, your rating out of five and a short note for each film.
- Come back later. Your lists are saved in your browser.

| IMDb top | Watched diary |
|---|---|
| <img src="docs/screenshots/imdb-top.jpg" alt="Films in order of IMDb rating" width="440"> | <img src="docs/screenshots/watched.jpg" alt="Watched films with dates, star ratings and notes" width="440"> |

| Phone: home | Phone: film page | Phone: watchlist |
|---|---|---|
| <img src="docs/screenshots/phone-home.jpg" alt="Home page on a phone" width="240"> | <img src="docs/screenshots/phone-film.jpg" alt="Film page on a phone" width="240"> | <img src="docs/screenshots/phone-watchlist.jpg" alt="Watchlist on a phone" width="240"> |

## The idea behind the design

CinemaScope was a widescreen process first used in 1953. A special lens squeezed a wide picture onto normal film, and a second lens in the cinema stretched it back out. When the home page opens, the curtains part and the picture and its title stretch from narrow to wide in the same way. Visitors who ask their device for less motion see the finished picture straight away.

## About this project

This began as a **group project** for the Web Technologies course (semester 4) at COMSATS University Islamabad, Abbottabad Campus. My part was the film search through the API and some of the front end.

The first commit is the original course version. In January 2027 it was redesigned and these problems were fixed:

| Original version | Now |
|---|---|
| The menu items did nothing | Every item opens its own page |
| A film could be added to a list twice | Each film is saved once |
| Lists disappeared on refresh | Lists are saved in the browser |
| The API key was inside the page code | The key stays on the server |
| 72 of the 81 films on the home page had no rating | All 100 films have a rating, running time and plot |

## How it works

| Part | What it does |
|---|---|
| [`api/search.js`](api/search.js), [`api/movie.js`](api/movie.js) | Small server functions that ask OMDb, check the input and cache answers for a day |
| [`src/lib/lists.js`](src/lib/lists.js) | The rules for the watchlist and diary, kept apart from React so they are easy to test |
| [`src/lib/films.js`](src/lib/films.js) | The built-in collection, sorting and genres |
| [`src/pages`](src/pages) | One file per page |
| [`src/styles.css`](src/styles.css) | All styles, in plain CSS |

If OMDb can't be reached, search still works on the built-in collection.

## Run it locally

You need [Node.js](https://nodejs.org) 22 or newer and a free [OMDb key](https://www.omdbapi.com/apikey.aspx).

```bash
npm install
cp .env.example .env     # then paste your key into .env
npm run dev
npm test                 # list rules and API functions
```

## Credits

Film details and posters come from the [OMDb API](https://www.omdbapi.com/) (CC BY-NC 4.0). Posters belong to their owners. Fonts: [Anybody](https://fontsource.org/fonts/anybody) and [Jost](https://fontsource.org/fonts/jost), both under the SIL Open Font License.
