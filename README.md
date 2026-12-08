# STPU Laman Utama (stpuitu/main)

Laman utama S.T.P.U. Hosting: GitHub Pages → https://stpuitu.github.io/main/

- `index.html`: laman utama.
  - Header: 3 logo rasmi (Jata KPKM, JPV, TVET Malaysia) + butang **Daftar / Log Masuk** (kekal kelihatan di telefon, dikecilkan).
  - Butang **Daftar / Log Masuk** (header, hero, CTA bawah) → https://stpuitu.github.io/daftar/ — satu pintu Google Sign-In untuk pelanggan baharu (daftar) dan sedia ada (log masuk).
  - Footer: pautan halus "Kegunaan admin sahaja" → https://stpuitu.github.io/admin/ (admin guna halaman sendiri; butang Google di /daftar/ ialah untuk pelanggan dan akan mendaftarkan admin sebagai pembeli).
- `privasi.html`: dasar privasi (digunakan oleh skrin persetujuan Google OAuth)
- `assets/`: logo yang dihos sendiri (jangan guna pautan ibb.co — sering rosak)

## Nota
- Pelanggan lama (kata laluan) tiada lagi: kaedah e-mel + kata laluan dibuang Dis 2026; semua guna Google Sign-In.
- Pane browser terbenam (cth. pane dalam aplikasi) boleh memberi ralat 400 pada "Use another account" Google; ini sekatan Google, bukan bug sistem. Guna Chrome/Edge/telefon biasa.
