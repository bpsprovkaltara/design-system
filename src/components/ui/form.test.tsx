import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useForm } from 'react-hook-form'

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from './form'

function Example({ onSubmit = () => {} }: { onSubmit?: (values: { nama: string }) => void }) {
  const form = useForm({ defaultValues: { nama: '' } })
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit((values) => onSubmit(values))}>
        <FormField
          control={form.control}
          name="nama"
          rules={{ required: 'Nama wajib diisi' }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama</FormLabel>
              <FormControl>
                <input {...field} />
              </FormControl>
              <FormDescription>Sesuai SK terakhir</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <button type="submit">Simpan</button>
      </form>
    </Form>
  )
}

describe('Form', () => {
  it('ties the label and description to the control', () => {
    render(<Example />)
    const input = screen.getByLabelText('Nama')
    expect(input).toHaveAccessibleDescription('Sesuai SK terakhir')
    expect(input).toHaveAttribute('aria-invalid', 'false')
  })

  it('links the error to the control and blocks submit until it is fixed', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<Example onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: 'Simpan' }))
    const input = screen.getByLabelText('Nama')
    expect(await screen.findByText('Nama wajib diisi')).toBeInTheDocument()
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Sesuai SK terakhir Nama wajib diisi')
    expect(screen.getByText('Nama')).toHaveAttribute('data-error', 'true')
    expect(onSubmit).not.toHaveBeenCalled()

    await user.type(input, 'Sari')
    expect(screen.queryByText('Nama wajib diisi')).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Simpan' }))
    expect(onSubmit).toHaveBeenCalledWith({ nama: 'Sari' })
  })
})
