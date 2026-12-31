'use client'

import * as React from 'react'
import { ChevronsUpDown, Loader2, LogOut } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

export interface SidebarAccountRole {
  value: string
  label: string
}

export interface SidebarAccountProps {
  name: string
  /** Keterangan di bawah nama (default: label peran aktif). */
  roleLabel?: string
  /** Inisial di `AvatarFallback` (default: huruf pertama `name`). */
  initials?: string
  avatarSrc?: string | null
  collapsed?: boolean
  /**
   * Peran yang dimiliki pengguna. Pilihan ganti peran hanya muncul bila ada
   * lebih dari satu, jadi aplikasi berperan tunggal cukup tidak mengisinya.
   */
  roles?: SidebarAccountRole[]
  activeRole?: string
  /**
   * Mengganti peran, termasuk navigasi ke beranda peran itu. Selama promise
   * berjalan kartu terkunci; bila gagal, pesan galat tampil di bawah kartu.
   */
  onRoleChange?: (role: string) => void | Promise<void>
  /** `DropdownMenuItem` tambahan sebelum Keluar (mis. Ganti kata sandi). */
  menuItems?: React.ReactNode
  /** Rute keluar. Sengaja navigasi dokumen penuh agar cache pengguna lama terbuang. */
  signOutHref?: string
  /** Slot di atas kartu akun (mis. nama unit kerja). */
  leading?: React.ReactNode
  /** Aksi di samping kartu, untuk aplikasi yang belum memakai menu akun. */
  actions?: React.ReactNode
  /** Seperti `actions`, untuk rail yang diciutkan. */
  collapsedActions?: React.ReactNode
  className?: string
}

/** Next.js menyampaikan `redirect()` dari server action sebagai galat; itu bukan kegagalan. */
function isNextNavigation(error: unknown) {
  return String((error as { digest?: unknown } | null)?.digest).startsWith('NEXT_')
}

/**
 * Footer akun di sidebar gelap. Dengan `roles`, `menuItems`, atau
 * `signOutHref`, kartu menjadi tombol menu akun yang sama di rail lebar, rail
 * ciut, dan sheet mobile. Auth dan data peran tetap di aplikasi.
 */
export function SidebarAccount({
  name,
  roleLabel,
  initials,
  avatarSrc,
  collapsed = false,
  roles = [],
  activeRole,
  onRoleChange,
  menuItems,
  signOutHref,
  leading,
  actions,
  collapsedActions,
  className,
}: SidebarAccountProps) {
  const [pending, startTransition] = React.useTransition()
  const [failed, setFailed] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  const fallback = (initials ?? name.charAt(0)).toUpperCase()
  const canSwitch = roles.length > 1 && !!onRoleChange
  const hasMenu = canSwitch || !!menuItems || !!signOutHref
  const subtitle = roleLabel ?? roles.find((role) => role.value === activeRole)?.label

  function switchRole(role: string) {
    if (role === activeRole || !onRoleChange) return
    setFailed(false)
    startTransition(async () => {
      try {
        await onRoleChange(role)
      } catch (error) {
        if (isNextNavigation(error)) throw error
        setFailed(true)
      }
    })
  }

  const avatar = (
    <Avatar className="size-8 shrink-0 ring-1 ring-sidebar-active/40">
      {avatarSrc ? <AvatarImage src={avatarSrc} alt="" /> : null}
      <AvatarFallback className="bg-white/15 text-[10px] font-semibold text-sidebar-foreground">
        {fallback}
      </AvatarFallback>
    </Avatar>
  )

  const identity = (
    <span className="block min-w-0 flex-1 text-left leading-tight">
      <span className="block truncate text-xs font-semibold text-sidebar-foreground">{name}</span>
      {subtitle ? (
        <span className="mt-0.5 block truncate text-[11px] text-sidebar-muted">{subtitle}</span>
      ) : null}
    </span>
  )

  const menu = (
    // Bukan `disabled` saat menunggu: tombol yang mati kehilangan fokus keyboard.
    <DropdownMenu open={open} onOpenChange={(next) => setOpen(next && !pending)}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-disabled={pending || undefined}
          aria-busy={pending || undefined}
          aria-label={collapsed ? `Menu akun ${name}` : undefined}
          title={collapsed ? name : undefined}
          className={cn(
            'flex items-center rounded-xl transition-colors duration-fast ease-out',
            'hover:bg-white/10 data-[state=open]:bg-white/10',
            collapsed ? 'justify-center p-1' : 'w-full gap-2 bg-white/5 p-2 ring-1 ring-white/10'
          )}
        >
          {collapsed && pending ? (
            <span className="flex size-8 items-center justify-center">
              <Loader2 aria-hidden className="size-4 animate-spin text-sidebar-foreground" />
            </span>
          ) : (
            avatar
          )}
          {collapsed ? null : (
            <>
              {identity}
              {pending ? (
                <Loader2 aria-hidden className="size-4 shrink-0 animate-spin text-sidebar-muted" />
              ) : (
                <ChevronsUpDown aria-hidden className="size-4 shrink-0 text-sidebar-muted" />
              )}
            </>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={collapsed ? 'right' : 'top'}
        align={collapsed ? 'end' : 'start'}
        sideOffset={8}
        className={collapsed ? 'w-60' : 'w-(--radix-dropdown-menu-trigger-width) min-w-56'}
      >
        <DropdownMenuLabel className="font-normal">
          <span className="block truncate font-semibold">{name}</span>
          {subtitle ? (
            <span className="block truncate text-xs text-content-secondary">{subtitle}</span>
          ) : null}
        </DropdownMenuLabel>
        {canSwitch ? (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-xs text-content-secondary">
              Ganti peran
            </DropdownMenuLabel>
            <DropdownMenuRadioGroup
              aria-label="Ganti peran"
              value={activeRole}
              onValueChange={switchRole}
            >
              {roles.map((role) => (
                <DropdownMenuRadioItem key={role.value} value={role.value}>
                  {role.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </>
        ) : null}
        {menuItems || signOutHref ? <DropdownMenuSeparator /> : null}
        {menuItems}
        {signOutHref ? (
          <DropdownMenuItem asChild>
            <a href={signOutHref}>
              <LogOut aria-hidden />
              Keluar
            </a>
          </DropdownMenuItem>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  )

  return (
    <div
      data-slot="sidebar-account"
      className={cn('flex flex-col gap-2', collapsed && 'items-center', className)}
    >
      {leading}
      {hasMenu ? (
        menu
      ) : collapsed ? (
        <TooltipProvider delayDuration={200}>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="inline-flex">{avatar}</span>
            </TooltipTrigger>
            <TooltipContent side="right">{name}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ) : (
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/5 p-2 ring-1 ring-white/10">
          <div className="flex min-w-0 items-center gap-2">
            {avatar}
            {identity}
          </div>
          {actions ? <div className="shrink-0">{actions}</div> : null}
        </div>
      )}
      {collapsed ? collapsedActions : null}
      {failed ? (
        <p
          role="alert"
          className={cn('px-2 text-[11px] text-sidebar-foreground', collapsed && 'sr-only')}
        >
          Peran gagal diganti. Coba lagi.
        </p>
      ) : null}
    </div>
  )
}
