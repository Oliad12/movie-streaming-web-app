import { NextResponse } from "next/server";
import { prisma } from "@/lib/generated/prisma";

export async function POST(req) {
  const { mediaId, media_type } = await req.json();
  const userId = 1; // TODO: Replace with Clerk/Session user.id

  const exists = await prisma.watchlist.findFirst({
    where: { userId, mediaId },
  });

  if (exists)
    return NextResponse.json({ message: "Already in watchlist" }, { status: 400 });

  const item = await prisma.watchlist.create({
    data: { userId, mediaId },
  });

  return NextResponse.json(item);
}

export async function DELETE(req, { params }) {
  const mediaId = parseInt(params.id);
  const userId = 1;

  await prisma.watchlist.deleteMany({
    where: { userId, mediaId },
  });

  return NextResponse.json({ success: true });
}
