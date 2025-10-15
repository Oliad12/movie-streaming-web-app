'use client'

import { useDispatch, useSelector } from 'react-redux'
import Link from 'next/link'
import Image from 'next/image'
import moment from 'moment'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getImageUrl } from '@/lib/tmdb'

export default function MovieCard({ data, media_type = 'movie', trending = false, index = 1 }) {
  
  const title = data.title || data.name
  const date = data.release_date || data.first_air_date
  const linkHref = `/${media_type === 'tv' ? 'tv-shows' : 'movies'}/${data.id}`

 

  return (
    <div className="relative group min-w-[160px]">
      <Link href={linkHref} className="block">
        <Card className="bg-neutral-900 text-white overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
          {trending && (
            <Badge className="absolute top-2 left-2 z-10 bg-red-600 text-white rounded-full px-3 py-1 text-xs">
              #{index} Trending
            </Badge>
          )}
          <Image
            src={getImageUrl(data.poster_path)}
            alt={title}
            width={160}
            height={240}
            className="w-full h-[200px] object-cover"
          />
          <CardHeader className="px-2 py-1">
            <CardTitle className="text-sm truncate">{title}</CardTitle>
          </CardHeader>
          <CardContent className="px-2 py-1 space-y-1">
            <p className="text-xs text-gray-400 line-clamp-2">
              {data.overview || 'No description available.'}
            </p>
            <div className="flex justify-between text-xs text-gray-500">
              <span>{moment(date).format('MMM D, YYYY')}</span>
              <span>⭐ {data.vote_average?.toFixed(1) ?? 'N/A'}</span>
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  )
}
