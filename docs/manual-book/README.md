# Manual Book Sistem Informasi Hasil Kajian/Riset — Bapperida Kota Samarinda

Dokumentasi panduan penggunaan **Sistem Informasi Hasil Kajian/Riset** Bapperida Kota Samarinda berdasarkan Kerangka Acuan Kerja (KAK) Tahun 2026 dan implementasi aplikasi terkini.

## Daftar Panduan per Peran Pengguna

| No | Peran Pengguna | Cakupan Akses | Berkas Panduan |
| --- | --- | --- | --- |
| 1 | **Publik / Masyarakat** | Portal publik tanpa login (jelajah, cari, baca, unduh, bagikan kajian terbit) | [01-manual-book-publik.md](./01-manual-book-publik.md) |
| 2 | **Pengguna (OPD / Operator Bidang)** | Dashboard, input/edit kajian sesuai bidang, upload berkas, laporan & statistik | [02-manual-book-pengguna.md](./02-manual-book-pengguna.md) |
| 3 | **Admin Bapperida** | Semua fitur Pengguna + publish/arsip/hapus kajian, master data, laporan & ekspor Excel, manajemen user, menu, log aktivitas | [03-manual-book-admin-bapperida.md](./03-manual-book-admin-bapperida.md) |
| 4 | **Super Admin** | Akses penuh termasuk manajemen role, permission, dan konfigurasi seluruh sistem | [04-manual-book-super-admin.md](./04-manual-book-super-admin.md) |

## Matriks Hak Akses Ringkas

| Fitur / Menu | Publik | Pengguna | Admin Bapperida | Super Admin |
| --- | :---: | :---: | :---: | :---: |
| Portal Publik (`/`, `/kajian`, `/kajian/search`) | Ya | Ya | Ya | Ya |
| Baca & Unduh Dokumen Terbit | Ya | Ya | Ya | Ya |
| Dashboard Internal (`/dashboard`) | - | Ya | Ya | Ya |
| Kelola Kajian — Lihat, Tambah, Edit, Upload Berkas | - | Ya (per bidang) | Ya (semua) | Ya (semua) |
| Kelola Kajian — Publish, Arsipkan, Hapus | - | - | Ya | Ya |
| Master Data (Bidang, Jenis, Tahun, Kata Kunci) | - | - | Ya | Ya |
| Laporan & Grafik Statistik (`/laporan`) | - | Ya | Ya | Ya |
| Ekspor Laporan Excel (`/laporan/export/excel`) | - | - | Ya | Ya |
| Manajemen User (`/settings/users`) | - | - | Ya | Ya |
| Manajemen Menu (`/settings/menu`) | - | - | Ya | Ya |
| Log Aktivitas (`/settings/log-activity`) | - | - | Ya | Ya |
| Manajemen Role (`/settings/roles`) | - | - | - | Ya |
| Manajemen Permission (`/settings/permissions`) | - | - | - | Ya |

## Struktur Data Kajian (Sesuai KAK)

1. **Identitas Kajian:** Judul, Tahun, Bidang, Jenis Kajian, Ringkasan Eksekutif (Abstrak), Kata Kunci.
2. **Informasi Pelaksanaan:** Tujuan, Latar Belakang Singkat, Metodologi, Lokasi Kajian, Tanggal Mulai, Tanggal Selesai.
3. **Tim Pelaksana:** Penanggung Jawab (PJ), Koordinator, Anggota Tim Pelaksana, Mitra Kerja.
4. **Hasil Kajian:** Hasil Utama/Temuan, Rekomendasi Kebijakan, Implikasi terhadap Pembangunan Daerah.
5. **Dokumen & Output:** Gambar Cover (JPG/PNG maks. 5 MB), Laporan Lengkap (PDF maks. 20 MB), Ringkasan Eksekutif (PDF/DOC/DOCX maks. 20 MB), Bahan Presentasi/Slide (PPT/PPTX/PDF maks. 20 MB), Dokumentasi Kegiatan/Galeri Foto (JPG/PNG maks. 5 MB per foto).
6. **Metadata Sistem:** Tanggal Upload, Status (`draft`, `review`, `published`, `archived`), Jumlah Dilihat & Diunduh, Versi Dokumen, Admin Pengunggah.
