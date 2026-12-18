# Manual Book — Super Admin

**Sistem Informasi Hasil Kajian/Riset — Bapperida Kota Samarinda**

Panduan ini ditujukan bagi **Super Admin** (`superadmin`) yang memegang kendali teknis dan keamanan penuh atas seluruh modul aplikasi, termasuk manajemen role, permission, dan pemeliharaan sistem.

## 1. Cakupan Hak Akses

Super Admin memiliki seluruh hak akses yang dimiliki **Admin Bapperida** (lihat [03-manual-book-admin-bapperida.md](./03-manual-book-admin-bapperida.md)), ditambah akses eksklusif untuk:
- **Manajemen Role** (`/settings/roles`)
- **Pemetaan Role ke Permission** (`/settings/roles/{role}/permission`)
- **Manajemen Permission** (`/settings/permissions`)

## 2. Manajemen Role (`/settings/roles`)

1. Buka menu **Pengaturan → Manajemen Role**.
2. Untuk menambah peran baru, klik **Tambah Role**, masukkan nama peran (slug akan dibuat otomatis), lalu simpan.
3. Untuk mengubah nama peran, klik **Edit** pada baris yang dipilih.
4. Untuk melihat daftar pengguna pada suatu peran, gunakan aksi lihat user (`/settings/roles/{role}/users`).
5. Penghapusan peran hanya diizinkan jika **tidak ada user aktif** yang masih terhubung dengan peran tersebut.

## 3. Mengatur Permission per Role (`/settings/roles/{role}/permission`)

1. Pada halaman **Manajemen Role**, klik tombol **Permission** di baris peran yang ingin disesuaikan.
2. Centang atau hapus centang permission sesuai kebutuhan operasional peran (dikelompokkan pada: `dashboard`, `kajian.*`, `master.*`, `laporan.*`, `settings.*`).
3. Klik **Simpan** untuk menerapkan perubahan langsung.

### Standar Pemetaan Peran Bawaan
- **`pengguna`:** `dashboard`, `kajian.index`, `kajian.create`, `kajian.show`, `kajian.edit`, `kajian.upload`, `laporan.index`, `laporan.statistik`.
- **`admin`:** seluruh izin `pengguna` + `kajian.destroy`, `kajian.publish`, `kajian.archive`, seluruh `master.*`, `laporan.export`, `settings.users.*`, `settings.menu.index`, `settings.log-activity.*`.
- **`superadmin`:** seluruh permission yang terdaftar di sistem.

## 4. Manajemen Permission (`/settings/permissions`)

1. Buka menu **Pengaturan → Manajemen Permission** untuk melihat, menambah, mengubah, atau menghapus item permission ketika ada penambahan fitur atau modul baru.
2. Gunakan penamaan konsisten berformat `<modul>.<aksi>` (contoh: `kajian.publish`, `laporan.export`).
3. Setelah menambahkan permission baru, segera petakan ke peran terkait melalui halaman **Manajemen Role → Permission** dan sesuaikan menu di **Manajemen Menu** bila diperlukan.

## 5. Manajemen Menu (`/settings/menu`)

Saat menambahkan menu baru atau menyunting menu yang ada:
- Pastikan kolom **Route** merujuk ke nama route Laravel yang valid (terdaftar di `routes/web.php`).
- Pastikan kolom **Permission** dan daftar **Roles** (`superadmin,admin,pengguna`) selaras agar tidak muncul menu yang berujung error `403 Forbidden`.
- Gunakan fitur **Reorder** (`/settings/menu/reorder`) untuk mengatur urutan navigasi sidebar.

## 6. Pemantauan Log Aktivitas & Keamanan

1. Buka **Pengaturan → Log Aktivitas (`/settings/log-activity`)** secara berkala untuk meninjau perubahan data kajian, user, role, dan permission.
2. Pastikan akun dengan akses `superadmin` dibatasi hanya untuk administrator sistem resmi dan gunakan kata sandi yang kuat atau autentikasi **SSO Samarinda**.

## 7. Daftar Periksa Pemeliharaan Teknis (Deployment)

Saat mempublikasikan pembaruan aplikasi ke server produksi (`bapperida.samarindakota.go.id`):
1. Jalankan `php artisan migrate --force` untuk memastikan struktur database mutakhir (termasuk kolom `tanggal_mulai`, `tanggal_selesai`, dan tipe berkas `ringkasan_eksekutif`).
2. Jalankan `php artisan db:seed --class=MenuSeeder` jika struktur menu diperbarui.
3. Pastikan `php artisan storage:link` aktif (bila memakai penyimpanan lokal `public`) atau kredensial S3 dikonfigurasi di `.env` (bila memakai cloud storage).
4. Jalankan `npm run build` dan bersihkan cache dengan `php artisan optimize:clear` diikuti `php artisan config:cache && php artisan route:cache && php artisan view:cache`.
