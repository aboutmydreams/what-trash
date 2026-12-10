import React, {useEffect,useState} from 'react';
import {catalogue} from './catalogue.mjs';
import {findRule, findYokohamaRule, isAmbiguousCan} from './lookup.mjs';
import yokohamaData from './data/yokohama-feb2026.json';
import {areaName,areaContext,groupName,itemName,localRule} from './localized-data.mjs';
import {External,Footer,Header,Hero,Icon,PanelHeading} from './Chrome.jsx';

const {groups,items}=catalogue;
const areas=groups.flatMap(group=>group.areas).filter(area=>!area.legacy);
const validArea=id=>areas.find(area=>area.id===id)?.id??'';
const hosted=import.meta.env.VITE_EDGE_GUIDE==='1';
const initialArea=()=>validArea(new URL(location.href).searchParams.get('area'));
const groupOf=areaId=>groups.find(group=>group.areas.some(area=>area.id===areaId));
function changeUrl(areaId) {
  const url=new URL(location.href);
  if(areaId) url.searchParams.set('area',areaId);
  else url.searchParams.delete('area');
  history.replaceState(null,'',url);
}

export default function Guide({ui}) {
  const {t,locale}=ui;
  const [areaId,setAreaId]=useState(initialArea);
  const [groupId,setGroupId]=useState(()=>groupOf(initialArea())?.id??'');
  const [query,setQuery]=useState('');
  const [request,setRequest]=useState(null);
  const [response,setResponse]=useState(null);
  const group=groups.find(entry=>entry.id===groupId);
  const area=areas.find(entry=>entry.id===areaId);
  useEffect(()=>{
    if(!hosted||!request) return;
    const controller=new AbortController();
    fetch('/api/lookup?'+new URLSearchParams({area:request.area,q:request.query}),{signal:controller.signal})
      .then(async res=>{
        if(!res.ok) throw Error('lookup');
        const body=await res.json();
        if(!controller.signal.aborted) setResponse({request,body});
      }).catch(e=>{if(e.name!=='AbortError'&&!controller.signal.aborted) setResponse({request,error:true});});
    return ()=>controller.abort();
  },[request]);

  const active=response?.request===request?response:null;
  let payload=active?.body;
  if(!hosted&&request&&area) {
    const rule=isAmbiguousCan(request.query)?null:findRule(area,items,request.query)??findYokohamaRule(area,yokohamaData,request.query);
    payload={rule,status:isAmbiguousCan(request.query)?'needs_clarification':rule?'matched':'unknown'};
  }
  const result=payload?.rule?localRule(areaId,payload.rule,locale):null;
  function selectArea(id) {
    setAreaId(id); setRequest(null); changeUrl(id);
  }
  function submit(value,exact=value) {
    if(!area||!value.trim()) return;
    setQuery(value); setRequest({area:area.id,query:exact.trim()});
  }

  return <div className="wt-shell">
    <Header ui={ui} view="guide" area={areaId}/>
    <main id="main" className="wt-wrap wt-main">
      <Hero eyebrow={t.eyebrow} title={t.title} description={t.intro}>
        <span>{t.coverage}</span><strong>{areas.length}</strong><span>{t.areas}</span>
      </Hero>
      <div className="wt-workbench">
        <section className="wt-panel wt-place">
          <PanelHeading icon="pin" title={t.regions}>{t.regionHint}</PanelHeading>
          <div className="wt-fields">
            <label>{t.country}
              <select value={groupId} onChange={e=>{setGroupId(e.target.value);selectArea('');}}>
                <option value="">{t.selectCountry}</option>
                {groups.map(g=><option key={g.id} value={g.id}>{groupName(g,locale)}</option>)}
              </select>
            </label>
            <label>{t.city}
              <select disabled={!group} value={areaId} onChange={e=>selectArea(e.target.value)}>
                <option value="">{t.selectCity}</option>
                {group?.areas.filter(a=>!a.legacy).map(a=><option key={a.id} value={a.id}>{areaName(a,locale)}</option>)}
              </select>
            </label>
          </div>
          {area&&<aside className="wt-local">
            <span className="wt-caption">{t.within}</span>
            <strong>{areaName(area,locale)}</strong>
            {areaContext(area,locale)&&<p>{areaContext(area,locale)}</p>}
            <External href={area.guide}>{t.localGuide}</External>
            <External href={area.collection}>{t.schedules}</External>
            {area.id==='jp-yokohama'&&<small>{Object.keys(yokohamaData.entries).length} {t.dataExamples} · <External href={yokohamaData.url}>{t.jpData}</External> ({yokohamaData.snapshot}, <External href={yokohamaData.licenseUrl}>{t.license}</External>)</small>}
          </aside>}
        </section>
        <section className="wt-panel wt-query">
          <PanelHeading icon="search" title={t.lookup}/>
          <form className="wt-search" onSubmit={e=>{e.preventDefault();submit(query);}}>
            <label>{t.item}<input value={query} onChange={e=>{setQuery(e.target.value);setRequest(null);}} placeholder={t.example} maxLength={80} required disabled={!area}/></label>
            <button className="wt-primary" type="submit" disabled={!area||!query.trim()}><Icon name="search" size={18}/>{t.search}</button>
          </form>
          {area&&<div className="wt-examples"><span>{t.examples}</span><div className="wt-chips">
            {Object.keys(area.rules).map(id=><button key={id} type="button" onClick={()=>submit(itemName(id,items[id].label,locale),items[id].label)}>{itemName(id,items[id].label,locale)}</button>)}
          </div></div>}
          <div className="wt-result-stack" aria-live="polite" aria-busy={Boolean(hosted&&request&&!active)}>
            {!request&&<div className="wt-empty"><Icon name="info"/><div><strong>{area?t.ready:t.pickArea}</strong>{area&&<p>{t.readyText}</p>}</div></div>}
            {hosted&&request&&!active&&<div className="wt-empty"><Icon name="search"/><strong>{t.pending}</strong></div>}
            {active?.error&&<div className="wt-result wt-warning" role="alert"><p>{t.failed}</p><button className="wt-chip" type="button" onClick={()=>setRequest({...request})}>{t.retry}</button></div>}
            {result&&<article className="wt-result" data-state="matched">
              <div className="wt-result-label"><Icon name="check" size={17}/>{t.known}</div>
              <h3 lang={result.id?undefined:'ja'}>{result.item}</h3>
              <div className="wt-category" lang={result.id?undefined:'ja'}>{result.category}</div>
              <p>{result.id?result.action:t.imported}</p>
              <External href={result.url}>{t.resultSource}</External>
            </article>}
            {payload?.status==='unknown'&&<article className="wt-result wt-warning" data-state="unknown">
              <h3>{t.unknown}</h3><p>{t.unknownText}</p><External href={area.guide}>{t.localGuide}</External>
            </article>}
            {payload?.status==='needs_clarification'&&<article className="wt-result wt-warning" data-state="clarify">
              <h3>{t.ambiguity}</h3><p>{t.ambiguityText}</p>
              <div className="wt-chips"><button type="button" onClick={()=>submit(t.drink,items.can.label)}>{t.drink}</button><button type="button" onClick={()=>submit(t.spray,'スプレー缶')}>{t.spray}</button></div>
              <External href={area.guide}>{t.localGuide}</External>
            </article>}
          </div>
          <div className="wt-meta">{t.reviewed}: <time dateTime={catalogue.reviewedAt}>{catalogue.reviewedAt}</time> · {t.noSchedule}</div>
        </section>
      </div>
      <Footer t={t}/>
    </main>
  </div>;
}
