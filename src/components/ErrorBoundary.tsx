import React from 'react';

interface Props {
    children: React.ReactNode;
}

interface State {
    error: Error | null;
}

// Catches render errors in one lab so the rest of the app (sidebar, other labs) keeps working.
// The parent gives this boundary a key per view, so navigating away resets it.
export class ErrorBoundary extends React.Component<Props, State> {
    state: State = { error: null };

    static getDerivedStateFromError(error: Error): State {
        return { error };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo) {
        console.error('Lab render error:', error, info.componentStack);
    }

    private reset = () => this.setState({ error: null });

    render() {
        if (!this.state.error) return this.props.children;

        return (
            <div className="p-8 max-w-2xl mx-auto">
                <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900 space-y-4">
                    <h2 className="text-xl font-bold">This lab hit an error</h2>
                    <p className="text-sm">
                        Pick another module from the sidebar, or try this one again.
                    </p>
                    <pre className="text-xs whitespace-pre-wrap break-words bg-white/70 rounded-lg p-3 max-h-40 overflow-auto">
                        {this.state.error.message}
                    </pre>
                    <button
                        type="button"
                        onClick={this.reset}
                        className="px-4 py-2 rounded-lg bg-red-700 text-white text-sm font-semibold hover:bg-red-800"
                    >
                        Try again
                    </button>
                </div>
            </div>
        );
    }
}

export default ErrorBoundary;
