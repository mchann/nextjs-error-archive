# 🚀 Error Archive 

Error Archive adalah sistem manajemen *error log* terintegrasi yang didesain untuk memudahkan proses *debugging*. Sistem ini memungkinkan pengguna untuk menangkap, menyimpan, dan mengelola pesan error (*bug*) langsung dari teks editor (VS Code) dan mengumpulkannya secara rapi ke dalam sebuah Web Dashboard.

Project ini memuat dua sistem utama yang saling terhubung:
1. **Web Dashboard** (berbasis Next.js)
2. **VS Code Extension** (berbasis TypeScript)

---

## ✨ Fitur Utama

**🖥️ Web Dashboard:**
* **Autentikasi Hybrid:** Mendukung login pengguna secara aman melalui web, sekaligus melayani integrasi API dari ekstensi melalui *Bearer Token*.
* **Manajemen Log Komprehensif:** Menampilkan daftar *error* yang masuk secara *real-time* lengkap dengan judul, kategori, tanggal pencatatan, dan status perbaikan.
* **Fitur Detail Log:** Menyediakan antarmuka interaktif untuk melihat rincian teks error/kode secara utuh beserta solusi yang dicatat.
* **Sistem *Soft Delete*:** Dilengkapi dengan fitur pembuangan (*Trash*) dan pemulihan (*Restore*) data agar catatan *error* tidak hilang secara permanen jika tidak sengaja terhapus.
* **Token Generator:** Fitur khusus untuk membuat API Token unik per pengguna yang berfungsi sebagai "kunci akses" bagi ekstensi VS Code.

**💻 VS Code Extension:**
* **One-Click Capture:** Menangkap dan mengirim pesan error yang sedang di-blok (*highlight*) pada editor langsung ke *database* tanpa perlu membuka browser.
* **Integrasi Context Menu:** Pengguna dapat menyimpan error dengan sangat praktis hanya melalui klik kanan (*Save Highlighted Error*) atau menggunakan *Command Palette*.
* **Secure Storage:** API Token yang dimasukkan oleh pengguna akan disimpan secara terenkripsi di dalam penyimpanan rahasia bawaan VS Code.

---

## 📖 Cara Penggunaan Sistem (Alur Kerja)

1. **Dapatkan Akses:** Masuk ke Web Dashboard, buka halaman Pengaturan (*Settings*), dan buat API Token unik milikmu. Salin (*copy*) token tersebut.
2. **Hubungkan Ekstensi:** Di dalam Visual Studio Code, buka *Command Palette* (`Ctrl+Shift+P` atau `Cmd+Shift+P`), cari perintah **Error Archive: Set API Token**, lalu tempel (*paste*) token milikmu.
3. **Mulai Mencatat:** 
   * Saat menemukan error di kode, blok (*highlight*) teks error tersebut.
   * **Klik kanan**, lalu pilih opsi **Error Archive: Save Highlighted Error**.
   * Ekstensi akan mengirimkannya ke Web Dashboard secara otomatis. Kamu bisa langsung memantaunya dan menambahkan solusi di sana!
