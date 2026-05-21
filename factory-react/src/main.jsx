import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/factory.css';

const root = document.getElementById('namaa-react-factory-root');
if (root) {
  createRoot(root).render(<App />);
}
