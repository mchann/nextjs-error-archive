'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Upload, Trash2, Loader2, Code2, AlignLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import imageCompression from 'browser-image-compression';

interface ErrorFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: any; 
}

export default function ErrorFormModal({ isOpen, onClose, initialData }: ErrorFormModalProps) {
  const router = useRouter();
  
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('Unsolved');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  // STATE BARU: Untuk menyimpan file asli yang sudah dikompres
  const [selectedFile, setSelectedFile] = useState<File | null>(null); 
  
  const [inputMode, setInputMode] = useState<'text' | 'code'>('text');
  const [logDetail, setLogDetail] = useState('');
  const [codeExplanation, setCodeExplanation] = useState('');
  const [codeContent, setCodeContent] = useState('');

  const [solutionMode, setSolutionMode] = useState<'text' | 'code'>('text');
  const [solutionText, setSolutionText] = useState('');
  const [solutionExplanation, setSolutionExplanation] = useState('');
  const [solutionCode, setSolutionCode] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // FUNGSI BARU: Mengisi form secara otomatis jika ada initialData (Mode Edit)
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setTitle(initialData.title || '');
        setCategory(initialData.category || '');
        setStatus(initialData.status || 'Unsolved');
        setImagePreview(initialData.imageUrl || null);
        
        // Agar sederhana saat diedit, kita masukkan gabungan teksnya ke mode 'Teks Biasa'
        setInputMode('text');
        setLogDetail(initialData.errorMessage || '');
        setSolutionMode('text');
        setSolutionText(initialData.solution || '');
      } else {
        // Reset form jika Mode Tambah Baru
        setTitle(''); setCategory(''); setStatus('Unsolved'); 
        setImagePreview(null); setSelectedFile(null); // Bersihkan juga selectedFile
        setInputMode('text'); setLogDetail(''); setCodeExplanation(''); setCodeContent('');
        setSolutionMode('text'); setSolutionText(''); setSolutionExplanation(''); setSolutionCode('');
      }
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const options = { maxSizeMB: 0.2, maxWidthOrHeight: 1080, useWebWorker: true };
      const compressedFile = await imageCompression(file, options);
      
      // SIMPAN FILE HASIL KOMPRESI KE STATE
      setSelectedFile(compressedFile);
      
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(compressedFile);
      toast.success('Gambar berhasil dikompres!');
    } catch (error) {
      toast.error('Gagal memproses gambar');
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setSelectedFile(null); // Bersihkan file saat gambar dihapus
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Ambil URL lama jika mode edit, kalau baru berarti kosong
    let finalImageUrl = initialData?.imageUrl || "";

    // FUNGSI UPLOAD CLOUDINARY
    const uploadToCloudinary = async (fileToUpload: File) => {
      const formData = new FormData();
      formData.append("file", fileToUpload);
      formData.append("upload_preset", "error_archive_baru"); // Nama preset Cloudinary-mu

      const res = await fetch(`https://api.cloudinary.com/v1_1/dfdqh8sci/image/upload`, {
        method: "POST",
        body: formData,
      });
      
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      return data.secure_url;
    };

    // JIKA USER MEMILIH GAMBAR BARU, UPLOAD DULU!
    if (selectedFile) {
      try {
        finalImageUrl = await uploadToCloudinary(selectedFile);
      } catch (error: any) {
        toast.error(`Gagal upload ke Cloudinary: ${error.message}`);
        setIsLoading(false);
        return; // Hentikan proses simpan jika upload gagal
      }
    }

    let finalErrorMessage = logDetail;
    if (inputMode === 'code') {
      finalErrorMessage = `${codeExplanation}\n\n\`\`\`\n${codeContent}\n\`\`\``;
    }

    let finalSolution = solutionText;
    if (solutionMode === 'code') {
      finalSolution = `${solutionExplanation}\n\n\`\`\`\n${solutionCode}\n\`\`\``;
    }

    // Tentukan apakah ini POST (Tambah Baru) atau PUT (Edit)
    const isEditing = !!initialData;
    const apiUrl = isEditing ? `/api/errors/${initialData._id}` : '/api/errors';
    const apiMethod = isEditing ? 'PUT' : 'POST';

    try {
      const response = await fetch(apiUrl, {
        method: apiMethod,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title, category, status,
          errorMessage: finalErrorMessage,
          solution: finalSolution,
          imageUrl: finalImageUrl // <- GANTI imageBase64 menjadi imageUrl
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(isEditing ? 'Error berhasil diupdate!' : 'Error berhasil dicatat!');
        onClose();
        router.refresh(); 
      } else {
        toast.error(`Gagal: ${data.message || 'Terjadi kesalahan'}`);
      }
    } catch (error) {
      toast.error('Terjadi kesalahan pada jaringan.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-card w-full max-w-2xl rounded-2xl border border-border shadow-lg p-6 relative animate-in fade-in zoom-in duration-200 my-8 max-h-[90vh] overflow-y-auto">
        
        <button onClick={onClose} className="absolute top-6 right-6 text-muted-foreground hover:text-foreground">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold text-foreground mb-6">
          {initialData ? 'Edit Catatan Error' : 'Catat Error Baru'}
        </h2>
        
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Judul & Kategori */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Judul Error *</label>
              <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-border rounded-lg px-3 py-2 bg-background text-foreground focus:ring-2 focus:ring-ring outline-none text-sm" placeholder="Misal: Shape mismatch..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Kategori / Tech Stack *</label>
              <input type="text" required value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-border rounded-lg px-3 py-2 bg-background text-foreground focus:ring-2 focus:ring-ring outline-none text-sm" placeholder="Misal: Next.js, AI/ML..." />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Status Penyelesaian</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border border-border rounded-lg px-3 py-2 bg-background text-foreground focus:ring-2 focus:ring-ring outline-none text-sm">
              <option value="Unsolved">Belum Terpecahkan (Unsolved)</option>
              <option value="Solved">Sudah Terpecahkan (Solved)</option>
            </select>
          </div>

          {/* BAGIAN DESKRIPSI ERROR */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Log / Traceback Terminal *</label>
            <div className="border border-border rounded-lg overflow-hidden">
              <div className="flex items-center bg-muted/50 border-b border-border p-1">
                <button type="button" onClick={() => setInputMode('text')} className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-colors ${inputMode === 'text' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                  <AlignLeft className="w-4 h-4" /> Teks Biasa
                </button>
                <button type="button" onClick={() => setInputMode('code')} className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-colors ${inputMode === 'code' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                  <Code2 className="w-4 h-4" /> Source Code
                </button>
              </div>
              <div className="p-3 bg-background">
                {inputMode === 'text' ? (
                  <textarea value={logDetail} onChange={(e) => setLogDetail(e.target.value)} required={inputMode === 'text'} className="w-full min-h-[120px] bg-transparent text-foreground outline-none text-sm resize-y" placeholder="Ceritakan detail error atau paste pesan dari terminal di sini..."></textarea>
                ) : (
                  <div className="space-y-3">
                    <textarea value={codeExplanation} onChange={(e) => setCodeExplanation(e.target.value)} required={inputMode === 'code'} className="w-full h-12 bg-transparent text-foreground outline-none text-sm resize-none border-b border-border pb-2" placeholder="Beri sedikit penjelasan tentang kode di bawah ini..."></textarea>
                    <div className="relative rounded-lg overflow-hidden border border-[#333] bg-[#1e1e1e]">
                      <div className="flex items-center px-4 py-2 bg-[#2d2d2d] border-b border-[#333]"><span className="text-xs text-[#a0a0a0] font-mono">source_code</span></div>
                      <textarea value={codeContent} onChange={(e) => setCodeContent(e.target.value)} required={inputMode === 'code'} className="w-full min-h-[120px] p-4 bg-[#1e1e1e] text-[#d4d4d4] font-mono text-sm outline-none resize-y" placeholder="Paste kode error kamu di sini..." spellCheck="false"></textarea>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* BAGIAN SOLUSI */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Solusi / Langkah Perbaikan</label>
            <div className="border border-border rounded-lg overflow-hidden">
              <div className="flex items-center bg-muted/50 border-b border-border p-1">
                <button type="button" onClick={() => setSolutionMode('text')} className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-colors ${solutionMode === 'text' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                  <AlignLeft className="w-4 h-4" /> Teks Biasa
                </button>
                <button type="button" onClick={() => setSolutionMode('code')} className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-colors ${solutionMode === 'code' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                  <Code2 className="w-4 h-4" /> Source Code
                </button>
              </div>
              <div className="p-3 bg-background">
                {solutionMode === 'text' ? (
                  <textarea value={solutionText} onChange={(e) => setSolutionText(e.target.value)} className="w-full min-h-[120px] bg-transparent text-foreground outline-none text-sm resize-y" placeholder="Jelaskan cara kamu memperbaiki error ini..."></textarea>
                ) : (
                  <div className="space-y-3">
                    <textarea value={solutionExplanation} onChange={(e) => setSolutionExplanation(e.target.value)} className="w-full h-12 bg-transparent text-foreground outline-none text-sm resize-none border-b border-border pb-2" placeholder="Penjelasan singkat mengenai kode solusi di bawah..."></textarea>
                    <div className="relative rounded-lg overflow-hidden border border-[#333] bg-[#1e1e1e]">
                      <div className="flex items-center px-4 py-2 bg-[#2d2d2d] border-b border-[#333]"><span className="text-xs text-[#a0a0a0] font-mono">solution_code</span></div>
                      <textarea value={solutionCode} onChange={(e) => setSolutionCode(e.target.value)} className="w-full min-h-[120px] p-4 bg-[#1e1e1e] text-[#d4d4d4] font-mono text-sm outline-none resize-y" placeholder="Paste kode perbaikan di sini..." spellCheck="false"></textarea>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Upload Gambar */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Screenshot Error (Opsional)</label>
            <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleImageChange} />

            {!imagePreview ? (
              <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full border border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center gap-2 hover:bg-muted/30 transition-colors">
                <div className="p-2 bg-muted rounded-lg text-muted-foreground"><Upload className="w-5 h-5" /></div>
                <p className="text-sm font-medium text-foreground">Klik untuk upload gambar</p>
              </button>
            ) : (
              <div className="relative border border-border rounded-xl p-2 bg-muted/20 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-lg bg-background border border-border overflow-hidden flex-shrink-0">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                  <p className="text-sm font-medium text-foreground">Gambar terlampir</p>
                </div>
                <button type="button" onClick={handleRemoveImage} className="p-2 border border-border hover:border-destructive rounded-lg text-muted-foreground hover:text-destructive mr-2"><Trash2 className="w-4 h-4" /></button>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-border">
            <button type="button" onClick={onClose} disabled={isLoading} className="px-4 py-2 rounded-lg border border-border text-foreground hover:bg-muted font-medium text-sm cursor-pointer">Batal</button>
            <button type="submit" disabled={isLoading} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 font-medium text-sm flex items-center gap-2 cursor-pointer disabled:opacity-50">
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {initialData ? (isLoading ? 'Menyimpan Perubahan...' : 'Simpan Perubahan') : (isLoading ? 'Menyimpan...' : 'Simpan Error')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}