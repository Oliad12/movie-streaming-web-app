import Stripe from "stripe";
import { prisma } from "@/lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  const sig = req.headers.get("stripe-signature");
  const body = await req.text();
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  // Handle successful payment
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const userId = session.metadata.userId;
    const planType = session.metadata.planType;
    const amount = session.amount_total / 100;
    const currency = session.currency.toUpperCase();

    // Upsert subscription
    const subscription = await prisma.subscription.upsert({
      where: { userId: parseInt(userId, 10) },
      update: {
        type: planType,
        status: "ACTIVE",
        endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
      },
      create: {
        userId: parseInt(userId, 10),
        type: planType,
        status: "ACTIVE",
        startDate: new Date(),
        endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
      },
    });

    // Record payment
    await prisma.payment.create({
      data: {
        userId: parseInt(userId, 10),
        subscriptionId: subscription.id,
        paymentGateway: "STRIPE",
        amount,
        currency,
        paymentStatus: "COMPLETED",
        transactionId: session.id,
      },
    });
  }

  return new Response(JSON.stringify({ received: true }), { status: 200 });
}
