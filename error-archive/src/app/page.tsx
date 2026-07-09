import Navbar from '@/components/landingpage/Navbar';
import Hero from '@/components/landingpage/Hero';
import Features from '@/components/landingpage/Features';
import Steps from '@/components/landingpage/Steps';
import Faq from '@/components/landingpage/Faq';
import Cta from '@/components/landingpage/Cta'; 
import Footer from '@/components/landingpage/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      <Navbar />
      
      <div className="absolute top-[-5%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />

      <Hero />
      <Features />
      <Steps />
      <Faq />
      <Cta /> 
      <Footer />
      <footer className="py-12 border-t border-zinc-900 text-center">
        <p className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} Error Archive. All rights reserved.
        </p>
      </footer>
    </main>
  );
}