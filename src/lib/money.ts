/**
 * Money is stored as an integer number of cents. Binary floating point cannot
 * represent most decimal amounts exactly (0.1 + 0.2 !== 0.3), so dollar values
 * are never used in arithmetic.
 *
 * The brand stops a plain `number` (for example a percentage) being passed
 * where an amount is expected. Use `toCents` to create one.
 */
export type Cents = number & { readonly __brand: 'Cents' }

/** Validates an integer number of cents and brands it. Throws if it is not a safe integer. */
export function toCents(value: number): Cents {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError(`Cents must be a safe integer, received ${String(value)}`)
  }
  return value as Cents
}

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

/** Formats cents for display, for example 5233 -> "$52.33". */
export function formatCents(cents: Cents): string {
  return usdFormatter.format(cents / 100)
}
