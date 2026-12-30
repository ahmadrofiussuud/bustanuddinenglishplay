# Pemeriksaan English Rally

Jalankan dari root project dengan Node 24.

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run build
node tests/browser.cjs
```

Tes browser memerlukan playwright-core dan Chromium atau Chrome lokal. Jika keduanya berada di luar project, atur PLAYWRIGHT_CORE ke folder modul dan CHROME_PATH ke lokasi executable. Tes menggunakan HTML dan aset lokal hasil build melalui intersepsi request Playwright. Tidak diperlukan server. Dependensi tes ini tidak digunakan oleh game.

## Cakupan

- Unit test memeriksa kategori soal, pengacakan, jawaban, hitung mundur, jeda, input berulang, kedua urutan finis pada 0, 149, 150 dan 151 ms, dan batas waktu saat feedback aktif.
- Chrome menggunakan dua titik sentuh virtual dalam satu event. Tes memeriksa navigasi, fullscreen, suara melalui tombol, jawaban benar dan salah, jeda, seri, statistik, dan reset.
- Pengujian tata letak memuat setiap soal ke salinan panel pertandingan dengan ilustrasi SVG dan opsi dari bank asli. Ukuran yang diperiksa adalah 1920 × 1080, 1366 × 768, 1280 × 720, 1024 × 768, 844 × 390, dan 390 × 844. Pengukuran ini tidak menggantikan pemeriksaan keterbacaan dari bangku kelas.

## Validasi pada IFP fisik

Status belum diuji di perangkat asli. Catat model IFP, sistem operasi, browser, resolusi, skala layar dan jumlah titik sentuh.

1. Buka kedua permainan secara bergantian dalam layar penuh. Pastikan siswa di belakang dapat membaca soal, gambar, timer dan koreksi.
2. Dua siswa menyentuh opsi masing-masing secara bersamaan. Coba benar bersama, salah bersama, lalu satu benar dan satu salah. Hanya jawaban benar yang menambah progres 10%.
3. Tahan jari pada satu opsi sambil siswa kedua menjawab. Pastikan satu sentuhan hanya dihitung satu kali dan panel lain tetap aktif. Periksa juga apakah gestur sistem mengambil alih sentuhan.
4. Jeda saat karakter bergerak. Pastikan soal dan timer tetap selama jeda, lalu lanjutkan. Ulangi saat kedua tim berada di 90% dan coba finis bersama.
5. Periksa volume efek dengan tombol suara, keluar dari layar penuh, lalu main lagi. Progres dan statistik harus kembali nol.

Guru perlu meninjau kosakata dan kesesuaian gambar dengan materi yang sudah diajarkan sebelum sesi kelas.
