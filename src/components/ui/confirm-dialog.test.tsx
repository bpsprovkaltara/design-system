import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ConfirmDialog } from './confirm-action-dialog'

// tsconfig tidak memuat tipe Node; hanya bagian yang dipakai tes ini.
type Listener = (...args: unknown[]) => void
declare const process: {
  listeners(event: string): Listener[]
  removeAllListeners(event: string): void
  on(event: string, listener: Listener): void
}

describe('ConfirmDialog', () => {
  it('supports controlled open without reason field', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    const onOpenChange = vi.fn()
    render(
      <ConfirmDialog
        open
        onOpenChange={onOpenChange}
        title="Hapus item"
        description="Tindakan ini tidak dapat dibatalkan."
        confirmLabel="Hapus"
        variant="destructive"
        showReason={false}
        onConfirm={onConfirm}
      />
    )
    expect(screen.getByRole('heading', { name: 'Hapus item' })).toBeInTheDocument()
    expect(screen.queryByLabelText(/Alasan/)).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Hapus' }))
    expect(onConfirm).toHaveBeenCalledWith('')
  })

  it('requires reason when reasonRequired', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    render(
      <ConfirmDialog
        open
        title="Tolak"
        description="Berikan alasan"
        reasonRequired
        onConfirm={onConfirm}
      />
    )
    await user.click(screen.getByRole('button', { name: 'Konfirmasi' }))
    expect(onConfirm).not.toHaveBeenCalled()
    expect(screen.getByText(/Alasan wajib diisi/)).toBeInTheDocument()
  })

  it('keeps the dialog open when confirmation returns false and renders an error', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(
      <ConfirmDialog
        title="Gagal"
        open
        onOpenChange={onOpenChange}
        description="Coba lagi"
        showReason={false}
        error={<span>Server menolak</span>}
        onConfirm={async () => false}
      />
    )
    await user.click(screen.getByRole('button', { name: 'Konfirmasi' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('Server menolak')).toBeInTheDocument()
    expect(onOpenChange).not.toHaveBeenCalledWith(false)
  })

  it('links the required-reason error to the field', async () => {
    const user = userEvent.setup()
    render(<ConfirmDialog open title="Tolak" reasonRequired onConfirm={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: 'Konfirmasi' }))
    const field = screen.getByRole('textbox', { name: /Alasan tindakan/ })
    expect(field).toBeInvalid()
    expect(field).toHaveAccessibleDescription('Alasan wajib diisi sebelum melanjutkan.')
    expect(screen.getByRole('alert')).toHaveTextContent('Alasan wajib diisi')
  })

  it('shows an error and still rejects when onConfirm rejects', async () => {
    // Rejection sengaja diteruskan; tanpa ini Vitest menganggapnya kegagalan tes.
    const saved = process.listeners('unhandledRejection')
    const onRejection = vi.fn()
    process.removeAllListeners('unhandledRejection')
    process.on('unhandledRejection', onRejection)
    try {
      const failure = new Error('jaringan terputus')
      render(
        <ConfirmDialog
          open
          title="Hapus"
          showReason={false}
          onConfirm={() => Promise.reject(failure)}
        />
      )
      await userEvent.click(screen.getByRole('button', { name: 'Konfirmasi' }))
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Tindakan gagal diproses. Silakan coba lagi.'
      )
      expect(screen.getByRole('button', { name: 'Konfirmasi' })).toBeEnabled()
      await vi.waitFor(() => expect(onRejection).toHaveBeenCalledOnce())
      expect(onRejection.mock.calls[0][0]).toBe(failure)
    } finally {
      process.removeAllListeners('unhandledRejection')
      saved.forEach((listener) => process.on('unhandledRejection', listener))
    }
  })
})
