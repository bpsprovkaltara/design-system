'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChevronDown } from 'lucide-react'

export interface AppSidebarNavItem {
  /** Unique id used for active matching when `href` is absent. */
  id: string
  label: string
  href?: string
  icon?: React.ReactNode
  badge?: React.ReactNode
  /** Soft-disable the item without removing it from the list. */
  disabled?: boolean
  /**
   * Sub-items, one level deep. An item with children is a disclosure toggle,
   * not a link: put the module overview (e.g. "Ringkasan") as its first child.
   * It opens by itself when `activeId` points at one of its children. In the
   * collapsed rail the children open in a menu beside the icon.
   */
  children?: AppSidebarNavItem[]
}

export interface AppSidebarNavGroup {
  title?: string
  items: AppSidebarNavItem[]
}

export interface AppSidebarProps {
  groups: AppSidebarNavGroup[]
  /** Id of the active nav item. */
  activeId?: string
  collapsed?: boolean
  /**
   * @deprecated The collapse toggle now lives in `AppShell`, rendered beside the
   * rail so it can straddle the sidebar edge without being clipped. Accepted for
   * backward compatibility but ignored — pass it to `AppShell` instead.
   */
  onCollapsedChange?: (collapsed: boolean) => void
  /** Called when a nav item is activated (useful for closing mobile sheet). */
  onNavigate?: (item: AppSidebarNavItem) => void
  /**
   * Optional link renderer for framework routers (Next.js `Link`, TanStack Router, etc.).
   * When omitted, items with `href` render as `<a>`; otherwise as `<button>`.
   *
   * The returned element is cloned with the nav item styling, so the router's own
   * anchor carries the full-row hit area and focus ring — do not style it yourself.
   */
  renderLink?: (item: AppSidebarNavItem, children: React.ReactNode) => React.ReactNode
  logo?: React.ReactNode
  /** Compact brand mark rendered while the desktop rail is collapsed. */
  collapsedLogo?: React.ReactNode
  footer?: React.ReactNode
  className?: string
  /** Suppress the width transition until the client has mounted (avoids a restore flash). */
  animate?: boolean
  /** DOM id, so an external toggle can point `aria-controls` at the rail. */
  id?: string
  /** Accessible label for the aside landmark. */
  'aria-label'?: string
}

/**
 * Forwards ref and unknown props so `TooltipTrigger asChild` can attach its
 * handlers and `data-state` to the real anchor/button.
 */
const DefaultLink = React.forwardRef<
  HTMLAnchorElement & HTMLButtonElement,
  {
    item: AppSidebarNavItem
    className: string
    children: React.ReactNode
    onNavigate?: (item: AppSidebarNavItem) => void
    isActive?: boolean
  } & React.HTMLAttributes<HTMLElement>
>(function DefaultLink({ item, className, children, onNavigate, isActive, ...rest }, ref) {
  if (item.href) {
    return (
      <a
        ref={ref}
        href={item.href}
        className={className}
        aria-current={isActive ? 'page' : undefined}
        aria-disabled={item.disabled || undefined}
        {...rest}
        onClick={(event) => {
          if (item.disabled) {
            event.preventDefault()
            return
          }
          rest.onClick?.(event)
          onNavigate?.(item)
        }}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      ref={ref}
      type="button"
      className={className}
      aria-current={isActive ? 'page' : undefined}
      disabled={item.disabled}
      {...rest}
      onClick={(event) => {
        rest.onClick?.(event)
        onNavigate?.(item)
      }}
    >
      {children}
    </button>
  )
})

/** Id of the parent whose children contain `activeId`, if any. */
function parentIdOf(groups: AppSidebarNavGroup[], activeId: string | undefined) {
  if (!activeId) return undefined
  for (const group of groups) {
    for (const item of group.items) {
      if (item.children?.some((child) => child.id === activeId)) return item.id
    }
  }
  return undefined
}

const ITEM_BASE =
  // Cincin fokus datang dari aturan :focus-visible global yang
  // di-scope ke [data-slot=app-sidebar] di tokens.css.
  'relative flex w-full items-center gap-3 rounded-lg text-sm font-medium transition-colors'
const ITEM_IDLE = 'text-sidebar-muted hover:bg-white/[0.06] hover:text-sidebar-foreground'
const ITEM_ACTIVE = 'bg-white/10 text-white'

function ActiveBar() {
  return (
    <span
      aria-hidden
      className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r bg-sidebar-active animate-in fade-in-0 duration-base ease-out"
    />
  )
}

/**
 * Garis dari induk ke satu anak: batang tegak dengan siku melengkung ke baris
 * anak. Digambar per anak supaya batang berhenti tepat di anak terakhir. Ruas
 * dari induk sampai anak aktif memakai warna aktif.
 */
function Branch({ last, onPath, target }: { last: boolean; onPath: boolean; target: boolean }) {
  return (
    <>
      {last ? null : (
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute bottom-0 left-5 top-0 border-l',
            onPath && !target ? 'border-sidebar-active' : 'border-sidebar-muted/50'
          )}
        />
      )}
      <span
        aria-hidden
        data-slot="app-sidebar-branch"
        data-active={target || undefined}
        className={cn(
          'pointer-events-none absolute left-5 top-0 h-[calc(50%+1px)] w-2.5 rounded-bl-lg border-b border-l',
          target ? 'border-sidebar-active' : 'border-sidebar-muted/50',
          // Di atas anak aktif, tepi kiri siku ikut menjadi bagian jalur aktif.
          onPath && !target && 'border-l-sidebar-active'
        )}
      />
    </>
  )
}

