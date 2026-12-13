import { describe, expect, it } from 'vitest'
import { formatCents, toCents } from './money'

describe('toCents', () => {
  it('accepts a safe integer', () => {
    expect(toCents(5233)).toBe(5233)
  })

  it.each([-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1])(
    'rejects %s',
    (value) => {
      expect(() => toCents(value)).toThrow(RangeError)
    },
  )
})

describe('formatCents', () => {
  it.each([
    [0, '$0.00'],
    [1, '$0.01'],
    [5233, '$52.33'],
    [100000, '$1,000.00'],
  ])('formats %i cents as %s', (cents, expected) => {
    expect(formatCents(toCents(cents))).toBe(expected)
  })
})
