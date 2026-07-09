'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation'; 
import { Mail, Lock, Eye, EyeOff, Bug, User } from 'lucide-react';
import Link from 'next/link';
import SocialAuth from './SocialAuth';
import { toast } from 'sonner';

export default function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [name, setName] = useState(''); 
  const [email, setEmail] = useState(''); 
  const [confirmPassword, setConfirmPassword] = useState(''); 

  const getStrength = (pass: string) => {
    if (!pass) return 0;
    if (pass.length < 6) return 1;
    if (pass.length < 10) return 2;
    return 3;
  };

  const strength = getStrength(password);
  const strengthColors = ['bg-muted', 'bg-destructive', 'bg-orange-500', 'bg-emerald-500'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Pakai toast.error untuk error
    if (password !== confirmPassword) {
      toast.error("Password tidak cocok!");
      return; 
    }

    // Biar ada efek loading pas tombol diklik
    const toastId = toast.loading("Sedang membuat akun...");

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        // Pakai toast.success kalau berhasil
        toast.success("Akun berhasil dibuat! Silakan login.", {
          id: toastId, // Replace loading toast
        });
        router.push('/login');
      } else {
        const data = await res.json();
        toast.error(data.message || "Gagal mendaftar, email mungkin sudah terpakai.", {
          id: toastId,
        });
      }
    } catch (error) {
      toast.error("Terjadi kesalahan sistem. Coba lagi nanti.", {
        id: toastId,
      });
    }
  };

  return (
    <div className="w-full max-w-sm space-y-8">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold">
          <Bug className="w-5 h-5" />
        </div>
        <span className="font-bold text-xl">Error Archive</span>
      </div>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create Account</h1>
        <p className="text-muted-foreground mt-2">Join us and start documenting your bugs.</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Full Name</label>
          <div className="relative">
            <User className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
            <input type="text" onChange={(e) => setName(e.target.value)} className="w-full pl-10 pr-3 py-2 border border-border rounded-lg outline-none focus:ring-2 focus:ring-black" placeholder="Rezha Ajwa" required />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-1.5 block">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
            <input type="email" onChange={(e) => setEmail(e.target.value)} className="w-full pl-10 pr-3 py-2 border border-border rounded-lg outline-none focus:ring-2 focus:ring-black" placeholder="name@example.com" required />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-1.5 block">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
            <input 
              type={showPassword ? "text" : "password"} 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-10 py-2 border border-border rounded-lg outline-none focus:ring-2 focus:ring-black" 
              placeholder="••••••••" 
              required
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-muted-foreground">
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          <div className="flex gap-1 mt-2">
            {[1, 2, 3].map((level) => (
              <div key={level} className={`h-1 flex-1 rounded-full ${level <= strength ? strengthColors[strength] : 'bg-muted'}`} />
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-1.5 block">Confirm Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
            <input type="password" onChange={(e) => setConfirmPassword(e.target.value)} className="w-full pl-10 pr-3 py-2 border border-border rounded-lg outline-none focus:ring-2 focus:ring-black" placeholder="••••••••" required />
          </div>
        </div>

        <button type="submit" className="w-full bg-black text-white py-2.5 rounded-lg font-medium hover:bg-black/90 transition-colors">
          Sign up
        </button>
      </form>

      <SocialAuth />

      <div className="text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link href="/login" className="text-primary font-bold hover:underline">
          Sign in
        </Link>
      </div>
    </div>
  );
}