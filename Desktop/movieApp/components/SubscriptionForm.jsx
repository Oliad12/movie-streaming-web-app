'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';

const plans = [
  { id: 'free', name: 'Free', price: 0, features: ['Limited Access', 'Ads Supported'] },
  { id: 'basic', name: 'Basic', price: 5, features: ['HD Streaming', 'No Ads'] },
  { id: 'premium', name: 'Premium', price: 10, features: ['Ultra HD', 'No Ads', 'Multiple Devices'] },
];

export default function SubscriptionForm({ onSubscribe }) {
  const [selectedPlan, setSelectedPlan] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!selectedPlan) return toast.error('Please select a plan');
    setLoading(true);
    try {
      const plan = plans.find((p) => p.id === selectedPlan);
      await onSubscribe(plan); // call backend / stripe / chapa
      toast.success(`Subscribed to ${plan.name} plan!`);
    } catch (error) {
      toast.error('Subscription failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h2 className="text-2xl font-bold text-white text-center">Choose Your Plan</h2>

      <RadioGroup
        value={selectedPlan}
        onValueChange={setSelectedPlan}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={`cursor-pointer border-2 ${
              selectedPlan === plan.id ? 'border-red-600' : 'border-neutral-700'
            } hover:scale-105 transition-transform`}
          >
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>${plan.price}/month</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-gray-300 space-y-1">
                {plan.features.map((f, i) => (
                  <li key={i}>• {f}</li>
                ))}
              </ul>
            </CardContent>
            <RadioGroupItem
              value={plan.id}
              className="absolute top-2 right-2"
              aria-label={plan.name}
            />
          </Card>
        ))}
      </RadioGroup>

      <Button
        onClick={handleSubscribe}
        className="w-full"
        disabled={loading}
      >
        {loading ? 'Processing...' : 'Subscribe'}
      </Button>
    </div>
  );
}
