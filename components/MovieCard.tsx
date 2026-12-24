import { Movie } from '@/types/movie'
import Image from 'next/image'
import { format, parseISO, isValid } from 'date-fns'
import truncateText from '@/utils/truncateText'
import { Tag, Card } from 'antd'

type Props = {
  movie: Movie
}

export default function MovieCard({ movie }: Props) {
  const date = parseISO(movie.release_date)
  const newDate = isValid(date) ? format(date, 'MMMM d, yyyy') : 'Unknown release date'
  return (
    <Card styles={{ body: { padding: 0 } }} className="w-full max-w-[450px]">
      <div
        className="grid shadow-md grid-cols-[60px_1fr] lg:grid-cols-[180px_1fr]
            p-3 gap-2 lg:p-0 lg:gap-0"
      >
        <div className="row-span-1 lg:row-span-2">
          {movie.poster_path ? (
            <Image
              className="w-full h-auto"
              width={180}
              height={270}
              alt={movie.title}
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            />
          ) : (
            <div
              className="bg-gray-300
                flex items-center justify-center text-gray-500
                w-full aspect-[2/3]"
            >
              No image
            </div>
          )}
        </div>

        <div className="lg:p-4">
          <h1 className="text-xl">{movie.title}</h1>
          <div className="text-xs text-gray-500 mt-1 lg:mt-3">{newDate}</div>
          <div className="mt-1 lg:mt-3">
            <Tag>Action</Tag>
            <Tag>Drama</Tag>
          </div>
        </div>

        <div className="col-span-2 lg:col-span-1 lg:px-4 lg:pb-4">
          <div className="text-sm mt-2 lg:mt-4">
            {truncateText(movie.overview || 'No description available', 150)}
          </div>
        </div>
      </div>
    </Card>
  )
}
