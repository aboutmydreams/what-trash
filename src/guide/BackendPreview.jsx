import React,{useEffect,useRef,useState} from 'react';
import {catalogue} from './catalogue.mjs';
import {areaName,groupName,localRule} from './localized-data.mjs';
import {External,Footer,Header,Hero,Icon,PanelHeading} from './Chrome.jsx';

const examples=[
  ['jp-yokohama','空饮料罐','exCan'],
  ['jp-osaka','空饮料罐','exOsaka'],
  ['jp-yokohama','厚紙','exImport'],
  ['jp-nagoya','unlisted test item','exUnknown'],
  ['jp-yokohama','缶','exAmbiguous'],
];
const areas=catalogue.groups.flatMap(g=>g.areas).filter(a=>!a.legacy);
export default function BackendPreview({ui}) {
  const {t,locale}=ui;
  const [data,setData]=useState(null);
  const [area,setArea]=useState(()=>{
    const id=new URL(location.href).searchParams.get('area');
    return areas.some(a=>a.id===id)?id:'jp-yokohama';
  });
  const [query,setQuery]=useState('');
  const [request,setRequest]=useState(null);
  const [answer,setAnswer]=useState(null);
  const [regionsError,setRegionsError]=useState(false);
  const [error,setError]=useState(false);
  const [busy,setBusy]=useState(false);
  const reqRef=useRef(null);
  useEffect(()=>{
    const controller=new AbortController();
    fetch('/api/regions',{signal:controller.signal}).then(async res=>{
      if(!res.ok) throw Error('regions');
      setData(await res.json());
    }).catch(e=>{if(e.name!=='AbortError')setRegionsError(true);});
    return ()=>{controller.abort(); reqRef.current?.abort();};
  },[]);
  async function run(id=area,input=query) {
    if(!data||!input.trim()) return;
    reqRef.current?.abort();
    const controller=new AbortController();
    reqRef.current=controller;
    setArea(id);setQuery(input);setBusy(true);setError(false);setAnswer(null);
    const path='/api/lookup?'+new URLSearchParams({area:id,q:input.trim()});
    setRequest(path);
    try {
      const res=await fetch(path,{signal:controller.signal});
      const body=await res.json();
      if(!controller.signal.aborted) setAnswer({code:res.status,body});
    } catch(e) {
      if(e.name!=='AbortError'&&!controller.signal.aborted) setError(true);
    } finally {
      if(!controller.signal.aborted) setBusy(false);
    }
  }
  const rule=answer?.body.rule?localRule(answer.body.area.id,answer.body.rule,locale):null;
  return <div className="wt-shell">
    <Header ui={ui} view="backend" area={area}/>
    <main id="main" className="wt-wrap wt-main">
      <Hero eyebrow={t.apiEyebrow} title={t.apiTitle} description={t.apiIntro} icon="terminal"/>
      <div className="wt-workbench">
        <section className="wt-panel wt-place">
          <PanelHeading icon="search" title={t.request}/>
          <form className="wt-fields" onSubmit={e=>{e.preventDefault();run();}}>
            <label>{t.city}
              <select value={area} disabled={!data} onChange={e=>setArea(e.target.value)}>
                {!data&&<option value={area}>{areaName(areas.find(a=>a.id===area),locale)}</option>}
                {data?.groups.map(g=><optgroup key={g.id} label={groupName(g,locale)}>
                  {g.areas.filter(a=>!a.legacy).map(a=><option key={a.id} value={a.id}>{areaName(a,locale)}</option>)}
                </optgroup>)}
              </select>
            </label>
            <label>{t.item}<input value={query} onChange={e=>setQuery(e.target.value)} required maxLength={80} placeholder={t.example}/></label>
            <button type="submit" className="wt-primary" disabled={!data||!query.trim()}><Icon name="terminal" size={18}/>{t.send}</button>
          </form>
          <div className="wt-examples"><span>{t.examples}</span><div className="wt-chips">
            {examples.map(([id,term,key])=><button key={key} disabled={!data} type="button" onClick={()=>run(id,term)}>{t[key]}</button>)}
          </div></div>
          {regionsError&&<p role="alert">{t.catalogueFailed}</p>}
          {data?.counts&&<div className="wt-meta">{data.counts.areas} {t.areas} · {data.counts.importedRules} {t.dataExamples}</div>}
        </section>
        <section className="wt-panel">
          <PanelHeading icon="terminal" title={t.response}/>
          <div className="wt-result-stack" aria-live="polite" aria-busy={busy}>
            {request&&<code className="wt-request">{request}</code>}
            {!request&&<div className="wt-empty"><Icon name="info"/><p>{t.waiting}</p></div>}
            {busy&&<p>{t.pending}</p>}
            {error&&<div className="wt-result wt-warning" role="alert"><p>{t.requestFailed}</p></div>}
            {answer&&<>
              <div className="wt-status-row"><strong>HTTP {answer.code}</strong><span>{answer.body.status==='matched'?t.matched:answer.body.status==='unknown'?t.no_match:answer.body.status==='needs_clarification'?t.needs_clarification:answer.body.error}</span></div>
              {rule&&<div className="wt-result"><h3 lang={rule.id?undefined:'ja'}>{rule.item}</h3>
                <span className="wt-category" lang={rule.id?undefined:'ja'}>{rule.category}</span><p>{rule.id?rule.action:t.imported}</p>
              </div>}
              {answer.body.trace&&<div className="wt-trace"><h3>{t.trace}</h3><ol>{answer.body.trace.map(entry=><li key={entry.step}><span>{t[entry.step]??entry.step}</span><strong>{t[entry.outcome]??entry.outcome}</strong></li>)}</ol></div>}
              <External href={answer.body.source?.url}>{t.resultSource}</External>
              <details className="wt-raw"><summary>{t.raw}</summary><pre>{JSON.stringify(answer.body,null,2)}</pre></details>
            </>}
          </div>
        </section>
      </div>
      <Footer t={t}/>
    </main>
  </div>;
}
