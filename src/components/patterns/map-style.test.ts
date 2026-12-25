import { describe, expect, it } from 'vitest'
import { createMapStyle, MAP_LABEL_LAYER, mapPalette } from './map-style'

describe('createMapStyle', () => {
  it('menaruh nama tempat paling atas dan memakai sumber yang terdaftar', () => {
    const style = createMapStyle()
    expect(style.layers.at(-1)?.id).toBe(MAP_LABEL_LAYER)
    const sumber = new Set(style.layers.flatMap((l) => (l.source ? [l.source] : [])))
    expect([...sumber]).toEqual(Object.keys(style.sources))
  })

  it('mengikuti mode gelap dan URL ubin dari aplikasi', () => {
    const style = createMapStyle({ dark: true, tilesUrl: 'https://ubin.example/planet' })
    expect(style.layers[0].paint).toEqual({ 'background-color': mapPalette(true).land })
    expect(style.sources['ds-base']).toEqual({ type: 'vector', url: 'https://ubin.example/planet' })
  })
})
