import React,{useEffect,useState} from 'react';
import {Footer,Hero,Icon,PanelHeading} from './Chrome.jsx';

export default function Legacy({ui}) {
  const {t}=ui;
  const [query,setQuery]=useState('');
  const [request,setRequest]=useState(null);
  const [response,setResponse]=useState(null);
  useEffect(()=>{
    if(!request) return;
    const controller=new AbortController();
    const url=new URL(import.meta.env.VITE_TRASH_API_URL||'/trash',location.origin);
    url.searchParams.set('name',request.q);
    fetch(url,{signal:controller.signal}).then(async res=>{
      if(!res.ok) throw Error('legacy');
      const body=await res.json();
      if(!controller.signal.aborted) setResponse({request,body});
    }).catch(e=>{if(e.name!=='AbortError'&&!controller.signal.aborted)setResponse({request,error:true});});
    return ()=>controller.abort();
  },[request]);
  const live=response?.request===request?response:null;
  return <main id="main" className="wt-wrap wt-main">
    <Hero eyebrow={t.archiveEyebrow} title={t.archiveTitle} description={t.archiveIntro} icon="file"/>
    <section className="wt-panel wt-archive">
      <PanelHeading icon="search" title={t.lookup}>{t.archiveHint}</PanelHeading>
      <form className="wt-search" onSubmit={e=>{e.preventDefault();if(query.trim())setRequest({q:query.trim()});}}>
        <label>{t.item}<input value={query} onChange={e=>{setQuery(e.target.value);setRequest(null);}} required maxLength={200} placeholder={t.archivePlaceholder}/></label>
        <button type="submit" className="wt-primary" disabled={!query.trim()}><Icon name="search" size={18}/>{t.search}</button>
      </form>
      <div className="wt-result-stack" aria-live="polite" aria-busy={Boolean(request&&!live)}>
        {request&&!live&&<p>{t.pending}</p>}
        {live?.error&&<p role="alert">{t.failed}</p>}
        {live?.body&&<article className="wt-result">
          <h3>{t.archiveResult}</h3><p lang={live.body.content?'zh-CN':undefined}>{live.body.content||t.archiveEmpty}</p>
        </article>}
      </div>
    </section>
    <Footer t={t}/>
  </main>;
}
