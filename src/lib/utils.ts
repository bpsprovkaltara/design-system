import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Ukuran font token (`@utility text-*` di tokens.css). Tanpa daftar ini tailwind-merge
// mengiranya warna teks, sehingga `text-caption text-content-primary` kehilangan ukuran.
const FONT_SIZE_TOKENS = [
  'display-2xl',
  'display-xl',
  'display-lg',
  'h1',
  'h2',
  'h3',
  'h4',
  'body-lg',
  'body',
  'body-sm',
  'caption',
  'micro',
  'mono',
]

const twMerge = extendTailwindMerge({
  extend: { classGroups: { 'font-size': [{ text: FONT_SIZE_TOKENS }] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
