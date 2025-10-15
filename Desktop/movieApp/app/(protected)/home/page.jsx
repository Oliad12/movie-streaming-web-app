'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { getFeatured, getTrending, getRecommended, getNewReleases } from '@/redux/mediaSlice';
import Hero from '@/components/Hero';
import MovieSlider from '@/components/MovieSlider';

export default function HomePage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { featured, trending, recommended, newReleases, loading, error } = useSelector(
    (state) => state.media
  );

  useEffect(() => {
    dispatch(getFeatured());
    dispatch(getTrending());
    dispatch(getRecommended());
    dispatch(getNewReleases());
  }, [dispatch]);

  const goToDetail = (media) => {
    const type = media.media_type === 'tv' ? 'tv' : 'movie';
    router.push(`/${type}/${media.id}`);
  };

  if (loading) return <p className="text-center text-white mt-10">Loading...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div className="bg-neutral-900 min-h-screen">
      {featured && <Hero feature={featured} onClick={goToDetail} />}

      <MovieSlider
        title="Trending Now"
        items={trending || []}
        onMovieClick={goToDetail}/>

      <MovieSlider
        title="New Releases"
        items={newReleases || []}
        onMovieClick={goToDetail}/>
      <MovieSlider
        title="Recommended For You"
        items={recommended || []}
        onMovieClick={goToDetail}/>
    </div>
  );
}
