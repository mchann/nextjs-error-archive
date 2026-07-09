'use client';

import { useState, useMemo } from 'react'; // Tambahkan useMemo
import { Plus, Search, Filter } from 'lucide-react';
import RecentErrorsTable from '@/components/dashboard/RecentErrorsTable';
import ErrorFormModal from '@/components/dashboard/ErrorFormModal';

interface MyErrorsClientProps {
  initialErrors: any[];
}

export default function MyErrorsClient({ initialErrors }: MyErrorsClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredErrors = useMemo(() => {
    return initialErrors.filter((err) =>
      err.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      err.message?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [initialErrors, searchQuery]);

  const handleEdit = (err: any) => {
    setEditingData(err);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingData(null);
  };

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Errors</h1>
          <p className="text-sm text-muted-foreground mt-1">Kelola dan telusuri semua catatan log error kamu.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Cari error..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)} // Update state
              className="w-full pl-9 pr-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          
          <button className="p-2 border border-border rounded-lg text-muted-foreground hover:bg-muted transition-colors">
            <Filter className="w-4 h-4" />
          </button>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Catat Error
          </button>
        </div>
      </div>

      <div className="w-full bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <RecentErrorsTable errors={filteredErrors} onEdit={handleEdit} />
      </div>

      <ErrorFormModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        initialData={editingData}
      />
    </div>
  );
}