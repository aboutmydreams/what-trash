import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Guide from './guide/Guide.jsx';
import BackendPreview from './guide/BackendPreview.jsx';

createRoot(document.getElementById('root')).render(
  new URL(location.href).searchParams.get('view') === 'backend' ? <BackendPreview /> : <Guide />
);