export function AppSidebar({
  groups,
  activeId,
  collapsed = false,
  onNavigate,
  renderLink,
  logo,
  collapsedLogo,
  footer,
  className,
  animate = true,
  id,
  'aria-label': ariaLabel = 'Navigasi utama',
}: AppSidebarProps) {
  const baseId = React.useId()
  const activeParentId = parentIdOf(groups, activeId)
  const [expanded, setExpanded] = React.useState<ReadonlySet<string>>(
    () => new Set(activeParentId ? [activeParentId] : [])
  )
  // Navigasi yang mendarat di anak modul membuka modul itu (state disesuaikan
  // saat render, bukan di effect, agar tidak ada render tertutup sesaat).
  const [lastActiveParentId, setLastActiveParentId] = React.useState(activeParentId)
  if (activeParentId !== lastActiveParentId) {
    setLastActiveParentId(activeParentId)
    if (activeParentId && !expanded.has(activeParentId)) {
      setExpanded(new Set(expanded).add(activeParentId))
    }
  }

  function toggle(itemId: string) {
    const next = new Set(expanded)
    if (next.has(itemId)) next.delete(itemId)
    else next.add(itemId)
    setExpanded(next)
  }

  /** Link row for a leaf item (top level or nested). */
  function renderLeaf(item: AppSidebarNavItem, nested: boolean) {
    const isActive = activeId === item.id
    const itemClass = cn(
      ITEM_BASE,
      nested ? 'py-2' : 'py-2.5',
      collapsed ? 'justify-center px-0' : nested ? 'justify-start px-2.5' : 'justify-start px-3',
      isActive ? ITEM_ACTIVE : ITEM_IDLE,
      item.disabled && 'pointer-events-none opacity-50'
    )

    const content = (
      <>
        {isActive && !nested ? <ActiveBar /> : null}
        {item.icon && !nested ? (
          <span className="flex size-[18px] shrink-0 items-center justify-center [&>svg]:size-[18px]">
            {item.icon}
          </span>
        ) : null}
        {!collapsed ? (
          <span className="min-w-0 flex-1 truncate text-left">{item.label}</span>
        ) : null}
        {!collapsed && item.badge ? <span className="shrink-0">{item.badge}</span> : null}
        {collapsed ? <span className="sr-only">{item.label}</span> : null}
      </>
    )

    const rendered = renderLink ? renderLink(item, content) : null
    // Style the router's own anchor rather than a wrapper, so the hit
    // area covers the whole row and the focus ring is visible.
    return React.isValidElement(rendered) ? (
      React.cloneElement(rendered as React.ReactElement<Record<string, unknown>>, {
        className: cn(itemClass, (rendered.props as { className?: string }).className),
        'data-active': isActive || undefined,
        'aria-current': isActive ? 'page' : undefined,
        'aria-disabled': item.disabled || undefined,
        onClick: (event: React.MouseEvent) => {
          if (item.disabled) {
            event.preventDefault()
            return
          }
          ;(rendered.props as { onClick?: (e: React.MouseEvent) => void }).onClick?.(event)
          onNavigate?.(item)
        },
      })
    ) : rendered !== null ? (
      <div className={itemClass} data-active={isActive || undefined}>
        {rendered}
      </div>
    ) : (
      <DefaultLink item={item} className={itemClass} onNavigate={onNavigate} isActive={isActive}>
        {content}
      </DefaultLink>
    )
  }

  /** Menu entry for a child inside the collapsed-rail flyout. */
  function renderFlyoutEntry(child: AppSidebarNavItem) {
    const isActive = activeId === child.id
    const rendered = renderLink ? renderLink(child, child.label) : null
    const element = React.isValidElement(rendered) ? (
      React.cloneElement(rendered as React.ReactElement<Record<string, unknown>>, {
        'aria-current': isActive ? 'page' : undefined,
        onClick: (event: React.MouseEvent) => {
          ;(rendered.props as { onClick?: (e: React.MouseEvent) => void }).onClick?.(event)
          onNavigate?.(child)
        },
      })
    ) : (
      <DefaultLink item={child} className="" onNavigate={onNavigate} isActive={isActive}>
        {child.label}
      </DefaultLink>
    )
    return (
      <DropdownMenuItem
        key={child.id}
        asChild
        disabled={child.disabled}
        className={cn(isActive && 'font-semibold text-foreground')}
      >
        {element}
      </DropdownMenuItem>
    )
  }

  function renderParent(item: AppSidebarNavItem, children: AppSidebarNavItem[]) {
    const activeIndex = children.findIndex((child) => child.id === activeId)
    const holdsActive = activeIndex !== -1
    const icon = item.icon ? (
      <span className="flex size-[18px] shrink-0 items-center justify-center [&>svg]:size-[18px]">
        {item.icon}
      </span>
    ) : null

    if (collapsed) {
      return (
        <DropdownMenu>
          <Tooltip>
            <TooltipTrigger asChild>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label={item.label}
                  disabled={item.disabled}
                  data-active={holdsActive || undefined}
                  className={cn(
                    ITEM_BASE,
                    'justify-center px-0 py-2.5',
                    holdsActive ? ITEM_ACTIVE : ITEM_IDLE
                  )}
                >
                  {holdsActive ? <ActiveBar /> : null}
                  {icon}
                </button>
              </DropdownMenuTrigger>
            </TooltipTrigger>
            <TooltipContent side="right">{item.label}</TooltipContent>
          </Tooltip>
          <DropdownMenuContent side="right" align="start" className="min-w-48">
            <DropdownMenuLabel>{item.label}</DropdownMenuLabel>
            {children.map(renderFlyoutEntry)}
          </DropdownMenuContent>
        </DropdownMenu>
      )
    }

    const open = expanded.has(item.id)
    const listId = `${baseId}-${item.id}-sub`
    return (
      <>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          disabled={item.disabled}
          onClick={() => toggle(item.id)}
          className={cn(
            ITEM_BASE,
            'justify-start px-3 py-2.5',
            holdsActive ? 'text-sidebar-foreground' : ITEM_IDLE,
            item.disabled && 'pointer-events-none opacity-50'
          )}
        >
          {icon}
          <span className="min-w-0 flex-1 truncate text-left">{item.label}</span>
          {item.badge ? <span className="shrink-0">{item.badge}</span> : null}
          <ChevronDown
            aria-hidden
            className={cn(
              'size-4 shrink-0 text-sidebar-muted transition-transform duration-base ease-out',
              open && 'rotate-180'
            )}
          />
        </button>
        {/* Batang sejajar tengah ikon induk; label anak sejajar label induk. */}
        <ul
          id={listId}
          hidden={!open}
          className="m-0 list-none p-0 animate-in fade-in-0 slide-in-from-top-1 duration-base ease-out"
        >
          {children.map((child, index) => (
            <li key={child.id} className="relative m-0 pl-8 pt-0.5">
              <Branch
                last={index === children.length - 1}
                onPath={index <= activeIndex}
                target={index === activeIndex}
              />
              {renderLeaf(child, true)}
            </li>
          ))}
        </ul>
      </>
    )
  }

  return (
    <aside
      id={id}
      aria-label={ariaLabel}
      data-slot="app-sidebar"
      data-collapsed={collapsed || undefined}
      className={cn(
        'flex h-full flex-shrink-0 flex-col overflow-hidden border-r border-sidebar-border bg-sidebar text-sidebar-foreground',
        animate && 'transition-[width] duration-slow ease-in-out',
        collapsed ? 'w-sidebar-collapsed' : 'w-sidebar-expanded',
        className
      )}
    >
      {/* Same height and border colour as AppTopbar, so the two rules read as one
          continuous line across the top of the shell. */}
      <div
        className={cn(
          'flex h-topbar flex-shrink-0 items-center border-b border-sidebar-border',
          collapsed ? 'justify-center px-2' : 'justify-start px-4'
        )}
      >
        {collapsed ? (
          <div className="flex min-w-0 items-center justify-center">{collapsedLogo ?? logo}</div>
        ) : logo ? (
          <div className="min-w-0 flex-1">{logo}</div>
        ) : null}
      </div>

      <TooltipProvider delayDuration={0}>
        <nav
          className="flex-1 space-y-5 overflow-y-auto overflow-x-hidden px-2 py-4"
          aria-label="Menu"
        >
          {groups.map((group, groupIndex) => (
            <div key={group.title ?? `group-${groupIndex}`} className="space-y-1">
              {group.title && !collapsed ? (
                <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-sidebar-muted">
                  {group.title}
                </p>
              ) : null}
              {collapsed && groupIndex > 0 ? (
                <Separator className="my-3 bg-sidebar-border" />
              ) : null}
              {/* Reset eksplisit: sebagian konsumen tidak mereset padding UA pada
                  <ul>, dan padding-inline-start warisannya menggencet item nav. */}
              <ul className="m-0 list-none space-y-0.5 p-0">
                {group.items.map((item) => {
                  if (item.children && item.children.length > 0) {
                    return <li key={item.id}>{renderParent(item, item.children)}</li>
                  }
                  const link = renderLeaf(item, false)
                  return (
                    <li key={item.id}>
                      {collapsed ? (
                        <Tooltip>
                          <TooltipTrigger asChild>{link}</TooltipTrigger>
                          <TooltipContent side="right">{item.label}</TooltipContent>
                        </Tooltip>
                      ) : (
                        link
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>
      </TooltipProvider>

      {footer ? (
        <div
          className={cn(
            'mt-auto flex-shrink-0 border-t border-sidebar-border',
            collapsed ? 'p-2' : 'p-3'
          )}
        >
          {footer}
        </div>
      ) : null}
    </aside>
  )
}
