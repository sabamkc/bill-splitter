import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'

// Replace the calculator with one that always crashes, to check the error boundary in the app.
vi.mock('./components/BillSplitter', () => ({
  BillSplitter: (): never => {
    throw new Error('Simulated calculator failure')
  },
}))

describe('App error handling', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('keeps the page heading and shows a message when the calculator crashes', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)

    render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: 'Bill Splitter' })).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong')
  })
})
