import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import { BillSplitter } from './BillSplitter'

/** Runs axe on the rendered markup. Colour contrast is skipped because jsdom cannot compute it. */
async function expectNoAccessibilityViolations(container: HTMLElement): Promise<void> {
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  })
  expect(results.violations).toEqual([])
}

describe('BillSplitter', () => {
  it('asks for a bill amount before showing a split', () => {
    render(<BillSplitter />)

    expect(screen.getByText('Enter a bill amount to see the split.')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('splits the bill with tip and shows each share', async () => {
    const user = userEvent.setup()
    render(<BillSplitter />)

    await user.type(screen.getByLabelText('Bill amount (USD)'), '45.50')

    // 45.50 + 15% tip (6.825, rounded half up to 6.83) = 52.33.
    // Split two ways: 26.17 for the first person, 26.16 for the second.
    expect(screen.getByText('$6.83')).toBeInTheDocument()
    expect(screen.getByText('$52.33')).toBeInTheDocument()
    expect(screen.getByText('Person 1: $26.17')).toBeInTheDocument()
    expect(screen.getByText('Person 2: $26.16')).toBeInTheDocument()
  })

  it('updates the split when tip and number of people change', async () => {
    const user = userEvent.setup()
    render(<BillSplitter />)

    await user.type(screen.getByLabelText('Bill amount (USD)'), '100')
    await user.clear(screen.getByLabelText('Tip (%)'))
    await user.type(screen.getByLabelText('Tip (%)'), '20')
    await user.clear(screen.getByLabelText('Number of people'))
    await user.type(screen.getByLabelText('Number of people'), '4')

    // 100.00 + 20% = 120.00, split four ways = 30.00 each
    const shares = within(screen.getByRole('list'))
    expect(shares.getAllByRole('listitem')).toHaveLength(4)
    expect(shares.getAllByText(/\$30\.00$/)).toHaveLength(4)
  })

  it('links an invalid amount to its error message', async () => {
    const user = userEvent.setup()
    render(<BillSplitter />)

    const input = screen.getByLabelText('Bill amount (USD)')
    await user.type(input, '12.345')

    const alert = screen.getByRole('alert')
    expect(alert).toHaveTextContent('at most 2 decimal places')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', alert.id)
  })

  it('rejects a zero bill', async () => {
    const user = userEvent.setup()
    render(<BillSplitter />)

    await user.type(screen.getByLabelText('Bill amount (USD)'), '0')

    expect(screen.getByRole('alert')).toHaveTextContent('must be more than $0.00')
  })

  it('shows an error for a number of people outside 1 to 50', async () => {
    const user = userEvent.setup()
    render(<BillSplitter />)

    await user.clear(screen.getByLabelText('Number of people'))
    await user.type(screen.getByLabelText('Number of people'), '51')

    expect(screen.getByRole('alert')).toHaveTextContent('from 1 to 50')
    expect(screen.getByLabelText('Number of people')).toHaveAttribute('aria-invalid', 'true')
  })

  it('accepts a trailing decimal point while the user is still typing', async () => {
    const user = userEvent.setup()
    render(<BillSplitter />)

    await user.type(screen.getByLabelText('Bill amount (USD)'), '45.')

    // 45.00 + 15% tip = 51.75, split two ways: 25.88 and 25.87
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByText('$51.75')).toBeInTheDocument()
  })

  it('asks the user to fix the fields when a tip is missing', async () => {
    const user = userEvent.setup()
    render(<BillSplitter />)

    await user.type(screen.getByLabelText('Bill amount (USD)'), '45.50')
    await user.clear(screen.getByLabelText('Tip (%)'))

    expect(screen.getByRole('alert')).toHaveTextContent('from 0 to 100')
    expect(screen.getByText('Fix the highlighted fields to see the split.')).toBeInTheDocument()
    expect(screen.queryByText('$52.33')).not.toBeInTheDocument()
  })

  it('rejects a tip above 100 percent', async () => {
    const user = userEvent.setup()
    render(<BillSplitter />)

    const tip = screen.getByLabelText('Tip (%)')
    await user.clear(tip)
    await user.type(tip, '150')

    expect(screen.getByRole('alert')).toHaveTextContent('from 0 to 100')
    expect(tip).toHaveAttribute('aria-invalid', 'true')
  })

  it('accepts exactly 50 people and rejects 0', async () => {
    const user = userEvent.setup()
    render(<BillSplitter />)

    await user.type(screen.getByLabelText('Bill amount (USD)'), '100')
    const people = screen.getByLabelText('Number of people')
    await user.clear(people)
    await user.type(people, '50')

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(50)

    await user.clear(people)
    await user.type(people, '0')

    expect(screen.getByRole('alert')).toHaveTextContent('from 1 to 50')
  })

  it('has no accessibility violations while an error is shown', async () => {
    const user = userEvent.setup()
    const { container } = render(<BillSplitter />)

    await user.type(screen.getByLabelText('Bill amount (USD)'), '12.345')

    expect(screen.getByRole('alert')).toBeInTheDocument()
    await expectNoAccessibilityViolations(container)
  })

  it('has no accessibility violations in its initial state', async () => {
    const { container } = render(<BillSplitter />)

    await expectNoAccessibilityViolations(container)
  })

  it('has no accessibility violations once a result is shown', async () => {
    const user = userEvent.setup()
    const { container } = render(<BillSplitter />)

    await user.type(screen.getByLabelText('Bill amount (USD)'), '45.50')

    expect(screen.getByRole('heading', { name: 'Each person pays' })).toBeInTheDocument()
    await expectNoAccessibilityViolations(container)
  })
})
