import { describe, expect, it } from 'vitest'
import { parseAmount } from './parseAmount'

describe('parseAmount', () => {
  it.each([
    ['45', 4500],
    ['45.5', 4550],
    ['45.50', 4550],
    ['0.01', 1],
    ['  12.34  ', 1234],
    ['9999999.99', 999_999_999],
  ])('parses "%s" as %i cents', (input, cents) => {
    expect(parseAmount(input)).toEqual({ ok: true, cents })
  })

  it.each([
    ['', 'empty'],
    ['   ', 'empty'],
    ['0', 'zero'],
    ['0.00', 'zero'],
    ['-5', 'invalid'],
    ['12.345', 'invalid'],
    ['1,000', 'invalid'],
    ['10000000', 'invalid'],
    ['.5', 'invalid'],
    ['45.', 'invalid'],
    ['abc', 'invalid'],
  ])('rejects "%s" as %s', (input, error) => {
    expect(parseAmount(input)).toEqual({ ok: false, error })
  })
})
