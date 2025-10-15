import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { planType, price, currency } = await req.json();

  // Create Chapa payment
  const chapaRes = await fetch("https://api.chapa.co/v1/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: price,
      currency,
      email: "user@example.com", // replace with real email from Clerk
      first_name: planType,
      callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/subscription/success`,
      tx_ref: `tx_${Date.now()}`,
    }),
  });

  const data = await chapaRes.json();
  return NextResponse.json({ url: data.data.checkout_url });
}
