import React, { ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  public override state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public override render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 max-w-4xl mx-auto my-24 bg-red-50 border border-red-200 rounded-3xl text-red-900 relative z-50">
          <h2 className="text-2xl font-bold mb-4 font-serif">Something went wrong rendering this page</h2>
          <p className="mb-4 text-sm font-light">
            An unexpected error occurred. Below are the details to help diagnose the issue:
          </p>
          <pre className="bg-red-100/60 p-4 rounded-2xl text-xs overflow-auto font-mono max-h-96 border border-red-200/50 text-red-800 whitespace-pre-wrap">
            {this.state.error?.stack || this.state.error?.message}
          </pre>
          <div className="flex gap-4 mt-6">
            <button 
              className="bg-red-900 hover:bg-red-950 text-white px-6 py-3 rounded-xl font-bold text-sm transition-colors cursor-pointer"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </button>
            <button 
              className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-6 py-3 rounded-xl font-bold text-sm transition-colors cursor-pointer"
              onClick={() => { window.location.href = '/'; }}
            >
              Go to Homepage
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
