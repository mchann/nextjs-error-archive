'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff, Bug } from 'lucide-react';
import Link from 'next/link';
import SocialAuth from './SocialAuth';
import { toast } from 'sonner';
import { signIn } from 'next-auth/react'; // <-- INI KUNCI UTAMANYA

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Email dan password wajib diisi!");
      return;
    }

    const toastId = toast.loading("Sedang memverifikasi data...");

    // Memanggil NextAuth untuk login pakai email & password
    const res = await signIn('credentials', {
      email,
      password,
      redirect: false, // Cegah NextAuth me-refresh halaman otomatis
    });

    if (res?.error) {
      // Jika salah password / email tidak ada (pesan error dari route.ts)
      toast.error(res.error, { id: toastId });
    } else if (res?.ok) {
      // Jika sukses login
      toast.success("Berhasil masuk! Mengalihkan...", { id: toastId });
      router.push('/dashboard'); // Arahkan ke halaman utama kamu
      router.refresh(); // Segarkan sesi agar Next.js tahu user sudah login
    }
  };

  return (
    <div className="w-full max-w-sm space-y-8">
      {/* Brand Header */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold">
            <Bug className="w-5 h-5" />
        </div>
        <span className="font-bold text-xl">Error Archive</span>
      </div>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Sign in</h1>
        <p className="text-muted-foreground mt-2">Enter your details to access your account</p>
      </div>

      {/* UBAH onSubmit DI SINI */}
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-black outline-none" 
              placeholder="johndoe@gmail.com" 
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-1.5 block">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
            <input 
              type={showPassword ? "text" : "password"} 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-10 py-2 border border-border rounded-lg focus:ring-2 focus:ring-black outline-none" 
              placeholder="••••••" 
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)} 
              className="absolute right-3 top-2.5 text-muted-foreground"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" className="w-4 h-4 rounded border-border" /> Remember me
          </label>
          <Link href="#" className="text-sm font-medium hover:underline">Forgot Password</Link>
        </div>

        <button type="submit" className="w-full bg-black text-white py-2.5 rounded-lg font-medium hover:bg-black/90 transition-colors">
          Sign in
        </button>
      </form>

      <SocialAuth />

      <div className="text-center text-sm text-muted-foreground">
        Don't have an account?{' '}
        <Link href="/register" className="text-primary font-bold hover:underline transition-all">
          Sign up
        </Link>
      </div>
    </div>
  );
}