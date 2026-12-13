import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorBoundary } from './ErrorBoundary'

function AlwaysThrows(): never {
  throw new Error('Simulated rendering failure')
}

describe('ErrorBoundary', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders its children when nothing fails', () => {
    render(
      <ErrorBoundary>
        <p>All good</p>
      </ErrorBoundary>,
    )

    expect(screen.getByText('All good')).toBeInTheDocument()
  })

  it('shows a friendly message instead of crashing when a child throws', () => {
    // React logs caught errors to the console. Silence that so the test output stays clean.
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    render(
      <ErrorBoundary>
        <AlwaysThrows />
      </ErrorBoundary>,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong')
    expect(consoleSpy).toHaveBeenCalledWith(
      'Render error caught by ErrorBoundary',
      expect.objectContaining({ message: 'Simulated rendering failure' }),
      expect.any(String),
    )
  })
})
