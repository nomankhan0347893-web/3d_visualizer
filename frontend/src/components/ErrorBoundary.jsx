import React from 'react';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)] text-[var(--color-on-surface)] p-6">
          <div className="glass-card max-w-md w-full p-10 flex flex-col items-center text-center border-[var(--color-error)]/30 rounded-[var(--radius-xl)] shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-error)]/10 to-transparent pointer-events-none"></div>
            <ExclamationTriangleIcon className="w-16 h-16 text-[var(--color-error)] mb-6 animate-pulse" />
            <h1 className="text-2xl font-bold mb-4 text-[var(--color-error)]">Application Error</h1>
            <p className="text-[var(--color-on-surface-variant)] mb-8">
              We've encountered an unexpected issue. Please try refreshing the page or navigating back home.
            </p>
            <div className="flex gap-4">
              <button onClick={() => window.location.reload()} className="glass-pill px-6 py-2 rounded-full font-bold hover:bg-[var(--color-error)] hover:text-black transition-colors">
                Refresh
              </button>
              <button onClick={() => window.location.href = '/'} className="glass-pill px-6 py-2 rounded-full font-bold hover:bg-white hover:text-black transition-colors">
                Go Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
