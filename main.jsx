import React from 'react';
import { createRoot } from 'react-dom/client';
import WorkDashboard from './app.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WorkDashboard />
  </React.StrictMode>
);
