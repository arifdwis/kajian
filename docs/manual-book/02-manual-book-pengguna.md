# Manual Book — Pengguna (OPD / Operator Bidang)

**Sistem Informasi Hasil Kajian/Riset — Bapperida Kota Samarinda**

Panduan ini ditujukan bagi akun dengan peran **Pengguna** (`pengguna`), yaitu staf atau operator bidang/OPD yang bertugas menginput, memperbarui, dan melengkapi dokumen kajian sesuai bidangnya.

## 1. Login ke Aplikasi

### Opsi A: Login Lokal
1. Buka halaman `/login`.
2. Masukkan **Email** dan **Password** yang terdaftar.
3. Klik tombol **Masuk**.

### Opsi B: Login SSO Kota Samarinda
1. Klik tombol **Login dengan SSO Samarinda** pada halaman `/login` (mengarah ke `/oauth/sso/authorize`).
2. Autentikasi menggunakan akun SSO Anda. Sistem akan mengarahkan otomatis ke **Dashboard (`/dashboard`)**.

> Catatan: Pengguna baru juga dapat mendaftar melalui `/register`, lalu menunggu penetapan peran/bidang oleh Admin jika diperlukan. Untuk memulihkan kata sandi, gunakan tautan **Lupa Password (`/forgot-password`)**.

## 2. Mengenal Dashboard (`/dashboard`)

Setelah login, menu yang tersedia untuk peran **Pengguna**:
- **Dashboard** — ringkasan jumlah kajian dan aktivitas terkait bidang Anda.
- **Kelola Kajian** — daftar, tambah, lihat, dan ubah dokumen kajian sesuai bidang (`bidang_id` yang sesuai dengan OPD Anda).
- **Laporan & Analisis** — **Ringkasan Laporan** (`/laporan`) dan **Grafik Statistik** (`/laporan/statistik`).
- **Notifikasi** (`/notifikasi`) — pemberitahuan sistem; klik item untuk menandai dibaca atau **Tandai Semua Dibaca**.
- **Profil** (`/profile`) — perbarui data diri dan ganti kata sandi.

## 3. Menambah Data Kajian Baru (`/manage/kajian/create`)

1. Buka menu **Kelola Kajian** → klik **Tambah Kajian**.
2. Ikuti formulir bertahap **6 langkah**:
   - **Langkah 1 — Informasi Dasar (wajib):** Judul Kajian, Tahun Kajian, Bidang, dan Jenis Kajian.
   - **Langkah 2 — Deskripsi & Substansi:** Ringkasan Eksekutif (Abstrak), Tujuan Kajian, Latar Belakang Singkat, dan Metodologi Kajian.
   - **Langkah 3 — Pelaksanaan & Tim Pelaksana:** Lokasi Kajian, **Tanggal Mulai**, **Tanggal Selesai** (tidak boleh lebih awal dari tanggal mulai), Penanggung Jawab (PJ), **Koordinator**, **Anggota Tim Pelaksana** (ketik nama lalu tekan Enter atau klik **Tambah**), dan Mitra Kerja.
   - **Langkah 4 — Hasil, Rekomendasi & Implikasi:** Hasil Utama/Temuan, Rekomendasi Kebijakan, dan **Implikasi terhadap Pembangunan Daerah**.
   - **Langkah 5 — Kata Kunci:** Centang satu atau beberapa kata kunci yang relevan.
   - **Langkah 6 — Upload Berkas:**
     - **Gambar Cover** (JPG/PNG, maks. 5 MB)
     - **Laporan Lengkap** (PDF, maks. 20 MB)
     - **Ringkasan Eksekutif** (PDF, DOC, DOCX, maks. 20 MB)
     - **Presentasi / Slide** (PPT, PPTX, PDF, maks. 20 MB)
3. Klik **Simpan Kajian**. Data tersimpan dengan status awal **`draft`**.

## 4. Melihat & Mengubah Kajian

1. Di menu **Kelola Kajian (`/manage/kajian`)**, gunakan pencarian (judul, PJ, koordinator, lokasi) atau filter tahun/bidang/jenis/status.
2. Klik judul/ikon **Detail** untuk membuka `/manage/kajian/{uuid}`.
3. Klik **Edit** untuk membuka formulir **7 langkah** (`/manage/kajian/{uuid}/edit`):
   - Langkah 1–6 sama seperti saat menambah kajian (kosongkan input berkas jika tidak ingin mengganti berkas aktif).
   - **Langkah 7 — Catatan Perubahan (wajib):** Tuliskan ringkasan perubahan (misalnya *"Memperbarui lampiran ringkasan eksekutif"*). Sistem otomatis menyimpan riwayat versi (`v1`, `v2`, dst.) di panel **Riwayat Versi**.
4. Klik **Simpan Perubahan**.

> Catatan Batasan Peran: Akun **Pengguna** hanya dapat mengubah kajian sesuai bidangnya dan **tidak memiliki akses** untuk mempublikasikan (`Publish`), mengarsipkan (`Archive`), atau menghapus permanen kajian. Setelah data lengkap, koordinasikan dengan **Admin Bapperida** untuk publikasi.

## 5. Mengembalikan Status ke Draft

Jika kajian berstatus *review*, *published*, atau *archived* perlu direvisi atas arahan admin, gunakan tombol **Kembalikan ke Draft** di halaman detail (sesuai izin yang diberikan), lalu lakukan penyuntingan.

## 6. Melihat Laporan & Statistik

1. Buka **Laporan & Analisis → Ringkasan Laporan (`/laporan`)** untuk melihat rekap data kajian dan cetak detail (`/laporan/cetak-detail/{uuid}`).
2. Buka **Laporan & Analisis → Grafik Statistik (`/laporan/statistik`)** untuk melihat visualisasi tren kajian.
3. Ekspor Excel hanya tersedia bagi **Admin Bapperida** dan **Super Admin**.

## 7. Keluar dari Sistem (Logout)

Klik menu akun di pojok kanan atas → pilih **Logout** (atau `/oauth/sso/logout` bila masuk menggunakan SSO).
