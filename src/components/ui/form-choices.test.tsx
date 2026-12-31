import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { RadioGroup, RadioGroupItem } from './radio-group'
import { Slider } from './slider'
import { Switch } from './switch'

describe('RadioGroup', () => {
  it('selects one option and reports it', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <RadioGroup aria-label="Status" defaultValue="pns" onValueChange={onValueChange}>
        <RadioGroupItem value="pns" aria-label="PNS" />
        <RadioGroupItem value="pppk" aria-label="PPPK" />
      </RadioGroup>
    )
    await user.click(screen.getByRole('radio', { name: 'PPPK' }))
    expect(onValueChange).toHaveBeenCalledWith('pppk')
    expect(screen.getByRole('radio', { name: 'PPPK' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'PNS' })).not.toBeChecked()
  })
})

describe('Switch', () => {
  it('toggles from the keyboard and ignores clicks while disabled', async () => {
    const user = userEvent.setup()
    const { rerender } = render(<Switch aria-label="Notifikasi" />)
    const control = screen.getByRole('switch', { name: 'Notifikasi' })
    control.focus()
    await user.keyboard(' ')
    expect(control).toBeChecked()
    rerender(<Switch aria-label="Notifikasi" disabled />)
    await user.click(control)
    expect(control).toBeChecked()
  })
})

describe('Slider', () => {
  it('moves by one step and stops at the maximum', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Slider defaultValue={[90]} max={100} step={10} onValueChange={onValueChange} />)
    screen.getByRole('slider').focus()
    await user.keyboard('{ArrowRight}{ArrowRight}')
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenLastCalledWith([100])
  })
})
