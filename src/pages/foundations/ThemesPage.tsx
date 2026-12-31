import React from 'react'
import { Link } from 'react-router-dom'
import { Activity, AlertTriangle, CheckCircle2, Download, FileStack, Search } from 'lucide-react'
import { SectionHeader, ShowcaseSection } from '@/components/showcase/SectionHeader'
import { CodeBlock } from '@/components/showcase/CodeBlock'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Sparkline } from '@/components/ui/chart'
import { Input } from '@/components/ui/input'
import { KpiCard } from '@/components/ui/kpi-card'
import { PageHeader } from '@/components/ui/page-header'
import { StatusBadge } from '@/components/ui/status-badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

type ThemeVariant = 'internal' | 'teknis' | 'eksternal'
type BatchStatus = 'approved' | 'pending' | 'revised'

const angka = new Intl.NumberFormat('id-ID')

// Data contoh untuk pratinjau visual, bukan data statistik resmi.
const anomaliPerWilayah = [
  { label: 'Tarakan', value: 14 },
  { label: 'Bulungan', value: 9 },
  { label: 'Nunukan', value: 7 },
  { label: 'Malinau', value: 5 },
  { label: 'Tana Tidung', value: 2 },
]

const throughput = [820, 910, 870, 990, 1040, 960, 1120, 1080, 1190, 1150, 1240, 1210, 1300, 1280]

const batches: {
  kode: string
  wilayah: string
  baris: number
  galat: number
  status: BatchStatus
  label: string
  waktu: string
}[] = [
  {
    kode: 'BT-2412-018',
    wilayah: 'Tarakan',
    baris: 4820,
    galat: 3,
    status: 'pending',
    label: 'Diperiksa',
    waktu: '09.42',
  },
  {
    kode: 'BT-2412-017',
    wilayah: 'Bulungan',
    baris: 3115,
    galat: 0,
    status: 'approved',
    label: 'Lolos',
    waktu: '09.30',
  },
  {
    kode: 'BT-2412-016',
    wilayah: 'Nunukan',
    baris: 2978,
    galat: 12,
    status: 'revised',
    label: 'Revisi',
    waktu: '09.12',
  },
  {
    kode: 'BT-2412-015',
    wilayah: 'Malinau',
    baris: 1604,
    galat: 0,
    status: 'approved',
    label: 'Lolos',
    waktu: '08.55',
  },
  {
    kode: 'BT-2412-014',
    wilayah: 'Tana Tidung',
    baris: 742,
    galat: 1,
    status: 'pending',
    label: 'Diperiksa',
    waktu: '08.41',
  },
]

const tokenComparison = [
  {
    token: 'Kanvas',
    internal: 'Kertas hangat (warm-50)',
    teknis: 'Pucat kehijauan, kisi pada kepala halaman',
    eksternal: 'Abu sejuk',
  },
  {
    token: 'Kartu',
    internal: 'warm-100',
    teknis: 'Putih bergaris; SectionCard bertanda "+"',
    eksternal: 'Putih bergaris',
  },
  {
    token: 'Warna utama',
    internal: 'Navy 800',
    teknis: 'Hitam, teks hijau limau',
    eksternal: 'Biru BPS',
  },
  {
    token: 'Aksen',
    internal: 'Amber BPS',
    teknis: 'Hijau; hijau limau di mode gelap',
    eksternal: 'Amber, hanya pilihan aktif',
  },
  { token: 'Radius', internal: '6px dan 10px', teknis: 'Siku', eksternal: '8px dan 12px' },
  { token: 'Bayangan', internal: 'Bertingkat', teknis: 'Hanya popover', eksternal: 'Bertingkat' },
  { token: 'Huruf display', internal: 'Fraunces', teknis: 'Archivo', eksternal: 'IBM Plex Sans' },
  {
    token: 'Tabel',
    internal: 'Standar',
    teknis: 'Rapat, angka tabular',
    eksternal: 'Standar, angka tabular',
  },
]

