'use client';

import { SignUp } from '@clerk/nextjs';


export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <SignUp
                appearance={{
                  variables: {
                    colorPrimary: '#00b3ff',
                    colorBackground: '#0f172a',
                    colorText: '#ffffff',
                  },
        }}
       path="/auth/sign-up"
        routing="path"
        signUpUrl="/auth/sign-in"
      />
    </div>
  );
}
