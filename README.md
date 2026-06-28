# Kalkulator HPP & Margin — CCP

Aplikasi web statis (HTML + CSS + JavaScript murni, tanpa backend/server) untuk:
1. Menghitung HPP produksi sabun cuci piring per batch (5–200 liter)
2. Menghitung margin bersih per kemasan (500ml, 1L, 1.5L, 5L, atau custom)
3. Mengelola sendiri bahan baku, harga, formula grade, dan ukuran kemasan lewat halaman admin

## Isi folder
```
index.html   -> Kalkulator (halaman utama, yang dipakai sehari-hari)
admin.html   -> Panel kelola bahan baku, harga, formula grade, kemasan
data.js      -> Data default + fungsi baca/tulis ke localStorage
style.css    -> Styling bersama kedua halaman
```

## Cara kerja data
- Semua data (bahan baku, harga, formula, kemasan, biaya overhead) disimpan di
  **localStorage browser** — TIDAK ada server atau database.
- Artinya: data hanya tersimpan di browser & device tempat kamu mengaksesnya.
  Kalau buka dari HP lain atau browser lain, data akan kembali ke default
  sampai kamu import backup.
- Gunakan tombol **"Unduh backup (.json)"** di admin.html → tab "Backup / restore"
  secara berkala, terutama setelah mengubah banyak data. Simpan file itu di
  Google Drive / email sendiri sebagai cadangan.
- Untuk pindah device atau berbagi data antar device: export dari device lama,
  import file JSON itu di device baru lewat tab "Backup / restore".

## Cara deploy

### Opsi A — Netlify (drag & drop, paling mudah)
1. Buka https://app.netlify.com/drop
2. Drag seluruh folder ini (atau zip-nya) ke halaman tersebut
3. Netlify otomatis memberi URL publik, langsung bisa dipakai

### Opsi B — Vercel
1. Buat akun di https://vercel.com
2. Install Vercel CLI (`npm i -g vercel`) atau pakai dashboard "Add New Project"
3. Upload folder ini sebagai project baru (tidak perlu build command, set sebagai static site)

### Opsi C — GitHub Pages
1. Buat repository baru di GitHub
2. Upload 4 file (`index.html`, `admin.html`, `data.js`, `style.css`) ke repo tersebut
3. Masuk ke Settings → Pages → pilih branch `main` dan folder root (`/`)
4. GitHub akan memberi URL seperti `https://namauser.github.io/namarepo/`

Tidak perlu proses build apapun — keempat file ini bisa langsung dibuka di browser
(`index.html`) bahkan tanpa hosting, hanya dengan double-click filenya.

## Catatan keamanan
Halaman admin.html **tidak memiliki password**, sesuai permintaan. Siapapun yang
tahu URL `/admin.html` bisa mengubah data. Jika kalkulator ini nanti dibuka publik
dan kamu ingin admin tetap privat, beri tahu saya — bisa ditambahkan password
sederhana atau folder admin disembunyikan dari mesin pencari.
