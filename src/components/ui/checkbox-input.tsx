'use client'

import {
  forwardRef,
  useCallback,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type InputHTMLAttributes,
} from 'react'

import { cn } from '@/lib/utils'
import { Checkbox } from '@/components/ui/checkbox'
import { useNativeSync } from '@/hooks/use-native-sync'

export type CheckboxInputProps = InputHTMLAttributes<HTMLInputElement> & {
  /** Teks opsional di samping checkbox (tombol untuk memperluas target klik). */
  label?: string
}

/**
 * Checkbox Radix + input native tersembunyi untuk `register()` / POST form.
 * Nama `CheckboxInput` agar tidak bentrok dengan primitif `Checkbox`.
 */
export const CheckboxInput = forwardRef<HTMLInputElement, CheckboxInputProps>(
  function CheckboxInput(
    {
      label,
      className,
      onChange,
      onBlur,
      checked,
      defaultChecked,
      disabled,
      id,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...props
    },
    ref
  ) {
    const generatedId = useId()
    const checkboxId = id ?? generatedId
    const inputRef = useRef<HTMLInputElement | null>(null)
    const isControlled = checked !== undefined
    const [uncontrolled, setUncontrolled] = useState(Boolean(defaultChecked))
    const isChecked = isControlled ? Boolean(checked) : uncontrolled

    const setRefs = useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    const syncFromNative = useCallback(() => {
      if (inputRef.current) setUncontrolled(inputRef.current.checked)
    }, [])
    useNativeSync(inputRef, 'checked', !isControlled, syncFromNative)

    const setChecked = (next: boolean) => {
      const el = inputRef.current
      if (!el) return
      el.checked = next
      if (!isControlled) setUncontrolled(next)
      onChange?.({
        target: el,
        currentTarget: el,
      } as ChangeEvent<HTMLInputElement>)
    }

    const notifyBlur = () => {
      if (!inputRef.current) return
      onBlur?.({
        target: inputRef.current,
        currentTarget: inputRef.current,
      } as FocusEvent<HTMLInputElement>)
    }

    return (
      <div className="inline-flex items-center gap-2 text-body-sm text-content-primary">
        <input
          type="checkbox"
          {...props}
          ref={setRefs}
          {...(isControlled
            ? {
                checked: Boolean(checked),
                readOnly: true,
                onChange: () => {
                  /* driven by visual Checkbox */
                },
              }
            : {
                defaultChecked,
                onChange: (event: ChangeEvent<HTMLInputElement>) => {
                  setUncontrolled(event.target.checked)
                  onChange?.(event)
                },
              })}
          disabled={disabled}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
        />
        <Checkbox
          id={checkboxId}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid}
          onBlur={notifyBlur}
          checked={isChecked}
          disabled={disabled}
          className={cn(className)}
          onCheckedChange={(next: boolean | 'indeterminate') => setChecked(next === true)}
        />
        {label ? (
          <label
            htmlFor={checkboxId}
            className={cn('cursor-pointer', disabled && 'cursor-not-allowed opacity-50')}
          >
            {label}
          </label>
        ) : null}
      </div>
    )
  }
)
