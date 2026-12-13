import { toCents, type Cents } from './money'

/** Up to 7 whole-dollar digits, with an optional fraction of 1 or 2 digits. */
const AMOUNT_PATTERN = /^(\d{1,7})(?:\.(\d{1,2}))?$/

export type AmountError = 'empty' | 'invalid' | 'zero'

export type ParsedAmount = { ok: true; cents: Cents } | { ok: false; error: AmountError }

/**
 * Parses user-typed text such as "45", "45.5" or "45.50" into cents.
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
