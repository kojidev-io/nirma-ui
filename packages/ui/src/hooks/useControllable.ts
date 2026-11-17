import { useCallback, useRef, useState } from "react";

/**
 * Pola controlled / uncontrolled yang konsisten untuk seluruh komponen.
 *
 * - Jika `value` diisi (bukan undefined) → controlled: state dikelola parent.
 * - Jika tidak → uncontrolled: state internal diawali `defaultValue`.
 * - `onChange` selalu dipanggil saat nilai berubah, di kedua mode.
 */
export function useControllable<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (next: T) => void
): [T, (next: T) => void] {
  const [internal, setInternal] = useState<T>(defaultValue);
  const isControlled = value !== undefined;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const controlledRef = useRef(isControlled);
  controlledRef.current = isControlled;

  const setValue = useCallback((next: T) => {
    if (!controlledRef.current) setInternal(next);
    onChangeRef.current?.(next);
  }, []);

  return [isControlled ? (value as T) : internal, setValue];
}
