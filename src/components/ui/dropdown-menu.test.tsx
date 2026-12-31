import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from './dropdown-menu'

function Example({ onDelete = () => {} }: { onDelete?: () => void }) {
  const [role, setRole] = useState('ADMIN')
  const [compact, setCompact] = useState(false)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Menu</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel inset>Peran</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={role} onValueChange={setRole}>
          <DropdownMenuRadioItem value="ADMIN">Admin</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="PEGAWAI">Pegawai</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={compact} onCheckedChange={setCompact}>
          Tampilan ringkas
        </DropdownMenuCheckboxItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger inset>Ekspor</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Excel</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuGroup>
          <DropdownMenuItem variant="destructive" onSelect={onDelete}>
            Hapus <DropdownMenuShortcut>Del</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

describe('DropdownMenu', () => {
  it('opens from the keyboard and moves the radio selection', async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.tab()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('menuitemradio', { name: 'Admin' })).toBeChecked()

    await user.keyboard('{ArrowDown}{Enter}')
    expect(screen.queryByRole('menu')).toBeNull()
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(screen.getByRole('menuitemradio', { name: 'Pegawai' })).toBeChecked()
    expect(screen.getByRole('menuitemradio', { name: 'Admin' })).not.toBeChecked()
  })

  it('toggles a checkbox item', async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.click(screen.getByRole('button', { name: 'Menu' }))
    await user.click(screen.getByRole('menuitemcheckbox', { name: 'Tampilan ringkas' }))
    await user.click(screen.getByRole('button', { name: 'Menu' }))
    expect(screen.getByRole('menuitemcheckbox', { name: 'Tampilan ringkas' })).toBeChecked()
  })

  it('opens a submenu with the arrow key', async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.click(screen.getByRole('button', { name: 'Menu' }))
    screen.getByRole('menuitem', { name: 'Ekspor' }).focus()
    await user.keyboard('{ArrowRight}')
    expect(await screen.findByRole('menuitem', { name: 'Excel' })).toBeInTheDocument()
  })

  it('marks destructive items and runs their action', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    render(<Example onDelete={onDelete} />)
    await user.click(screen.getByRole('button', { name: 'Menu' }))
    const item = screen.getByRole('menuitem', { name: /Hapus/ })
    expect(item).toHaveAttribute('data-variant', 'destructive')
    await user.click(item)
    expect(onDelete).toHaveBeenCalledOnce()
  })
})
