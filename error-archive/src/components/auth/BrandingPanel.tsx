'use client';

export default function BrandingPanel() {
  return (
    <div className="hidden lg:flex w-[45%] bg-black text-white p-12 relative flex-col justify-between overflow-hidden">
      <div className="relative z-10">
        <h2 className="text-5xl font-bold mb-6">
          Welcome to<br />
          {/* Ubah class jadi ini */}
          <span className="typing-container">
            <span className="typing-text border-r-4 border-white pr-2">
              Error Archive
            </span>
          </span>
        </h2>
        <p className="text-zinc-400 max-w-sm">
          Error Archive helps developers turn debugging frustration into valuable insights. 
          Log your errors, save solutions, and build your personal knowledge base to never fall into the same bug twice.
        </p>
      </div>

      <div className="relative z-10 bg-zinc-800/50 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
        <h3 className="text-lg font-bold mb-2">Master Your Debugging</h3>
        <p className="text-zinc-400 text-sm mb-4">
          Every error you document today saves you hours of development time tomorrow.
        </p>
        <div className="flex -space-x-2">
          {[1, 2, 3, 4].map(i => <div key={i} className="w-8 h-8 rounded-full bg-zinc-600 border-2 border-black" />)}
          <span className="ml-4 text-sm text-zinc-400">+2 members</span>
        </div>
      </div>

      <div className="absolute -right-20 -bottom-20 text-[300px] font-black text-zinc-900 select-none pointer-events-none">E</div>
      
      <style jsx>{`
        .typing-container {
          display: inline-block;
          width: fit-content;
        }
        .typing-text {
          display: inline-block;
          overflow: hidden;
          white-space: nowrap;
          width: 0;
          animation: typing 3s steps(15, end) forwards, blink 0.75s step-end infinite;
        }

        @keyframes typing {
          from { width: 0; }
          to { width: 100%; }
        }

        @keyframes blink {
          from, to { border-color: transparent; }
          50% { border-color: white; }
        }
      `}</style>
    </div>
  );
}