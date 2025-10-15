'use client';

import { useSelector, useDispatch } from 'react-redux';
import { removeFromWatchlist } from '@/redux/auth/watchlistSlice';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getImageUrl } from '@/lib/tmdb';
import { toast } from 'sonner';


export default function WatchlistPage() {
const dispatch = useDispatch();
  const watchlist = useSelector((state) => state.watchlist.watchlist || []);

  const handleRemove = (item) => {
    dispatch(removeFromWatchlist(item));
    toast.success(`${item.title || item.name} removed from watchlist.`);
  };


  return (
    <div className="max-w-6xl mx-auto px-4 py-10 gap-5 text-black">
      <h1 className="text-3xl font-bold mb-6">My Watchlist</h1>

      {watchlist.length === 0 ? (
        <p className="text-gray-400 text-lg">
          You haven’t added anything to your watchlist yet.{' '}
          <Link href="/movie" className="text-blue-500 underline">Browse movies,</Link>{' '}
          <Link href="/tv" className="text-blue-500 underline">TV shows.</Link>
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {watchlist.map((item) => (
            <div
              key={`${item.id}-${item.media_type}`}
              className="relative group bg-[#1c1c1c] rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
            >
              <Link href={`/${item.media_type}/${item.id}`}>
                <div className="relative w-full h-[375px]">
                  <Image
                    src={getImageUrl(item.poster_path)}
                    alt={item.title || item.name}
                    fill
                    className="object-cover transition-transform rounded-xl"
                  />
                  <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                    <h3 className="text-white font-bold text-md truncate mb-1">
                      {item.title || item.name}
                    </h3>
                    <p className="text-xs text-gray-300 mb-2 capitalize">{item.media_type}</p>
                    <p className="text-sm text-gray-300 line-clamp-4 mb-4">
                      {item.overview || 'No overview available.'}
                    </p>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault(); 
                        handleRemove(item);
                      }}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
