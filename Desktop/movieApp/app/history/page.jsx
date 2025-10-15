'use client';

import { useSelector, useDispatch } from 'react-redux';
import { clearHistory, removeFromHistory } from '@/redux/auth/watchlistSlice';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HistoryPage() {
  const dispatch = useDispatch();
  const history = useSelector((state) => state.watchlist.history || []);

  const handleRemoveOne = (item) => {
    if (confirm(`Remove "${item.title || item.name}" from history?`)) {
      dispatch(removeFromHistory({ id: item.id, media_type: item.media_type }));
    }
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all history?')) {
      dispatch(clearHistory());
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-white">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-black">My Watch History</h1>
        {history.length > 0 && (
          <Button
            variant="destructive"
            size="sm"
            onClick={handleClearAll}
            aria-label="Clear all watch history"
          >
            Clear All History
          </Button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="text-gray-400 text-lg">
          No watch history yet.{' '}
          <Link href="/movie" className="text-blue-500 underline">
            Browse movies,
          </Link>
          <Link href="/tv" className="text-blue-500 underline">
           Tv movies
          </Link>
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {history.map((item) => (
            <div
              key={`${item.id}-${item.media_type}`}
              className="relative group bg-[#1c1c1c] rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
            >
              <Link href={`/${item.media_type}/${item.id}`} className="block w-full h-[375px] relative">
                <Image
                  src={
                    item.poster_path
                      ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                      : '/placeholder.jpg'
                  }
                  alt={item.title || item.name}
                  fill
                  className="object-cover rounded-xl"
                />
              </Link>

              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                <h3 className="text-white font-bold text-md truncate mb-1">
                  {item.title || item.name}
                </h3>
                <p className="text-xs text-gray-300 mb-2 capitalize">
                  {item.media_type}
                </p>
                <p className="text-sm text-gray-300 line-clamp-3 mb-4">
                  {item.overview || 'No overview available.'}
                </p>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={(e) => {
                    e.preventDefault();
                    handleRemoveOne(item);
                  }}
                  aria-label={`Remove ${item.title || item.name} from history`}
                >
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}