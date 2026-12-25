import * as React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { FileStack, Moon, Sun, Users } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { DataTableCard } from '@/components/patterns/data-table-card'
import { EmptyState } from '@/components/patterns/empty-state'
import { SectionCard } from '@/components/patterns/section-card'
import { AppShell } from '@/components/ui/app-shell'
import { Button } from '@/components/ui/button'
import { DateRangePicker } from '@/components/ui/date-range-picker'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { FormDialog } from '@/components/ui/form-dialog'
import { FormError } from '@/components/ui/form-error'
import { Input } from '@/components/ui/input'
import { KpiCard } from '@/components/ui/kpi-card'
import { Label } from '@/components/ui/label'
import { NumberField } from '@/components/ui/number-field'
import { PageHeader } from '@/components/ui/page-header'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { StatusBadge } from '@/components/ui/status-badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { TablePagination } from '@/components/ui/table-pagination'
import { Textarea } from '@/components/ui/textarea'
import { Toaster } from '@/components/ui/toaster'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { toast } from '@/hooks/use-toast'

const angka = new Intl.NumberFormat('id-ID')
const WILAYAH = ['Nunukan', 'Bulungan', 'Tarakan', 'Malinau', 'Tana Tidung']
const PENCACAH = ['Petugas A', 'Petugas B', 'Petugas C', 'Petugas D']
const STATUS = { pending: 'Diperiksa', approved: 'Lolos', revised: 'Revisi' } as const
const PER_HALAMAN = 8

type Status = keyof typeof STATUS
interface Kiriman {
  kode: string
  wilayah: string
  pencacah: string
  isian: number
  status: Status
}

// Data contoh untuk pratinjau visual, bukan data statistik resmi.
const DATA_AWAL: Kiriman[] = Array.from({ length: 42 }, (_, i) => ({
  kode: `KRM-${String(1200 - i).padStart(5, '0')}`,
  wilayah: WILAYAH[(i * 3) % WILAYAH.length],
  pencacah: PENCACAH[(i * 5) % PENCACAH.length],
  isian: 28 + ((i * 13) % 31),
  status: i % 7 === 3 ? 'revised' : i % 3 === 0 ? 'approved' : 'pending',
}))

function useVarianTeknis(gelap: boolean) {
  React.useLayoutEffect(() => {
    const akar = document.documentElement
    const semula = akar.classList.contains('dark')
    akar.dataset.dsTheme = 'teknis'
    akar.classList.toggle('dark', gelap)
    return () => {
      delete akar.dataset.dsTheme
      akar.classList.toggle('dark', semula)
    }
  }, [gelap])
}

