'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getPopularTV,
  getTopRatedTV,
  getAiringTodayTV,
  getOnAirTV,
} from '@/redux/mediaSlice';
import { getImageUrl } from '@/lib/tmdb';
import Image from 'next/image';
import Link from 'next/link';

const categories = [
  { label: 'Airing Today', action: getAiringTodayTV, key: 'airingTodayTV' },
  { label: 'On The Air', action: getOnAirTV, key: 'onAirTV' },
  { label: 'Popular', action: getPopularTV, key: 'popularTV' },
  { label: 'Top Rated', action: getTopRatedTV, key: 'topRatedTV' },
];

export default function TVShowsPage() {
  const dispatch = useDispatch();
  const [selected, setSelected] = useState('Popular');

  const {
    airingTodayTV,
    onAirTV,
    popularTV,
    topRatedTV,
    loading,
    error,
  } = useSelector((state) => state.media);

  const category = categories.find((c) => c.label === selected);

  useEffect(() => {
    if (category) dispatch(category.action());
  }, [category, dispatch]);

  const getItemsForCategory = () => {
    switch (category.key) {
      case 'airingTodayTV':
        return airingTodayTV;
      case 'onAirTV':
        return onAirTV;
      case 'popularTV':
        return popularTV;
      case 'topRatedTV':
        return topRatedTV;
      default:
        return [];
    }
  };

  const items = getItemsForCategory() || [];


  return (
    <div className="px-6 py-10 bg-neutral-900 min-h-screen text-white">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">TV Shows</h1>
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
          {items.map((show) => (
            <Link
              href={`/tv/${show.id}`}
              key={show.id}
              className="bg-neutral-800 rounded-lg overflow-hidden hover:scale-105 transition-transform shadow-md"
            >
              <Image
                src={getImageUrl(show.poster_path, 'w500')}
                alt={show.name}
                width={500}
                height={750}
                className="w-full h-auto object-cover"
              />
              <div className="p-2">
                <h3 className="text-sm font-semibold truncate">{show.name}</h3>
                <p className="text-xs text-gray-400">
                  ⭐ {show.vote_average?.toFixed(1) ?? 'N/A'}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
