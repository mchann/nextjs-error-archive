'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bug } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Menu yang akan digunakan di kedua navbar
  const NavLinks = () => (
    <>
      <Link href="#features" className="hover:text-white transition-colors">Features</Link>
      <Link href="#documentation" className="hover:text-white transition-colors">Documentation</Link>
      <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
    </>
  );

  return (
    <>
      {/* NAVBAR DEFAULT */}
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-8 py-6 z-50 text-white">
        <div className="flex items-center gap-2 font-bold text-xl">
          <Bug className="w-6 h-6" />
          <span>Error Archive</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
          <NavLinks />
        </div>
        <Link href="/login" className="px-5 py-2 border border-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors">
          Get Started
        </Link>
      </nav>

      {/* NAVBAR SCROLL (Floating Pill) */}
      <AnimatePresence>
        {isScrolled && (
          <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-[#1a1a1a] border border-zinc-800 rounded-full pl-2 pr-2 py-2 flex items-center shadow-2xl"
          >
            <div className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center mr-6">
              <Bug className="w-5 h-5" />
            </div>
            
            <div className="flex gap-8 text-sm font-medium text-zinc-300 mr-8">
              <NavLinks />
            </div>

            <Link href="/login" className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-zinc-200 transition-colors">
              Get Started
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}