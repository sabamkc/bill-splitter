import { toCents, type Cents } from './money'

/** Up to 7 whole-dollar digits, then an optional decimal point with up to 2 fraction digits. */
const AMOUNT_PATTERN = /^(\d{1,7})(?:\.(\d{0,2}))?$/

export type AmountError = 'empty' | 'invalid' | 'zero'

/** The `ok` variant always carries `cents > 0`. Zero is reported as the 'zero' error instead. */
export type ParsedAmount = { ok: true; cents: Cents } | { ok: false; error: AmountError }

/**
 * Parses user-typed text such as "45", "45.5", "45.50" or "45." into cents.
 * A trailing decimal point is accepted so users can type through it.
 * Rejects negatives, thousands separators and more than two decimal places
 * rather than guessing what the user meant.
 */
export function parseAmount(input: string): ParsedAmount {
  const text = input.trim()
  if (text === '') {
    return { ok: false, error: 'empty' }
  }

  const match = AMOUNT_PATTERN.exec(text)
  if (match === null) {
    return { ok: false, error: 'invalid' }
  }

  const [, dollars = '0', fraction = ''] = match
  const cents = Number(dollars) * 100 + Number(fraction.padEnd(2, '0'))
  if (cents === 0) {
    return { ok: false, error: 'zero' }
  }

  return { ok: true, cents: toCents(cents) }
}
