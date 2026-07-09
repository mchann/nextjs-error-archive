'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Settings, Headphones, Plus, Minus } from 'lucide-react';

// Data Kategori
const categories = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    desc: 'Questions about how to register and use the app.',
    icon: Rocket,
  },
  {
    id: 'settings',
    title: 'Settings & Configuration',
    desc: 'How to set up your workspace and error documentation.',
    icon: Settings,
  },
  {
    id: 'support',
    title: 'Help & Support',
    desc: 'Information about the types of support we provide.',
    icon: Headphones,
  },
];

// Data Pertanyaan Berdasarkan Kategori
const faqData: Record<string, { q: string; a: string }[]> = {
  'getting-started': [
    { q: 'How do I get started with Error Archive?', a: 'Just click the "Get Started" button in the top right corner, create an account using your email, and you can instantly log your first error.' },
    { q: 'Is this app free to use?', a: 'Yes, Error Archive is currently completely free to help developers document their bugs easily.' },
    { q: 'Which programming languages are supported?', a: 'You can log errors from any programming language, framework, or tool. Everything is text-based.' },
  ],
  'settings': [
    { q: 'Can I edit an error that has been saved?', a: 'Of course. You can go to the Dashboard, find your error log, and click the edit button to update the solution.' },
    { q: 'Is there a search feature?', a: 'Yes, there is a smart search feature in the Dashboard to find old errors with just a few keywords.' },
  ],
  'support': [
    { q: 'What if I find a bug in this app?', a: 'You can report it via our support email or open an issue in our repository.' },
    { q: 'Is my error data safe?', a: 'Very safe. We use industry-standard encryption, and only you can access your private logs.' },
  ],
};

export default function Faq() {
  const [activeCategory, setActiveCategory] = useState('getting-started');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Reset accordion yang terbuka kalau kategori pindah
  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    setOpenIndex(null);
  };

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-black text-white px-6 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold tracking-tighter mb-4">
            Have questions? <br />
            <span className="text-zinc-600">We're here to help</span>
          </h2>
          <p className="text-zinc-500">Find answers to the most frequently asked questions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Kolom Kiri: Kategori */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col gap-4">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative text-left p-6 rounded-2xl border transition-all duration-300 ${
                    isActive 
                      ? 'bg-[#0a0a0a] border-amber-500/50 shadow-[0_0_15px_-3px_rgba(245,158,11,0.1)]' 
                      : 'bg-transparent border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50'
                  }`}
                >
                  <div className="flex gap-4 items-start">
                    <cat.icon className={`w-6 h-6 mt-1 ${isActive ? 'text-amber-500' : 'text-zinc-500'}`} />
                    <div>
                      <h3 className={`font-bold text-lg mb-1 ${isActive ? 'text-white' : 'text-zinc-300'}`}>
                        {cat.title}
                      </h3>
                      <p className="text-sm text-zinc-500 leading-relaxed">{cat.desc}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Kolom Kanan: Daftar Pertanyaan (Accordion) */}
          <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-4">
            {faqData[activeCategory].map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className="bg-transparent border border-zinc-800 rounded-2xl overflow-hidden transition-colors hover:border-zinc-700"
                >
                  <button
                    onClick={() => toggleQuestion(index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="font-bold text-lg pr-8">{item.q}</span>
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-zinc-400 flex-shrink-0" />
                    ) : (
                      <Plus className="w-5 h-5 text-zinc-400 flex-shrink-0" />
                    )}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 text-zinc-400 leading-relaxed">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}