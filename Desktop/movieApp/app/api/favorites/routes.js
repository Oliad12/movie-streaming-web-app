import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { userId, mediaId } = await req.json();

    const exists = await prisma.favorite.findUnique({
      where: { userId_mediaId: { userId, mediaId } },
    });

    if (exists) {
      await prisma.favorite.delete({
        where: { userId_mediaId: { userId, mediaId } },
      });
      return NextResponse.json({ message: "Removed from favorites" });
    }

    const fav = await prisma.favorite.create({
      data: { userId, mediaId },
    });

    return NextResponse.json(fav);
  } catch (err) {
    console.error("Favorites error:", err);
    return NextResponse.json({ error: "Failed to update favorites" }, { status: 500 });
  }
}

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const userId = Number(searchParams.get("userId"));

  if (!userId) return NextResponse.json([]);

  const list = await prisma.favorite.findMany({
    where: { userId },
    include: { media: true },
  });

  return NextResponse.json(list);
}
