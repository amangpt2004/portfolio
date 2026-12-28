import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    // Error handled gracefully by fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="mx-auto my-8 max-w-[57rem] px-4">
            <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.35)] p-6 text-center text-sm text-[hsl(var(--muted-foreground))]">
              <p className="font-medium text-[hsl(var(--foreground))]">
                This interactive section could not be loaded.
              </p>
              <p className="mt-1 text-xs">
                Please refresh the page or check that WebGL is enabled in your browser.
              </p>
            </div>
          </div>
        )
      )
    }

    return this.props.children
  }
}
