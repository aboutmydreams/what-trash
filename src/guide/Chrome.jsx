import React, {useEffect, useState} from 'react';
import {copy, detectLocale, languages, LOCALE_KEY, resolveLocale} from './i18n.mjs';
import './guide.css';

function readPreference() {
  try { return localStorage.getItem(LOCALE_KEY); } catch { return null; }
}
function browserLanguages() {
  return navigator.languages?.length ? navigator.languages : [navigator.language];
}
export function useLocale() {
  const [manual,setManual] = useState(() => {
    const saved = readPreference();
    return Object.hasOwn(languages,saved) ? saved : '';
  });
  const [browser,setBrowser] = useState(() => detectLocale(browserLanguages()));
  useEffect(() => {
    const update = () => setBrowser(detectLocale(browserLanguages()));
    window.addEventListener('languagechange',update);
    return () => window.removeEventListener('languagechange',update);
  },[]);
  const locale = resolveLocale(manual,[browser]);
  useEffect(() => {
    document.documentElement.lang = locale;
  },[locale]);
  return {
    locale, t:copy[locale], manual,
    setLanguage(next) {
      if (next && !Object.hasOwn(languages,next)) return;
      setManual(next);
      try {
        if (next) localStorage.setItem(LOCALE_KEY,next);
        else localStorage.removeItem(LOCALE_KEY);
      } catch { /* works for this session when storage is disabled */ }
    }
  };
}

export function Icon({name,size=20}) {
  const paths={
    mark:<><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9m-4-15 8 4.5"/></>,
    globe:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></>,
    pin:<><path d="M20 10c0 5-8 10-8 10s-8-5-8-10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    search:<><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/></>,
    check:<path d="m5 12 4 4L19 6"/>,
    info:<><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.1"/></>,
    file:<><path d="M6 3h8l4 4v14H6zM14 3v5h4m-9 4h6m-6 4h6"/></>,
    terminal:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
export function Header({ui,view,area}) {
  const {t,manual,setLanguage}=ui;
  const guideHref=area && area!=='cn-legacy'?'?'+new URLSearchParams({area}):'/';
  const backendHref='?'+new URLSearchParams({view:'backend',...(area&&area!=='cn-legacy'?{area}:{})});
  return <>
    <a className="wt-skip" href="#main">{t.skip}</a>
    <header className="wt-top">
      <div className="wt-wrap wt-top-inner">
        <a className="wt-brand" href={guideHref}><span className="wt-brand-icon"><Icon name="mark"/></span>{t.brand}</a>
        <nav aria-label={t.nav} className="wt-nav">
          <a href={guideHref} aria-current={view==='guide'?'page':undefined}>{t.guide}</a>
          <a href={backendHref} aria-current={view==='backend'?'page':undefined}>{t.backend}</a>
          <a href="?area=cn-legacy" aria-current={view==='legacy'?'page':undefined}>{t.legacy}</a>
        </nav>
        <label className="wt-language"><Icon name="globe" size={17}/><span className="wt-sr">{t.chooseLanguage}</span>
          <select value={manual} onChange={e=>setLanguage(e.target.value)}>
            <option value="">{t.automatic}</option>
            {Object.entries(languages).map(([id,label])=><option key={id} value={id} lang={id}>{label}</option>)}
          </select>
        </label>
      </div>
    </header>
  </>;
}
export function Hero({eyebrow,title,description,children,icon='mark'}) {
  return <section className="wt-hero"><div>
    <div className="wt-kicker">{eyebrow}</div><h1>{title}</h1><p>{description}</p>
  </div>{children&&<div className="wt-coverage">{children}</div>}
  <div aria-hidden="true" className="wt-hero-orbit"><Icon name={icon} size={84}/></div></section>;
}
export function PanelHeading({icon,title,children}) {
  return <div className="wt-panel-heading"><span className="wt-panel-icon"><Icon name={icon}/></span>
    <div><h2>{title}</h2>{children&&<p>{children}</p>}</div></div>;
}
export function Footer({t}) {
  return <footer className="wt-foot"><p>{t.disclaimer}</p><a href="https://github.com/aboutmydreams/what-trash">{t.sourceCode}</a></footer>;
}
export function External({href,children}) {
  return href ? <a href={href} target="_blank" rel="noreferrer">{children}</a> : null;
}
