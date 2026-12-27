import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DateRangePicker } from './date-range-picker'

describe('DateRangePicker', () => {
  it('renders placeholder when no range is set', () => {
    render(<DateRangePicker placeholder="Pilih rentang" />)
    expect(screen.getByText('Pilih rentang')).toBeInTheDocument()
  })

  it('renders the trigger button', () => {
    render(<DateRangePicker />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('formats a full range in id-ID (dd MMM – dd MMM yyyy)', () => {
    const range = { from: new Date(2026, 0, 1), to: new Date(2026, 2, 31) }
    render(<DateRangePicker range={range} onChange={vi.fn()} />)
    expect(screen.getByText(/01 Jan.*31 Mar 2026/)).toBeInTheDocument()
  })

  it('formats a single date when only "from" is set', () => {
    const range = { from: new Date(2026, 0, 1) }
    render(<DateRangePicker range={range} onChange={vi.fn()} />)
    expect(screen.getByText('01 Jan 2026')).toBeInTheDocument()
  })

  it('opens the range calendar on trigger click', async () => {
    render(<DateRangePicker />)
    await userEvent.click(screen.getByRole('button'))
    expect(screen.getAllByRole('grid').length).toBeGreaterThan(0)
  })

  it('opens on the month where the selected range starts', async () => {
    const range = { from: new Date(2026, 2, 10), to: new Date(2026, 4, 9) }
    render(<DateRangePicker range={range} onChange={vi.fn()} />)
    await userEvent.click(screen.getByRole('button', { name: /10 Mar.*09 Mei 2026/ }))
    expect(screen.getAllByRole('grid')[0]).toHaveAccessibleName('Maret 2026')
  })

  it('is disabled when the disabled prop is set', () => {
    render(<DateRangePicker disabled />)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('calls onChange with undefined when cleared', async () => {
    const onChange = vi.fn()
    const range = { from: new Date(2026, 0, 1), to: new Date(2026, 2, 31) }
    render(<DateRangePicker range={range} onChange={onChange} clearable />)
    await userEvent.click(screen.getByRole('button', { name: 'Hapus rentang tanggal' }))
    expect(onChange).toHaveBeenCalledWith(undefined)
  })

  it('shows placeholder after controlled range changes to null', () => {
    const range = { from: new Date(2026, 0, 1), to: new Date(2026, 2, 31) }
    const { rerender } = render(<DateRangePicker range={range} onChange={vi.fn()} />)
    expect(screen.getByText(/01 Jan.*31 Mar 2026/)).toBeInTheDocument()
    rerender(<DateRangePicker range={null} onChange={vi.fn()} />)
    expect(screen.getByText('Pilih rentang tanggal')).toBeInTheDocument()
    expect(screen.queryByText(/01 Jan.*31 Mar 2026/)).not.toBeInTheDocument()
  })

  it('shows both years when the range crosses a year', () => {
    const range = { from: new Date(2024, 11, 28), to: new Date(2026, 0, 3) }
    render(<DateRangePicker range={range} onChange={vi.fn()} />)
    expect(screen.getByText('28 Des 2024 – 03 Jan 2026')).toBeInTheDocument()
  })

  it('forwards id and ARIA state to the trigger', () => {
    render(
      <>
        <label htmlFor="periode">Periode</label>
        <p id="hint">Wajib diisi</p>
        <DateRangePicker id="periode" aria-describedby="hint" aria-invalid />
      </>
    )
    const trigger = screen.getByRole('button', { name: 'Periode' })
    expect(trigger).toHaveAccessibleDescription('Wajib diisi')
    expect(trigger).toBeInvalid()
  })

  it.each([
    { lebar: true, bulan: 2 },
    { lebar: false, bulan: 1 },
  ])('menampilkan $bulan bulan bila layar lebar = $lebar', async ({ lebar, bulan }) => {
    vi.stubGlobal('matchMedia', () => ({
      matches: lebar,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
    const user = userEvent.setup()
    render(<DateRangePicker />)
    await user.click(screen.getByRole('button'))
    expect(screen.getAllByRole('grid')).toHaveLength(bulan)
    vi.unstubAllGlobals()
  })
})
