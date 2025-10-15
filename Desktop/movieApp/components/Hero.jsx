'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function Hero({ feature }) {
  const router = useRouter();

  if (!feature) return null;

  const title = feature.title || feature.name;
  const release = feature.release_date || feature.first_air_date || '';
  const overview = feature.overview;

  const handleWatchNow = () => {
    if (feature.media_type === 'movie') {
      router.push(`/movie/${feature.id}`);
    } else if (feature.media_type === 'tv') {
      router.push(`/tv/${feature.id}`);
    }
  };

  return (
    <AnimatePresence mode="wait">
      {feature && (
        <motion.section
          key={feature.id} // unique key to trigger animation
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.5 }}
          className="relative w-full bg-neutral-900 text-white overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 z-0">
            <Image
              src={`https://image.tmdb.org/t/p/original${
                feature.backdrop_path || feature.poster_path
              }`}
              alt={title}
              fill
              className="object-cover opacity-30"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/90 via-transparent to-neutral-900/80" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 flex flex-col-reverse md:flex-row items-center md:items-start gap-8">
            {/* Poster */}
            <div className="w-[70%] max-w-[250px] mx-auto md:mx-0 md:w-[250px] flex-shrink-0">
              <Image
                src={`https://image.tmdb.org/t/p/w500${feature.poster_path}`}
                alt={title}
                width={250}
                height={375}
                className="rounded-lg shadow-lg"
              />
            </div>

            {/* Text Content */}
            <div className="text-center md:text-left space-y-4 md:space-y-6">
              <h1 className="text-2xl md:text-4xl font-bold">{title}</h1>
              {release && (
                <p className="text-sm md:text-base text-gray-400">{release}</p>
              )}
              <p className="text-sm md:text-base text-gray-300 line-clamp-5">
                {overview}
              </p>

              {/* Watch Now Button */}
              <button
                onClick={handleWatchNow}
                className="mt-6 bg-red-600 px-6 py-2 rounded-lg text-white font-medium hover:bg-red-700 transition"
              >
                Watch Now
              </button>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
