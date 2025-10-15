import { PrismaClient } from '../lib/generated/prisma/index.js';
import {
  fetchPopularMovies,
  fetchTopRatedMovies,
  fetchPopularTV,
  fetchTopRatedTV,
} from '../lib/tmdb.js';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting real-data seeding...');
  const staticGenreNames = [
    'Action',
    'Adventure',
    'Animation',
    'Comedy',
    'Documentary',
    'Drama',
    'Family',
    'Fantasy',
    'History',
    'Horror',
    'Music',
    'Mystery',
    'Romance',
    'Science Fiction',
    'TV Movie',
    'Thriller',
    'War',
    'Western',
  ];

  const genreRecords = await Promise.all(
    staticGenreNames.map((name) =>
      prisma.genre.upsert({
        where: { name },
        update: {},
        create: { name },
      })
    )
  );
  console.log(`✅ Created or upserted ${genreRecords.length} genres`);

  console.log('🎬 Fetching TMDB data (movies & TV shows)...');
  const [popMovies, topMovies, popTV, topTV] = await Promise.all([
    fetchPopularMovies(),
    fetchTopRatedMovies(),
    fetchPopularTV(),
    fetchTopRatedTV(),
  ]);

  const moviesToSeed = popMovies.slice(0, 10).concat(topMovies.slice(0, 10));
  const tvToSeed = popTV.slice(0, 10).concat(topTV.slice(0, 10));

  const allMediaObjs = [];

  for (const m of moviesToSeed) {
    try {
      const media = await prisma.media.upsert({
        where: { tmdbId: m.id.toString() },
        update: {}, 
        create: {
          tmdbId: m.id.toString(),
          title: m.title,
          description: m.overview,
          type: 'MOVIE',
          releaseDate: m.release_date ? new Date(m.release_date) : null,
          rating: m.vote_average,
          posterUrl: m.poster_path,
          backdrop: m.backdrop_path,
          genres: m.genre_ids ? m.genre_ids.map((gid) => {

            return String(gid);
          }) : [],
          genreId: genreRecords.length > 0 ? genreRecords[0].id : null,
        },
      });
      allMediaObjs.push(media);
    } catch (err) {
      console.error('Error seeding movie:', m.id, err);
    }
  }

  // --- 4. Seed TV shows ---
  for (const tv of tvToSeed) {
    try {
      const media = await prisma.media.upsert({
        where: { tmdbId: tv.id.toString() },
        update: {},
        create: {
          tmdbId: tv.id.toString(),
          title: tv.name,
          description: tv.overview,
          type: 'TV',
          releaseDate: tv.first_air_date ? new Date(tv.first_air_date) : null,
          rating: tv.vote_average,
          seasons: tv.number_of_seasons || null,
          posterUrl: tv.poster_path,
          backdrop: tv.backdrop_path,
          // genres similar
          genres: tv.genre_ids ? tv.genre_ids.map((gid) => String(gid)) : [],
          genreId: genreRecords.length > 0 ? genreRecords[0].id : null,
        },
      });
      allMediaObjs.push(media);
    } catch (err) {
      console.error('Error seeding TV show:', tv.id, err);
    }
  }

  console.log(`✅ Inserted ${allMediaObjs.length} media items`);

  // --- 5. Create sample users ---
  console.log('👤 Creating users...');
  const userA = await prisma.user.upsert({
    where: { externalId: 'user_340eiVOYwAhqDmmFE1tmYY5v2' },
    update: {},
    create: {
      externalId: 'user_340eiVOYwAhqDmmFE1tmYY5v2',
      email: 'tom23@gmail.com',
      name: 'Tomas Tesema',
    },
  });

  const userB = await prisma.user.upsert({
    where: { externalId: 'user_real_002' },
    update: {},
    create: {
      externalId: 'user_real_002',
      email: 'user2@seed.com',
      name: 'Seed User Two',
    },
  });

  console.log('📝 Creating watchlist, favorites, history for users...');
  for (const user of [userA, userB]) {
    // pick some media
    const shuffled = allMediaObjs.sort(() => 0.5 - Math.random());
    const sample = shuffled.slice(0, 5);
    for (const media of sample) {
      // watchlist
      await prisma.watchlist.createMany({
        skipDuplicates: true,
        data: {
          userId: user.id,
          mediaId: media.id,
        },
      });

      // favorites
      await prisma.favorite.createMany({
        skipDuplicates: true,
        data: {
          userId: user.id,
          mediaId: media.id,
        },
      });

      // history
      await prisma.history.createMany({
        skipDuplicates: true,
        data: {
          userId: user.id,
          mediaId: media.id,
        },
      });
    }
  }

  console.log('✅ Watchlist, favorites, history done');

  console.log('💬 Creating reviews...');
  for (let i = 0; i < 10; i++) {
    const user = i % 2 === 0 ? userA : userB;
    const media = allMediaObjs[i];
    if (!media) continue;
    await prisma.review.create({
      data: {
        userId: user.id,
        mediaId: media.id,
        rating: Math.floor(Math.random() * 5) + 1,
        comment: `This is a review for ${media.title}. Very interesting!`,
      },
    });
  }
  console.log('✅ Reviews seeded');

  console.log('🌟 Real data seeding complete.');
}

main()
  .then(async () => {
    console.log('Disconnecting prisma...');
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error('Error in seeding:', error);
    await prisma.$disconnect();
    process.exit(1);
  });
