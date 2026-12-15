import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected application error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage =
        'Something unexpected occurred while loading this view.';
      if (this.state.message.includes('Missing or insufficient permissions')) {
        friendlyMessage =
          'This action requires verified clinic administrator permissions.';
      }
      return (
        <div className="min-h-screen flex items-center justify-center px-6 py-16 bg-[var(--clinic-ivory)] text-[var(--clinic-ink)]">
          <div className="max-w-lg w-full border border-[var(--clinic-border)] bg-white/80 p-8 rounded-[var(--clinic-radius)]">
            <p className="text-xs tracking-wide text-[var(--clinic-sage)] mb-2">
              Dermatologi Center
            </p>
            <h1 className="font-heading text-2xl font-semibold mb-3">
              Unable to Complete Request
            </h1>
            <p className="text-sm text-[var(--clinic-muted)] mb-6">
              {friendlyMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.href = '/';
              }}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[var(--clinic-teal)] rounded-[var(--clinic-radius)] hover:opacity-90 transition-opacity cursor-pointer"
            >
              Return to Clinic Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
