'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function SubscriptionPlanCard({ plan, email, name }) {
  const [loading, setLoading] = useState(false);

  const handleStripeCheckout = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId: plan.id, email, name }),
      });
      const data = await res.json();
      if (data.id) {
        const stripe = await import('@stripe/stripe-js').then(m =>
          m.loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
        );
        stripe.redirectToCheckout({ sessionId: data.id });
      } else {
        throw new Error('Stripe checkout session error');
      }
    } catch (err) {
      toast.error('Stripe payment failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChapaPayment = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/chapa/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId: plan.id, email, name }),
      });
      const data = await res.json();
      if (data.checkout_url) {
        window.location.href = data.checkout_url;
      } else {
        throw new Error('Chapa checkout error');
      }
    } catch (err) {
      toast.error('Chapa payment failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-neutral-800 p-6 rounded-lg text-white space-y-4">
      <h2 className="text-xl font-bold">{plan.name}</h2>
      <p className="text-gray-400">{plan.description}</p>
      <p className="text-green-400 text-lg font-semibold">{plan.price}</p>
      <div className="flex gap-4">
        <Button disabled={loading} onClick={handleStripeCheckout}>
          Pay with Stripe
        </Button>
        <Button disabled={loading} onClick={handleChapaPayment}>
          Pay with Chapa
        </Button>
      </div>
    </div>
  );
}
