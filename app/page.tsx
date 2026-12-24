import { Alert, Empty } from 'antd'
import getMovies from '@/lib/movies'
import MovieList from '@/components/MovieList'

export default async function Home() {
  const { movies, error } = await getMovies()

  if (error) {
    return (
      <div className="bg-white min-h-screen p-6">
        <Alert type="error" title={error} />
      </div>
    )
  }

  return (
    <div className="bg-gray-100">
      <div
        className="max-w-[1000px] bg-white p-6 mx-auto shadow-md
      min-h-screen"
      >
        {movies.length > 0 ? (
          <MovieList movies={movies} />
        ) : (
          <Empty description="No movies found" />
        )}
      </div>
    </div>
  )
}
