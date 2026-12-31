import { describe, it, expect, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { DropdownMenuItem } from './dropdown-menu'
import { SidebarAccount } from './sidebar-account'

describe('SidebarAccount', () => {
  it('renders name, role, and actions when expanded', () => {
    render(
      <SidebarAccount
        name="Ahmad Fauzi"
        roleLabel="Admin"
        initials="AF"
        actions={<button type="button">Keluar</button>}
      />
    )

    expect(screen.getByText('Ahmad Fauzi')).toBeInTheDocument()
    expect(screen.getByText('Admin')).toBeInTheDocument()
    expect(screen.getByText('AF')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Keluar' })).toBeInTheDocument()
  })

  it('hides name and role text when collapsed and keeps avatar', () => {
    render(
      <SidebarAccount
        name="Ahmad Fauzi"
        roleLabel="Admin"
        initials="AF"
        collapsed
        collapsedActions={<button type="button" aria-label="Keluar" />}
      />
    )

    expect(screen.queryByText('Ahmad Fauzi')).not.toBeInTheDocument()
    expect(screen.queryByText('Admin')).not.toBeInTheDocument()
    expect(screen.getByText('AF')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Keluar' })).toBeInTheDocument()
  })

  it('renders leading slot content such as a role switcher', () => {
    render(<SidebarAccount name="Ahmad" initials="A" leading={<div>Pilih peran</div>} />)

    expect(screen.getByText('Pilih peran')).toBeInTheDocument()
  })
})

describe('SidebarAccount menu', () => {
  const roles = [
    { value: 'ADMIN', label: 'Admin' },
    { value: 'PEGAWAI', label: 'Pegawai' },
  ]

  it.each([false, true])('switches role from the menu (collapsed: %s)', async (collapsed) => {
    const user = userEvent.setup()
    const onRoleChange = vi.fn()
    render(
      <SidebarAccount
        name="Sari"
        collapsed={collapsed}
        roles={roles}
        activeRole="ADMIN"
        onRoleChange={onRoleChange}
      />
    )
    await user.click(screen.getByRole('button', { name: /Sari/ }))
    expect(screen.getByRole('menuitemradio', { name: 'Admin' })).toBeChecked()
    await user.click(screen.getByRole('menuitemradio', { name: 'Pegawai' }))
    expect(onRoleChange).toHaveBeenCalledExactlyOnceWith('PEGAWAI')
  })

  it('does nothing when the active role is chosen again', async () => {
    const user = userEvent.setup()
    const onRoleChange = vi.fn()
    render(
      <SidebarAccount name="Sari" roles={roles} activeRole="ADMIN" onRoleChange={onRoleChange} />
    )
    await user.click(screen.getByRole('button', { name: /Sari/ }))
    await user.click(screen.getByRole('menuitemradio', { name: 'Admin' }))
    expect(onRoleChange).not.toHaveBeenCalled()
  })

  it('leaves role switching out for a single role but keeps the same menu', async () => {
    const user = userEvent.setup()
    render(
      <SidebarAccount
        name="Sari"
        roles={roles.slice(0, 1)}
        activeRole="ADMIN"
        onRoleChange={() => {}}
        menuItems={<DropdownMenuItem>Ganti kata sandi</DropdownMenuItem>}
        signOutHref="/auth/sso/logout"
      />
    )
    await user.click(screen.getByRole('button', { name: /Sari/ }))
    expect(screen.queryByRole('menuitemradio')).toBeNull()
    expect(screen.getByRole('menuitem', { name: 'Ganti kata sandi' })).toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: 'Keluar' })).toHaveAttribute(
      'href',
      '/auth/sso/logout'
    )
  })

  it('locks the card while switching, then reports a failure', async () => {
    const user = userEvent.setup()
    let fail!: (error: Error) => void
    render(
      <SidebarAccount
        name="Sari"
        roles={roles}
        activeRole="ADMIN"
        onRoleChange={() => new Promise((_, reject) => (fail = reject))}
      />
    )
    const card = screen.getByRole('button', { name: /Sari/ })
    await user.click(card)
    await user.click(screen.getByRole('menuitemradio', { name: 'Pegawai' }))
    expect(card).toHaveAttribute('aria-busy', 'true')
    expect(card).toHaveFocus()
    await user.click(card)
    expect(screen.queryByRole('menu')).toBeNull()

    await act(async () => fail(new Error('jaringan')))
    expect(card).not.toHaveAttribute('aria-busy')
    expect(screen.getByRole('alert')).toHaveTextContent('Peran gagal diganti')
  })
})
