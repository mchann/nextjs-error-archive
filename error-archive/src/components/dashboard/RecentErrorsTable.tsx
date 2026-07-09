'use client';

import { useState } from 'react';
import { Pencil, Trash2, Loader2, ArchiveRestore, Eye, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface RecentErrorsTableProps {
  errors?: any[];
  onEdit?: (error: any) => void;
}

export default function RecentErrorsTable({ errors, onEdit }: RecentErrorsTableProps) {
  const router = useRouter();
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'active' | 'trash'>('active');
  
  // State untuk menyimpan data error yang sedang dilihat detailnya
  const [viewError, setViewError] = useState<any | null>(null);

  const activeErrors = errors?.filter(err => !err.isDeleted) || [];
  const trashedErrors = errors?.filter(err => err.isDeleted) || [];
  const displayErrors = activeTab === 'active' ? activeErrors : trashedErrors;

  const executeDelete = async (id: string) => {
    setProcessingId(id);
    try {
      const response = await fetch(`/api/errors/${id}`, { method: 'DELETE' });
      if (response.ok) {
        toast.success('Data dipindahkan ke tempat sampah!');
        router.refresh(); 
      } else {
        const data = await response.json();
        toast.error(data.message || 'Gagal menghapus');
      }
    } catch (error) {
      toast.error('Gagal terhubung ke server');
    } finally {
      setProcessingId(null);
    }
  };

  const executeRestore = async (id: string) => {
    setProcessingId(id);
    try {
      const response = await fetch(`/api/errors/${id}`, { 
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isDeleted: false })
      });
      
      if (response.ok) {
        toast.success('Data berhasil dipulihkan!');
        router.refresh(); 
      } else {
        toast.error('Gagal memulihkan data');
      }
    } catch (error) {
      toast.error('Gagal terhubung ke server');
    } finally {
      setProcessingId(null);
    }
  };

  const handleDeleteClick = (err: any) => {
    toast(`Hapus "${err.title}"?`, {
      description: 'Data akan dipindahkan ke tempat sampah.',
      action: {
        label: 'Pindahkan',
        onClick: () => executeDelete(err._id),
      },
    });
  };

  const handleRestoreClick = (err: any) => {
    toast(`Pulihkan "${err.title}"?`, {
      description: 'Data akan dikembalikan ke daftar aktif.',
      action: {
        label: 'Pulihkan',
        onClick: () => executeRestore(err._id),
      },
    });
  };

  return (
    <div className="flex flex-col w-full">
      {/* BAGIAN TABS */}
      <div className="flex items-center gap-4 p-4 border-b border-border bg-muted/10">
        <button
          onClick={() => setActiveTab('active')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'active' 
              ? 'bg-primary text-primary-foreground shadow-sm' 
              : 'text-muted-foreground hover:bg-muted'
          }`}
        >
          Active Logs ({activeErrors.length})
        </button>
        <button
          onClick={() => setActiveTab('trash')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
            activeTab === 'trash' 
              ? 'bg-destructive text-destructive-foreground shadow-sm' 
              : 'text-muted-foreground hover:bg-destructive/10 hover:text-destructive'
          }`}
        >
          <Trash2 className="w-4 h-4" />
          Trash ({trashedErrors.length})
        </button>
      </div>

      {/* BAGIAN TABEL */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground uppercase bg-muted/30 border-b border-border">
            <tr>
              <th className="px-6 py-4 font-semibold">Error Title</th>
              <th className="px-6 py-4 font-semibold">Category</th>
              <th className="px-6 py-4 font-semibold">Date</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {displayErrors.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                  {activeTab === 'active' ? 'Belum ada error yang dicatat.' : 'Tempat sampah kosong.'}
                </td>
              </tr>
            ) : (
              displayErrors.map((err) => (
                <tr key={err._id} className="bg-card border-b border-border hover:bg-muted/10 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground">{err.title}</td>
                  <td className="px-6 py-4 text-muted-foreground">{err.category}</td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {new Date(err.createdAt).toLocaleDateString('id-ID', {
                      day: 'numeric', month: 'short', year: 'numeric'
                    })}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      err.status === 'Solved' ? 'bg-primary text-primary-foreground' : 'bg-destructive/10 text-destructive border border-destructive/20'
                    }`}>
                      {err.status || 'Unsolved'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      
                      {activeTab === 'active' ? (
                        <>
                          {/* Tombol View Detail */}
                          <button 
                            type="button"
                            onClick={() => setViewError(err)}
                            className="p-2 text-muted-foreground hover:text-green-500 hover:bg-green-500/10 rounded-lg transition-colors"
                            title="Lihat Detail Error"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          
                          <button 
                            type="button"
                            onClick={() => onEdit && onEdit(err)}
                            className="p-2 text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button 
                            type="button"
                            onClick={() => handleDeleteClick(err)}
                            disabled={processingId === err._id}
                            className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors disabled:opacity-50"
                            title="Hapus"
                          >
                            {processingId === err._id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                          </button>
                        </>
                      ) : (
                        <button 
                          type="button"
                          onClick={() => handleRestoreClick(err)}
                          disabled={processingId === err._id}
                          className="p-2 text-muted-foreground hover:text-green-500 hover:bg-green-500/10 rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2"
                          title="Restore Data"
                        >
                          {processingId === err._id ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArchiveRestore className="w-4 h-4" />}
                        </button>
                      )}
                      
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL VIEW DETAIL ERROR */}
      {viewError && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-background border border-border rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col">
            
            {/* Header Modal */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div>
                <h3 className="font-semibold text-lg">{viewError.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Kategori: <span className="font-medium text-foreground">{viewError.category}</span>
                </p>
              </div>
              <button 
                onClick={() => setViewError(null)}
                className="p-2 hover:bg-muted rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Isi Detail */}
            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Pesan Error / Kode</h4>
                <div className="bg-muted/50 p-4 rounded-lg font-mono text-sm whitespace-pre-wrap border border-border/50">
                  {viewError.errorMessage || 'Tidak ada pesan error yang tersimpan.'}
                </div>
              </div>

              {viewError.solution && (
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Solusi</h4>
                  <div className="bg-primary/5 p-4 rounded-lg text-sm whitespace-pre-wrap border border-primary/10">
                    {viewError.solution}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4 text-sm">
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">Status</span>
                  <span className={`px-2 py-1 rounded-md text-xs font-medium w-fit ${
                    viewError.status === 'Solved' ? 'bg-primary text-primary-foreground' : 'bg-destructive/10 text-destructive'
                  }`}>
                    {viewError.status || 'Unsolved'}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">Tanggal Dicatat</span>
                  <span className="font-medium">
                    {new Date(viewError.createdAt).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}