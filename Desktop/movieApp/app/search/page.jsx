'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Clock, X, Star } from 'lucide-react';
import Image from 'next/image';

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const HISTORY_KEY = 'search_history';

const GENRES = {
  movie: {},
  tv: {},
};

async function loadGenres() {
  const [movieRes, tvRes] = await Promise.all([
    fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`),
    fetch(`https://api.themoviedb.org/3/genre/tv/list?api_key=${API_KEY}`),
  ]);
  const movieData = await movieRes.json();
  const tvData = await tvRes.json();
  movieData.genres.forEach((g) => (GENRES.movie[g.id] = g.name));
  tvData.genres.forEach((g) => (GENRES.tv[g.id] = g.name));
}

function SearchHistory({ history, onClickTerm, onRemoveTerm, onClearAll }) {
  return (
    <AnimatePresence>
      {history.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          className="mt-4 bg-neutral-800 p-4 rounded-lg shadow relative max-h-52 overflow-y-auto"
        >
          <div className="text-sm text-gray-400 mb-2 font-semibold">Recent Searches</div>
          <ul className="space-y-2">
            {history.map((term, i) => (
              <li
                key={i}
                className="flex items-center justify-between gap-2 text-gray-300 hover:text-white cursor-pointer rounded px-2 py-1 transition-colors"
              >
                <div
                  onClick={() => onClickTerm(term)}
                  className="flex items-center gap-2 flex-1 select-none"
                >
                  <Clock className="w-4 h-4" />
                  <span>{term}</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveTerm(term);
                  }}
                  className="p-1 hover:text-red-400 text-red-500"
                  aria-label={`Remove ${term} from history`}
                >
                  <X className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={onClearAll}
            className="absolute bottom-2 right-2 text-xs text-blue-400 hover:text-red-600 transition"
          >
            Clear All
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function SearchPage() {
  const router = useRouter();
  const inputRef = useRef(null);
  const loadMoreRef = useRef(null);

  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [history, setHistory] = useState([]);
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Load genre map and history on mount
  useEffect(() => {
    loadGenres();
    const saved = localStorage.getItem(HISTORY_KEY);
    if (saved) setHistory(JSON.parse(saved));
    inputRef.current?.focus();
  }, []);

  const saveToHistory = (term) => {
    const updated = [term, ...history.filter((h) => h !== term)].slice(0, 5);
    setHistory(updated);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  };

  const clearHistory = () => {
    localStorage.removeItem(HISTORY_KEY);
    setHistory([]);
  };

  const fetchResults = async (q, pg = 1) => {
    const res = await fetch(
      `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(q)}&page=${pg}`
    );
    const data = await res.json();
    const valid =
      data.results?.filter(
        (r) =>
          (filter === 'all' || r.media_type === filter) &&
          (r.media_type === 'movie' || r.media_type === 'tv')
      ) || [];
    setHasMore(data.page < data.total_pages);
    return valid;
  };

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      setPage(1);
      return;
    }

    const delay = setTimeout(async () => {
      const newResults = await fetchResults(query, 1);
      setResults(newResults);
      setPage(2);
    }, 300);

    return () => clearTimeout(delay);
  }, [query, filter]);

  const loadMore = useCallback(async () => {
    if (!query || !hasMore) return;
    const more = await fetchResults(query, page);
    setResults((prev) => [...prev, ...more]);
    setPage((p) => p + 1);
  }, [query, page, hasMore]);

  // IntersectionObserver for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { threshold: 1 }
    );
    const current = loadMoreRef.current;
    if (current) observer.observe(current);
    return () => current && observer.unobserve(current);
  }, [loadMore]);

  const handleSelect = (item) => {
    if (!['movie', 'tv'].includes(item.media_type)) return;
    saveToHistory(query);
    setQuery('');
    router.push(`/${item.media_type}/${item.id}`);
  };

  const highlight = (text) => {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text?.split(regex).map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} className="bg-yellow-400 text-black px-1 rounded">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white px-2 py-3 md:p-5 rounded ">
      <div className="max-w-3xl mx-auto ">
        {/* Search Input */}
        <div className="flex items-center bg-neutral-800 px-2 py-3 rounded shadow-md ring-1 ring-neutral-700">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for a movie or TV show..."
            className="flex-1 bg-transparent outline-none px-3 text-sm text-white"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && results[0] && handleSelect(results[0])}
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-gray-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 text-sm mt-4">
          {['all', 'movie', 'tv'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-3 py-1 rounded-full border ${
                filter === type
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'border-gray-500 text-gray-300'
              }`}
            >
              {type === 'all' ? 'All' : type.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Recent Search History */}
        {query.length < 2 && (
          <SearchHistory
            history={history}
            onClickTerm={(term) => setQuery(term)}
            onRemoveTerm={(term) => {
              const filtered = history.filter((h) => h !== term);
              setHistory(filtered);
              localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
            }}
            onClearAll={clearHistory}
          />
        )}

        {/* Results */}
        <ul className="mt-6 space-y-4">
          {results.map((item) => (
            <li
              key={`${item.id}-${item.media_type}`}
              onClick={() => handleSelect(item)}
              className="flex items-center gap-4 bg-neutral-800 p-3 rounded hover:bg-neutral-700 cursor-pointer transition"
            >
              <Image
                src={`https://image.tmdb.org/t/p/w92${item.poster_path}`}
                alt={item.title || item.name}
                width={50}
                height={75}
                className="rounded object-cover"
              />
              <div>
                <p className="font-medium">{highlight(item.title || item.name)}</p>
                <p className="text-xs text-gray-400 capitalize">{item.media_type}</p>
                <div className="flex items-center gap-2 text-sm text-gray-400 mt-1">
                  <Star className="w-4 h-4 text-yellow-400" />
                  {item.vote_average?.toFixed(1) || 'N/A'}
                </div>
                <div className="text-xs text-gray-400">
                  {item.genre_ids
                    ?.map((id) => GENRES[item.media_type]?.[id])
                    .filter(Boolean)
                    .join(', ')}
                </div>
              </div>
            </li>
          ))}
        </ul>

       { /* Infinite Scroll Loader */}
        {query && hasMore && (
          <div ref={loadMoreRef} className="text-center py-6 text-sm text-gray-400">
            Loading more...
          </div>
        )}
      </div>
    </div>
  );
}
