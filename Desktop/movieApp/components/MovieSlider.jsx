'use client';

import { useEffect, useRef, useState } from 'react';
import MovieCard from './MovieCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function MediaSlider({
  title,
  items = [],
  media_type = 'movie',
  trending = false,
  onMovieClick,
}) {
  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);
  const scrollAmount = 300;

  const updateArrowVisibility = () => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setShowLeft(scrollLeft > 0);
    setShowRight(scrollLeft + clientWidth < scrollWidth - 5);
  };

  const scrollLeftFunc = () => {
    scrollRef.current?.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  };

  const scrollRightFunc = () => {
    scrollRef.current?.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateArrowVisibility(); 

    const handleScroll = () => updateArrowVisibility();
    const handleResize = () => updateArrowVisibility();

    el.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [items]);

  return (
    <section className="mb-10">
      <div className="container mx-auto px-3 my-10">
        <h2 className="text-xl lg:text-2xl font-bold mb-3 text-white capitalize">
          {title}
        </h2>

        <div className="relative group">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide pr-2"
          >
            {items.length > 0 ? (
              items.map((movie, index) => (
                <MovieCard
                  key={`${movie.id}-${index}`}
                  data={movie}
                  media_type={media_type}
                  trending={trending}
                  index={index + 1}
                  onClick={() => onMovieClick?.(movie)}
                />
              ))
            ) : (
              <p className="text-gray-400">
                No {media_type === 'tv' ? 'TV shows' : 'movies'} found.
              </p>
            )}
          </div>
          {showLeft && (
            <Button
              onClick={scrollLeftFunc}
              className="hidden lg:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white text-black rounded-full pointer-events-auto shadow-md group-hover:flex"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
          )}
          {showRight && (
            <Button
              onClick={scrollRightFunc}
              className="hidden lg:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white text-black rounded-full pointer-events-auto shadow-md group-hover:flex"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
