# 🌸 PinkMemory — Scrapbook Digital Premium

**PinkMemory** adalah sebuah diary digital dan pengalaman scrapbook interaktif kelas atas yang dibuat dengan React. Aplikasi ini mengubah pesan dan kenangan manis Anda menjadi sebuah perjalanan visual yang indah, lengkap dengan efek membalik halaman buku yang realistis, latar belakang parallax, dan estetika glassmorphism yang elegan.

Cocok untuk merayakan anniversary, ulang tahun, atau sekadar memberikan kejutan manis untuk seseorang yang spesial. PinkMemory menghadirkan suasana mewah untuk mengenang momen-momen paling berharga Anda.

---

## ✨ Fitur Utama

- **📖 Buku Cerita Realistis**: Fitur utama berupa buku interaktif dengan bayangan spine yang dinamis, tekstur kertas klasik, dan sampul mewah dengan efek foil emas.
- **🎨 Estetika Premium**: Desain "Modern Y2K" yang feminin dengan palet warna HSL yang lembut, efek glassmorphism, dan tata letak scrapbook yang organik.
- **🌌 Latar Belakang Atmosferik**: Scene parallax interaktif dengan ornamen melayang (Bintang, Hati, Kilauan) yang bereaksi terhadap gerakan mouse dan scroll.
- **📱 Desain Adaptif**: Responsif sepenuhnya di HP, Tablet, dan Desktop dengan sistem scaling khusus untuk layar kecil agar tetap terlihat proporsional.
- **🎵 Pemutar Musik**: Kontrol musik lofi built-in untuk menambah suasana romantis saat melihat-lihat kenangan.
- **✨ Magic Cursor**: Jejak kilauan halus yang mengikuti kursor Anda, membuat setiap interaksi terasa ajaib.

---

## 🚀 Memulai Cepat (Quick Start)

Untuk menjalankan PinkMemory di komputer lokal Anda:

1. **Clone atau Download**: Simpan folder project ini ke komputer Anda.
2. **Instal Dependensi**:
   ```bash
   npm install
   ```
3. **Jalankan Project**:
   ```bash
   npm run dev
   ```
4. **Lihat di Browser**: Buka link lokal yang muncul (biasanya `http://localhost:5173`).

---

## 🛠️ Panduan Kustomisasi (Untuk Pelanggan)

PinkMemory dirancang agar mudah diubah tanpa perlu menyentuh kode yang rumit. Hampir semua perubahan dilakukan di satu file: `src/data/data.js`.

### 1. Mengubah Teks
Buka file `src/data/data.js` dan edit tulisan di dalam objek `data`:
- **home**: Ubah judul, sub-judul, dan teks tombol di halaman depan.
- **about**: Ubah nama, deskripsi, dan daftar "Fakta" unik.
- **book**: Ubah isi pesan di setiap halaman buku, caption foto, dan pesan penutup.

### 2. Mengganti Foto
Untuk menggunakan foto Anda sendiri:
1.  Masukkan file gambar Anda ke dalam folder `src/assets/`.
2.  Di file `src/data/data.js`, import foto baru Anda di bagian atas:
    ```javascript
    import fotoSaya from "../assets/foto_baru_saya.jpg";
    ```
3.  Ganti variabel foto yang sudah ada di bagian `photobooth` atau `book` dengan variabel foto baru Anda (`fotoSaya`).

### 3. Styling
Jika Anda ingin mengubah warna tema atau font, Anda dapat memperbarui variabel di dalam `:root` pada file `src/index.css`.

---

## 🧰 Teknologi yang Digunakan

- **Framework**: React.js
- **Build Tool**: Vite
- **Animations**: Framer Motion
- **Icons**: Lucide-React
- **Book Engine**: React-PageFlip
- **Styling**: Vanilla CSS (Modern CSS Variables)

---

## 💖 Kredit
Dibuat dengan penuh cinta untuk membantu kenangan Anda abadi selamanya.

*(C) 2026 Tim PinkMemory*
