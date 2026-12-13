import { BillSplitter } from './components/BillSplitter'
import { ErrorBoundary } from './components/ErrorBoundary'

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="site-header">
        <h1>Bill Splitter</h1>
        <p>Split a bill fairly, down to the cent.</p>
      </header>

      <main id="main" tabIndex={-1}>
        <ErrorBoundary>
          <BillSplitter />
        </ErrorBoundary>
      </main>

      <footer className="site-footer">
        <p>Amounts are in USD. Shares may differ by one cent so the total is exact.</p>
      </footer>
    </>
  )
}
