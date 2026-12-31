# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Added

- **`FilterChips`**: chip berjumlah untuk cakupan daftar di slot `chips` `ListToolbar`. Tiap item boleh membawa `count` (format id-ID; `null` tampil "–" selama dimuat) dan titik warna `tone` (format token HSL, sama seperti `StatusBadge`), serta boleh berupa tombol lewat `onSelect` (`aria-pressed`) selain tautan `href`. Deret berjumlah atau bertombol memakai varian `ghost` dan jarak lebih rapat; deret `href` tanpa jumlah dan `renderLink` tidak berubah. Tipe baru `FilterChipButtonItem` diekspor dari barrel.
- **`ListToolbar`**: `search.live` untuk mencari sambil mengetik (jeda 350 ms, minimal dua karakter atau dikosongkan). `onSubmit` kini juga menerima `{ live }`, dan kotak cari mengikuti `defaultValue` yang berubah dari luar, misalnya setelah Reset. Tanpa `live`, pencarian tetap dikirim lewat Enter.
- **`SidebarAccount`**: menu akun standar lewat `roles`, `activeRole`, `onRoleChange`, `menuItems`, dan `signOutHref`. Ganti peran, tautan akun, dan Keluar berada di satu menu pada kartu akun, sama di rail lebar, rail ciut, dan sheet mobile. Pilihan peran hanya muncul bila lebih dari satu. Selama peran diganti kartu terkunci tanpa kehilangan fokus, dan kegagalan diumumkan. `leading`, `actions`, dan `collapsedActions` tetap berlaku.
- **Standar wadah form**: `docs/form-containers.md` menetapkan kapan form dibuka di modal, drawer (`FormSheet`), atau halaman kelola, beserta empat ukuran baku menurut jumlah isian. Hanya dokumentasi; komponen tidak berubah.
- **Varian tema `data-ds-theme`**: satu keluarga token dengan tiga varian. `internal` tetap default (tanpa atribut, tampilan tidak berubah). `teknis` untuk aplikasi data seperti Sigura: hitam dan hijau, kisi cetak biru pada kepala halaman, sudut siku, garis tipis sebagai pengganti bayangan, display Archivo, status bergaris, dan tabel lebih rapat; berlaku di mode terang dan gelap. `eksternal` untuk layanan publik seperti SEBATIK: biru BPS, pita kepala halaman, kanvas sejuk, kontrol 44px, skala peta biru, hanya mode terang. Pasang atribut pada `<html>`. Halaman showcase baru: Foundations → Varian Tema dan Prototypes → Aplikasi Teknis. Uji kontras token kini juga memeriksa teknis terang dan gelap serta eksternal.
- **`createMapStyle`, `mapPalette`**: peta dasar MapLibre yang pucat dan tanpa warna untuk aplikasi teknis, terang dan gelap, tanpa menambah dependensi (item registry `map-style`).
- **Standar motion**: `tokens.css` (registry `bps-tokens`) kini mengimpor `tw-animate-css`, sehingga dialog, sheet, dropdown, popover, select, tooltip, toast, dan date picker beranimasi juga di aplikasi yang hanya menyalin token. Item `bps-tokens` dan setiap komponen yang memakai kelas tw-animate mencantumkan `tw-animate-css` sebagai dependency. Konsumen yang sudah mengimpor `tw-animate-css` sendiri bisa menghapus impor itu.
- **Token motion**: `animate-page-in` (transisi halaman, fade + naik 8px, 200ms, tanpa transform tersisa) dan `animate-collapsible-down/up`. Utilitas `duration-instant|fast|base|slow|slower` kini juga mengatur `--tw-duration`, sehingga ikut menentukan durasi animasi masuk/keluar.
- **Registry item `bps-ui-sync`**: alat sinkronisasi untuk aplikasi (`scripts/bps-ui.mjs`) dengan `bps-ui.lock.json`. Mendeteksi salinan yang disunting atau tertinggal, dan menolak menimpa suntingan lokal.
- **`FormError`**: pesan validasi per field dengan `role="alert"`, tersedia melalui barrel dan item registry `form-error` (#47).
- **`Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`**: primitive Radix tanpa gaya bawaan (pola shadcn/ui) untuk satu area yang dibuka-tutup; diekspor dari barrel dan tersedia sebagai item registry `collapsible`.
- **`FileUpload`**: prop `maxSize` dan `onReject`.
- **`Combobox`**: field `description` pada opsi (ditampilkan dan ikut dicari) dan prop `allowDeselect` (default `true`, perilaku lama; `false` agar memilih ulang tidak mengosongkan nilai).
- **`DatePicker`**: prop `formatStr` (default `'dd MMMM yyyy'`, sama seperti sebelumnya).
- **`ListToolbar`** (#57): kartu filter daftar di atas `DataTableCard`: chip cakupan yang bisa digeser, pencarian, tombol Filter dengan popover dan jumlah filter aktif, aksi halaman, lalu ringkasan, badge filter aktif yang bisa dihapus dan Reset. Diekspor dari barrel (`ListToolbar`, `ListToolbarProps`, `ListToolbarActiveFilter`) dan tersedia sebagai item registry `list-toolbar`. Konsumen yang punya salinan lokal (Menara) bisa menggantinya dengan item ini.
- **`AppSidebar`**: item bertingkat satu level lewat `children`. Induk menjadi tombol buka-tutup (`aria-expanded`/`aria-controls`) dan terbuka sendiri bila `activeId` menunjuk salah satu anaknya; anak ditampilkan menjorok dengan garis panduan. Di rail yang diciutkan, anak dibuka dalam menu di samping ikon. Item tanpa `children` tidak berubah.
- **`FilterBar`**: prop `submitLabel` dan `submitDisabled` untuk tombol submit, dipakai bersama `onSubmit`.

### Changed

- **`--sidebar-active`**: bawaan varian `internal` kini amber (`var(--brand-accent)`), sebelumnya biru muda, di mode terang dan gelap. Berlaku untuk penanda menu aktif, jalur submenu, cincin avatar akun, dan tombol buka-tutup `AppShell`. Aplikasi yang menimpa token ini menjadi amber bisa menghapus penimpaannya. Varian `teknis` dan `eksternal` tidak berubah.
- **`AppSidebar`**: submenu digambar dengan garis bersiku dari ikon induk ke tiap anak, dan jalur ke anak aktif memakai warna aktif (menggantikan garis panduan lurus dan bilah penanda pada anak). Label anak sejajar label induk.
- **Motion komponen**: `Button` memberi umpan balik tekan (`active:scale-[0.98]`) dan mentransisikan properti eksplisit, bukan `transition-all`. `Sheet` masuk 320ms dan keluar 200ms dengan ease-out (sebelumnya 500/300ms ease-in-out). `Dialog`, `Popover`, `DropdownMenu`, `Select`, dan `Toast` masuk 200ms dan keluar 120ms. Indikator `Checkbox` dan `RadioGroup` memudar dan membesar saat dicentang. Panel `Tabs` yang baru aktif memudar masuk. `AppSidebar`: lebar 320ms, submenu dan penanda aktif memudar masuk, chevron berputar. Panel `CommandSearch`, `BulkActionBar`, dan `DataStatePanel` memudar masuk. Fokus `Input`, `Textarea`, dan pemicu `Select` bertransisi.
- **`scale-in`**: memakai ease-out, tidak lagi spring.

- **`FilterBar`**: garis pemisah di atas tombol Reset dan submit.
- **`KpiCard`**: judul lebih ringan (500), baris keterangan lebih renggang (20px), dan jarak atas 20px bila memakai `accent`.

### Changed

- **Dependency `react-day-picker`**: range naik dari `^9.14.0` ke `^10.0.2` (#53). Item registry `calendar` dan `date-range-picker` kini menulis `react-day-picker@^10.0.2` ke konsumen; `date-picker` mengikutinya lewat `calendar`. Props `Calendar` mengikuti `DayPicker` v10, sehingga prop yang dihapus di v10 (mis. `initialFocus`, `fromDate`/`toDate`, `fromMonth`/`toMonth`) tidak lagi diterima; gunakan `autoFocus`, `hidden`, `startMonth`/`endMonth`. Lihat panduan upgrade react-day-picker v10.
- **`Calendar`**: kunci `classNames` `table` (deprecated di v9 dan dihapus di v10) diganti `month_grid`. Di v9 kunci `table` tidak pernah diterapkan, jadi kelas `w-full border-collapse` kini benar-benar terpasang pada grid bulan, berdampingan dengan kelas bawaan `rdp-month_grid`. Konsumen yang meneruskan `classNames={{ table: ... }}` sendiri perlu menggantinya dengan `month_grid`.

### Fixed

- **`ListToolbar`**: cincin fokus chip di slot `chips` tidak lagi terpotong wadah gesernya.
- **`SidebarAccount`**: inisial avatar terbaca di mode gelap (sebelumnya putih di atas latar pucat).
- **`DatePicker`, `DateInput`, `DateRangePicker`**: kalender terbuka di bulan tanggal terpilih (untuk rentang, bulan tanggal mulai), bukan selalu di bulan berjalan.
- **`Breadcrumb`, `Pagination`**: daftar tidak lagi mewarisi indentasi dan jarak antarbutir dari gaya dasar, sehingga butir sejajar. `PaginationLink` dengan `renderLink` kini meneruskan `aria-current="page"` untuk halaman aktif.
- **`Switch` (teknis)**: keadaan mati kini abu-abu, tidak lagi sehijau keadaan menyala.
- **`SheetTitle`**: jarak ke deskripsi tidak lagi berlebih.
- **Atribusi MapLibre (teknis)**: versi ringkas bersudut siku dan terbaca di mode gelap.
- **`Dialog`, `FormDialog`, `ConfirmDialog`**: dialog terkendali tanpa trigger kini mengembalikan fokus ke elemen pembuka saat ditutup.
- **`DateRangePicker`**: satu bulan pada layar di bawah 640px, sehingga tombol pindah bulan tidak terpotong.
- **`TablePagination`**: angka ringkasan dan halaman memakai pemisah ribuan id-ID.
- **`DatePicker`, `DateRangePicker`, `Combobox`**: kelas animasi ganda pada konten popover dihapus; animasi kini mengikuti sisi `Popover` (sebelumnya selalu bergeser dari atas walau popover terbuka ke atas).
- **`DateInput`, `SelectInput`, `CheckboxInput`**: tampilan mengikuti nilai awal, `reset()`, dan `setValue()` react-hook-form serta tombol reset native; nilai awal `SelectInput` tidak lagi terhapus. `id`/`aria-*` diteruskan ke kontrol yang terlihat, dan label `CheckboxInput` kini `<label>` sehingga menamai kotak centangnya. `id` pada `CheckboxInput` kini berada di kontrol yang terlihat, bukan di input native.
- **Kontras warna (#28)**: `content-tertiary`, `content-accent`, `feedback-success`, `feedback-warning`, dan `feedback-danger` digelapkan di mode terang, `content-tertiary` diterangkan di mode gelap, dan teks di atas `destructive` mode gelap menjadi gelap; semua pasangan teks utama kini minimal 4,5:1. `warning-foreground` di mode terang berubah menjadi terang. Bar dan titik status yang memakai warna `feedback-*` ikut menggelap.
- **`FileUpload`**: input native kini selalu memuat persis berkas yang tampil, termasuk setelah berkas diseret atau dihapus satu per satu, sehingga submit form native tidak kehilangan berkas. Pesan `error` tertaut ke input dan diumumkan pembaca layar.
- **`Combobox`, `DateRangePicker`**: `id`, `aria-label`, `aria-labelledby`, `aria-describedby`, dan `aria-invalid` diteruskan ke tombol pemicu, sama seperti `DatePicker`.
- **`DateRangePicker`**: tahun awal ikut tampil bila rentang melewati pergantian tahun.
- **`ConfirmDialog`**: galat alasan wajib tertaut ke isian dan diumumkan pembaca layar. Bila `onConfirm` melempar galat, dialog menampilkan pesan umum (atau `error` dari pemanggil) dan galat tetap diteruskan. Id isian alasan kini unik; jangan mengandalkan `#confirm-reason`.
- **`cn()`**: ukuran font token (`text-caption`, `text-body-sm`, dan sejenisnya) tidak lagi hilang saat digabung dengan warna teks, dan warna teks `Button` tidak lagi terbuang. Tampilan berubah: mis. `Badge` kembali ke 12px dari 16px. Aplikasi konsumen perlu memperbarui `cn()` masing-masing (item registry `utils`).
- **Registry**: item yang tidak ada kini dijawab 404, bukan HTML showcase dengan status 200. Pemeriksaan terjadwal melaporkan bila registry langsung tertinggal dari `main`.
- **Fokus default (#58)**: aturan `:focus-visible` di `tokens.css` (registry `bps-tokens`) pindah ke `@layer base`, sehingga `outline-none` / `focus-visible:outline-none` pada komponen berlaku lagi. Komponen yang tidak mengatur fokusnya sendiri tetap mendapat outline yang sama. Konsumen bisa menghapus override seperti `[data-slot="command-input"]:focus-visible { outline: none }`.
- **`CommandSearch` (#59)**: hanya satu ring fokus (di kartu pencarian); pembungkus input tidak lagi menggambar ring kedua. Konsumen bisa menghapus `[&_[data-slot=command-input-wrapper]]:ring-0!`.
- **`DataTableCard` (#60)**: strip footer disembunyikan (`empty:hidden`) bila komponen `footer` merender `null`, mis. `TablePagination` satu halaman.
- **`AppShell`**: pemulihan status sidebar tidak menganimasikan perubahan lebar; toggle pengguna tetap mengaktifkan transisi.
- **Aksesibilitas (#29, #30, #32, #33)**: target `aria-controls` pada `CommandSearch` tetap tersedia saat panel tertutup. Skeleton dekoratif disembunyikan dari teknologi bantu dan wrapper loading menyediakan status bernama. `DatePicker` dan `DateInput` meneruskan atribut label dan validasi ke tombol pemicu. Wilayah gulir utama `AppShell` dapat dijangkau dengan Tab.
- **Audit dependensi (#35)**: perbarui tooling dan resolusi transitif. Minimum peer opsional `zod` naik ke `^4.6.6`. CI menolak temuan audit dengan tingkat `high` atau lebih tinggi.
- **`Combobox`**: opsi dengan label kembar tidak lagi bentrok (item memakai `value` unik), dan pencarian hanya mencocokkan label dan deskripsi, bukan `value`.
- **`Calendar`**: default `locale` Indonesia dan `weekStartsOn={1}` (Senin); keduanya bisa ditimpa lewat props. `DatePicker` dan `DateRangePicker` memakai `autoFocus` menggantikan `initialFocus` yang deprecated di react-day-picker v9.
- **`Progress`**: `value` kini diteruskan ke Radix (`aria-valuenow` terisi) dan indikator dibatasi 0–100.
- **Dependency `radix-ui`**: batas minimum naik dari `^1.4.3` ke `^1.6.7`. Rilis 1.6.3 mengirim JavaScript di dalam berkas deklarasi tipe (`.d.mts`), sehingga semua namespace Radix bertipe `any` di konsumen dan `tsc` gagal (TS7006). Registry kini menulis `radix-ui@^1.6.7` ke konsumen.
- **`DatePicker` / `DateRangePicker`**: `date={null}` / `range={null}` kini mengosongkan nilai secara terkontrol (sebelumnya kembali ke tanggal lama). `undefined` tetap berarti uncontrolled. Tombol hapus kini `<button>` terpisah yang bisa dijangkau keyboard (`aria-label` "Hapus tanggal" / "Hapus rentang tanggal"). Komponen kini dibungkus `<div class="relative">` selebar parent; atur lebar lewat elemen parent, bukan `className`, agar tombol hapus tetap di dalam trigger.
- **`DateInput`**: tampilan ikut kosong setelah nilai dihapus atau form di-`reset` ke string kosong.
- **`CommandSearch`**: panel saran tanpa `open` terkontrol kini tertutup saat Escape atau blur, dan terbuka lagi saat user mengetik.
- **`TablePagination`**: tombol Sebelumnya/Berikutnya yang nonaktif tidak lagi punya `href`/`onClick`, tidak bisa difokus, dan tidak diteruskan ke `renderLink`.
- **`NumberField`**: input dengan titik yang bukan pemisah ribuan yang sah (mis. "1.5") kini ditolak dan nilai lama dipertahankan, bukan disimpan sebagai 15. Desimal memakai koma. Enter menyimpan nilai. Teks saat fokus memakai presisi penuh tanpa grouping.
- **`usePersistedCollapsed`**: `defaultCollapsed` dipertahankan bila storage kosong atau berisi nilai tak dikenal; storage yang diblokir tidak lagi melempar error.
- **`ThemeToggle` / `useTheme`**: mode controlled tidak lagi ditimpa tema internal saat mount; `onThemeChange` tanpa `theme` tetap mengganti tema; storage dan `matchMedia` dibaca setelah mount (tanpa hydration mismatch) dan aman bila storage diblokir.
- **`FileUpload`**: `accept` dan `multiple` kini juga diterapkan pada drag-and-drop dan diperiksa ulang untuk pemilih berkas; berkas yang ditolak juga dilepas dari input native agar tidak ikut terkirim lewat submit form.

### Docs

- Checklist aplikasi baru dilengkapi (CommandSearch, Tabs vs SectionTabs, pagar lint konsumen). Lihat `docs/consumer-chrome.md`.

## [4.8.1] - 2026-09-05

Patch adopsi konsumen: lubang `renderLink` pada `FilterChips` dan kontrak tautan kerangka (Next.js `asChild` / `renderLink`) supaya daftar, chip, dan pagination tidak reload penuh.

### Added

- **`FilterChips.renderLink`**: renderer tautan kerangka (selaras `SectionTabs`). Default tetap `LinkButton` + `href`.

### Docs

- Kontrak tautan kerangka + checklist aplikasi baru di `docs/consumer-chrome.md`. Lebar `FormSheet` didokumentasikan lewat `className`, bukan prop `width`.

## [4.8.0] - 2026-09-05

Rilis minor dari audit lintas konsumen Suaraku + Menara: overlay form, tab berbasis rute, dan kulit chrome (notifikasi, pencarian topbar, akun sidebar) tanpa motion JS.

### Added

- **`FormDialog`**: dialog terpusat untuk formulir create/edit — `title`/`description`, `trigger` atau controlled `open`/`onOpenChange`, `children` sebagai node atau render-prop `(close) => …`. Tanpa library motion.
- **`FormSheet`**: sheet sisi (default kanan) untuk formulir panjang — layout header/body/footer, slot `footer` opsional dengan render-prop `close` yang sama. Menggantikan boilerplate Sheet yang diulang di konsumen (Menara `FormDrawer`, Suaraku `Drawer`).
- **`SectionTabs`** (+ helper murni **`resolveActiveTab`**): sub-nav sibling route berbasis tautan (bukan Radix Tabs). Visual selaras `TabsList`/`TabsTrigger`. Konsumen mengoper `pathname` (mis. dari `usePathname`) dan opsional `renderLink` untuk Link kerangka. Aturan aktif: prefix terpanjang; `matchPrefixes` untuk rute di luar nest `href`.
- **`NotificationPopover`**: kulit lonceng notifikasi (badge unread, header, mark-all, loading/empty/list slots) di atas `Popover` — tanpa fetch.
- **`CommandSearch`**: pola pencarian topbar (`Command` inline + panel absolute + pintasan ⌘K/Ctrl+K). Hasil tetap diisi app lewat `CommandGroup`/`CommandItem`.
- **`SidebarAccount`**: chrome footer akun di sidebar (expanded/collapsed, slot `leading`/`actions`) — tanpa auth.
- **`usePersistedCollapsed`**: hook kecil untuk state collapse sidebar + `localStorage`.

### Docs

- Catatan migrasi konsumen: pola yang sudah ada sejak 4.6/4.7 (`AppShell` toggle, `SectionCard`, `DataTableCard`, `FilterChips`, `PageSkeleton`, `BadgeTooltip`, `RowDetailLink`, `KpiCard.accent`) vs apa yang tetap lokal di aplikasi. Lihat `UPGRADE_NOTES.md` dan `docs/consumer-chrome.md`.

### Fixed

- **`tsconfig`**: hapus `baseUrl` yang dihapus di TypeScript 6 (`TS5102`) agar `pnpm typecheck` dan CI rilis lulus.

## [4.7.0] - 2026-09-03

Rilis minor dari audit konsumen Menara: adapter form native/RHF, skin kartu `surface`, pola SectionCard/DataTableCard/FilterChips/PageSkeleton, perbaikan Combobox/Command, serta BadgeTooltip dan RowDetailLink. Library motion JS **tidak** diadopsi (ADR 0002); standar motion tetap token CSS.

### Added

- **`BadgeTooltip`**: wrapper Tooltip untuk badge/ikon (`content` kosong → passthrough children).
- **`RowDetailLink`**: afordansi kolom aksi lihat detail (ikon Eye + `aria-label` wajib). Mendukung `href` atau `asChild` untuk Link kerangka.
- **`SectionCard`**, **`DataTableCard`**, **`FilterChips`**, **`PageSkeleton`**: pola tingkat tinggi di `components/patterns` (header kartu fleksibel, kartu tabel + ringkasan/footer, chip filter tautan, skeleton halaman `table`/`cards`/`detail`).
- **`buttonVariants` / `LinkButton`**: variant `nav` (tint brand + ring) untuk chip navigasi.
- **`KpiCard`**: prop opsional `accent?: "brand" | "accent" | "success" | "info" | "warning"` — bar atas + chip ikon. Tanpa `accent`, border-kiri primary tetap default.
- **`Card`**: prop `variant?: "default" | "surface"`. Varian `surface` = `rounded-2xl border-border-subtle shadow-elevation-1` (skin kartu standar konsumen). Default tidak berubah. Tipe `CardProps` dan helper `cardVariants` diekspor.
- **`FilterBar`**: prop `variant?: "default" | "surface"` dengan skin yang sama agar filter bisa selaras kartu tanpa className manual.
- **`Stepper`**: prop opsional `onStepClick?: (index) => void` dan `stepErrors?: boolean[]`. Langkah selesai/aktif menjadi tombol jika `onStepClick` diberikan; `stepErrors` menampilkan status error (ikon peringatan).
- **`SelectInput`**, **`DateInput`**, **`CheckboxInput`**: adapter form yang merender elemen native tersembunyi + primitif Radix visual. Kompatibel dengan `register()` react-hook-form dan POST form tanpa JS. Primitif `Select` / `DatePicker` / `Checkbox` tidak berubah.
- **`Kbd`**: badge tombol keyboard untuk hint (mis. `⌘K`, `↵`). Diakses lewat barrel root dan subpath `@bpsprovkaltara/design-system/components/ui/kbd`. `CommandShortcut` tetap berupa slot teks; `Kbd` adalah badge visual yang sebelumnya harus ditulis sendiri oleh konsumen.
- **`Command`**: prop `variant?: "dialog" | "inline"` (default `"dialog"`). Varian `inline` melepas `h-full` dan `overflow-hidden` dari root sehingga palette bisa dipasang inline di topbar dengan panel saran `absolute` tanpa terpotong atau meregang setinggi induknya. Varian default kompatibel mundur.
- **`CommandDialog`**: prop `commandProps?: React.ComponentProps<typeof Command>` yang meneruskan props cmdk (`shouldFilter`, `filter`, `value`, `onValueChange`, `loop`, `disablePointerSelection`) ke instance `<Command>` internal — diperlukan untuk pencarian asinkron/server-side.
- **`CommandInput`**: prop `wrapperClassName` untuk styling wrapper (pemegang `border-b`, padding, ikon Search, indikator fokus). `className` tetap diterapkan ke `<input>` (kompatibel mundur).

### Fixed

- **`CommandDialog` (a11y, prioritas tinggi)**: `DialogHeader`/`DialogTitle`/`DialogDescription` kini dirender DI DALAM `DialogContent` sebagai anak pertama, bukan sebagai sibling. Sebelumnya Radix tidak menautkan `aria-labelledby`/`aria-describedby` ke `[role=dialog]` karena Title berada di luar Content yang memortal isinya, sehingga dialog tidak memiliki accessible name dan memunculkan warning dev "DialogContent requires a DialogTitle".
- **`CommandInput`**: tinggi input (`h-10`) sebelumnya lebih tinggi dari wrapper (`h-9`). Input kini `h-full` mengikuti wrapper; tambalan `h-12` pada input di `CommandDialog` dihapus karena tidak lagi diperlukan (wrapper tetap dih-12 di varian dialog).
- **`CommandInput`**: indikator fokus tidak lagi mengunci `outline` dengan `!important` dan tidak lagi memakai inset shadow 2px `--border-focus` (terbaca sebagai palang hitam di atas `bg-popover` terang). Penanda fokus dipindah ke ring konvensional pada wrapper via `has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring`, sehingga seluruh field menyala dan konsumen dapat mengganti gaya fokus tanpa `!important`.
- **`Combobox`**: baris pencarian tidak lagi memaksa `CommandInput` dengan `h-11` di dalam wrapper `h-9` (clipping + tepi keras). Tinggi input mengikuti wrapper; fokus memakai ring wrapper dari `CommandInput` (bukan inset shadow navy).

### Changed

- **`Command`**: root kini netral terhadap tinggi secara default hanya untuk varian `inline`; varian `dialog` (default) mempertahankan `h-full overflow-hidden`. Tidak ada perubahan visual pada `CommandDialog` yang ada.
- **`Combobox`**: mengekspor prop opsional `commandClassName`, `inputClassName`, dan `inputWrapperClassName` agar konsumen dapat men-styling panel pencarian tanpa merakit `Command` sendiri. `className` tetap hanya untuk tombol trigger.

## [4.6.0] - 2026-07-25

Rilis perbaikan chrome aplikasi: menyelaraskan garis atas shell, memperbaiki a11y navigasi sidebar, dan menghapus duplikasi topbar.

### Added

- **Token `--topbar-height`** (`4rem`) + utilitas `h-topbar`. Satu sumber untuk tinggi topbar dan tinggi header sidebar.
- **Token `--sidebar-border`** (+ `--color-sidebar-border`). Hairline khusus permukaan gelap; `--border` milik light theme dan merender sebagai outline terang di atas sidebar navy.
- **`AppSidebar`**: prop `animate` (tahan transisi lebar sampai client mount) dan `id` (target `aria-controls` dari toggle eksternal).
- **`AppSidebar`**: tooltip otomatis di sisi kanan untuk item saat rail collapsed.

### Changed

- **`AppTopbar`**: `h-14` → `h-topbar` (56px → 64px); gutter `px-4` → `px-4 sm:px-6 lg:px-8` agar sejajar dengan padding area konten.
- **`AppSidebar`**: header memakai tinggi tetap `h-topbar` dan `border-b border-sidebar-border` — garisnya kini menyambung dengan garis topbar. Sebelumnya tingginya bergantung isi (≈60px) dengan warna border berbeda.
- **`AppSidebar`**: `overflow-y-auto` pindah dari `<aside>` ke `<nav>`, sehingga logo dan footer tetap terpaku saat menu panjang.
- **`AppSidebar`**: item aktif `bg-sidebar-active text-sidebar-foreground` (kontras ≈1.5:1, gagal WCAG AA) → alas `bg-white/10` + teks putih + rail aksen 3px di tepi kiri.
- **`AppSidebar`**: ritme item `gap-2 px-2 py-2` → `gap-3 px-3 py-2.5`, slot ikon 16px → 18px, dan `focus-visible` ring eksplisit.
- **`AppShell`**: hanya merender **satu** `AppTopbar` (sebelumnya satu per breakpoint). Slot `topbarStart`/`topbarEnd` tidak lagi terpasang dua kali — widget pengambil data di dalamnya berhenti melakukan request ganda.
- **`AppShell`**: `h-screen h-dvh` → `h-dvh`.

### Fixed

- **`AppSidebar` + `renderLink`**: styling item kini di-`cloneElement` ke elemen link milik router, bukan ke `<div>` pembungkus. Target klik mencakup satu baris penuh, focus ring terlihat, dan `aria-current="page"` terpasang. Sebelumnya `<a>` di dalamnya polos sehingga fokus keyboard tidak terlihat sama sekali.
- **`AppSidebar`**: `DefaultLink` meneruskan ref dan props, sehingga `TooltipTrigger asChild` benar-benar menempel pada anchor/button.
- **`AppSidebar`**: `<ul>` menu direset eksplisit (`m-0 list-none p-0`). Pada konsumen yang tidak mereset padding UA, `padding-inline-start` warisannya menggencet item nav — di rail collapsed 64px item hanya selebar 23px dan ikon tidak terpusat.
- **Cincin fokus di permukaan gelap**: `:focus-visible` global memakai `--ring` (token light theme) yang praktis tidak terlihat di atas sidebar. Ditambah aturan `[data-slot='app-sidebar'] :focus-visible` yang memakai `--sidebar-ring`. Utilitas `focus-visible:ring-*` tidak bisa dipakai untuk ini — utilitas hidup di dalam `@layer` dan kalah dari aturan unlayered.

### Breaking

- **`AppSidebar` tidak lagi merender tombol collapse.** Tombol pindah ke `AppShell`, dirender di samping rail sebagai lingkaran mengambang di tepi kanan sidebar. Prop `onCollapsedChange` pada `AppSidebar` masih diterima tapi diabaikan (deprecated) — teruskan ke `AppShell`. Konsumen yang memakai `<AppSidebar>` langsung dan mengandalkan tombol bawaannya harus menyediakan tombolnya sendiri.
- **Tinggi topbar 56px → 64px.** Layout yang meng-hardcode offset 56px perlu memakai `h-topbar` / `var(--topbar-height)`.

## [4.5.1] - 2026-07-20

### Added

- **`AppShell` / `AppSidebar`**: breakpoint desktop `md`/`lg`, logo rail collapsed, dan footer mobile terpisah.
- **`ConfirmDialog`**: konten error dan hasil konfirmasi boolean untuk mempertahankan dialog saat operasi gagal.
- **`FilterBar`**: callback submit native untuk pencarian via Enter tanpa reload.
- **`TablePagination`**: opsi `hideWhenSinglePage`.

### Fixed

- Custom `renderLink` sidebar kini tetap menjalankan `onNavigate` dan mencegah aktivasi item disabled.
- Shell menggunakan dynamic viewport height dengan fallback aman.
- `TablePagination` dapat dievaluasi dari React Server Components karena tidak lagi ditandai client-only.

## [4.5.0] - 2026-07-19

### Added

- **`AppShell`**, **`AppSidebar`**, **`AppTopbar` (slot-based)** — layout aplikasi dengan collapse, mobile Sheet, dan slot topbar (`start` / `end`)
- **`ThemeToggle`** / **`useTheme`** — toggle dark mode berbasis class `.dark` (sebelumnya hanya di showcase)
- **`FilterBar` composable** — `filters: FilterField[]` atau `children`; domain preset baru **`DocumentFilterBar`**
- **`DataTable`**: state `loading` / `error` / empty (`EmptyState`), pagination server (`pagination`)
- **`ConfirmDialog`** — controlled/open, `trigger` ReactNode, `busy`, `showReason`, `variant` destructive, `onConfirm` async
- **`Pagination`**: prop `renderLink` untuk render item sebagai `<a>` (navigasi berbasis URL, mis. Next.js `Link`)
- **`TablePagination`** — kontrol pagination siap pakai untuk `DataTable` (halaman, total, page size)
- **`StatusBadge`**: prop `tone` untuk override warna di luar variant status baku
- **`TableEmpty`** — state kosong siap pakai untuk body tabel (ikon, judul, deskripsi)
- **`PageHeader`**: prop `titleClassName` untuk override style judul halaman

### Changed

- **`AppTopbar`**: API stub `appTitle`-only diganti slot; `appTitle` tetap didukung sebagai fallback
- **`FilterBar`**: API `{keyword,status,unitKerja}` ditandai deprecated (masih berfungsi); prefer `filters` / `DocumentFilterBar`
- **`ConfirmActionDialog`**: thin wrapper deprecated di atas `ConfirmDialog`

## [4.4.0] - 2026-07-19

### Added

- **`DataTable`**: sorting kolom (`sortable`) dan pagination client-side (`pageSize`)
- **`BulkActionBar`**: API generik `actions[]` (menggantikan aksi hardcode)
- **`YearSelect`** — pemilih tahun untuk survei/publikasi BPS
- **`NumberField`** — input angka dengan format `id-ID` dan unit opsional
- **`MapLegend`** — legenda choropleth memakai token `map-tier-*`
- **`SkipLink`** — tautan lewati ke konten utama (a11y keyboard)
- Export type props BPS (`ComboboxProps`, `DataTableProps`, `FilterBarProps`, `StatusBadgeProps`, dll.)
- Showcase **Empty State**; demo FilterBar options kustom; ColorsPage untuk `slate-*`, `map-tier-*`, brand/data dark
- CI: cek `'use client'` pada modul UI yang memakai hooks
- Tes: FilterBar, StatusBadge, BulkActionBar, LinkButton, EmptyState, DataTable actions, MapLegend, SkipLink, ValidationSummary, PageHeader, KpiCard

### Changed

- **`prepare`**: hanya menjalankan husky (`prepare:hooks`); build library tetap di `prepublishOnly` / CI
- Peer deps opsional: `react-hook-form`, `zod`, `@hookform/resolvers` (pindah dari `dependencies`)
- **`DataTable`**: kolom Aksi tidak lagi hardcode — gunakan `renderRowActions`
- **`FilterBar`**: `statusOptions` / `unitKerjaOptions` dapat di-override; label Select terasosiasi
- **`StatusBadge`**: tipe `StatusBadgeProps` / `statusBadgeVariants` (bukan `BadgeProps` / `badgeVariants`)
- Package `exports`: subpath UI kanonik `./components/ui/*` (catch-all `./*` dihapus)
- Dark mode: override `--brand-*`, `--data-*`, `--map-tier-*`; `slate` / `map-tier` / fonts di `@theme`
- Hapus Layer C token mati (`--button-primary-*`, `--input-*`, `--table-*` tidak terpakai)

### Fixed

- `CommandInput`: fokus keyboard via inset shadow (bukan tanpa indikator)
- `PaginationEllipsis`: teks `sr-only` tidak lagi tersembunyi oleh `aria-hidden` parent
- Sidebar showcase: collapse a11y (`aria-label` / `aria-current`), versi footer diselaraskan
- Docs/CI: runtime resmi **Node ≥20** (Dockerfile, GitHub Actions, `engines`) — mengoreksi klaim Node 24 yang tidak selaras
- `docs/api.md`: deskripsi `DataTable` / `Combobox` diselaraskan dengan implementasi aktual
- Konflik export tipe `SparklineProps` / `StepperProps`

## [4.3.0] - 2026-06-29

### Added

- **`LinkButton`** — komponen navigasi first-class bergaya tombol yang memakai
  `buttonVariants()` langsung, mendukung `variant`, `size`, `iconLeft`, `iconRight`, dan
  `asChild` untuk integrasi Next.js `<Link>`.
- GitHub Actions CI (`.github/workflows/ci.yml`): typecheck, lint, test, `build:lib`, `build` pada push/PR ke `main`
- `docs/releases/v4.0.0-github.md` — teks siap tempel untuk halaman rilis GitHub
- **`Sparkline`** & **`BarChart`** — primitif visualisasi data berbasis SVG ringan (tanpa dependensi baru), warna lewat token `--chart-*`. `PerformanceCard` kini memakai `Sparkline` yang sama (satu sumber)
- **`Stepper`** — indikator alur langkah horizontal untuk workflow dokumen (status `complete | current | upcoming | error`)
- **`DateRangePicker`** — pemilih rentang tanggal (Calendar mode `range`, format locale `id-ID`)
- Toggle dark mode pada showcase (footer sidebar) + skrip inline anti-FOUC di `index.html` untuk memverifikasi tema gelap yang sudah terdefinisi di token

### Changed

- `Dockerfile`: builder/runtime **Node 24** + **pnpm** + `pnpm-lock.yaml` (menggantikan image Bun)
- `docker-compose.yml`: menghapus kunci `version` yang sudah usang
- Dokumentasi: `docs/deployment.md`, `docs/development.md`, `docs/runbook.md` diselaraskan dengan v4 / Node 24
- GitHub Actions CI: runtime diperbarui ke **Node 24** (commit `1861196`)
- `UPGRADE_NOTES.md`: panduan konsumen diperluas (Vite, `@source`, checklist)

### Fixed

- **`Button asChild` untuk navigasi**: test coverage diperluas untuk pola `<a>`/Next Link
  dengan icon inline, `iconLeft`, `iconRight`, dan `loading`; build library kini memastikan
  output `dist/components/ui/button.js` tetap memakai `Slot.Slottable`.
- **`Alert`**: judul (`<h5>`) tidak lagi menimpa ikon — selector offset diperbaiki dari `[&>svg+div]` ke `[&>svg~*]` sehingga judul ikut ter-offset
- **`AvatarGroup`**: inisial avatar yang bertumpuk kini terbaca penuh (overlap dilonggarkan, ring `ring-background`, z-order diperbaiki)
- `Sidebar`: label versi footer disamakan ke `v4.2.0`

## [4.2.0] - 2026-05-31

Rilis kompatibilitas Next.js App Router (React Server Components). Tidak ada perubahan
pada API props komponen, nama kelas, maupun output visual.

### Added

- **`@bpsprovkaltara/design-system/utils`** — subpath entry **tanpa `"use client"`** berisi
  fungsi murni: `cn`, `buttonVariants`, `toggleVariants`, `navigationMenuTriggerStyle`. Aman
  diimpor langsung di React Server Component. Sebelumnya fungsi-fungsi ini ikut ter-tandai
  client karena berada di file komponen ber-`"use client"`, sehingga tidak bisa dipakai di RSC.
- `typesVersions` untuk resolusi tipe subpath `utils`/`tailwind-preset` pada `moduleResolution: node` lama.

### Fixed

- **`Button asChild` crash `React.Children.only`.** `Button` kini membungkus `children` dengan
  `Slot.Slottable` sehingga `iconLeft`/`iconRight`/spinner tetap menjadi sibling dan Slot dapat
  menggabungkan elemen yang di-slot. `NavigationMenuTrigger` diberi perlakuan sama untuk
  pemakaian `asChild`. Perilaku saat `asChild` tidak dipakai tidak berubah (Slottable ter-render
  sebagai fragment).

### Changed

- Definisi cva murni dipindah ke file tanpa directive: `button-variants.ts`, `toggle-variants.ts`,
  `navigation-menu-variants.ts`. File komponen mengimpor + me-re-export-nya (kompatibel mundur).
  Build (`vite.lib.config.ts`) menambah entry `utils` -> `dist/utils.{js,cjs,d.ts}`.

## [4.1.0] - 2026-05-30

Rilis kualitas CSS terdistribusi. Tidak ada perubahan perilaku JS/komponen; tampilan
`styles.css` tetap sama (backward-compatible).

### Added

- **`@bpsprovkaltara/design-system/tokens.css`** — entry CSS berisi token (`:root`/`.dark`) +
  `@theme` + utilitas DS **tanpa preflight/base Tailwind**. Untuk konsumen yang sudah
  menjalankan Tailwind v4 agar tidak menggandakan preflight (double-reset). Dipakai bersama
  `@import "tailwindcss"` + `@source` ke `dist` paket.
- **`@bpsprovkaltara/design-system/fonts.css`** — jalur **opt-in** memuat Google Fonts (IBM Plex
  Sans/Mono, Fraunces) via CDN. Bukan default; tidak diimpor oleh `styles.css`.

### Changed

- Token DS dipindah ke sumber tunggal `tokens.css`; `colors_and_type.css` kini meng-`@import`-nya
  (output `dist/styles.css` byte-identik dengan hasil build sebelumnya — diverifikasi).
- README/GUIDE/UPGRADE_NOTES: dokumentasi cara memuat font sendiri + cara menghindari
  double-preflight (pakai `tokens.css`) + entry CSS baru.

### Notes

- Konsumen **non-Tailwind**: tetap pakai `styles.css` (all-in-one, termasuk preflight).
- `styles.css` tidak memuat Google Fonts sejak v4.0.1 — konsumen memuat font sendiri
  (`next/font`, `<link>`, atau `fonts.css` opt-in). Token punya fallback system.

## [4.0.1] - 2026-05-30

Rilis perbaikan packaging. **4.0.0 tidak dapat dikonsumsi di Next.js App Router (RSC)
maupun bundler ESM browser** — segera upgrade ke 4.0.1.

### Fixed

- **Bundle ESM crash `require is not defined` di browser.** Dependensi CJS
  (`react-day-picker`, `vaul`, `cmdk`, `embla-carousel-react`, `date-fns`) tidak lagi
  di-inline di balik shim runtime `typeof require`. Semua runtime + peer dependency kini
  di-`external`-kan sehingga bundle memakai `import` murni; dep tetap di `dependencies`
  agar otomatis terpasang di konsumen.
- **Directive `"use client"` hilang dari output.** Build memakai `output.preserveModules`
  sehingga tiap file komponen mempertahankan directive-nya sendiri. Impor komponen di
  Server Component tidak lagi memicu `(0,createContext) is not a function`.
- **`types`/`exports` menunjuk file yang tidak ada.** Deklarasi kini di-emit ke
  `dist/index.d.ts` (root) lewat `entryRoot: 'src'`, cocok dengan `package.json`.

### Added

- **Subpath exports per-komponen** untuk tree-shaking & isolasi RSC:
  `@bpsprovkaltara/design-system/button`, `/data-table`, `/patterns/empty-state`,
  `/hooks/use-toast`, dst. Impor barrel (`from '@bpsprovkaltara/design-system'`) tetap didukung.

### Changed

- **`@import` Google Fonts dikeluarkan dari `dist/styles.css`** (render-blocking + privasi).
  Konsumen menyediakan font sendiri (Next.js: `next/font`; lainnya: `<link>`/self-host).
  Showcase dev memuat font lewat `<link>` di `index.html`.
- Build library (`vite.lib.config.ts`) keluar dari Vite "lib mode" ke konfigurasi
  `rollupOptions` eksplisit (`preserveModules` + `preserveEntrySignatures: 'strict'`),
  menghasilkan output per-modul `dist/**`.

## [4.0.0] - 2026-05-10

### Added

- `UPGRADE_NOTES.md` untuk panduan migrasi v3 → v4

### Changed

- **Breaking:** Peer dependencies — `react` dan `react-dom` **≥ 19**, `tailwindcss` **≥ 4**
- **Breaking:** `engines.node` **≥ 20**
- Stack showcase dan library: React 19, Tailwind CSS 4, Vite 8, TypeScript 6
- Komponen UI: migrasi dari `forwardRef` ke pola `ref` sebagai prop (React 19)
- Ekspor `tailwind-preset`: shim deprecation dengan peringatan runtime; migrasi konsumen ke impor `styles.css` + konfigurasi Tailwind 4 mandiri

## [3.0.0] - 2025-04-15

### Added

- BPS app shell components: `AppTopbar`, `PageHeader`, `FilterBar`, `BulkActionBar`
- Data-management components: `DataTable` (with sorting, pagination, column visibility), `DataStatePanel`, `ConfirmActionDialog`
- Form workflow components: `FormSection`, `DatePicker`, `Combobox`
- Feedback and status components: `ProgressAudit`, `ReviewTimeline`, `ValidationSummary`
- `PerformanceCard` with sparkline, delta badge, and target percentage display
- `KpiCard` for KPI metric display
- `EmptyState` pattern component with three built-in inline SVG illustrations (`empty`, `search`, `error`)
- `StatusBadge` with four workflow variants: `draft`, `pending`, `revised`, `approved`
- `Spinner` component
- `AvatarGroup` for stacked avatar display
- Three-layer design token system in `colors_and_type.css`: primitive scales, semantic aliases, shadcn/ui compat
- 10-color chart series (`--chart-1` through `--chart-10`), colorblind-safe, BPS brand trio first
- Map choropleth tier tokens (`--map-tier-0` through `--map-tier-5`)
- Tailwind preset export at `@bpsprovkaltara/design-system/tailwind-preset`
- Dual ESM/CJS library build via `vite.lib.config.ts`
- Vitest 4 test suite with jsdom and `@testing-library/react`
- Husky pre-commit hook running lint-staged (ESLint + Prettier)
- Docker multi-stage build (Bun) serving on port 8081 via `bun x serve`
- Docker Compose configuration with Traefik reverse proxy on `design.kaltarastats.id`

### Fixed

- Dockerfile `CMD` updated to include explicit listen port (`-l 8081`), no-clipboard (`-n`), and SPA fallback (`-s`) flags for `bun x serve`
- Resolved ESLint lint errors across all component files

### Changed

- Design theme established as "Civic Editorial x Data-First Swiss"
- shadcn/ui style set to `new-york`
- Package name set to `@bpsprovkaltara/design-system`

## [2.x] - legacy

Version 2.x is no longer maintained. No migration guide is available. Upgrade directly to 4.0.0 (lihat `UPGRADE_NOTES.md` jika dari v3).

[Unreleased]: https://github.com/bpsprovkaltara/design-system/compare/v4.8.1...HEAD
[4.8.1]: https://github.com/bpsprovkaltara/design-system/compare/v4.8.0...v4.8.1
[4.8.0]: https://github.com/bpsprovkaltara/design-system/compare/v4.7.0...v4.8.0
[4.7.0]: https://github.com/bpsprovkaltara/design-system/compare/v4.6.0...v4.7.0
[4.4.0]: https://github.com/bpsprovkaltara/design-system/compare/v4.3.0...v4.4.0
[4.3.0]: https://github.com/bpsprovkaltara/design-system/compare/v4.2.0...v4.3.0
[4.2.0]: https://github.com/bpsprovkaltara/design-system/compare/v4.1.0...v4.2.0
[4.1.0]: https://github.com/bpsprovkaltara/design-system/compare/v4.0.1...v4.1.0
[4.0.1]: https://github.com/bpsprovkaltara/design-system/compare/v4.0.0...v4.0.1
[4.0.0]: https://github.com/bpsprovkaltara/design-system/releases/tag/v4.0.0
[3.0.0]: https://github.com/bpsprovkaltara/design-system/releases/tag/v3.0.0
