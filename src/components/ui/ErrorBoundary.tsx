import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div style={{
          minHeight: '100vh',
          backgroundColor: '#f4f1ea',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: '"Instrument Sans", sans-serif',
          padding: 24,
          textAlign: 'center',
        }}>
          <h1 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 36, color: '#1a1a1a', marginBottom: 16 }}>
            Something went wrong
          </h1>
          <p style={{ color: '#655e53', marginBottom: 24, maxWidth: 400 }}>
            We encountered an unexpected error. Please try refreshing the page.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              backgroundColor: '#1a1a1a',
              color: '#f4f1ea',
              border: 'none',
              padding: '12px 32px',
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '0.03em',
              textTransform: 'uppercase' as const,
              borderRadius: 64,
              cursor: 'pointer',
            }}
          >
            Refresh Page
          </button>
          <a
            href="/"
            style={{
              marginTop: 16,
              color: '#987000',
              fontSize: 13,
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            Return Home
          </a>
        </div>
      );
    }

    return this.props.children;
  }
}
