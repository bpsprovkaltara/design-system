/**
 * Peta dasar untuk aplikasi teknis: pucat, datar, tanpa warna, sehingga hanya
 * data yang menonjol. Tanpa ketergantungan pada maplibre-gl; bentuknya cocok
 * dengan `StyleSpecification`:
 *
 *   new maplibregl.Map({ style: createMapStyle({ dark }) as StyleSpecification })
 *
 * Letakkan lapisan data sebelum `MAP_LABEL_LAYER` agar nama tempat tetap terbaca.
 */

export interface MapPalette {
  /** Daratan di luar wilayah kerja. */
  land: string
  /** Isi wilayah kerja, sedikit lebih terang dari `land`. */
  area: string
  water: string
  road: string
  /** Batas dalam dan batas luar wilayah kerja. */
  boundary: string
  outline: string
  label: string
  halo: string
  /** Garis tepi titik data dan titik terpilih. */
  ring: string
  selected: string
  /** Warna titik menurut status; sama dengan variant StatusBadge. */
  status: Record<'approved' | 'pending' | 'revised' | 'rejected' | 'draft', string>
}

// Kanvas WebGL tidak membaca custom property CSS, jadi nilainya ditulis di sini.
const LIGHT: MapPalette = {
  land: '#e9ebe7',
  area: '#f8f9f6',
  water: '#d0d6d4',
  road: '#cdd2c9',
  boundary: '#a3aa9e',
  outline: '#6d7567',
  label: '#566052',
  halo: '#f8f9f6',
  ring: '#ffffff',
  selected: '#141912',
  status: {
    approved: '#4a8a0c',
    pending: '#d95f02',
    revised: '#1f5fe0',
    rejected: '#c81e1e',
    draft: '#6d7567',
  },
}

const DARK: MapPalette = {
  land: '#141714',
  area: '#1e231e',
  water: '#090b0a',
  road: '#3a4139',
  boundary: '#4d554a',
  outline: '#7d8776',
  label: '#aab3a2',
  halo: '#141714',
  ring: '#0c0e0c',
  selected: '#ffffff',
  status: {
    approved: '#a5dc2a',
    pending: '#ff9d2e',
    revised: '#62a6ff',
    rejected: '#ff7070',
    draft: '#8f998a',
  },
}

export const mapPalette = (dark = false): MapPalette => (dark ? DARK : LIGHT)

/** Id lapisan nama tempat; sisipkan lapisan data sebelum id ini. */
export const MAP_LABEL_LAYER = 'ds-place'

export interface MapStyleOptions {
  dark?: boolean
  /** TileJSON vektor berskema OpenMapTiles. */
  tilesUrl?: string
  glyphsUrl?: string
}

export interface MapStyle {
  version: 8
  glyphs: string
  sources: Record<string, unknown>
  layers: Record<string, unknown>[]
}

const zoom = (...stops: unknown[]) => ['interpolate', ['linear'], ['zoom'], ...stops]
const classIn = (...names: string[]) => ['match', ['get', 'class'], names, true, false]

export function createMapStyle({
  dark = false,
  tilesUrl = 'https://tiles.openfreemap.org/planet',
  glyphsUrl = 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
}: MapStyleOptions = {}): MapStyle {
  const p = mapPalette(dark)
  const layer = (id: string, type: string, sourceLayer: string, rest: object) => ({
    id: `ds-${id}`,
    type,
    source: 'ds-base',
    'source-layer': sourceLayer,
    ...rest,
  })

  return {
    version: 8,
    glyphs: glyphsUrl,
    sources: { 'ds-base': { type: 'vector', url: tilesUrl } },
    layers: [
      { id: 'ds-land', type: 'background', paint: { 'background-color': p.land } },
      layer('water', 'fill', 'water', { paint: { 'fill-color': p.water } }),
      layer('river', 'line', 'waterway', {
        minzoom: 7,
        paint: { 'line-color': p.water, 'line-width': zoom(7, 0.8, 11, 2.5) },
      }),
      layer('road-minor', 'line', 'transportation', {
        minzoom: 10,
        filter: classIn('tertiary', 'minor', 'service'),
        paint: { 'line-color': p.road, 'line-width': zoom(10, 0.4, 14, 3) },
      }),
      layer('road', 'line', 'transportation', {
        filter: classIn('motorway', 'trunk', 'primary', 'secondary'),
        paint: { 'line-color': p.road, 'line-width': zoom(5, 0.7, 9, 2, 14, 6) },
      }),
      layer('building', 'fill', 'building', {
        minzoom: 14,
        paint: { 'fill-color': p.road, 'fill-opacity': 0.6 },
      }),
      layer('place', 'symbol', 'place', {
        filter: classIn('city', 'town', 'village'),
        layout: {
          'text-field': ['coalesce', ['get', 'name:id'], ['get', 'name']],
          'text-font': ['Noto Sans Regular'],
          'text-size': ['match', ['get', 'class'], 'city', 14, 'town', 13, 11.5],
          'text-variable-anchor': ['top', 'bottom', 'left', 'right'],
          'text-radial-offset': 0.6,
        },
        paint: { 'text-color': p.label, 'text-halo-color': p.halo, 'text-halo-width': 2 },
      }),
    ],
  }
}
