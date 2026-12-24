import { MovieResponse } from '@/types/movie'

export default async function getMovies() {
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${process.env.TMDB_API_KEY}&query=return`,
    )
    if (!res.ok) {
      throw new Error('fail')
    }
    const data: MovieResponse = await res.json()
    return {
      movies: data.results,
      error: null,
    }
  } catch {
    return {
      movies: [],
      error: 'Failed to fetch movies',
    }
  }
}
