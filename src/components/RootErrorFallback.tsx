import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { hasError: boolean }

/** Outermost boundary — no Chakra dependency if the provider itself fails. */
export class RootErrorFallback extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Root error:', error, info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div
        style={{
          minHeight: '100dvh',
          display: 'grid',
          placeItems: 'center',
          padding: '2rem',
          fontFamily: 'system-ui, sans-serif',
          background: '#F7F3E8',
          color: '#0F1A14',
          textAlign: 'center',
        }}
      >
        <div>
          <h1 style={{ color: '#0B3022', marginBottom: '0.75rem' }}>Something went wrong</h1>
          <p style={{ marginBottom: '1.5rem', color: '#3d4f44' }}>Please refresh the page.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              background: '#C9A227',
              color: '#0B3022',
              border: 'none',
              padding: '0.75rem 1.25rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Refresh
          </button>
        </div>
      </div>
    )
  }
}
