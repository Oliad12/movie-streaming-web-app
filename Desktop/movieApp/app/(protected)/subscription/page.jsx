"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSubscription } from "@/redux/auth/subscriptionSlice";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const plans = [
  {
    type: "Free",
    price: 0,
    features: ["Limited content", "Ads included"],
  },
  {
    type: "Basic",
    price: 5,
    features: ["HD Content", "1 Device", "No Ads"],
  },
  {
    type: "Premium",
    price: 10,
    features: ["Ultra HD", "3 Devices", "No Ads"],
  },
];

export default function SubscriptionPage() {
  const dispatch = useDispatch();
  const subscriptionState = useSelector((state) => state.subscription);
  const { currentPlan, status } = subscriptionState;

  useEffect(() => {
    dispatch(fetchSubscription());
  }, [dispatch]);

  // Stripe Payment
  const handleStripeSubscribe = async (plan) => {
    const res = await fetch("/api/payment/stripe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planType: plan.type, price: plan.price, currency: "USD" }),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url; // redirect to Stripe Checkout
  };

  // Chapa Payment
  const handleChapaSubscribe = async (plan) => {
    const res = await fetch("/api/payment/chapa", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planType: plan.type, price: plan.price, currency: "USD" }),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url; // redirect to Chapa Checkout
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Choose Your Plan</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isCurrent = currentPlan?.type === plan.type;

          return (
            <Card key={plan.type} className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold">{plan.type}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-semibold">${plan.price}/mo</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {plan.features.map((f, i) => (
                    <li key={i}>✅ {f}</li>
                  ))}
                </ul>

                {isCurrent ? (
                  <Button className="mt-4 w-full" disabled>
                    Current Plan
                  </Button>
                ) : (
                  <>
                    <Button
                      className="mt-4 w-full"
                      onClick={() => handleStripeSubscribe(plan)}
                      disabled={status === "loading"}
                    >
                      {status === "loading" ? "Processing..." : "Subscribe with Stripe"}
                    </Button>
                    <Button
                      className="mt-2 w-full bg-yellow-500"
                      onClick={() => handleChapaSubscribe(plan)}
                      disabled={status === "loading"}
                    >
                      {status === "loading" ? "Processing..." : "Subscribe with Chapa"}
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
