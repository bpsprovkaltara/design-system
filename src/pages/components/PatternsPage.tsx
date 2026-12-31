import React from 'react'
import { Users } from 'lucide-react'
import { SectionHeader, ShowcaseSection } from '@/components/showcase/SectionHeader'
import { CodeBlock } from '@/components/showcase/CodeBlock'
import { Button } from '@/components/ui/button'
import { SectionCard } from '@/components/patterns/section-card'
import { DataTableCard } from '@/components/patterns/data-table-card'
import { FilterChips } from '@/components/patterns/filter-chips'
import { ListToolbar } from '@/components/patterns/list-toolbar'
import { PageSkeleton } from '@/components/patterns/page-skeleton'
import { SidebarAccount } from '@/components/ui/sidebar-account'

export function PatternsPage() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader
        title="Patterns"
        description="Pola tingkat tinggi di atas primitif Card, Button, Skeleton, dan chrome akun sidebar."
      />

      <ShowcaseSection title="SidebarAccount">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-sidebar p-4 text-sidebar-foreground">
            <SidebarAccount
              name="Ahmad Fauzi"
              roleLabel="Statistisi Ahli Muda"
              initials="AF"
              signOutHref="#keluar"
            />
          </div>
          <div className="flex justify-center rounded-lg bg-sidebar p-4 text-sidebar-foreground">
            <SidebarAccount name="Ahmad Fauzi" initials="AF" collapsed signOutHref="#keluar" />
          </div>
        </div>
        <CodeBlock>{`// Aplikasi berperan tunggal. Contoh dengan ganti peran: halaman Navigation.
<SidebarAccount
  name="Ahmad Fauzi"
  roleLabel="Statistisi Ahli Muda"
  signOutHref="/auth/sso/logout"
/>`}</CodeBlock>
      </ShowcaseSection>

      <ShowcaseSection title="SectionCard">
        <SectionCard
          title="Tim kerja"
          description="Anggota aktif tahun berjalan"
          icon={<Users aria-hidden="true" />}
          action={
            <Button size="sm" variant="outline">
              Tambah
            </Button>
          }
          headerExtra={
            <dl className="flex gap-x-6">
              <div>
                <dt className="text-xs text-content-tertiary">Total</dt>
                <dd className="text-sm font-semibold tabular-nums">24</dd>
              </div>
            </dl>
          }
        >
          <p className="text-sm text-content-secondary">Konten bagian dengan padding standar.</p>
        </SectionCard>
        <CodeBlock>{`<SectionCard
  title="Tim kerja"
  icon={<Users />}
  action={<Button size="sm">Tambah</Button>}
>
  …
</SectionCard>`}</CodeBlock>
      </ShowcaseSection>

      <ShowcaseSection title="DataTableCard">
        <DataTableCard
          title="Daftar pegawai"
          summary={[
            { label: 'Total', value: '128' },
            { label: 'Aktif', value: '121' },
          ]}
          action={
            <Button size="sm" variant="outline">
              Ekspor
            </Button>
          }
          footer={<p className="text-xs text-content-tertiary">Menampilkan 1–10 dari 128 baris</p>}
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-content-tertiary">
                <th className="px-6 py-3 font-medium">Nama</th>
                <th className="px-6 py-3 font-medium">Unit</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="px-6 py-3">Andi Pratama</td>
                <td className="px-6 py-3">IPDS</td>
              </tr>
              <tr>
                <td className="px-6 py-3">Siti Rahma</td>
                <td className="px-6 py-3">Sosial</td>
              </tr>
            </tbody>
          </table>
        </DataTableCard>
        <CodeBlock>{`<DataTableCard
  title="Daftar pegawai"
  summary={[{ label: "Total", value: "128" }]}
  footer={<Pagination … />}
>
  <table>…</table>
</DataTableCard>`}</CodeBlock>
      </ShowcaseSection>

      <ShowcaseSection title="ListToolbar">
        <ListToolbarDemo />
        <CodeBlock>{`<ListToolbar
  chips={<FilterChips className="flex-nowrap" items={satker} />}
  search={{ label: "Cari pegawai", defaultValue: q, onSubmit: setQ }}
  filters={<StatusSelect />}
  activeFilters={[{ key: "status", label: "Status: PNS", onRemove: hapusStatus }]}
  onReset={adaFilter ? reset : undefined}
  summary="412 pegawai"
  actions={<Button size="sm">Tambah</Button>}
/>
<DataTableCard …>…</DataTableCard>`}</CodeBlock>
      </ShowcaseSection>

      <ShowcaseSection title="FilterChips">
        <FilterChips
          label="Status kepegawaian"
          showLabel
          items={[
            { href: '#semua', label: 'Semua', active: true },
            { href: '#aktif', label: 'Aktif', active: false },
            { href: '#nonaktif', label: 'Nonaktif', active: false },
          ]}
        />
        <CodeBlock>{`<FilterChips
  label="Status kepegawaian"
  showLabel
  items={[
    { href: "/semua", label: "Semua", active: true },
    { href: "/aktif", label: "Aktif", active: false },
  ]}
  renderLink={(item, children) => <Link href={item.href}>{children}</Link>}
/>`}</CodeBlock>
      </ShowcaseSection>

      <ShowcaseSection title="FilterChips berjumlah (cakupan daftar)">
        <p className="mb-4 text-sm text-muted-foreground">
          Pengganti deretan kartu angka di atas tabel: satu baris pilihan di slot{' '}
          <code className="text-xs">chips</code> ListToolbar. Setiap angka harus sama dengan jumlah
          baris tabel saat cakupannya dipilih.
        </p>
        <CountedScopeDemo />
        <CodeBlock>{`<ListToolbar
  chips={
    <FilterChips
      label="Cakupan tiket"
      className="flex-nowrap"
      items={[
        { label: "Terbuka", count: stats?.terbuka ?? null, active: scope === "terbuka", onSelect: () => setScope("terbuka") },
        { label: "Baru", tone: "var(--feedback-info)", count: stats?.baru ?? null, active: scope === "baru", onSelect: () => setScope("baru") },
      ]}
    />
  }
  search={…}
/>

// count: null = sedang dimuat ("–"). Cakupan di URL: ganti onSelect dengan href.`}</CodeBlock>
      </ShowcaseSection>

      <ShowcaseSection title="PageSkeleton">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-medium text-content-secondary">
              variant=&quot;table&quot;
            </p>
            <PageSkeleton variant="table" rows={3} cols={3} />
          </div>
          <div>
            <p className="mb-3 text-xs font-medium text-content-secondary">
              variant=&quot;detail&quot;
            </p>
            <PageSkeleton variant="detail" />
          </div>
        </div>
        <CodeBlock>{`<PageSkeleton variant="table" rows={5} cols={4} />
<PageSkeleton variant="cards" />
<PageSkeleton variant="detail" />`}</CodeBlock>
      </ShowcaseSection>
    </div>
  )
}

