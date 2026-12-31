# ADR 0006: Standar berjenjang: fondasi, varian, identitas aplikasi

**Date:** 2026-12-31
**Status:** Accepted — standar tersedia di registry; adopsi di aplikasi dikerjakan terpisah
**Relates to:** ADR 0002, ADR 0003, ADR 0005

## Context

Kinara, Menara, Suaraku, dan New Reminders memakai varian `internal`. Peninjauan kode `main` dan tangkapan layar CI pada 2026-12-31 menemukan:

- **Ganti peran.** Hanya Menara dan Suaraku yang mendukung lebih dari satu peran per pengguna. Menara memakai kisi tombol di atas kartu akun, dan di rail ciut tombolnya hanya menampilkan tooltip sehingga peran tidak bisa diganti. Suaraku memakai menu pada kartu akun. Kinara membaca satu `pegawai.role`; New Reminders hanya membedakan admin dan kunci API.
- **Keluar.** Tiga aplikasi memakai tombol ikon, Suaraku memakai menu.
- **Submenu.** Hanya Menara yang memakainya. Garis panduannya nyaris tidak terlihat.
- **Warna penanda aktif.** Oranye di Kinara dan Menara, biru di New Reminders.
- **Tabel daftar.** Menara memakai `DataTableCard`, `ListToolbar`, `TablePagination`, dan `TableEmpty`. Kinara memakai `Table` dengan pembungkus sendiri, New Reminders punya `DataTable` sendiri, dan Suaraku memakai `<table class="t-mtable">`. `DataTable` milik DS tidak dipakai satu pun.

Varian tema (`data-ds-theme`) sudah membedakan jenis aplikasi, tetapi belum ada aturan tentang apa yang boleh dibedakan antaraplikasi di dalam satu varian.

## Decision

Tiga jenjang. Jenjang bawah hanya boleh mengubah yang diizinkan jenjang di atasnya.

| Jenjang | Isi | Diatur di |
|---|---|---|
| 1. Fondasi | Perilaku komponen, aksesibilitas, skala jarak dan huruf, warna status, istilah, durasi gerak | Repo ini |
| 2. Varian | Karakter jenis aplikasi: `internal`, `teknis`, `eksternal` | `tokens.css` |
| 3. Identitas aplikasi | Ciri satu aplikasi | Repo aplikasi |

**Identitas aplikasi** boleh mengatur: logo dan wordmark, satu warna aksen (`--sidebar-active`, bawaan amber dari `--brand-accent`), halaman depan dan login, ilustrasi, visual khas domain (mis. peta kursi Menara, kanban Kinara), dan isi menu. Identitas tidak boleh mengubah struktur, perilaku, atau warna status komponen bersama.

Komponen dengan satu standar lintas aplikasi:

| Prioritas | Area | Standar | Yang boleh berbeda |
|---|---|---|---|
| 1 | Kerangka | `AppShell`, `usePersistedCollapsed`; setiap grup menu berjudul | Logo, aksen, isi menu |
| 1 | Akun dan peran | `SidebarAccount`: ganti peran, tautan akun, dan Keluar dalam satu menu; setelah berganti, pengguna mendarat di beranda peran itu | Keterangan di bawah nama |
| 1 | Submenu | `children` pada `AppSidebar`, satu tingkat, hanya untuk modul dengan minimal dua halaman setara | Ada atau tidaknya submenu |
| 1 | Tabel daftar | `ListToolbar` → `DataTableCard` → `Table` → `TablePagination`, dengan `TableEmpty`; cakupan berjumlah memakai `FilterChips` di slot `chips`, bukan kartu angka | Kolom, kepadatan, aksi baris |
| 2 | Status | `StatusBadge`; arti warna sama di semua aplikasi | Label domain |
| 2 | Keadaan halaman | `PageSkeleton`, `EmptyState`, `DataStatePanel` | Ilustrasi dan kalimat |
| 2 | Form dan konfirmasi | [Wadah form](../form-containers.md), `FormError`, `ConfirmDialog` | Isian |
| 2 | Kepala halaman | `PageHeader` dan `Breadcrumb` | Aksi |
| 3 | Pencarian dan notifikasi | `CommandSearch`, `NotificationPopover` | Sumber data |

## Alternatives considered

1. **Seluruh tampilan seragam.** Ditolak: aplikasi sulit dibedakan saat pengguna berpindah, padahal halaman depannya sudah punya karakter kuat.
2. **Satu varian tema per aplikasi.** Ditolak: setiap varian menambah matriks uji kontras terang dan gelap, sedangkan yang berbeda hanya logo dan satu aksen.
3. **`DataTable` berbasis konfigurasi kolom sebagai standar tabel.** Ditolak untuk sekarang: tidak ada aplikasi yang memakainya, sedangkan komposisi di atas sudah terbukti di Menara dan berjalan di Server Component.

## Consequences

- Positif: pengguna yang memakai lebih dari satu aplikasi menemukan menu akun, submenu, dan tabel di tempat dan perilaku yang sama.
- Negatif: Keluar menjadi dua klik di Kinara, Menara, dan New Reminders.
- Negatif: migrasi tabel Suaraku dan New Reminders mengubah halaman daftar yang sudah jalan, jadi dikerjakan per halaman.
- Kinara dan New Reminders tidak mendapat ganti peran dari keputusan ini. Itu perubahan model akses, bukan tampilan.
