import React, {lazy, Suspense, useEffect} from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Guide from './guide/Guide.jsx';
import BackendPreview from './guide/BackendPreview.jsx';
import {Header, useLocale} from './guide/Chrome.jsx';

const Legacy = lazy(() => import('./guide/Legacy.jsx'));
function App() {
  const ui = useLocale();
  const params=new URL(location.href).searchParams;
  const area=params.get('area');
  const view=params.get('view')==='backend'?'backend':area==='cn-legacy'?'legacy':'guide';
  useEffect(()=>{document.title='what-trash | '+ui.t[view];},[ui.t,view]);
  if (view==='backend') return <BackendPreview ui={ui}/>;
  if (view==='legacy') return <div className="wt-shell wt-shell-archive"><Header ui={ui} view="legacy"/><Suspense fallback={<p role="status">{ui.t.pending}</p>}><Legacy ui={ui}/></Suspense></div>;
  return <Guide ui={ui}/>;
}
createRoot(document.getElementById('root')).render(<App/>);
