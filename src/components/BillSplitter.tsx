import { useId, useState } from 'react'
import { formatCents } from '../lib/money'
import { parseAmount, type ParsedAmount } from '../lib/parseAmount'
import { MAX_PEOPLE, MAX_TIP_PERCENT, splitBill } from '../lib/splitBill'

const DEFAULT_TIP_PERCENT = '15'
const DEFAULT_PEOPLE = '2'

const AMOUNT_ERROR_MESSAGES = {
  invalid:
    'Enter digits only, such as 45 or 45.50: up to 7 whole-dollar digits and at most 2 decimal places.',
  zero: 'The bill must be more than $0.00.',
} as const

const TIP_ERROR = `Enter a whole number from 0 to ${String(MAX_TIP_PERCENT)}.`
const PEOPLE_ERROR = `Enter a whole number from 1 to ${String(MAX_PEOPLE)}.`

/** Returns the message to show for a bad amount, or null while the field is empty or valid. */
function amountErrorMessage(result: ParsedAmount): string | null {
  if (result.ok || result.error === 'empty') {
    return null
  }
  return AMOUNT_ERROR_MESSAGES[result.error]
}

/** Returns the number if the text is a whole number within [min, max], otherwise null. */
function parseWholeNumber(text: string, min: number, max: number): number | null {
  const trimmed = text.trim()
  if (!/^\d+$/.test(trimmed)) {
    return null
  }
  const value = Number(trimmed)
  return value >= min && value <= max ? value : null
}

export function BillSplitter() {
  const headingId = useId()
  const billId = useId()
  const billErrorId = useId()
  const tipId = useId()
  const tipErrorId = useId()
  const peopleId = useId()
  const peopleErrorId = useId()

  const [billText, setBillText] = useState('')
  const [tipText, setTipText] = useState(DEFAULT_TIP_PERCENT)
  const [peopleText, setPeopleText] = useState(DEFAULT_PEOPLE)

  const bill = parseAmount(billText)
  const tipPercent = parseWholeNumber(tipText, 0, MAX_TIP_PERCENT)
  const people = parseWholeNumber(peopleText, 1, MAX_PEOPLE)

  const billError = amountErrorMessage(bill)
  const tipError = tipPercent === null ? TIP_ERROR : null
  const peopleError = people === null ? PEOPLE_ERROR : null

  const result =
    bill.ok && tipPercent !== null && people !== null
      ? splitBill({ billCents: bill.cents, tipPercent, people })
      : null

  // Only say "enter a bill" when the bill is empty. Otherwise point at the field that needs fixing.
  const idleMessage =
    billText.trim() === ''
      ? 'Enter a bill amount to see the split.'
      : 'Fix the highlighted fields to see the split.'

  return (
    <section className="card" aria-labelledby={headingId}>
      <h2 id={headingId}>Split the bill</h2>

      <fieldset>
        <legend>Bill details</legend>

        <div className="field">
          <label htmlFor={billId}>Bill amount (USD)</label>
          <input
            id={billId}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="45.50"
            value={billText}
            onChange={(event) => {
              setBillText(event.target.value)
            }}
            aria-invalid={billError !== null}
            aria-describedby={billError !== null ? billErrorId : undefined}
          />
          {billError !== null && (
            <p id={billErrorId} className="error" role="alert">
              {billError}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor={tipId}>Tip (%)</label>
          <input
            id={tipId}
            type="number"
            inputMode="numeric"
            min={0}
            max={MAX_TIP_PERCENT}
            step={1}
            value={tipText}
            onChange={(event) => {
              setTipText(event.target.value)
            }}
            aria-invalid={tipError !== null}
            aria-describedby={tipError !== null ? tipErrorId : undefined}
          />
          {tipError !== null && (
            <p id={tipErrorId} className="error" role="alert">
              {tipError}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor={peopleId}>Number of people</label>
          <input
            id={peopleId}
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_PEOPLE}
            step={1}
            value={peopleText}
            onChange={(event) => {
              setPeopleText(event.target.value)
            }}
            aria-invalid={peopleError !== null}
            aria-describedby={peopleError !== null ? peopleErrorId : undefined}
          />
          {peopleError !== null && (
            <p id={peopleErrorId} className="error" role="alert">
              {peopleError}
            </p>
          )}
        </div>
      </fieldset>

      <div className="results" aria-live="polite">
        {result !== null ? (
          <>
            <dl className="summary">
              <div>
                <dt>Tip</dt>
                <dd>{formatCents(result.tipCents)}</dd>
              </div>
              <div>
                <dt>Total</dt>
                <dd>{formatCents(result.totalCents)}</dd>
              </div>
            </dl>
            <h3>Each person pays</h3>
            <ol className="shares">
              {result.shares.map((share, index) => (
                <li key={index}>
                  Person {index + 1}: {formatCents(share)}
                </li>
              ))}
            </ol>
          </>
        ) : (
          <p>{idleMessage}</p>
        )}
      </div>
    </section>
  )
}
