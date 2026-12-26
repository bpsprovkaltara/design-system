import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ListToolbar } from './list-toolbar'

describe('ListToolbar', () => {
  it('submits the trimmed search value', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<ListToolbar search={{ label: 'Cari pegawai', defaultValue: 'ad', onSubmit }} />)

    const input = screen.getByRole('searchbox', { name: 'Cari pegawai' })
    expect(input).toHaveValue('ad')
    await user.clear(input)
    await user.type(input, '  budi  {Enter}')
    expect(onSubmit).toHaveBeenCalledWith('budi')
  })

  it('shows the Filter button only with filters and counts active filters', async () => {
    const user = userEvent.setup()
    const { rerender } = render(<ListToolbar summary="3 data" />)
    expect(screen.queryByRole('button', { name: /Filter/ })).not.toBeInTheDocument()

    const onRemove = vi.fn()
    rerender(
      <ListToolbar
        filters={<p>Isi filter</p>}
        activeFilters={[{ key: 'status', label: 'Status: PNS', onRemove }]}
      />
    )
    const trigger = screen.getByRole('button', { name: 'Filter (1)' })
    await user.click(trigger)
    expect(screen.getByText('Isi filter')).toBeVisible()

    await user.keyboard('{Escape}')
    await user.click(screen.getByRole('button', { name: 'Hapus filter Status: PNS' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it('offers Reset only when onReset is given', async () => {
    const user = userEvent.setup()
    const onReset = vi.fn()
    const { rerender } = render(<ListToolbar summary="3 data" />)
    expect(screen.queryByRole('button', { name: 'Reset' })).not.toBeInTheDocument()

    rerender(<ListToolbar summary="3 data" onReset={onReset} />)
    await user.click(screen.getByRole('button', { name: 'Reset' }))
    expect(onReset).toHaveBeenCalledTimes(1)
  })

  it('draws the summary divider only below another row', () => {
    const { rerender } = render(<ListToolbar summary="8 pengguna" />)
    expect(screen.getByText('8 pengguna').parentElement).not.toHaveClass('border-t')

    rerender(<ListToolbar summary="8 pengguna" actions={<button type="button">Tambah</button>} />)
    expect(screen.getByRole('button', { name: 'Tambah' })).toBeInTheDocument()
    expect(screen.getByText('8 pengguna').parentElement).toHaveClass('border-t')
  })
})
