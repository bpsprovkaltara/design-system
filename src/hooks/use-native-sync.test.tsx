import { StrictMode } from 'react'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useForm, type UseFormReturn } from 'react-hook-form'
import { describe, expect, it } from 'vitest'
import { CheckboxInput } from '@/components/ui/checkbox-input'
import { DateInput } from '@/components/ui/date-input'
import { SelectInput } from '@/components/ui/select-input'

type Values = { tanggal: string; wilayah: string; setuju: boolean }

function renderForm(strict: boolean) {
  const current: { form?: UseFormReturn<Values> } = {}
  function Form({ onForm }: { onForm: (form: UseFormReturn<Values>) => void }) {
    const form = useForm<Values>({
      defaultValues: { tanggal: '2024-08-17', wilayah: 'nunukan', setuju: true },
    })
    onForm(form)
    return (
      <form>
        <DateInput aria-label="Tanggal" {...form.register('tanggal')} />
        <SelectInput aria-label="Wilayah" {...form.register('wilayah')}>
          <option value="">Semua</option>
          <option value="tarakan">Tarakan</option>
          <option value="nunukan">Nunukan</option>
        </SelectInput>
        <CheckboxInput label="Setuju" {...form.register('setuju')} />
      </form>
    )
  }
  const ui = <Form onForm={(form) => (current.form = form)} />
  render(strict ? <StrictMode>{ui}</StrictMode> : ui)
  return current.form!
}

function expectShown(tanggal: string, wilayah: string, setuju: boolean) {
  expect(screen.getByRole('button', { name: 'Tanggal' })).toHaveTextContent(tanggal)
  expect(screen.getByRole('combobox', { name: 'Wilayah' })).toHaveTextContent(wilayah)
  expect(screen.getByRole('checkbox', { name: 'Setuju' })).toHaveAttribute(
    'aria-checked',
    String(setuju)
  )
}

describe.each([
  ['tanpa StrictMode', false],
  ['dengan StrictMode', true],
])('adapter form native + register() %s', (_name, strict) => {
  it('menampilkan nilai awal tanpa mengubah nilai form', () => {
    const form = renderForm(strict)
    expectShown('17 Agustus 2024', 'Nunukan', true)
    expect(form.getValues()).toEqual({ tanggal: '2024-08-17', wilayah: 'nunukan', setuju: true })
  })

  it('mengikuti reset() dan setValue()', () => {
    const form = renderForm(strict)
    act(() => form.reset({ tanggal: '2025-01-05', wilayah: 'tarakan', setuju: false }))
    expectShown('05 Januari 2025', 'Tarakan', false)
    act(() => {
      form.setValue('tanggal', '')
      form.setValue('wilayah', '')
      form.setValue('setuju', true)
    })
    expectShown('Pilih tanggal', 'Semua', true)
    expect(form.getValues()).toEqual({ tanggal: '', wilayah: '', setuju: true })
  })

  it('meneruskan pilihan pengguna ke form', async () => {
    const form = renderForm(strict)
    await userEvent.click(screen.getByText('Setuju'))
    await userEvent.click(screen.getByRole('combobox', { name: 'Wilayah' }))
    await userEvent.click(screen.getByRole('option', { name: 'Tarakan' }))
    expect(form.getValues()).toEqual({ tanggal: '2024-08-17', wilayah: 'tarakan', setuju: false })
  })
})

it('mengikuti tombol reset native', async () => {
  render(
    <form>
      <DateInput aria-label="Tanggal" name="tanggal" defaultValue="2024-08-17" />
      <SelectInput aria-label="Wilayah" name="wilayah" defaultValue="nunukan">
        <option value="tarakan">Tarakan</option>
        <option value="nunukan">Nunukan</option>
      </SelectInput>
      <CheckboxInput label="Setuju" name="setuju" defaultChecked />
      <button type="reset">Atur ulang</button>
    </form>
  )
  await userEvent.click(screen.getByRole('button', { name: 'Hapus tanggal' }))
  await userEvent.click(screen.getByText('Setuju'))
  expectShown('Pilih tanggal', 'Nunukan', false)
  await userEvent.click(screen.getByRole('button', { name: 'Atur ulang' }))
  expectShown('17 Agustus 2024', 'Nunukan', true)
  expect(document.querySelector('form')).toHaveFormValues({
    tanggal: '2024-08-17',
    wilayah: 'nunukan',
    setuju: true,
  })
})
