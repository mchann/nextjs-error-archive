'use client'; 

import { signIn } from 'next-auth/react';

export default function SignInButton() {
  return (
    <button 
      onClick={() => signIn('google')} 
      className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-all"
    >
      Login dengan Google
    </button>
  );
}