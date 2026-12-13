/**
 * Money is stored as an integer number of cents. Binary floating point cannot
 * represent most decimal amounts exactly (0.1 + 0.2 !== 0.3), so amounts are never added,
 * split or compared as dollars. Dollars appear only in `formatCents`, for display.
 *
 * The brand stops a plain `number` (for example a percentage) being passed
 * where an amount is expected. Use `toCents` to create one.
 */
export type Cents = number & { readonly __brand: 'Cents' }

/**
 * The only way to create a Cents value. Accepts whole, non-negative, safe integers
 * and throws a RangeError for anything else.
 */
export function toCents(value: number): Cents {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError(`Cents must be a non-negative safe integer, received ${String(value)}`)
  }
  // The single type assertion in the codebase. The value was validated just above.
  // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- brand creation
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
