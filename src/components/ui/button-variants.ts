import { cva } from 'class-variance-authority'

// Definisi cva murni tanpa directive "use client" agar bisa diimpor di React
// Server Component lewat subpath "@bpsprovkaltara/design-system/utils".
export const buttonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium rounded-md cursor-pointer',
    'transition-[color,background-color,border-color,box-shadow,opacity,translate,scale] duration-fast ease-out outline-none',
    // Umpan balik tekan (T1). Tailwind 4 memakai properti `scale`, jadi ikut di daftar transisi.
    'active:scale-[0.98]',
    'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    'aria-disabled:pointer-events-none aria-disabled:opacity-50',
    'aria-invalid:border-destructive aria-invalid:ring-destructive/20',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
    'select-none',
  ].join(' '),
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow-elevation-2 hover:bg-primary/90 hover:shadow-elevation-3 hover:-translate-y-px active:translate-y-0 active:shadow-elevation-1',
        destructive:
          'bg-destructive text-destructive-foreground shadow-elevation-1 hover:bg-destructive/90 hover:shadow-elevation-2 hover:-translate-y-px active:translate-y-0',
        tertiary:
          'border border-border-default bg-surface-raised text-content-primary hover:bg-surface-sunken hover:border-border-strong',
        outline:
          'border border-border-default bg-transparent text-content-primary hover:bg-surface-sunken hover:border-border-strong',
        secondary:
          'bg-surface-sunken text-content-primary hover:bg-muted border border-border-subtle',
        ghost: 'text-content-primary hover:bg-surface-sunken',
        link: 'text-content-brand underline-offset-4 hover:underline p-0 h-auto active:scale-100',
        success:
          'bg-success text-success-foreground shadow-elevation-1 hover:bg-success/90 hover:shadow-elevation-2 hover:-translate-y-px active:translate-y-0',
        'danger-outline':
          'border border-feedback-danger text-feedback-danger bg-transparent hover:bg-feedback-danger-bg',
        /** Chip navigasi: tint brand + ring lembut (untuk FilterChips / entry modul). */
        nav: 'bg-brand-primary/10 text-brand-primary ring-1 ring-brand-primary/15 hover:bg-brand-primary/15',
      },
      size: {
        xs: 'h-6 px-2 text-[11px] gap-1 [&_svg]:size-3',
        sm: 'h-8 px-3 text-body-sm gap-1.5 [&_svg]:size-3.5',
        default: 'h-9 px-4 text-body-sm',
        lg: 'h-11 px-6 text-body rounded-lg',
        icon: 'h-9 w-9',
        'icon-sm': 'h-7 w-7 rounded-sm [&_svg]:size-3.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)
