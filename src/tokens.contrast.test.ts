import { describe, expect, it } from 'vitest'
import source from '../tokens.css?raw'

// Kontras token semantik terhadap WCAG 2.1 AA (issue #28).
const css = source.replace(/\/\*[\s\S]*?\*\//g, '')

type Tokens = Record<string, string>

// Membaca deklarasi dari blok yang selektornya (whitespace dinormalisasi) sama persis.
function readTokens(selector: string): Tokens {
  const tokens: Tokens = {}
  for (const [, name, body] of css.matchAll(/^([^{}@][^{}]*?)\s*\{([^{}]*)\}/gm)) {
    if (name.replace(/\s+/g, ' ').trim() !== selector) continue
    for (const [, key, value] of body.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) tokens[key] = value
  }
  if (Object.keys(tokens).length === 0) throw new Error(`blok token tidak ditemukan: ${selector}`)
  return tokens
}

const TEKNIS = "[data-ds-theme='teknis']"
const TEKNIS_DARK = `.dark ${TEKNIS}, .dark${TEKNIS}, ${TEKNIS} .dark`

const EKSTERNAL = "[data-ds-theme='eksternal']"

const light = readTokens(':root')
const dark = { ...light, ...readTokens('.dark') }
const teknis = { ...light, ...readTokens(TEKNIS) }
const themes = {
  light,
  dark,
  teknis,
  eksternal: { ...light, ...readTokens(EKSTERNAL) },
  'teknis gelap': { ...dark, ...readTokens(TEKNIS), ...readTokens(TEKNIS_DARK) },
}

function resolve(tokens: Tokens, name: string): string {
  const value = tokens[name]
  if (value === undefined) throw new Error(`token tidak ditemukan: --${name}`)
  const alias = /var\(--([\w-]+)\)/.exec(value)
  return alias ? resolve(tokens, alias[1]) : value
}

function luminance(hsl: string): number {
  const [h, s, l] = (hsl.match(/[\d.]+/g) ?? []).map(Number)
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100)
  const channel = (n: number) => {
    const k = (n + h / 30) % 12
    const c = l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(0) + 0.7152 * channel(8) + 0.0722 * channel(4)
}

function contrast(tokens: Tokens, text: string, background: string): number {
  const a = luminance(resolve(tokens, text))
  const b = luminance(resolve(tokens, background))
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

const surfaces = ['surface-canvas', 'surface-raised', 'surface-sunken', 'card', 'popover']
const texts = ['content-primary', 'content-secondary', 'content-tertiary', 'content-accent']
const feedback = ['success', 'warning', 'danger', 'info']
const fills = ['primary', 'secondary', 'accent', 'destructive', 'success', 'warning', 'info']

const pairs = [
  ...texts.flatMap((text) => surfaces.map((surface) => [text, surface])),
  ...feedback.flatMap((name) =>
    [...surfaces, `feedback-${name}-bg`].map((surface) => [`feedback-${name}`, surface])
  ),
  ...fills.map((name) => [`${name}-foreground`, name]),
  // Ikon tombol buka-tutup AppShell; rasio yang sama berlaku untuk penanda aktif di atas sidebar.
  ['sidebar-bg', 'sidebar-active'],
]

describe.each(Object.entries(themes))('kontras token %s', (_theme, tokens) => {
  it.each(pairs)('%s di atas %s minimal 4.5:1', (text, background) => {
    expect(contrast(tokens, text, background)).toBeGreaterThanOrEqual(4.5)
  })
})

describe('varian eksternal', () => {
  const band = `${EKSTERNAL} [data-slot='page-header']`

  it.each(['foreground', 'muted-foreground', 'ring'])('%s terbaca di atas pita', (text) => {
    const tokens = { ...light, ...readTokens(EKSTERNAL), ...readTokens(band) }
    expect(contrast(tokens, text, 'brand-band')).toBeGreaterThanOrEqual(4.5)
  })

  it('menulis ulang setiap token yang diubah mode gelap', () => {
    const eksternal = readTokens(EKSTERNAL)
    const terlewat = Object.keys(readTokens('.dark')).filter((key) => !(key in eksternal))
    expect(terlewat).toEqual([])
  })
})
