import { currentUser } from '@clerk/nextjs/server';
import prisma from './prisma'; 

export const checkUser = async () => {
  const user = await currentUser();

  if (!user) {
    return null;
  }
  let existingUser = await prisma.user.findUnique({
    where: { externalId: user.id },
    include: {
      favorites: true,
      watchlist: true,
      subscriptions: true,
      history: true,
      reviews: true,
      payments: true,
    },
  });

  if (!existingUser) {
    existingUser = await prisma.user.create({
      data: {
        externalId: user.id,
        email: user.emailAddresses?.[0]?.emailAddress || '',
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
        image: user.imageUrl || null,
      },
      include: {
        favorites: true,
        watchlist: true,
        subscriptions: true,
        history: true,
        reviews: true,
        payments: true,
      },
    });
  }

  return existingUser;
};
