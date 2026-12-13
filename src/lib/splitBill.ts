import { toCents, type Cents } from './money'

export const MAX_PEOPLE = 50
export const MAX_TIP_PERCENT = 100

export interface SplitInput {
  /** Bill before tip, in cents. */
  billCents: Cents
  /** Whole-number tip percentage, from 0 to 100. */
  tipPercent: number
  /** Whole number of people sharing the bill, from 1 to 50. */
  people: number
}

export interface SplitResult {
  readonly tipCents: Cents
  readonly totalCents: Cents
  /** One entry per person. Entries differ by at most one cent and sum to `totalCents`. */
  readonly shares: readonly Cents[]
}

/**
 * Splits a bill, plus tip, across several people.
 *
 * - The tip is rounded half up to the nearest cent.
 * - The total is divided into whole-cent shares. Leftover cents go to the first people,
 *   so the shares always add up to the exact total.
 *
 * Throws a RangeError for values outside the documented bounds. The UI validates input
 * before calling this, so a throw means a programming error, not bad user input.
 */
export function splitBill({ billCents, tipPercent, people }: SplitInput): SplitResult {
  if (!Number.isInteger(tipPercent) || tipPercent < 0 || tipPercent > MAX_TIP_PERCENT) {
    throw new RangeError(`tipPercent must be an integer from 0 to ${String(MAX_TIP_PERCENT)}`)
  }
  if (!Number.isInteger(people) || people < 1 || people > MAX_PEOPLE) {
    throw new RangeError(`people must be an integer from 1 to ${String(MAX_PEOPLE)}`)
  }

  const tipCents = toCents(Math.round((billCents * tipPercent) / 100))
  const totalCents = toCents(billCents + tipCents)

  const baseShare = Math.floor(totalCents / people)
  const leftoverCents = totalCents % people
  const shares = Array.from({ length: people }, (_, index) =>
    toCents(baseShare + (index < leftoverCents ? 1 : 0)),
  )

  return { tipCents, totalCents, shares }
}
