import { describe, expect, it } from 'vitest'
import source from '../tokens.css?raw'

// Kontras token semantik terhadap WCAG 2.1 AA (issue #28).
const css = source.replace(/\/\*[\s\S]*?\*\//g, '')

type Tokens = Record<string, string>

function readTokens(selector: ':root' | '.dark'): Tokens {
  const tokens: Tokens = {}
  for (const [, name, body] of css.matchAll(/^(:root|\.dark)\s*\{([^}]*)\}/gm)) {
    if (name !== selector) continue
    for (const [, key, value] of body.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) tokens[key] = value
  }
  return tokens
}

const light = readTokens(':root')
const themes = { light, dark: { ...light, ...readTokens('.dark') } }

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
]

describe.each(Object.entries(themes))('kontras token %s', (_theme, tokens) => {
  it.each(pairs)('%s di atas %s minimal 4.5:1', (text, background) => {
    expect(contrast(tokens, text, background)).toBeGreaterThanOrEqual(4.5)
  })
})
