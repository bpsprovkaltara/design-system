#!/usr/bin/env node
// Sinkronisasi salinan registry @bps. Salinan diambil lewat folder sementara,
// jadi package.json dan berkas app tidak tersentuh sebelum semuanya berhasil.
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

const LOCK = 'bps-ui.lock.json'
const SHADCN = 'shadcn@4.22.1'
const sha = (text) => createHash('sha256').update(text).digest('hex').slice(0, 16)
const json = (path) => JSON.parse(readFileSync(path, 'utf8'))
const config = json('components.json')
const template = process.env.BPS_REGISTRY ?? config.registries['@bps']
// Pada app `rsc: false`, shadcn menghapus 'use client' tidak konsisten (tergantung urutan item).
const fileHash = (text) =>
  sha(config.rsc === false ? String(text).replace(/^\s*['"]use client['"];?\s*/, '') : text)
const lock = existsSync(LOCK) ? json(LOCK) : { items: {}, forked: {} }
const [command, ...args] = process.argv.slice(2)

const fail = (message, code = 1) => {
  console.error(`bps-ui: ${message}`)
  process.exit(code)
}
process.on('uncaughtException', (error) => fail(error.message))
const saveLock = () =>
  writeFileSync(
    LOCK,
    `${JSON.stringify({ items: Object.fromEntries(Object.entries(lock.items).sort()), forked: lock.forked }, null, 2)}\n`
  )

async function item(name) {
  const response = await fetch(template.replace('{name}', name))
  const text = await response.text()
  if (!response.ok || !text.startsWith('{')) throw new Error(`item "${name}" tidak ada di registry`)
  return JSON.parse(text)
}
function installed() {
  const pkg = json('package.json')
  return { ...pkg.devDependencies, ...pkg.dependencies }
}
const itemHash = (entry) => sha(entry.files.map((f) => f.content).join('\0'))
const aliasPath = (alias) => alias.replace(/^@\//, 'src/')
function localPath(target) {
  const [, root, rest] =
    target.match(/^(@ui|@components|@hooks|@lib|~)\/(.+)$/) ??
    fail(`target tidak dikenal: ${target}`)
  return root === '~' ? rest : join(aliasPath(config.aliases[root.slice(1)]), rest)
}
const edited = () =>
  Object.entries(lock.items).flatMap(([name, it]) =>
    lock.forked[name]
      ? []
      : Object.entries(it.files)
          .filter(([p, h]) => !existsSync(p) || fileHash(readFileSync(p)) !== h)
          .map(([p]) => ({ name, path: p }))
  )

// Semua item yang ikut tertarik: item yang diminta + registryDependencies.
async function closure(names) {
  const found = new Map()
  let queue = names
  while (queue.length) {
    const entries = await Promise.all(queue.map(item))
    entries.forEach((e) => found.set(e.name, e))
    queue = [
      ...new Set(
        entries.flatMap((e) =>
          (e.registryDependencies ?? []).map((u) => u.split('/').pop().replace('.json', ''))
        )
      ),
    ].filter((n) => !found.has(n))
  }
  return found
}
function stage(names) {
  const dir = mkdtempSync(join(tmpdir(), 'bps-ui-'))
  for (const f of ['tsconfig.json', 'tsconfig.app.json', config.tailwind.css]) {
    if (existsSync(f)) cpSync(f, join(dir, f))
  }
  const write = (file, data) => writeFileSync(join(dir, file), JSON.stringify(data))
  write('components.json', { ...config, registries: { ...config.registries, '@bps': template } })
  // Cukup paket yang dipakai shadcn untuk mengenali proyek; dependensi `workspace:` gagal dipasang di sini.
  const have = installed()
  const known = ['next', 'react', 'react-dom', 'tailwindcss', 'vite'].filter((name) => have[name])
  write('package.json', {
    private: true,
    dependencies: Object.fromEntries(known.map((n) => [n, have[n]])),
  })
  execFileSync('bunx', [SHADCN, 'add', ...names.map((n) => `@bps/${n}`), '--yes', '--overwrite'], {
    cwd: dir,
    stdio: ['ignore', 'ignore', 'pipe'],
  })
  return dir
}
function dependencyReport(entries) {
  const have = installed()
  const major = (r) => r.match(/\d+/)?.[0]
  for (const spec of new Set([...entries.values()].flatMap((e) => e.dependencies ?? []))) {
    const at = spec.lastIndexOf('@')
    const [name, range] = [spec.slice(0, at), spec.slice(at + 1)]
    if (!have[name]) console.log(`  dependensi belum ada: bun add ${name}@${range}`)
    else if (major(have[name]) !== major(range))
      console.log(`  versi mayor berbeda: ${name} app ${have[name]}, registry ${range}`)
  }
}
async function pull(names, { adopt = false, overwrite = false } = {}) {
  const entries = await closure(names)
  const dir = stage(names)
  const written = []
  try {
    // Berkas yang belum tercatat bisa jadi buatan app sendiri: periksa semuanya sebelum menulis apa pun.
    const unrecorded = [...entries].flatMap(([name, entry]) =>
      adopt || lock.forked[name] || (overwrite && names.includes(name))
        ? []
        : entry.files
            .map((f) => localPath(f.target))
            .filter(
              (path) =>
                !lock.items[name]?.files[path] &&
                existsSync(path) &&
                fileHash(readFileSync(path)) !== fileHash(readFileSync(join(dir, path)))
            )
    )
    if (unrecorded.length)
      throw new Error(
        `berkas app belum tercatat dan berbeda dari registry, tidak ada yang ditimpa:\n${unrecorded.map((path) => `  ${path}`).join('\n')}\nCatat di "forked", atau pakai "update <item> --overwrite".`
      )
    for (const [name, entry] of entries) {
      if (lock.forked[name]) {
        console.log(`  dilewati (fork): ${name}`)
        continue
      }
      const files = {}
      let same = true
      for (const f of entry.files) {
        const path = localPath(f.target)
        const next = readFileSync(join(dir, path))
        const now = existsSync(path) ? readFileSync(path) : null
        if (adopt && now === null) {
          same = null
          break
        }
        if (now === null || fileHash(now) !== fileHash(next)) {
          same = false
          if (!adopt) {
            mkdirSync(dirname(path), { recursive: true })
            writeFileSync(path, next)
            written.push(path)
          }
        }
        files[path] = fileHash(next)
      }
      if (same === null) continue
      lock.items[name] = { hash: itemHash(entry), files }
      if (adopt && !same) console.log(`  berbeda dari registry: ${name}`)
    }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
  saveLock()
  dependencyReport(entries)
  return written
}

if (command === 'check') {
  if (!existsSync(LOCK)) fail(`${LOCK} belum ada; jalankan "adopt"`, 2)
  const list = edited()
  if (list.length)
    fail(
      `salinan berbeda dari versi registry yang tercatat:\n${list.map((e) => `  ${e.path}`).join('\n')}\nUbah di design-system, atau catat di "forked" beserta alasannya.`
    )
  console.log(
    `bps-ui: ${Object.keys(lock.items).length} item utuh, ${Object.keys(lock.forked).length} fork.`
  )
} else if (command === 'status') {
  const rows = await Promise.all(
    Object.entries(lock.items).map(async ([n, it]) => [n, itemHash(await item(n)) === it.hash])
  )
  const old = rows.filter(([, ok]) => !ok).map(([n]) => n)
  console.log(`tertinggal ${old.length}/${rows.length}: ${old.join(', ') || '-'}`)
  console.log(
    `berbeda dari catatan: ${
      edited()
        .map((e) => e.name)
        .join(', ') || '-'
    }`
  )
  console.log(
    `fork: ${
      Object.entries(lock.forked)
        .map(([n, r]) => `${n} (${r})`)
        .join(', ') || '-'
    }`
  )
} else if (command === 'update') {
  const overwrite = args.includes('--overwrite')
  if (overwrite) args.splice(args.indexOf('--overwrite'), 1)
  const list = edited().filter((e) => !(overwrite && args.includes(e.name)))
  if (list.length)
    fail(
      `ada suntingan lokal, tidak ada yang ditimpa:\n${list.map((e) => `  ${e.path}`).join('\n')}`
    )
  const names = args.length
    ? args
    : (
        await Promise.all(
          Object.entries(lock.items).map(async ([n, it]) =>
            itemHash(await item(n)) === it.hash ? null : n
          )
        )
      ).filter((n) => n && !lock.forked[n])
  if (!names.length) {
    console.log('bps-ui: sudah terbaru.')
    process.exit(0)
  }
  const written = await pull(names, { overwrite })
  console.log(
    `bps-ui: ${written.length} berkas diperbarui\n${written.map((p) => `  ${p}`).join('\n')}`
  )
} else if (command === 'adopt') {
  const index = new Set((await item('registry')).items.map((i) => i.name))
  const dirs = [localPath('@ui/x'), localPath('@components/patterns/x'), localPath('@hooks/x')]
    .map(dirname)
    .filter(existsSync)
  const names = dirs
    .flatMap((d) => readdirSync(d))
    .map((f) => f.replace(/\.tsx?$/, ''))
    .filter((n) => index.has(n))
  if (existsSync('src/styles/bps-tokens.css')) names.push('bps-tokens')
  if (existsSync('scripts/bps-ui.mjs') && index.has('bps-ui-sync')) names.push('bps-ui-sync')
  await pull(names, { adopt: true })
  console.log(`bps-ui: ${Object.keys(lock.items).length} item dicatat di ${LOCK}`)
} else fail('perintah: adopt | check | status | update [item...]', 2)
