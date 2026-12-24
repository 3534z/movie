import { Movie } from '@/types/movie'
import MovieCard from './MovieCard'

type Props = {
  movies: Movie[]
}

export default function MovieList({ movies }: Props) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-4">
      {movies.map((movie) => {
        return <div key={movie.id}>{<MovieCard movie={movie} />}</div>
      })}
    </div>
  )
}
