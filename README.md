# Movies App

A responsive React app for discovering movies through the CCBP Movies API. Browse trending, original, and popular titles, search the catalog, and explore movie details and related titles.

## Live demo

[Open Movies App on Vercel](https://movies-app-six-mauve.vercel.app)

Use these CCBP demo credentials to sign in.

| Field | Value |
| --- | --- |
| Username | `aakash` |
| Password | `sky@007` |

## Features

- Sign in and sign out, with protected routes for the movie catalog and account page.
- Browse Trending Now and Originals on Home, or explore the Popular catalog.
- Search by title and see feedback when there are no matches.
- View a movie’s synopsis, runtime, genres, ratings, and similar titles.
- Use the app on desktop, tablet, or mobile.

## Run locally

With Node.js and npm installed, run:

```bash
git clone https://github.com/Sathwik231012/Movies-App.git
cd Movies-App
npm ci
npm run dev
```

Open the local URL printed by Vite and use the demo credentials above. Run `npm run build` to generate the production bundle in `dist/`.

## Tech stack

React, Vite, React Router, React Slick, and the CCBP Movies API.

The project passed all 130 CCBP grading checks.
