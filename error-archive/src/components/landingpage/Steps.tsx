'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  { 
    id: 1, 
    title: "Login or Sign Up", 
    desc: "Create a new account or log in using your email.", 
    img: "/images/steps/step-1.png" 
  },
  { 
    id: 2, 
    title: "Access the Dashboard", 
    desc: "Access the control center to view all your saved error logs.", 
    img: "/images/steps/step-2.png" 
  },
  { 
    id: 3, 
    title: "Upload & Log Errors", 
    desc: "Document bugs and their solutions to avoid headaches when facing the same error again.", 
    img: "/images/steps/step-3.png" 
  },
];

export default function Steps() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section className="py-24 bg-black text-white px-6">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold tracking-tighter mb-4">Start using the app<br />in just 3 steps</h2>
          <p className="text-zinc-500">A fast and organized way to start documenting your every debugging process.</p>
        </div>


        <div className="mb-12 flex w-full flex-col gap-6">

          <div className="relative h-1 w-full rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="absolute top-0 left-0 h-1 rounded-full bg-gradient-to-r from-zinc-700 to-amber-500 transition-all duration-300"
              style={{ width: `${(activeStep / 3) * 100}%` }}
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <button 
                key={step.id} 
                onClick={() => setActiveStep(step.id)}
                className={`text-left p-4 rounded-xl transition-all ${activeStep === step.id ? 'bg-zinc-900 border border-zinc-700' : 'opacity-50'}`}
              >
                <div className="text-2xl font-bold mb-2">{step.id}</div>
                <h3 className="font-bold mb-1">{step.title}</h3>
                <p className="text-sm text-zinc-400">{step.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Image Display Area */}
        <div className="relative w-full h-[400px] rounded-2xl border border-zinc-800 bg-[#0a0a0a] overflow-hidden p-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full h-full relative"
            >
              <Image 
                src={steps[activeStep - 1].img} 
                alt={`Step ${activeStep}`}
                fill
             
                className="object-contain p-4" 
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}