/** Contoh aplikasi teknis lengkap: kerangka, daftar, dialog tinjauan, dan formulir. */
export function TeknisPage() {
  const [gelap, setGelap] = React.useState(false)
  const [halaman, setHalaman] = React.useState('kiriman')
  useVarianTeknis(gelap)

  return (
    <AppShell
      groups={[
        {
          title: 'Lapangan',
          items: [
            { id: 'kiriman', label: 'Kiriman', icon: <FileStack /> },
            { id: 'penugasan', label: 'Penugasan', icon: <Users /> },
          ],
        },
      ]}
      activeId={halaman}
      onNavigate={(item) => setHalaman(item.id)}
      logo={<span className="font-display text-xl font-bold">SIGURA</span>}
      topbarStart={
        <Link to="/foundations/themes" className="text-sm underline underline-offset-4">
          Kembali ke Varian Tema
        </Link>
      }
      topbarEnd={
        <Button
          variant="outline"
          size="icon"
          onClick={() => setGelap(!gelap)}
          aria-label={gelap ? 'Gunakan mode terang' : 'Gunakan mode gelap'}
        >
          {gelap ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </Button>
      }
    >
      {halaman === 'kiriman' ? <DaftarKiriman /> : <FormPenugasan />}
      <Toaster />
    </AppShell>
  )
}

function DaftarKiriman() {
  const [data, setData] = React.useState(DATA_AWAL)
  const [status, setStatus] = React.useState<Status | 'semua'>('pending')
  const [cari, setCari] = React.useState('')
  const [nomor, setNomor] = React.useState(1)
  const [tinjau, setTinjau] = React.useState<Kiriman | null>(null)

  const cocok = data.filter((b) =>
    `${b.kode} ${b.wilayah} ${b.pencacah}`.toLowerCase().includes(cari.trim().toLowerCase())
  )
  const hasil = cocok.filter((b) => status === 'semua' || b.status === status)
  const aktif = Math.min(nomor, Math.max(1, Math.ceil(hasil.length / PER_HALAMAN)))
  const jumlah = (s: Status) => data.filter((b) => b.status === s).length

  const simpan = (kode: string, baru: Status) => {
    setData((d) => d.map((b) => (b.kode === kode ? { ...b, status: baru } : b)))
    toast({ title: baru === 'approved' ? `${kode} diloloskan` : `${kode} dikembalikan` })
  }

  return (
    <>
      <PageHeader
        title="Kiriman"
        description={`${angka.format(jumlah('pending'))} kiriman menunggu tinjauan dari ${angka.format(data.length)} yang masuk.`}
      />
      <div className="space-y-6 p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <KpiCard title="Diperiksa" value={angka.format(jumlah('pending'))} />
          <KpiCard title="Lolos" value={angka.format(jumlah('approved'))} />
          <KpiCard title="Revisi" value={angka.format(jumlah('revised'))} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToggleGroup
            aria-label="Saring menurut status"
            value={status}
            onValueChange={(v) => {
              setStatus((v || 'semua') as Status | 'semua')
              setNomor(1)
            }}
          >
            <ToggleGroupItem value="semua">Semua</ToggleGroupItem>
            {Object.entries(STATUS).map(([nilai, label]) => (
              <ToggleGroupItem key={nilai} value={nilai}>
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Input
            type="search"
            className="w-full bg-surface-raised sm:w-64"
            aria-label="Cari kiriman"
            placeholder="Kode, wilayah, atau pencacah"
            value={cari}
            onChange={(e) => {
              setCari(e.target.value)
              setNomor(1)
            }}
          />
        </div>
        <DataTableCard
          footer={
            <TablePagination
              className="w-full pt-0"
              page={aktif}
              pageSize={PER_HALAMAN}
              total={hasil.length}
              onPageChange={setNomor}
            />
          }
        >
          {hasil.length === 0 ? (
            <EmptyState
              illustration="search"
              title="Tidak ada kiriman yang cocok"
              description="Ubah kata pencarian atau pilih status lain."
              action={{
                label: 'Hapus saringan',
                variant: 'outline',
                onClick: () => {
                  setCari('')
                  setStatus('semua')
                },
              }}
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Kode</TableHead>
                  <TableHead>Wilayah</TableHead>
                  <TableHead className="hidden md:table-cell">Pencacah</TableHead>
                  <TableHead className="hidden text-right md:table-cell">Isian</TableHead>
                  <TableHead className="md:pl-8">Status</TableHead>
                  <TableHead>
                    <span className="sr-only">Tindakan</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {hasil.slice((aktif - 1) * PER_HALAMAN, aktif * PER_HALAMAN).map((b) => (
                  <TableRow key={b.kode}>
                    <TableCell className="whitespace-nowrap pl-6 font-mono text-caption">
                      {b.kode}
                    </TableCell>
                    <TableCell>{b.wilayah}</TableCell>
                    <TableCell className="hidden md:table-cell">{b.pencacah}</TableCell>
                    <TableCell className="numeric hidden md:table-cell">{b.isian}</TableCell>
                    <TableCell className="md:pl-8">
                      <StatusBadge variant={b.status}>{STATUS[b.status]}</StatusBadge>
                    </TableCell>
                    <TableCell className="pr-6 text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        aria-label={`Tinjau ${b.kode}`}
                        onClick={() => setTinjau(b)}
                      >
                        Tinjau
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </DataTableCard>
      </div>
      <FormDialog
        open={tinjau !== null}
        onOpenChange={(buka) => {
          if (!buka) setTinjau(null)
        }}
        title={`Tinjau ${tinjau?.kode ?? ''}`}
        description="Loloskan kiriman, atau kembalikan dengan catatan untuk pencacah."
      >
        {(tutup) =>
          tinjau && (
            <FormTinjauan
              onSimpan={(baru) => {
                simpan(tinjau.kode, baru)
                tutup()
              }}
            />
          )
        }
      </FormDialog>
    </>
  )
}

function FormTinjauan({ onSimpan }: { onSimpan: (status: Status) => void }) {
  const id = React.useId()
  const [catatan, setCatatan] = React.useState('')
  const [galat, setGalat] = React.useState('')

  const kembalikan = () => {
    if (catatan.trim()) return onSimpan('revised')
    setGalat('Tulis catatan agar pencacah tahu apa yang diperbaiki.')
    document.getElementById(id)?.focus()
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={id}>Catatan untuk pencacah</Label>
        <Textarea
          id={id}
          rows={3}
          value={catatan}
          onChange={(e) => setCatatan(e.target.value)}
          aria-invalid={Boolean(galat)}
          aria-describedby={galat ? `${id}-galat` : undefined}
        />
        <FormError id={`${id}-galat`} message={galat} />
      </div>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button variant="outline" onClick={kembalikan}>
          Kembalikan
        </Button>
        <Button onClick={() => onSimpan('approved')}>Loloskan</Button>
      </div>
    </div>
  )
}

const skema = z.object({
  nama: z.string().trim().min(1, 'Isi nama kegiatan.'),
  wilayah: z.string().min(1, 'Pilih kabupaten/kota.'),
  periode: z.custom<{ from?: Date; to?: Date } | null>((v) => {
    const r = v as { from?: Date; to?: Date } | null
    return Boolean(r?.from && r.to)
  }, 'Pilih tanggal mulai dan selesai.'),
  target: z.custom<number | null>(
    (v) => typeof v === 'number' && v > 0,
    'Isi target lebih dari 0.'
  ),
})
const KOSONG: z.infer<typeof skema> = { nama: '', wilayah: '', periode: null, target: null }

function FormPenugasan() {
  const form = useForm({ resolver: zodResolver(skema), defaultValues: KOSONG })
  return (
    <>
      <PageHeader
        title="Penugasan baru"
        description="Pencacah menerima tugas pada sinkronisasi berikutnya."
      />
      <div className="max-w-3xl p-4 sm:p-6">
        <SectionCard title="Kegiatan">
          <Form {...form}>
            <form
              noValidate
              className="grid gap-5 sm:grid-cols-2"
              onSubmit={form.handleSubmit((n) => {
                toast({ title: 'Penugasan dibuat', description: n.nama })
                form.reset()
              })}
            >
              <FormField
                control={form.control}
                name="nama"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Nama kegiatan</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>Contoh: Pemutakhiran wilkerstat semester 1</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="wilayah"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kabupaten/kota</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Pilih kabupaten/kota" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {WILAYAH.map((w) => (
                          <SelectItem key={w} value={w}>
                            {w}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="periode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Periode</FormLabel>
                    <FormControl>
                      <DateRangePicker
                        range={
                          field.value?.from ? { from: field.value.from, to: field.value.to } : null
                        }
                        onChange={(r) => field.onChange(r ?? null)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="target"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target kiriman</FormLabel>
                    <FormControl>
                      <NumberField value={field.value} onChange={field.onChange} unit="kiriman" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end sm:col-span-2">
                <Button type="submit">Buat penugasan</Button>
              </div>
            </form>
          </Form>
        </SectionCard>
      </div>
    </>
  )
}
