import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

/**
 * Stops a rendering error from blanking the whole page and shows a plain message instead.
 * The error and its component stack are logged to the console. When an error-reporting service
 * is added (for example Sentry), send them from `componentDidCatch`. Do not send user-entered
 * amounts to any reporting service.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Render error caught by ErrorBoundary', error, info.componentStack)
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
