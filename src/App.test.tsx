import { render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import { App } from './App'
import indexHtml from '../index.html?raw'

describe('App', () => {
  it('renders the page heading, a skip link and the calculator', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: 'Bill Splitter' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute(
      'href',
      '#main',
    )
    // The skip link must point at the main landmark's id.
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
    expect(screen.getByRole('main')).toContainElement(
      screen.getByRole('heading', { level: 2, name: 'Split the bill' }),
    )
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<App />)

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })

  it('declares the document language and title in index.html', () => {
    // Document-level attributes sit outside the app container, so check the source file directly.
    const doc = new DOMParser().parseFromString(indexHtml, 'text/html')

    expect(doc.documentElement.lang).toBe('en')
    expect(doc.title).toBe('Bill Splitter')
  })
})
