export type Movie = {
  id: number
  title: string
  overview: string
  poster_path: string | null
  release_date: string
  genre_ids: number[]
  vote_average: number
}

export type MovieResponse = {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}
