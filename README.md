# STPU Laman Utama (stpuitu/main)

Laman utama S.T.P.U. Hosting: GitHub Pages → https://stpuitu.github.io/main/

- `index.html`: laman utama.
  - Header: 3 logo rasmi (Jata KPKM, JPV, TVET Malaysia) + butang **Daftar / Log Masuk** (kekal kelihatan di telefon, dikecilkan).
  - Butang **Daftar / Log Masuk** (header, hero, CTA bawah) → https://stpuitu.github.io/daftar/ — satu pintu Google Sign-In untuk pelanggan baharu (daftar) dan sedia ada (log masuk).
  - Footer: pautan halus "Kegunaan admin sahaja" → https://stpuitu.github.io/admin/ (admin guna halaman sendiri; butang Google di /daftar/ ialah untuk pelanggan dan akan mendaftarkan admin sebagai pembeli).
- PWA (Dis 2026): `manifest.json` + `sw.js` (cache `stpu-main-cache-v6`, halaman dan CSS network-first, aset cache-first). Naikkan versi `CACHE_NAME` bila ubah fail yang di-cache. Scope `/main/` sahaja; Tempah menggunakan service worker sendiri.
- `privasi.html`: dasar privasi (digunakan oleh skrin persetujuan Google OAuth)
- `assets/`: logo yang dihos sendiri (jangan guna pautan ibb.co — sering rosak)

## Nota
- Pelanggan lama (kata laluan) tiada lagi: kaedah e-mel + kata laluan dibuang Dis 2026; semua guna Google Sign-In.
- Pane browser terbenam (cth. pane dalam aplikasi) boleh memberi ralat 400 pada "Use another account" Google; ini sekatan Google, bukan bug sistem. Guna Chrome/Edge/telefon biasa.

## Status keselamatan (8 Dis 2026)
- Admin: API POST sahaja, token tidak dalam URL (GAS v35); log masuk Google, senarai e-mel admin.
- Daftar: Google Sign-In sahaja (GAS v16); IC sama e-mel lain tidak disekat, ditanda lajur IC_KONFLIK; sandaran mingguan ke Drive.
- Tempah: semakan perlu IC + 4 digit akhir telefon (GAS v34); wajib daftar sebelum menempah, disemak oleh server (GAS v37); 6 Google Form lama ditutup 24 Dis 2026; semakan berkala tempahan IC tak daftar ke tab SEMAKAN_TAK_DAFTAR.
- Jika skrip sebaris dalam `index.html` berubah, kemas kini hash SHA-256 dalam `script-src` pada meta Content Security Policy.

## Tema 3D (24 Disember 2026)

- `tema.css` mengatasi gaya asal dalam `index.html`. Naikkan `?v=` dan `CACHE_NAME` apabila ia berubah.
- Corak yang sama digunakan pada `tempah`, `daftar` dan `admin`.
- Kad produk: tekan mana-mana bahagian kad untuk ke `https://stpuitu.github.io/tempah/#<kunci-produk>`; halaman tempah terus membuka borang produk itu. Kunci mesti sama dengan `PRODUK` dalam `tempah/app.js`.
