'use client';

import { signIn } from 'next-auth/react';

export default function SocialAuth() {
  return (
    <button 
     onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
      className="w-full flex items-center justify-center gap-3 py-2.5 border border-border rounded-lg hover:bg-muted transition-colors font-medium text-sm"
    >
      <span>Sign in with Google</span>
    </button>
  );
}