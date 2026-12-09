/** The `clsx` surface the vendored menu needs, inlined so the browser bundle
 *  does not depend on a module the Harness loader does not provide. */
type ClassValue = string | number | null | undefined | false | Record<string, unknown> | readonly ClassValue[]

function append(out: string[], value: ClassValue): void {
  if (value === null || value === undefined || value === false || value === '') return
  if (typeof value === 'string' || typeof value === 'number') {
    out.push(String(value))
    return
  }
  if (Array.isArray(value)) {
    for (const item of value) append(out, item)
    return
  }
  for (const [key, on] of Object.entries(value)) if (on) out.push(key)
}

/** Join truthy class names. */
export default function clsx(...values: ClassValue[]): string {
  const out: string[] = []
  for (const value of values) append(out, value)
  return out.join(' ')
}
