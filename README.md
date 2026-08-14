# Movies Client

React frontend for browsing movies, watching trailers, and leaving reviews. Talks to the [Movies API](https://github.com/Warren-93/movies-api) backend.

## Tech stack

- React 18 + Vite + React Router
- React Bootstrap / Bootstrap 4
- MUI (movie carousel)
- react-player (YouTube trailer playback)
- Axios

## Features

- Browse movies in a carousel on the home page
- Play a movie's trailer inline
- Read and submit reviews for a movie

## Running locally

Requires the [Movies API](https://github.com/Warren-93/movies-api) running (defaults to `http://localhost:8080`).

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the dev server:

   ```bash
   npm run dev
   ```

By default the app talks to `http://localhost:8080`. To point at a different backend, set `VITE_API_BASE_URL` before starting, e.g.:

```bash
VITE_API_BASE_URL=https://your-api-host npm run dev
```

## Deployment

Deployed on Vercel. `vercel.json` rewrites all paths to `index.html` so client-side routing (deep links, refreshes) works on the static host. Set `VITE_API_BASE_URL` as a Vercel project environment variable pointing at the deployed [Movies API](https://github.com/Warren-93/movies-api).

## Notes

- Login/Register are UI placeholders only — no auth is wired up yet.
