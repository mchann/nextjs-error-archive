'use client'; 

import { Bug, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative z-10 pt-48 pb-32 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6">
        Great 
        <motion.div 
          animate={{ 
            y: [0, -5, 0], 
            rotate: [-10, 10, -10] 
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="bg-zinc-800 p-2 rounded-xl inline-flex items-center justify-center mx-2 shadow-inner border border-zinc-700/50 cursor-pointer"
        >
          <Bug className="w-8 h-8 md:w-12 md:h-12 text-white" />
        </motion.div> 
        fixes
        <br />
        <span className="text-zinc-500">developers love</span>
    </h1>

      <p className="text-zinc-400 max-w-xl mx-auto mb-10 text-lg">
        Discover tips, resources, and guidance to maximize your debugging experience. Document once, solve forever.
      </p>

      <div className="relative w-full max-w-2xl mb-8 flex items-center group">
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-800 to-zinc-800 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-500" />
        <div className="relative w-full flex items-center bg-[#151515] border border-zinc-800 hover:border-zinc-700 rounded-xl px-4 py-3 transition-colors">
          <Search className="w-5 h-5 text-zinc-500 mr-3" />
          <input 
            type="text"
            placeholder="Search your error logs..."
            className="bg-transparent w-full outline-none text-white placeholder-zinc-600"
            readOnly
          />
          <div className="flex items-center gap-1 bg-zinc-800 px-2 py-1 rounded text-xs text-zinc-400 font-mono">
            <span>Ctrl</span>
            <span>K</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-zinc-500">
        <span>Popular:</span>
        {['Getting Started', 'Next.js Errors', 'MongoDB', 'Configurations'].map((tag) => (
          <button key={tag} className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md hover:bg-zinc-800 transition-colors">
            {tag}
          </button>
        ))}
      </div>
    </section>
  );
}