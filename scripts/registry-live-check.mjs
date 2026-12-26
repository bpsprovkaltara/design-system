// Membandingkan public/r hasil build commit ini dengan registry yang disajikan.
// Pemakaian: node scripts/registry-live-check.mjs [menit-tunggu]
import { readFileSync, readdirSync } from 'node:fs'

const BASE = 'https://design.kaltarastats.id/r'
const deadline = Date.now() + Number(process.argv[2] ?? 0) * 60_000
const names = readdirSync('public/r').filter((f) => f.endsWith('.json'))

async function stale() {
  const results = await Promise.all(
    names.map(async (name) => {
      try {
        const live = await (
          await fetch(`${BASE}/${name}`, { signal: AbortSignal.timeout(20_000) })
        ).text()
        return live.trim() === readFileSync(`public/r/${name}`, 'utf8').trim() ? null : name
      } catch {
        return name
      }
    })
  )
  return results.filter(Boolean)
}

let behind = await stale()
while (behind.length && Date.now() < deadline) {
  await new Promise((resolve) => setTimeout(resolve, 30_000))
  behind = await stale()
}
if (behind.length) {
  console.error(
    `Registry langsung tertinggal, ${behind.length} dari ${names.length} item:\n  ${behind.join('\n  ')}`
  )
  process.exit(1)
}
console.log(`Registry langsung sama dengan commit ini (${names.length} item).`)
