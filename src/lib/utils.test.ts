import { describe, expect, it } from 'vitest'
import tokensCss from '../../tokens.css?raw'
import { buttonVariants } from '@/components/ui/button-variants'
import { cn } from './utils'

const fontSizes = [...tokensCss.matchAll(/^@utility (text-[\w-]+)/gm)].map((match) => match[1])

describe('cn', () => {
  it('menemukan utility ukuran font di tokens.css', () => {
    expect(fontSizes).toContain('text-caption')
    expect(fontSizes.length).toBeGreaterThanOrEqual(13)
  })

  it.each(fontSizes)('%s tidak menghapus dan tidak dihapus warna teks', (size) => {
    expect(cn(size, 'text-content-primary')).toBe(`${size} text-content-primary`)
    expect(cn('text-content-primary', size)).toBe(`text-content-primary ${size}`)
  })

  it.each(fontSizes)('%s ditimpa ukuran font yang datang belakangan', (size) => {
    expect(cn(size, 'text-xs')).toBe('text-xs')
    expect(cn('text-xs', size)).toBe(size)
  })

  it('warna teks yang datang belakangan tetap menang', () => {
    expect(cn('text-content-primary', 'text-feedback-danger')).toBe('text-feedback-danger')
  })

  it('Button mempertahankan warna dan ukuran teks', () => {
    const classes = cn(buttonVariants()).split(' ')
    expect(classes).toContain('text-primary-foreground')
    expect(classes).toContain('text-body-sm')
  })
})
