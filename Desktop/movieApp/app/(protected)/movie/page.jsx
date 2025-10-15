'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getPopular, getNowPlaying, getUpcoming, getTopRated,} from '@/redux/mediaSlice';
import { getImageUrl } from '@/lib/tmdb';
import Image from 'next/image';
import Link from 'next/link';

const categories = [
  { label: 'Now Playing', action: getNowPlaying, key: 'nowPlaying' },
  { label: 'Popular', action: getPopular, key: 'popular' },
  { label: 'Up Coming', action: getUpcoming, key: 'upcoming' },
  { label: 'Top Rated', action: getTopRated, key: 'topRated' },
];

export default function MoviesPage() {
  const dispatch = useDispatch();
  const [selected, setSelected] = useState('Now Playing');

  const {
    nowPlaying,
    popular,
    upcoming,
    topRated,
    loading,
    error,
  } = useSelector((state) => state.media);

  const category = categories.find((c) => c.label === selected);

  useEffect(() => {
    if (category) dispatch(category.action());
  }, [category, dispatch]);

  const getItemsForCategory = () => {
    switch (category.key) {
      case 'nowPlaying':
        return nowPlaying;
      case 'popular':
        return popular;
      case 'upcoming':
        return upcoming;
      case 'topRated':
        return topRated;
      default:
        return [];
    }
  };

  const items = getItemsForCategory() || [];

  return (
    <div className="px-6 py-10 bg-neutral-900 min-h-screen text-white">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Movies</h1>
        <select
          className="bg-neutral-800 border border-neutral-600 text-white px-4 py-2 rounded"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat.label} value={cat.label}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-gray-300">Loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {items.map((movie) => (
            <Link
              href={`/movie/${movie.id}`}
              key={movie.id}
              className="bg-neutral-800 rounded-lg overflow-hidden hover:scale-105 transition-transform shadow-md">
              <Image
                src={getImageUrl(movie.poster_path, 'w500')}
                alt={movie.title}
                width={500}
                height={750}
                className="w-full h-auto object-cover"
              />
              <div className="p-4 flex flex-col justify-center">
                <h2 className="text-lg font-semibold">{movie.title}</h2>
                <p className="text-sm text-gray-400 mt-1 line-clamp-2">{movie.overview}</p>
                <p className="text-xs text-gray-400">
                  ⭐ {movie.vote_average?.toFixed(1) ?? 'N/A'}</p>
                <p className="text-xs text-gray-500 mt-2">Release: {movie.release_date}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
