'use client';

import { useTheme } from '@/components/providers/ThemeProvider';
import { Palette } from 'lucide-react';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { id: 'default', name: 'Dark Slate', color: 'bg-zinc-800 border-zinc-700' },
    { id: 'pink', name: 'Soft Pink', color: 'bg-pink-400 border-pink-300' },
    { id: 'violet', name: 'Elegant Violet', color: 'bg-violet-500 border-violet-400' },
  ];

  return (
    <div className="flex items-center gap-3 bg-card border border-border px-3 py-1.5 rounded-xl shadow-sm">
      <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mr-1">
        <Palette className="w-3.5 h-3.5" />
        <span>Tema:</span>
      </div>
      <div className="flex items-center gap-2">
        {themes.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTheme(t.id as any)}
            title={t.name}
            className={`w-5 h-5 rounded-full border-2 cursor-pointer transition-all ${t.color} ${
              theme === t.id ? 'scale-125 ring-2 ring-ring ring-offset-2 ring-offset-background' : 'hover:scale-110'
            }`}
          />
        ))}
      </div>
    </div>
  );
}