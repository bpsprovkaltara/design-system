# ADR 0005: Lock file dan alat sinkronisasi untuk salinan registry di aplikasi

**Date:** 2026-12-23
**Status:** Accepted — alat tersedia di registry; adopsi di aplikasi dikerjakan terpisah

## Context

ADR 0003 menerima dua kelemahan: aplikasi tidak tahu versi salinan yang dipegangnya, dan `shadcn add --overwrite` diam-diam menimpa perubahan lokal, termasuk pada item dependensi. Pelindungnya hanya aturan "komponen registry tidak diedit di aplikasi".

Pada 2026-12-22 aturan itu sudah dilanggar pada enam salinan di dua aplikasi, sebagian akibat bump dependensi, dan hanya satu aplikasi yang punya pemeriksaan. Sinkronisasi rutin akan menghapus suntingan tersebut, bahkan bisa menurunkan kembali versi mayor dependensi. Pemeriksaan yang ada membandingkan salinan dengan registry hari ini, sehingga salinan yang tidak disentuh pun gagal begitu registry berubah, dan hanya mencakup `registry-ui`.

## Decision

Satu skrip Node tanpa dependensi, dikirim sebagai item registry `bps-ui-sync` dan di-commit di tiap aplikasi sebagai `scripts/bps-ui.mjs`, bersama `bps-ui.lock.json` yang menyimpan untuk tiap item hash isi registry asalnya dan hash tiap berkas lokal. Perintahnya dicantumkan di `docs/operations.md`.

- `check` bekerja tanpa jaringan, sehingga bisa dipakai di CI.
- Unduhan melewati folder sementara dengan shadcn CLI versi tetap. Aplikasi baru ditulisi setelah semuanya berhasil, `package.json` tidak pernah diubah, dan berkas app yang belum tercatat di lock serta berbeda dari registry juga tidak ditimpa (kecuali itemnya disebut dengan `--overwrite`); dependensi yang belum ada dan versi mayor yang berbeda hanya dicetak.
- Versi lokal yang disengaja dicatat di lock sebagai `"forked": {"<item>": "alasan"}`; `update` tidak menyentuhnya.
- Dengan `rsc: false`, shadcn 4.22.1 menghapus `'use client'` tidak konsisten (tergantung urutan item), jadi alat mengabaikan direktif itu untuk aplikasi tersebut.
- `BPS_REGISTRY` menimpa URL registry, agar aplikasi bisa dicoba terhadap build lokal sebelum rilis.

## Alternatives considered

1. **Kembali ke paket npm.** Ditolak: versinya tegas, tetapi mengembalikan siklus rilis dan bump yang dihapus ADR 0003.
2. **Menyimpan versi lama registry di server.** Ditolak: riwayat git tiap aplikasi sudah menyimpan salinan lamanya.
3. **Cukup `shadcn add --diff`.** Ditolak: menampilkan perbedaan, tetapi tidak bisa membedakan salinan tertinggal dari salinan yang disunting.

## Consequences

- Positif: salinan yang disunting atau tertinggal terdeteksi, dan suntingan lokal tidak ditimpa tanpa diminta per item (`--overwrite`).
- Negatif: tiap aplikasi memegang satu skrip dan satu lock file yang harus di-commit.
- Negatif: alat mengandaikan alias `@/` menunjuk ke `src/`.
- Versi shadcn di skrip hanya diganti setelah `adopt` dijalankan pada salinan bersih tiap aplikasi.
