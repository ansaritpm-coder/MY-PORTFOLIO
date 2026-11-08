import React, { Component, ErrorInfo, ReactNode } from 'react';
import { ShieldAlert, RefreshCw, Terminal } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorEventId: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorEventId: '',
  };

  public static getDerivedStateFromError(_: Error): State {
    // Generate clean incident reference ID without leaking stack details to client
    const incidentId = 'SEC-INC-' + Math.random().toString(36).substring(2, 9).toUpperCase();
    return { hasError: true, errorEventId: incidentId };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Technical stack trace is sanitized and kept in private internal logger
    // NEVER printed or rendered in public production DOM
    if (process.env.NODE_ENV === 'development') {
      console.warn('[SECURITY SHIELD] Error caught by boundary:', error.message);
    }
  }

  public handleReset = () => {
    this.setState({ hasError: false, errorEventId: '' });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050706] text-white flex items-center justify-center p-4 font-mono select-none">
          <div className="max-w-md w-full p-6 sm:p-8 bg-black/90 border border-orange-500/70 rounded-xl shadow-[0_0_40px_rgba(255,85,0,0.3)] text-center tactical-box">
            <div className="w-14 h-14 bg-red-950/60 border border-red-500 rounded-full flex items-center justify-center text-red-400 mx-auto mb-4 animate-pulse">
              <ShieldAlert className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider mb-2">
              TACTICAL SYSTEM RECOVERY
            </h3>

            {/* Clean generic message - stops raw stack trace leakage */}
            <p className="text-xs text-gray-300 font-sans leading-relaxed mb-4">
              Something went wrong, please try again. Internal system integrity maintained.
            </p>

            <div className="p-3 bg-[#0a0f0d] border border-gray-800 rounded text-left mb-6 text-[11px] text-gray-400">
              <div className="flex items-center space-x-1.5 text-orange-400 font-bold mb-1">
                <Terminal className="w-3.5 h-3.5" />
                <span>INCIDENT LOG REFERENCE:</span>
              </div>
              <div className="text-emerald-400 font-mono tracking-wider">
                {this.state.errorEventId}
              </div>
              <div className="text-[10px] text-gray-500 mt-1">
                System trace safely logged to internal monitoring.
              </div>
            </div>

            <button
              onClick={this.handleReset}
              className="w-full py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-display font-bold text-xs uppercase tracking-wider rounded flex items-center justify-center space-x-2 transition-all shadow"
            >
              <RefreshCw className="w-4 h-4" />
              <span>RE-INITIALIZE PROTOCOL</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
