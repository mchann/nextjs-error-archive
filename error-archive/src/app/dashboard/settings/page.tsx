'use client';

import { useState } from 'react';
import { Copy, RefreshCw } from 'lucide-react';

export default function SettingsPage() {
  const [token, setToken] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  const handleGenerate = async () => {
    const res = await fetch('/api/settings/generate-token', { method: 'POST' });
    const data = await res.json();
    setToken(data.token);
  };

  const copyToClipboard = () => {
    if (!token) return;
    navigator.clipboard.writeText(token);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="bg-[#0a0a0a] border border-zinc-800 rounded-xl p-6">
        <h3 className="font-bold text-white mb-2">VS Code Extension API Key</h3>
        <p className="text-sm text-zinc-500 mb-6">
          Token ini digunakan untuk menghubungkan ekstensi VS Code kamu ke akun ini. 
          Jaga kerahasiaannya.
        </p>

        <div className="flex gap-2">
          <input 
            readOnly 
            value={token || "sk_live_********************************"} 
            className="bg-black border border-zinc-700 p-3 rounded-lg w-full font-mono text-sm text-zinc-300"
          />
          
          <button 
            onClick={copyToClipboard}
            className="p-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
            title="Copy"
          >
            <Copy className="w-5 h-5 text-zinc-400" />
          </button>

          <button 
            onClick={handleGenerate}
            className="flex items-center gap-2 bg-amber-600 px-4 py-2 rounded-lg text-white font-medium hover:bg-amber-500 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            {token ? "Regen" : "Generate"}
          </button>
        </div>
        
        {isCopied && (
          <p className="text-emerald-500 text-xs mt-2 font-medium">Token berhasil disalin!</p>
        )}
      </div>
    </div>
  );
}