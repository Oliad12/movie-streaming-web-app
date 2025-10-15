'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTVShowById } from '@/redux/mediaSlice';
import { toast } from 'sonner';
import { addToWatchlist, removeFromWatchlist, addToFavorites, removeFromFavorites, addToHistory, } from '@/redux/auth/watchlistSlice';
import { Circle } from 'rc-progress';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from '@/components/ui/dialog';
import { Heart, BookmarkPlus } from 'lucide-react';
import Image from 'next/image';
import { getImageUrl } from '@/lib/tmdb';
import MoviePlayer from '@/components/MoviePlayer';


export default function TVShowDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [selected, setSelected] = useState('');
  const [trailerKey, setTrailerKey] = useState('');

  const { selectedTV: tv, loading, error } = useSelector((state) => state.media);
  const watchlist = useSelector((state) => state.watchlist.tv || []);
  const favorites = useSelector((state) => state.watchlist.favorites || []);
  const isInWatchlist = tv && watchlist.some((item) => item.id === tv.id && item.media_type === 'tv');
  const isInFavorites = tv && favorites.some((item) => item.id === tv.id && item.media_type === 'tv');


  useEffect(() => {
    if (!id) return;

    dispatch(fetchTVShowById(String(id)));
    fetchTrailer();

    async function fetchTrailer() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/tv/${id}/videos?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US`
        );
        const data = await res.json();
        const trailer = data.results?.find(
          (vid) => vid.type === 'Trailer' &&
            vid.site === 'YouTube' &&
            ['Trailer', 'Teaser', 'Featurette', 'Clip'].includes(vid.type)
        );
        if (trailer) {
          setTrailerKey(trailer.key);
        } else {
          setTrailerKey('');
        }
      } catch (err) {
        console.error('Failed to fetch trailer:', err);
        setTrailerKey('');
      }
    }
  }, [dispatch, id]);

  const voteScore = Math.round((tv?.vote_average || 0) * 10);

  const handleToggleWatchlist = () => {
    const item = {
      id: tv.id,
      media_type: 'tv',
      title: tv.name,
      poster_path: tv.poster_path,
      overview: tv.overview,
    };

    if (isInWatchlist) {
      dispatch(removeFromWatchlist({ item }));
      toast.warning(`${item.title || item.name} removed from Watchlist`);
    } else {
      dispatch(addToWatchlist(item));
      toast.success(`${item.title || item.name} added to Watchlist`);
    }
  };
  const handleToggleFavorites = () => {
    const item = {
      id: tv.id,
      media_type: 'tv',
      title: tv.name,
      poster_path: tv.poster_path,
      overview: tv.overview,
    };

    if (isInFavorites) {
      dispatch(removeFromFavorites(item));
      toast.warning(`${item.title || item.name} removed from favorites`);
    } else {
      dispatch(addToFavorites(item));
      toast.success(`${item.title || item.name} added to favorites`);
    }
  };


  const toggle = (key) => {
    setSelected((prev) => (prev === key ? '' : key));
  };

  if (loading) return <p className="text-center mt-10 text-white">Loading...</p>;
  if (error) return <p className="text-center text-red-600 mt-10">{error}</p>;
  if (!tv) return null;

  return (
    <div className="w-full bg-neutral-900 min-h-screen text-white">
      <div className="relative w-full h-[500px] overflow-hidden">
        <Image
          src={getImageUrl(tv.backdrop_path)}
          alt={tv.name}
          fill
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900 via-neutral-900/80 to-transparent" />
      </div>
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row gap-10 -mt-80 relative z-10">
        <div className="min-w-[250px] w-[250px] shadow-xl">
          <Image
            src={getImageUrl(tv.poster_path)}
            alt={tv.name}
            width={250}
            height={375}
            className="rounded-lg"
          />
        </div>

        <div className="flex-1 space-y-5">
          <h1 className="text-4xl font-bold">
            {tv.name}{' '}
            <span className="text-gray-400 font-normal">
              ({new Date(tv.first_air_date).getFullYear()})
            </span>
          </h1>

          {tv.tagline && (
            <p className="text-gray-300 italic text-sm">{tv.tagline}</p>
          )}

          <div className="flex items-center gap-4">
            <div className="relative w-14 h-14">
              <Circle
                percent={voteScore}
                strokeWidth={5}
                strokeColor={
                  voteScore >= 70 ? '#16a34a' : voteScore >= 50 ? '#facc15' : '#dc2626'
                }
                trailColor="#333"
              />
              <div className="absolute inset-0 flex items-center justify-center font-bold text-sm">
                {voteScore}%
              </div>
            </div>
            <span className="text-sm text-gray-400">User Score</span>
          </div>

          <div className="flex gap-6 mt-6">
            <div className="flex flex-col items-center space-y-1">
              <button
                onClick={() => {
                  handleToggleWatchlist();
                  toggle('watchlist');
                }}
                className={`w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center transition-all duration-300 ease-in-out transform hover:scale-110 
      ${selected === 'watchlist' || isInWatchlist
                    ? 'bg-blue-600 text-white'
                    : 'text-blue-400 hover:bg-blue-600 hover:text-white'
                  }`}
              >
                <BookmarkPlus className="w-4 h-4" />
              </button>
              {(selected === 'watchlist' || isInWatchlist) && (
                <span className="text-xs text-white transition-opacity duration-300">Watchlist</span>
              )}
            </div>

            <div className="flex flex-col items-center space-y-1">
              <button onClick={() => {
                handleToggleFavorites();
                toggle('favorite');
              }}
                className={`w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center transition-all duration-300 ease-in-out transform hover:scale-110 
      ${selected === 'favorite' || isInFavorites
                    ? 'bg-pink-600 text-white'
                    : 'text-pink-400 hover:bg-pink-600 hover:text-white'
                  }`}
              >
                <Heart className="w-4 h-4" />
              </button>
              {(selected === 'favorite' || isInFavorites) && (
                <span className="text-xs text-white transition-opacity duration-300">Favorite</span>
              )}
            </div>

            {trailerKey && (
              <div className="flex flex-col items-center space-y-1">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      className="transition-opacity duration-300 ease-in-out hover:scale-105 text-white px-4 py-2 rounded"
                      onClick={() => {
                        dispatch(
                          addToHistory({
                            id: tv.id,
                            title: tv.name,
                            poster_path: tv.poster_path,
                            media_type: 'tv',
                          })
                        );
                        toast.success(`${tv.name} added to your watch history.`);
                      }}
                    >
                      ▶ Play
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-pink-600 border-none max-w-3xl w-full p-0 overflow-hidden">
                    <span className="sr-only">
                      <DialogTitle>{tv.name} Trailer</DialogTitle>
                    </span>
                    <div className="aspect-video w-full">
                      <iframe
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                        title="Trailer"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                      />
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            )}

          </div>

          <p className="text-sm text-gray-200">{tv.overview}</p>
          <div className="text-sm text-gray-400 space-y-1 pt-4">
            <p><strong>Status:</strong> {tv.status}</p>
            <p><strong>Seasons:</strong> {tv.number_of_seasons}</p>
            <p><strong>Episodes:</strong> {tv.number_of_episodes}</p>
            <p><strong>First Air:</strong> {tv.first_air_date}</p>
            <p><strong>Genres:</strong> {tv.genres?.map((g) => g.name).join(', ')}</p>
          </div>
          {tv.videoUrl && (
            <MoviePlayer
              src={tv.videoUrl}
              poster={getImageUrl(tv.poster_path)}
              onPlay={() => {
                dispatch(
                  addToHistory({
                    id: tv.id,
                    title: tv.title,
                    poster_path: tv.poster_path,
                    media_type: 'tv',
                    overview: tv.overview,
                  })
                )

                toast.success(`${tv.title} added to your watch history.`);
              }}
            />
          )}

        </div>
      </div>
    </div>
  );
}
