# Movie Search App

A responsive movie discovery application built with Next.js,
TypeScript, Ant Design, and the TMDB API.

## Features

- Server-side movie fetching
- Movie cards with posters and release dates
- Responsive desktop and mobile layouts
- Date formatting with date-fns
- Movie description truncation
- Placeholder genre tags
- Error handling and empty states
- Missing poster and description handling

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Ant Design
- Tailwind CSS
- date-fns
- TMDB API

## Code Quality

- ESLint
- Prettier
- Husky
- lint-staged

## Getting Started

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file using `.env.example`
   and provide your TMDB API key.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000 in your browser.

## Project Structure

- `app/` — application pages and layouts
- `components/` — reusable UI components
- `lib/` — API requests
- `types/` — TypeScript types
- `utils/` — utility functions

## Project Status

Stage 1 — Initial Setup.

Movies are currently fetched using the predefined search
query `return`. Interactive search, real genres, ratings,
and pagination will be implemented in future stages.

## Attribution

Movie data and images are provided by The Movie Database (TMDB).

This product uses the TMDB API but is not endorsed
or certified by TMDB.
