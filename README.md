# BANK DATA PENJUALAN — PWA

Folder ini sudah siap jadi PWA (Progressive Web App) yang bisa di-install dari browser dan dipakai offline.

## Isi folder
- `index.html` — aplikasi utama (tidak diubah isinya, hanya dipaketkan)
- `manifest.json` — identitas aplikasi (nama, warna, ikon) supaya browser bisa menawarkan "Install"
- `sw.js` — service worker, bikin aplikasi bisa dibuka walau offline/koneksi jelek
- `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`, `apple-touch-icon.png` — ikon aplikasi

## Cara upload ke GitHub Pages

1. Buat repository baru di GitHub (boleh public/private, tapi untuk GitHub Pages gratis harus **public**).
2. Upload SEMUA file di folder ini (jangan cuma index.html — manifest.json, sw.js, dan semua ikon harus ikut) ke root repo.
3. Buka **Settings → Pages** di repo tersebut.
4. Di bagian **Build and deployment**, pilih source **Deploy from a branch**, branch `main`, folder `/ (root)` → **Save**.
5. Tunggu 1-2 menit, GitHub akan kasih URL, contoh: `https://username.github.io/nama-repo/`.
6. Buka URL itu di HP/laptop pakai Chrome/Edge → akan muncul opsi **"Install app"** (di address bar atau menu ⋮ → "Install BANK DATA PENJUALAN"). Di aplikasi sendiri juga ada tombol Install di menu (☰).

## Catatan penting
- **HTTPS wajib** untuk PWA (Service Worker & tombol install tidak jalan di http biasa). GitHub Pages otomatis pakai HTTPS, jadi aman.
- Kalau nanti kamu update `index.html` dan upload ulang ke GitHub, browser kadang masih menampilkan versi lama karena cache. Buka `sw.js`, ganti baris:
  ```js
  const VERSION = 'v1.0.0';
  ```
  jadi `v1.0.1`, `v1.0.2`, dst setiap kali update — ini memaksa service worker mengambil versi terbaru.
- Data yang diisi pengguna disimpan di **IndexedDB (Dexie)** di browser masing-masing perangkat — bukan disimpan di GitHub, jadi aman soal privasi tapi juga berarti data tidak otomatis sinkron antar perangkat.
- Jika repo diletakkan di subfolder (misalnya Project Pages `username.github.io/nama-repo/`), semua path di file ini sudah relatif (`./`), jadi otomatis mengikuti — tidak perlu diedit.
