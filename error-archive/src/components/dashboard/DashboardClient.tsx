'use client';

import { useState } from 'react';
import StatCards from './StatCards';
import QuickAction from './QuickAction';
import RecentErrorsTable from './RecentErrorsTable';
import ErrorFormModal from './ErrorFormModal';

export default function DashboardClient({ initialErrors, stats }: { initialErrors: any[], stats: any }) {
  const [editingError, setEditingError] = useState<any | null>(null);

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-6 items-stretch">
        <div className="flex-1 w-full">
          <StatCards stats={stats} />
        </div>
        <div className="w-full lg:w-[300px] shrink-0">
          <QuickAction />
        </div>
      </div>

      <div className="w-full bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-bold text-foreground">Recent Error Logs</h3>
        </div>
        
        {/* Pass fungsi onEdit ke tabel */}
        <RecentErrorsTable 
            errors={initialErrors} 
            onEdit={(err) => setEditingError(err)} 
        />
      </div>

      {/* Modal ini sekarang bisa "mendengar" state editingError */}
      <ErrorFormModal 
        isOpen={!!editingError} 
        onClose={() => setEditingError(null)} 
        initialData={editingError} 
      />
    </div>
  );
}