const SCOPES = [
  { label: 'Terbuka', count: 1240 },
  { label: 'Baru', count: 5, tone: 'var(--feedback-info)' },
  { label: 'Diproses', count: 4, tone: 'var(--feedback-warning)' },
  { label: 'Belum ditugaskan', count: 5 },
  { label: 'Selesai', count: 2, tone: 'var(--feedback-success)' },
  { label: 'Ditutup', count: 0, tone: 'var(--content-tertiary)' },
]

function CountedScopeDemo() {
  const [scope, setScope] = React.useState('Terbuka')
  const [loading, setLoading] = React.useState(false)
  return (
    <ListToolbar
      chips={
        <FilterChips
          label="Cakupan tiket"
          className="flex-nowrap"
          items={SCOPES.map((item) => ({
            ...item,
            count: loading ? null : item.count,
            active: item.label === scope,
            onSelect: () => setScope(item.label),
          }))}
        />
      }
      search={{ label: 'Cari tiket', placeholder: 'Cari nomor / judul…', onSubmit: () => {} }}
      actions={
        <Button size="sm" variant="outline" onClick={() => setLoading((value) => !value)}>
          {loading ? 'Tampilkan jumlah' : 'Simulasikan memuat'}
        </Button>
      }
    />
  )
}

function ListToolbarDemo() {
  const [q, setQ] = React.useState('')
  const [status, setStatus] = React.useState<'PNS' | 'PPPK' | null>('PNS')
  const aktif = [
    ...(q ? [{ key: 'q', label: `Cari: ${q}`, onRemove: () => setQ('') }] : []),
    ...(status
      ? [{ key: 'status', label: `Status: ${status}`, onRemove: () => setStatus(null) }]
      : []),
  ]
  return (
    <ListToolbar
      chips={
        <FilterChips
          label="Satuan kerja"
          className="flex-nowrap"
          items={[
            { href: '#semua', label: 'Seluruh Kaltara', active: true },
            { href: '#provinsi', label: 'Provinsi', active: false },
            { href: '#malinau', label: 'Malinau', active: false },
            { href: '#bulungan', label: 'Bulungan', active: false },
          ]}
        />
      }
      search={{ label: 'Cari pegawai', placeholder: 'Cari nama / NIP…', onSubmit: setQ }}
      filters={
        <div className="flex flex-col gap-2 text-sm">
          {(['PNS', 'PPPK'] as const).map((s) => (
            <Button
              key={s}
              size="sm"
              variant={status === s ? 'secondary' : 'outline'}
              onClick={() => setStatus(s)}
            >
              {s}
            </Button>
          ))}
        </div>
      }
      activeFilters={aktif}
      onReset={
        aktif.length > 0
          ? () => {
              setQ('')
              setStatus(null)
            }
          : undefined
      }
      summary="412 pegawai"
      actions={<Button size="sm">Tambah pegawai</Button>}
    />
  )
}
