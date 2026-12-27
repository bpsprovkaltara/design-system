'use client'

import * as React from 'react'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'
import { type DateRange } from 'react-day-picker'
import { Calendar as CalendarIcon, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export interface DateRangePickerProps extends Pick<
  React.ComponentProps<'button'>,
  'id' | 'aria-label' | 'aria-labelledby' | 'aria-describedby' | 'aria-invalid'
> {
  /** Controlled bila diberikan. `null` = kosong (controlled). */
  range?: DateRange | null
  onChange?: (range?: DateRange) => void
  placeholder?: string
  className?: string
  disabled?: boolean
  clearable?: boolean
}

function formatRange(range: DateRange | undefined): string {
  if (!range?.from) return ''
  if (!range.to) return format(range.from, 'dd MMM yyyy', { locale: id })
  const fromFormat = range.from.getFullYear() === range.to.getFullYear() ? 'dd MMM' : 'dd MMM yyyy'
  return `${format(range.from, fromFormat, { locale: id })} – ${format(range.to, 'dd MMM yyyy', { locale: id })}`
}

// Dua bulan bertumpuk lebih tinggi daripada layar ponsel, sehingga tombol navigasi bulan terpotong.
const MIN_LEBAR = '(min-width: 640px)'
const lebar = () => window.matchMedia?.(MIN_LEBAR).matches ?? true
const pantauLebar = (ubah: () => void) => {
  const media = window.matchMedia?.(MIN_LEBAR)
  media?.addEventListener('change', ubah)
  return () => media?.removeEventListener('change', ubah)
}

export function DateRangePicker({
  range,
  onChange,
  placeholder = 'Pilih rentang tanggal',
  className,
  disabled = false,
  clearable = true,
  ...triggerProps
}: DateRangePickerProps) {
  const duaBulan = React.useSyncExternalStore(pantauLebar, lebar, () => true)
  const isControlled = range !== undefined
  const [internalRange, setInternalRange] = React.useState<DateRange | undefined>(
    range ?? undefined
  )
  const actualRange = isControlled ? (range ?? undefined) : internalRange
  const showClear = clearable && actualRange?.from && !disabled

  const handleSelect = (r: DateRange | undefined) => {
    if (!isControlled) setInternalRange(r)
    onChange?.(r)
  }

  const displayText = formatRange(actualRange)

  return (
    <div className="relative">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            {...triggerProps}
            variant="outline"
            disabled={disabled}
            className={cn(
              'w-full justify-start text-left font-medium border-border bg-background hover:bg-muted hover:border-border-strong transition-[color,background-color,border-color,box-shadow] duration-fast ease-out shadow-sm group',
              !actualRange?.from && 'text-muted-foreground font-normal',
              showClear && 'pr-8',
              className
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="flex-1 truncate">{displayText || placeholder}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 border-border shadow-xl" align="start">
          <Calendar
            mode="range"
            selected={actualRange}
            defaultMonth={actualRange?.from}
            onSelect={handleSelect}
            autoFocus
            numberOfMonths={duaBulan ? 2 : 1}
            className="bg-background rounded-md"
          />
        </PopoverContent>
      </Popover>
      {showClear && (
        <button
          type="button"
          aria-label="Hapus rentang tanggal"
          onClick={() => handleSelect(undefined)}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground opacity-60 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-3 w-3" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
