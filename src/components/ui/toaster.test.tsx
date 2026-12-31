import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { reducer, toast, useToast } from '@/hooks/use-toast'
import { ToastAction } from './toast'
import { Toaster } from './toaster'

function DismissAll() {
  const { dismiss } = useToast()
  return (
    <button type="button" onClick={() => dismiss()}>
      Tutup semua
    </button>
  )
}

describe('Toaster', () => {
  afterEach(() => {
    act(() => toast({ title: 'reset' }).dismiss())
  })

  it('shows a toast raised outside React and closes it with its button', async () => {
    const user = userEvent.setup()
    const onUndo = vi.fn()
    render(<Toaster />)
    act(() => {
      toast({
        title: 'Tersimpan',
        description: 'Data pegawai diperbarui',
        action: (
          <ToastAction altText="Urungkan perubahan" onClick={onUndo}>
            Urungkan
          </ToastAction>
        ) as never,
      })
    })
    expect(screen.getByText('Tersimpan')).toBeInTheDocument()
    expect(screen.getByText('Data pegawai diperbarui')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Urungkan' }))
    expect(onUndo).toHaveBeenCalledOnce()
    expect(screen.queryByText('Tersimpan')).toBeNull()
  })

  it('keeps only the newest toast and updates it in place', () => {
    render(<Toaster />)
    let current!: ReturnType<typeof toast>
    act(() => {
      toast({ title: 'Pertama' })
      current = toast({ title: 'Mengunggah' })
    })
    expect(screen.queryByText('Pertama')).toBeNull()

    act(() => current.update({ id: current.id, title: 'Selesai diunggah' }))
    expect(screen.queryByText('Mengunggah')).toBeNull()
    expect(screen.getByText('Selesai diunggah')).toBeInTheDocument()

    act(() => current.dismiss())
    expect(screen.queryByText('Selesai diunggah')).toBeNull()
  })

  it('dismisses every toast when no id is given', async () => {
    const user = userEvent.setup()
    render(
      <>
        <Toaster />
        <DismissAll />
      </>
    )
    act(() => {
      toast({ title: 'Sinkronisasi gagal', variant: 'destructive' })
    })
    await user.click(screen.getByRole('button', { name: 'Tutup semua' }))
    expect(screen.queryByText('Sinkronisasi gagal')).toBeNull()
  })

  it('removes one toast by id, or all without an id', () => {
    const state = { toasts: [{ id: 'a' }, { id: 'b' }] }
    expect(reducer(state, { type: 'REMOVE_TOAST', toastId: 'a' }).toasts).toEqual([{ id: 'b' }])
    expect(reducer(state, { type: 'REMOVE_TOAST' }).toasts).toEqual([])
    expect(state.toasts).toHaveLength(2)
  })
})
