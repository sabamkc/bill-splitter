import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

/**
 * Stops a rendering error from blanking the whole page. Shows a plain message instead.
 * Send `componentDidCatch` to your error-reporting service (for example Sentry) when you
 * add one. Never include user-entered amounts in reports.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unhandled error in the UI', error.name, info.componentStack)
  }

  override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <p className="error" role="alert">
          Something went wrong. Please reload the page.
        </p>
      )
    }
    return this.props.children
  }
}