function VariantPreview({ variant }: { variant: ThemeVariant }) {
  return (
    <div
      data-ds-theme={variant === 'internal' ? undefined : variant}
      data-testid={`theme-preview-${variant}`}
      className="space-y-5 rounded-xl border border-border-default bg-background p-6 text-foreground"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-caption text-content-tertiary">Data contoh · Pemantauan</p>
          <h3 className="h3 mb-0 text-content-primary">Kualitas Data Batch</h3>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download aria-hidden="true" />
            Unduh CSV
          </Button>
          <Button size="sm">Validasi Batch</Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Dokumen masuk"
          value={angka.format(12480)}
          helper="Hari ini"
          icon={<FileStack aria-hidden="true" />}
          accent="brand"
        />
        <KpiCard
          title="Lolos validasi"
          value="96,4%"
          helper="Naik 1,2 poin"
          icon={<CheckCircle2 aria-hidden="true" />}
          accent="success"
        />
        <KpiCard
          title="Anomali terbuka"
          value={angka.format(37)}
          helper="5 wilayah"
          icon={<AlertTriangle aria-hidden="true" />}
          accent="warning"
        />
        <KpiCard
          title="Waktu proses"
          value="1,8 dtk"
          helper="Rata-rata per batch"
          icon={<Activity aria-hidden="true" />}
          accent="accent"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-body-sm">Anomali per kabupaten/kota</CardTitle>
            <CardDescription>Jumlah temuan yang belum ditutup</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart data={anomaliPerWilayah} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-body-sm">Baris diproses, 14 hari</CardTitle>
            <CardDescription>Ribuan baris per hari</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="numeric text-left text-h2 font-semibold">{angka.format(1280)}</div>
            <Sparkline data={throughput} className="h-16 text-accent" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 space-y-0 pb-3">
          <CardTitle className="text-body-sm">Batch terbaru</CardTitle>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-content-tertiary"
              />
              <Input
                aria-label={`Cari batch (${variant})`}
                placeholder="Cari kode batch"
                className="h-8 w-48 pl-8"
              />
            </div>
            <Badge variant="secondary">5 batch</Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Kode batch</TableHead>
                <TableHead>Wilayah</TableHead>
                <TableHead className="text-right">Baris</TableHead>
                <TableHead className="text-right">Galat</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Diperbarui</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {batches.map((b) => (
                <TableRow key={b.kode}>
                  <TableCell className="font-mono text-caption">{b.kode}</TableCell>
                  <TableCell>{b.wilayah}</TableCell>
                  <TableCell className="numeric">{angka.format(b.baris)}</TableCell>
                  <TableCell className="numeric">{angka.format(b.galat)}</TableCell>
                  <TableCell>
                    <StatusBadge variant={b.status}>{b.label}</StatusBadge>
                  </TableCell>
                  <TableCell className="numeric text-content-secondary">{b.waktu}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function ThemesPage() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader
        title="Varian Tema"
        description="Satu keluarga, tiga varian. Internal untuk aplikasi kepegawaian, teknis untuk aplikasi data seperti Sigura, dan eksternal untuk layanan publik. Komponen dan API sama; yang berubah hanya token dan aturan gaya."
      />

      <ShowcaseSection title="Internal (default)">
        <VariantPreview variant="internal" />
      </ShowcaseSection>

      <ShowcaseSection title="Teknis">
        <VariantPreview variant="teknis" />
        <p className="mt-3 text-body-sm text-content-secondary">
          Contoh satu aplikasi penuh dengan daftar, dialog, dan formulir ada di{' '}
          <Link to="/prototypes/teknis" className="underline underline-offset-4">
            Aplikasi Teknis
          </Link>
          .
        </p>
      </ShowcaseSection>

      <ShowcaseSection title="Eksternal">
        <div className="space-y-4">
          <div data-ds-theme="eksternal" className="overflow-hidden rounded-xl">
            <PageHeader
              title="Data Indikator Pembangunan"
              description="Data contoh. Kepala halaman menjadi pita biru; tindakan utama memakai amber."
              action={
                <div className="flex flex-wrap gap-2">
                  <Button>Lihat Peta</Button>
                  <Button variant="outline">Unduh Data</Button>
                </div>
              }
            />
          </div>
          <VariantPreview variant="eksternal" />
        </div>
        <p className="mt-3 text-body-sm text-content-secondary">
          Hanya mode terang: varian ini tetap terang walau halaman induknya memakai{' '}
          <code>.dark</code>.
        </p>
      </ShowcaseSection>

      <ShowcaseSection title="Perbedaan antarvarian">
        <div className="overflow-hidden rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Aspek</TableHead>
                <TableHead>Internal</TableHead>
                <TableHead>Teknis</TableHead>
                <TableHead>Eksternal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tokenComparison.map((row) => (
                <TableRow key={row.token}>
                  <TableCell className="font-medium">{row.token}</TableCell>
                  <TableCell className="text-content-secondary">{row.internal}</TableCell>
                  <TableCell>{row.teknis}</TableCell>
                  <TableCell>{row.eksternal}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <p className="mt-3 text-body-sm text-content-secondary">
          Arti warna umpan balik dan urutan seri grafik sama di semua varian agar status terbaca
          konsisten di semua aplikasi.
        </p>
      </ShowcaseSection>

      <ShowcaseSection title="Cara memakai">
        <p className="text-body-sm text-content-secondary">
          Pasang atribut pada <code>&lt;html&gt;</code>: dialog dan popover dirender di{' '}
          <code>&lt;body&gt;</code>, di luar pembungkus mana pun. Mode gelap tetap memakai kelas{' '}
          <code>.dark</code> dan bisa digabung dengan varian.
        </p>
        <CodeBlock language="html">{`<!-- Seluruh aplikasi (mis. Sigura) -->
<html lang="id" data-ds-theme="teknis">

<!-- Atau sebagian halaman, tanpa dialog atau popover -->
<section data-ds-theme="teknis">...</section>`}</CodeBlock>
      </ShowcaseSection>
    </div>
  )
}
