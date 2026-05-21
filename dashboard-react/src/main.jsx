import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { DashboardErrorBoundary } from './components/DashboardErrorBoundary.jsx';

const root = document.getElementById('namaa-react-dashboard-root');

if (root) {
  try {
    createRoot(root).render(
      <React.StrictMode>
        <DashboardErrorBoundary>
          <App />
        </DashboardErrorBoundary>
      </React.StrictMode>
    );
  } catch (error) {
    console.error('[Namaa] React dashboard boot failed', error);
    window.NAMAA_REACT_DASHBOARD_ERROR?.(error);
  }
}
