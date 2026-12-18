# Manual Book — Admin Bapperida

**Sistem Informasi Hasil Kajian/Riset — Bapperida Kota Samarinda**

Panduan ini ditujukan bagi akun dengan peran **Admin Bapperida** (`admin`) yang bertanggung jawab memverifikasi, mempublikasikan, mengarsipkan kajian, mengelola data master, memantau laporan & ekspor, mengelola pengguna, menu, serta log aktivitas.

## 1. Login & Navigasi

Masuk melalui `/login` (email/password lokal atau **SSO Samarinda**). Menu yang tersedia untuk Admin Bapperida:
- **Dashboard** (`/dashboard`)
- **Kelola Kajian** (`/manage/kajian`)
- **Master Data:** Bidang Kajian, Jenis Kajian, Tahun Referensi, Kata Kunci
- **Laporan & Analisis:** Ringkasan Laporan, Grafik Statistik, Ekspor Excel
- **Pengaturan:** Manajemen User, Manajemen Menu, Log Aktivitas

## 2. Mengelola & Memverifikasi Kajian (`/manage/kajian`)

Admin dapat melihat, menambah, mengubah, dan mengunggah berkas untuk **seluruh bidang** tanpa batasan OPD.

### Alur Status Publikasi Kajian
1. **Draft** — data awal yang baru diinput oleh Pengguna atau Admin.
2. **Publish** — buka halaman detail kajian (`/manage/kajian/{uuid}`) → klik **Publish** → konfirmasi pada modal dialog. Kajian otomatis memperoleh waktu publikasi (`published_at`) dan tampil di portal publik.
3. **Arsipkan (`archived`)** — untuk kajian lama yang tidak lagi ditampilkan di katalog publik aktif, klik **Arsipkan** → konfirmasi.
4. **Kembalikan ke Draft** — gunakan untuk menarik kembali kajian agar dapat direvisi sebelum dipublikasikan ulang.
5. **Hapus** — klik **Hapus** → konfirmasi (menggunakan *soft delete* sehingga jejak tetap tercatat).

### Pemeriksaan Kelengkapan Sebelum Publish
Pastikan seluruh komponen KAK telah terisi pada halaman detail:
- Judul, tahun, bidang, jenis kajian, ringkasan eksekutif, dan kata kunci.
- Tanggal mulai & selesai, lokasi kajian, penanggung jawab, koordinator, tim pelaksana, dan mitra (bila ada).
- Temuan utama, rekomendasi kebijakan, dan implikasi terhadap pembangunan daerah.
- Lampiran berkas: Gambar Cover, **Laporan Lengkap (PDF)**, **Ringkasan Eksekutif**, dan Bahan Presentasi/Slide (bila tersedia).

### Riwayat Versi
Setiap kali kajian diperbarui melalui menu **Edit**, sistem mencatat snapshot versi beserta ringkasan perubahan dan nama pengguna pengubah di panel **Riwayat Versi**.

## 3. Mengelola Master Data

Akses melalui menu **Master Data**:
- **Bidang Kajian (`/master/bidang`):** Tambah, ubah, atau hapus daftar rumpun bidang kajian.
- **Jenis Kajian (`/master/jenis-kajian`):** Kelola kategori dokumen (Penelitian, Evaluasi, Policy Brief, dll.).
- **Tahun Referensi (`/master/tahun`):** Tambah tahun pelaksanaan kajian agar tersedia di pilihan formulir dan filter.
- **Kata Kunci (`/master/kata-kunci`):** Kelola daftar tag kata kunci untuk klasifikasi dan pencarian kajian.

## 4. Laporan, Statistik & Ekspor Excel

1. **Ringkasan Laporan (`/laporan`):** Pantau daftar rekap kajian dan gunakan filter untuk penelusuran.
2. **Cetak Detail (`/laporan/cetak-detail/{uuid}`):** Cetak ringkasan lembar metadata kajian tertentu.
3. **Grafik Statistik (`/laporan/statistik`):** Lihat distribusi kajian per tahun, bidang, jenis, serta statistik dilihat/diunduh.
4. **Ekspor Excel (`/laporan/export/excel`):** Unduh rekap seluruh data kajian ke format spreadsheet Excel untuk pelaporan pimpinan.

## 5. Manajemen User (`/settings/users`)

1. Tambah akun baru (**Tambah User**): isi nama, email, kata sandi, OPD/bidang, dan pilih peran (`pengguna` atau `admin`).
2. Edit user untuk memperbarui identitas, mengganti OPD/bidang, atau mereset kata sandi.
3. Hapus akun yang sudah tidak aktif.

> Catatan: Penambahan atau perubahan hak akses peran (**Manajemen Role**) serta konfigurasi **Manajemen Permission** hanya dapat dilakukan oleh **Super Admin**.

## 6. Manajemen Menu & Log Aktivitas

- **Manajemen Menu (`/settings/menu`):** Atur urutan tampil (*reorder*), nama menu, ikon, route, dan status aktif/nonaktif navigasi samping.
- **Log Aktivitas (`/settings/log-activity`):** Pantau audit trail seluruh aktivitas perubahan data (tambah, ubah, hapus, upload, perubahan status) lengkap dengan pengguna dan waktu kejadian. Hapus log lama jika diperlukan sesuai kebijakan penyimpanan data.
