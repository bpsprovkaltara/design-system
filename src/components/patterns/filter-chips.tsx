import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { LinkButton } from '@/components/ui/link-button'

interface FilterChipBase {
  label: string
  active: boolean
  /**
   * Jumlah data di balik chip. `null` selama dimuat (tampil "–"), mis.
   * `count: stats?.baru ?? null`; kosongkan bila chip tidak berjumlah.
   */
  count?: number | null
  /** Warna titik di depan label, format token HSL (mis. "var(--feedback-info)"), seperti `StatusBadge`. */
  tone?: string
}

/** Chip tautan: cakupan disimpan di URL. */
export interface FilterChipItem extends FilterChipBase {
  href: string
  onSelect?: never
}

/** Chip tombol: cakupan disimpan di state aplikasi. */
export interface FilterChipButtonItem extends FilterChipBase {
  onSelect: () => void
  href?: never
}

export interface FilterChipsProps {
  /** Label aksesibel untuk grup chip (dan teks kasat mata jika `showLabel`). */
  label: string
  items: (FilterChipItem | FilterChipButtonItem)[]
  showLabel?: boolean
  className?: string
  /**
   * Renderer tautan kerangka (Next.js `Link`, dll.); tidak dipakai chip tombol.
   * Default: `LinkButton` dengan `href` HTML.
   */
  renderLink?: (item: FilterChipItem, children: ReactNode) => ReactNode
}

const numberFormatter = new Intl.NumberFormat('id-ID')

function chipContent({ label, active, count, tone }: FilterChipBase): ReactNode {
  if (count === undefined && !tone) return label
  return (
    <>
      {tone ? (
        <span
          aria-hidden
          data-slot="filter-chip-dot"
          className="size-2 shrink-0 rounded-full"
          style={{ backgroundColor: `hsl(${tone})` }}
        />
      ) : null}
      {/* Spasi memisahkan label dan jumlah bagi pembaca layar. */}
      {label}{' '}
      {count !== undefined ? (
        <span className={cn('tabular-nums', active ? 'opacity-80' : 'text-content-secondary')}>
          {count === null ? '–' : numberFormatter.format(count)}
        </span>
      ) : null}
    </>
  )
}

/**
 * Deret chip filter: tautan (`href`) atau tombol (`onSelect`), dengan jumlah
 * dan titik warna opsional. Deret berjumlah atau bertombol tampil tanpa garis
 * tepi agar ringkas sebagai cakupan di slot `chips` `ListToolbar`.
 */
export function FilterChips({
  label,
  items,
  showLabel = false,
  className,
  renderLink,
}: FilterChipsProps) {
  const isScope = items.some((item) => item.onSelect || item.count !== undefined)

  return (
    <div
      className={cn('flex flex-wrap items-center', isScope ? 'gap-1' : 'gap-2', className)}
      role="group"
      aria-label={label}
      data-slot="filter-chips"
    >
      {showLabel ? (
        <span className="text-xs font-medium text-content-secondary">{label}</span>
      ) : null}
      {items.map((item) => {
        const variant = item.active ? 'nav' : isScope ? 'ghost' : 'outline'
        const children = chipContent(item)

        if (item.onSelect) {
          return (
            <Button
              key={item.label}
              type="button"
              variant={variant}
              size="sm"
              aria-pressed={item.active}
              onClick={() => item.onSelect()}
            >
              {children}
            </Button>
          )
        }

        const ariaCurrent = item.active ? ('page' as const) : undefined

        if (renderLink) {
          return (
            <LinkButton
              key={item.href + item.label}
              asChild
              variant={variant}
              size="sm"
              aria-current={ariaCurrent}
            >
              {renderLink(item, children)}
            </LinkButton>
          )
        }

        return (
          <LinkButton
            key={item.href + item.label}
            href={item.href}
            variant={variant}
            size="sm"
            aria-current={ariaCurrent}
          >
            {children}
          </LinkButton>
        )
      })}
    </div>
  )
}
