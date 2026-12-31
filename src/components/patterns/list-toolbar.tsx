'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export interface ListToolbarActiveFilter {
  key: string
  /** Teks badge, mis. "Status: PNS". */
  label: string
  onRemove: () => void
}

export interface ListToolbarSearch {
  label: string
  placeholder?: string
  /** Kata kunci yang berlaku. Perubahan dari luar (Reset, hapus badge) tampil di kotak. */
  defaultValue?: string
  /** `live` true bila dipicu ketikan, false bila Enter. */
  onSubmit: (value: string, options: { live: boolean }) => void
  /**
   * Cari sambil mengetik: dikirim setelah jeda singkat bila isi minimal dua
   * karakter atau dikosongkan. Enter tetap mengirim seketika.
   */
  live?: boolean
}

export interface ListToolbarProps {
  /** Deret chip cakupan (mis. SatkerFilterChips `nowrap`); digeser horizontal. */
  chips?: ReactNode
  search?: ListToolbarSearch
  /** Isi popover Filter; tombol Filter hanya tampil bila ada. */
  filters?: ReactNode
  activeFilters?: ListToolbarActiveFilter[]
  /** Isi hanya saat ada filter aktif (termasuk chip); tombol Reset mengikutinya. */
  onReset?: () => void
  /** Teks ringkas di baris kedua, mis. "412 pegawai". */
  summary?: ReactNode
  /** Aksi halaman (mis. Tambah) di kanan baris pencarian. */
  actions?: ReactNode
}

const LIVE_MIN_LENGTH = 2
const LIVE_DELAY_MS = 350

/**
 * Selama difokus, ketikan tidak ditimpa `defaultValue` yang baru tiba (hasil
 * kiriman sendiri yang tertinggal). Karena itu jangan me-remount toolbar lewat
 * `key` berisi kata kunci: fokusnya hilang.
 */
function SearchBox({
  label,
  placeholder,
  defaultValue = '',
  onSubmit,
  live = false,
}: ListToolbarSearch) {
  const [text, setText] = useState(defaultValue)
  const [focused, setFocused] = useState(false)
  const [applied, setApplied] = useState(defaultValue)
  const [sent, setSent] = useState(defaultValue)

  if (defaultValue !== applied) {
    setApplied(defaultValue)
    if (!focused) {
      setText(defaultValue)
      setSent(defaultValue)
    }
  }

  const value = text.trim()
  const shouldSend =
    live && value !== sent && (value.length === 0 || value.length >= LIVE_MIN_LENGTH)

  // Render ulang induk tidak boleh mengulang jeda hanya karena `onSubmit` fungsi baru.
  const latestSubmit = useRef(onSubmit)
  useEffect(() => {
    latestSubmit.current = onSubmit
  })

  useEffect(() => {
    if (!shouldSend) return
    const timer = setTimeout(() => {
      setSent(value)
      latestSubmit.current(value, { live: true })
    }, LIVE_DELAY_MS)
    return () => clearTimeout(timer)
  }, [shouldSend, value])

  return (
    <form
      role="search"
      className="relative min-w-48 flex-1"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(value)
        onSubmit(value, { live: false })
      }}
    >
      <Search
        aria-hidden
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="h-8 pl-9"
      />
    </form>
  )
}

/**
 * Kartu filter daftar, berdiri sendiri di atas
 * kartu tabel: baris chip cakupan yang bisa digeser; baris kedua pencarian
 * yang melebar + tombol Filter (popover) + aksi halaman; baris tipis berisi
 * ringkasan, filter aktif sebagai badge yang bisa dihapus, dan Reset.
 */
export function ListToolbar({
  chips,
  search,
  filters,
  activeFilters = [],
  onReset,
  summary,
  actions,
}: ListToolbarProps) {
  const jumlahAktif = activeFilters.length
  const adaBarisAtas = Boolean(chips || search || filters || actions)

  return (
    <Card variant="surface" className="space-y-3 p-4 sm:px-5">
      {chips ? (
        // Pudar di tepi kanan menandakan masih ada chip; pr-7 menjaga chip
        // terakhir tetap utuh bila tidak ada yang tersembunyi. -m-1/p-1 memberi
        // ruang cincin fokus; pembungkus luar menerima jarak antarbaris Card.
        <div>
          <div className="-m-1 overflow-x-auto p-1 pr-7 [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)] [scrollbar-width:none]">
            {chips}
          </div>
        </div>
      ) : null}
      {search || filters || actions ? (
        <div className="flex flex-wrap items-center gap-2">
          {search ? <SearchBox {...search} /> : null}
          {filters ? (
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  size="sm"
                  variant={jumlahAktif > 0 ? 'secondary' : 'outline'}
                  className="w-full justify-between sm:w-44"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <SlidersHorizontal aria-hidden />
                    Filter{jumlahAktif > 0 ? ` (${jumlahAktif})` : ''}
                  </span>
                  <ChevronDown aria-hidden className="text-muted-foreground" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-72 space-y-3">
                {filters}
              </PopoverContent>
            </Popover>
          ) : null}
          {actions ? (
            <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
          ) : null}
        </div>
      ) : null}
      {summary || jumlahAktif > 0 || onReset ? (
        <div
          className={cn(
            'flex flex-wrap items-center gap-2 text-xs text-content-tertiary',
            adaBarisAtas && 'border-t border-border-subtle pt-3'
          )}
        >
          {summary ? <span className="tabular-nums">{summary}</span> : null}
          {activeFilters.map((f) => (
            <span
              key={f.key}
              className="inline-flex items-center gap-1 rounded-full bg-brand-primary/10 py-0.5 pl-2.5 pr-1 font-medium text-content-primary"
            >
              {f.label}
              <button
                type="button"
                onClick={f.onRemove}
                aria-label={`Hapus filter ${f.label}`}
                className="inline-flex size-5 items-center justify-center rounded-full hover:bg-brand-primary/15 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-primary"
              >
                <X aria-hidden className="size-3" />
              </button>
            </span>
          ))}
          {onReset ? (
            <Button type="button" size="xs" variant="ghost" onClick={onReset}>
              Reset
            </Button>
          ) : null}
        </div>
      ) : null}
    </Card>
  )
}
