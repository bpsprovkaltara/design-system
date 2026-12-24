import { useLayoutEffect, type RefObject } from 'react'

/**
 * Memberi tahu `onSync` setiap kali properti native (`value`/`checked`) ditulis dari
 * luar React (`register()`, `reset()`, dan `setValue()` react-hook-form) atau
 * form-nya di-reset. Penulisan seperti itu tidak memicu event DOM apa pun.
 */
export function useNativeSync<K extends 'value' | 'checked'>(
  ref: RefObject<(HTMLElement & Record<K, unknown>) | null>,
  key: K,
  enabled: boolean,
  onSync: () => void
) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!enabled || !el) return
    onSync()

    // React memasang pelacak `value`/`checked` sendiri pada node input; pakai itu bila ada.
    const own = Object.getOwnPropertyDescriptor(el, key)
    const base = own ?? Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), key)
    if (!base?.get || !base.set) return
    Object.defineProperty(el, key, {
      configurable: true,
      enumerable: base.enumerable,
      get: () => base.get!.call(el),
      set: (next) => {
        base.set!.call(el, next)
        onSync()
      },
    })

    // Event `reset` terjadi sebelum nilai kembali ke default.
    const form = (el as unknown as HTMLInputElement).form
    const handleReset = () => queueMicrotask(onSync)
    form?.addEventListener('reset', handleReset)
    return () => {
      form?.removeEventListener('reset', handleReset)
      if (own) Object.defineProperty(el, key, own)
      else delete (el as Partial<Record<K, unknown>>)[key]
    }
  }, [ref, key, enabled, onSync])
}
