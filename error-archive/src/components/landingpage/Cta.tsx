import Link from 'next/link';

export default function Cta() {
  return (
    <section className="relative py-32 overflow-hidden bg-black flex flex-col items-center justify-center text-center px-6 border-t border-zinc-900">
      
      {/* Efek Glow di Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Siluet Dashboard Melayang di Background (Mirip Referensi) */}
      <div className="absolute -bottom-[20%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-t from-black via-zinc-900/40 to-transparent border border-zinc-800/30 rounded-2xl transform rotate-[6deg] opacity-40 pointer-events-none" />

      {/* Konten Utama */}
      <div className="relative z-10 max-w-4xl flex flex-col items-center">
        
        {/* Headline Bertingkat (Efek Faded Teks) */}
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-1">
          Ready to experience
        </h2>
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-zinc-700/80 mb-6">
          Error Archive?
        </h2>
        
        <p className="text-zinc-400 text-lg mb-10 max-w-xl">
          Boost your productivity by documenting every error. Quickly and easily retrieve solutions you've created before.
        </p>

        {/* Tombol CTA */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            href="/login" 
            className="px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-pink-500/90 to-amber-500/90 hover:from-pink-500 hover:to-amber-500 transition-all shadow-[0_0_20px_rgba(217,70,239,0.2)]"
          >
            Get Started Now
          </Link>
          <Link 
            href="#features" 
            className="px-8 py-3.5 rounded-xl font-semibold text-white border border-zinc-700 hover:bg-zinc-800 transition-all"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}