import React from 'react';

export class DashboardErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    try {
      document.body?.classList.add('namaa-react-dashboard-mounted');
      document.body?.classList.remove('namaa-react-dashboard-fallback');
      window.NAMAA_REACT_DASHBOARD_ERROR_DETAIL = {
        message: error?.message || String(error || 'Unknown dashboard error'),
        stack: error?.stack || '',
        componentStack: info?.componentStack || ''
      };
      console.error('[Namaa] React dashboard render error', error, info);
    } catch {}
  }

  render() {
    if (this.state.error) {
      const message = this.state.error?.message || 'Unknown dashboard error';
      return (
        <section className="nd-error-boundary" role="alert" dir="ltr">
          <div>
            <strong>Namaa dashboard needs a refresh</strong>
            <span>The React workspace loaded, but one dashboard component failed before rendering.</span>
            <small>{message}</small>
            <button type="button" onClick={() => window.location.reload()}>Reload dashboard</button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
