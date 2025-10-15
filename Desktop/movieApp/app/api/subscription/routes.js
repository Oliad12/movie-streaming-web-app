import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// 🔹 Get current user subscription
export async function GET() {
  const { userId } = auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const subscription = await prisma.subscription.findFirst({
    where: { userId: parseInt(userId, 10) }, // ✅ ensure integer
    include: { payments: true },
  });

  return NextResponse.json({ subscription });
}

// 🔹 Create or update subscription
export async function POST(req) {
  const { userId } = auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { type, paymentGateway, amount, currency, transactionId } = body;

  // ✅ Upsert subscription
  const subscription = await prisma.subscription.upsert({
    where: { userId: parseInt(userId, 10) },
    update: {
      type,
      status: "ACTIVE",
      endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)), // 1 month plan
    },
    create: {
      userId: parseInt(userId, 10),
      type,
      status: "ACTIVE",
      startDate: new Date(),
      endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
    },
  });

  // ✅ Record payment
  const payment = await prisma.payment.create({
    data: {
      userId: parseInt(userId, 10),
      subscriptionId: subscription.id,
      paymentGateway,
      amount,
      currency,
      paymentStatus: "COMPLETED",
      transactionId,
    },
  });

  return NextResponse.json({ subscription, payment });
}
