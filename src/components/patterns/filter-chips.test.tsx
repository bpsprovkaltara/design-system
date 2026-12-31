import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FilterChips } from './filter-chips'

describe('FilterChips', () => {
  const items = [
    { href: '/semua', label: 'Semua', active: true },
    { href: '/aktif', label: 'Aktif', active: false },
  ]

  it('renders chip links with accessible group label', () => {
    render(<FilterChips label="Filter status" items={items} />)
    expect(screen.getByRole('group', { name: 'Filter status' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Semua' })).toHaveAttribute('href', '/semua')
    expect(screen.getByRole('link', { name: 'Semua' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Aktif' })).not.toHaveAttribute('aria-current')
  })

  it('shows visible label when showLabel is true', () => {
    render(<FilterChips label="Status" items={items} showLabel />)
    expect(screen.getByText('Status')).toBeInTheDocument()
  })

  it('applies nav variant class on the active chip', () => {
    render(<FilterChips label="Filter" items={items} />)
    expect(screen.getByRole('link', { name: 'Semua' })).toHaveAttribute('data-variant', 'nav')
    expect(screen.getByRole('link', { name: 'Aktif' })).toHaveAttribute('data-variant', 'outline')
  })

  it('uses renderLink for framework routers and keeps aria-current', () => {
    render(
      <FilterChips
        label="Filter"
        items={items}
        renderLink={(item, children) => <a href={`/app${item.href}`}>{children}</a>}
      />
    )
    expect(screen.getByRole('link', { name: 'Semua' })).toHaveAttribute('href', '/app/semua')
    expect(screen.getByRole('link', { name: 'Semua' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Aktif' })).toHaveAttribute('href', '/app/aktif')
  })

  it('renders counted scope buttons with aria-pressed and calls onSelect', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <FilterChips
        label="Cakupan tiket"
        items={[
          { label: 'Terbuka', active: true, count: 1234, onSelect: vi.fn() },
          { label: 'Baru', active: false, count: 0, tone: 'var(--feedback-info)', onSelect },
        ]}
      />
    )
    const active = screen.getByRole('button', { name: 'Terbuka 1.234' })
    expect(active).toHaveAttribute('aria-pressed', 'true')
    expect(active).toHaveAttribute('data-variant', 'nav')
    expect(active).toHaveAttribute('type', 'button')
    expect(active.querySelector('[data-slot=filter-chip-dot]')).toBeNull()

    const idle = screen.getByRole('button', { name: 'Baru 0' })
    expect(idle).toHaveAttribute('aria-pressed', 'false')
    expect(idle).toHaveAttribute('data-variant', 'ghost')
    expect(idle.querySelector('[data-slot=filter-chip-dot]')).toHaveAttribute('aria-hidden', 'true')

    await user.click(idle)
    expect(onSelect).toHaveBeenCalledExactlyOnceWith()
  })

  it('shows a dash while the count is loading and nothing without a count', () => {
    render(
      <FilterChips
        label="Cakupan"
        items={[
          { label: 'Baru', active: true, count: null, onSelect: vi.fn() },
          { label: 'Selesai', active: false, onSelect: vi.fn() },
        ]}
      />
    )
    expect(screen.getByRole('button', { name: 'Baru –' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Selesai' })).toBeInTheDocument()
  })

  it('passes the count to renderLink and keeps href a plain string', () => {
    render(
      <FilterChips
        label="Cakupan"
        items={[
          { href: '/semua', label: 'Semua', active: true, count: 14 },
          { href: '/baru', label: 'Baru', active: false, count: 5 },
        ]}
        renderLink={(item, children) => {
          const href: string = item.href
          return <a href={href}>{children}</a>
        }}
      />
    )
    expect(screen.getByRole('link', { name: 'Semua 14' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Baru 5' })).toHaveAttribute('href', '/baru')
    expect(screen.getByRole('link', { name: 'Baru 5' })).toHaveAttribute('data-variant', 'ghost')
  })
})
