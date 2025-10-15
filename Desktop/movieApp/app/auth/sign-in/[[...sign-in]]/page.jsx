'use client';

import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <SignIn
        appearance={{
          variables: {
            colorPrimary: '#00b3ff',
            colorBackground: '#0d0d0d',
            colorText: '#ffffff',
          },
        }}
       path="/auth/sign-in"
        routing="path"
        signUpUrl="/auth/sign-up"
      />
    </div>
  );
}
