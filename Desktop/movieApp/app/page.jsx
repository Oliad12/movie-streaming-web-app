'use client';

import Link from 'next/link';
import welcomeBg from '@/assets/welcome-bg.jpg';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="relative w-full min-h-screen bg-neutral-900 text-white overflow-hidden">
      <Image
        src={welcomeBg}
        alt="Hero Background"
        fill
        className="absolute inset-0 z-0 opacity-30 object-cover"
        
      />
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/90 via-transparent to-neutral-900/80 z-10" />
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen px-4 text-center">
         
        <h1 className="text-4xl md:text-6xl font-bold mb-6 ">
          Welcome to{' '}
          <span className="bg-gradient-to-r from-[#bd6818] to-[#B923E1] bg-clip-text text-transparent">
            MovieStreamApp
          </span>
        </h1>
        <h2 className="text-lg md:text-xl max-w-2xl mb-8">
          Stream the latest movies and TV shows in HD. Unlimited access with one subscription.
        </h2>
                      <h2 className="mb-4 text-xl text-center text-stone-400 font-light sm:text-2xl">
                Watch anywahere.Cancel anytime
              </h2>
              <h3 className="mb-2 text-center text-stone-400 font-light sm:text-xl sm:mb-8">
                Ready to watch? Enter your email to create or restart your
                membership.
              </h3>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/auth/sign-in">
            <Button variant="outline" size="lg"
            className="rounded-full border-2 border-[#B415FF] bg-gradient-to-r from-[#DF8908] to-[#B415FF] text-white hover:opacity-90">
              Sign In
            </Button>
          </Link>
          <Link href="/auth/sign-up">
            <Button
              variant="outline"
              size="lg"
              className="transition-all duration-15 transform active:scale-0.5s rounded-full border-2 border-[#B415FF] bg-gradient-to-r from-[#DF8908] to-[#B415FF] text-white hover:opacity-90"
            >
             Get Started
            </Button>
          </Link>
        </div>
      
      </div>
    </div>
  );
}
