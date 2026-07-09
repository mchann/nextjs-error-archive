'use client'; 

import { useState } from 'react';
import { Plus } from 'lucide-react';
import ErrorFormModal from '@/components/dashboard/ErrorFormModal'; 

export default function QuickAction() {
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm h-full flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-1">Quick Action</h3>
          <p className="text-2xl font-bold text-foreground mb-6">Log New Bug</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity py-4 rounded-xl flex items-center justify-center gap-2 font-medium cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          Catat Error
        </button>
      </div>

      <ErrorFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}