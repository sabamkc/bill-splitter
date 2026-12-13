import { describe, expect, it } from 'vitest'
import { toCents } from './money'
import { MAX_PEOPLE, MAX_TIP_PERCENT, splitBill } from './splitBill'

describe('splitBill', () => {
  it('splits evenly when the total divides exactly', () => {
    const result = splitBill({ billCents: toCents(3000), tipPercent: 0, people: 3 })

    expect(result).toEqual({ tipCents: 0, totalCents: 3000, shares: [1000, 1000, 1000] })
  })

  it('gives leftover cents to the first people', () => {
    const result = splitBill({ billCents: toCents(1000), tipPercent: 0, people: 3 })

    expect(result.shares).toEqual([334, 333, 333])
  })

  it('rounds the tip half up to the nearest cent', () => {
    // 45.50 x 15% = 6.825, which rounds up to 6.83
    const result = splitBill({ billCents: toCents(4550), tipPercent: 15, people: 1 })

    expect(result.tipCents).toBe(683)
    expect(result.totalCents).toBe(5233)
  })

  it('handles a 100 percent tip', () => {
    // 45.50 + 100% tip = 91.00, which is a single share
    const result = splitBill({ billCents: toCents(4550), tipPercent: 100, people: 1 })

    expect(result.tipCents).toBe(4550)
    expect(result.totalCents).toBe(9100)
    expect(result.shares).toEqual([9100])
  })

  it('returns one share equal to the total for a single person', () => {
    // 12.34 + 10% tip (1.234 rounds to 1.23) = 13.57
    const result = splitBill({ billCents: toCents(1234), tipPercent: 10, people: 1 })

    expect(result.shares).toEqual([1357])
  })

  it('always sums to the exact total, with shares differing by at most one cent', () => {
    for (let billCents = 0; billCents <= 2000; billCents += 37) {
      for (let tipPercent = 0; tipPercent <= MAX_TIP_PERCENT; tipPercent += 5) {
        for (let people = 1; people <= MAX_PEOPLE; people += 1) {
          const { totalCents, shares } = splitBill({
            billCents: toCents(billCents),
            tipPercent,
            people,
          })
          const sum = shares.reduce((acc, share) => acc + share, 0)
          const spread = Math.max(...shares) - Math.min(...shares)

          expect(shares).toHaveLength(people)
          expect(sum).toBe(totalCents)
          expect(spread).toBeLessThanOrEqual(1)
        }
      }
    }
  })

  it.each([0, -1, 51, 2.5, Number.NaN])('rejects %s people', (people) => {
    expect(() => splitBill({ billCents: toCents(100), tipPercent: 0, people })).toThrow(RangeError)
  })

  it.each([-1, 101, 15.5])('rejects tip of %s percent', (tipPercent) => {
    expect(() => splitBill({ billCents: toCents(100), tipPercent, people: 2 })).toThrow(RangeError)
  })
})
