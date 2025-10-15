import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { userId, mediaId } = await req.json();

    const history = await prisma.history.create({
      data: { userId, mediaId },
    });

    return NextResponse.json(history);
  } catch (err) {
    console.error("History error:", err);
    return NextResponse.json({ error: "Failed to add to history" }, { status: 500 });
  }
}

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const userId = Number(searchParams.get("userId"));

  if (!userId) return NextResponse.json([]);

  const list = await prisma.history.findMany({
    where: { userId },
    include: { media: true },
    orderBy: { watchedAt: "desc" },
  });

  return NextResponse.json(list);
}
