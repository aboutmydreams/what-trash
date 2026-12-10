import React, { lazy, Suspense, useEffect, useState } from 'react';
import { catalogue } from './catalogue.mjs';
import { findRule, findYokohamaRule } from './lookup.mjs';
import yokohamaData from './data/yokohama-feb2026.json';
import './guide.css';

const Legacy = lazy(() => import('./Legacy.jsx'));
const { groups, items } = catalogue;
const areas = groups.flatMap(group => group.areas);
const validArea = id => areas.find(area => area.id === id)?.id ?? '';
const hosted = import.meta.env.VITE_EDGE_GUIDE === '1';
const initialArea = () => validArea(new URL(location.href).searchParams.get('area'));
const groupOf = areaId => groups.find(group => group.areas.some(area => area.id === areaId));

function changeUrl(areaId) {
  const url = new URL(location.href);
  if (areaId) url.searchParams.set('area', areaId);
  else url.searchParams.delete('area');
  history.replaceState(null, '', url);
}

export default function Guide() {
  const [areaId, setAreaId] = useState(initialArea);
  const [groupId, setGroupId] = useState(() => groupOf(initialArea())?.id ?? '');
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const group = groups.find(entry => entry.id === groupId);
  const area = group?.areas.find(entry => entry.id === areaId);
  const [remote, setRemote] = useState(null);
  const [fetchError, setFetchError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const requestKey = JSON.stringify([areaId, submitted, attempt]);
  useEffect(() => {
    if (!hosted || !areaId || !submitted) return;
    const controller = new AbortController();
    setFetchError(false);
    fetch('/api/lookup?' + new URLSearchParams({area: areaId, q: submitted}), {signal: controller.signal})
      .then(async response => {
        if (!response.ok) throw Error('Lookup failed');
        setRemote({ key: requestKey, response: await response.json() });
      })
      .catch(e => { if (e.name !== 'AbortError') setFetchError(true); });
    return () => controller.abort();
  }, [areaId, submitted, requestKey]);
  const live = hosted && remote?.key === requestKey ? remote.response : null;
  const result = hosted ? live?.rule : area && submitted
    ? findRule(area, items, submitted) ?? findYokohamaRule(area, yokohamaData, submitted)
    : null;

  function selectArea(id) {
    setAreaId(id);
    setQuery('');
    setSubmitted('');
    setRemote(null);
    setFetchError(false);
    changeUrl(id);
  }

  if (area?.legacy) {
    return <Suspense fallback={<p>正在加载旧版查询…</p>}><Legacy /></Suspense>;
  }

  return (
    <main className="waste-guide">
      <header>
        <span className="waste-kicker">WHAT-TRASH / 地区投放指南</span>
        <h1>这个，在这里怎么扔？</h1>
        <p>先选所在地，再查物品。只显示有官方出处的当地规则。</p>
        <nav><a href="?view=backend">查看后端判断过程</a><a href="?area=cn-legacy">中国大陆旧版</a></nav>
      </header>
      <section className="waste-card" aria-label="地区选择">
        <div className="waste-selects">
          <label>国家或地区
            <select value={groupId} onChange={event => {
              setGroupId(event.target.value);
              selectArea('');
            }}>
              <option value="">请选择</option>
              {groups.map(entry => <option key={entry.id} value={entry.id}>{entry.name}</option>)}
            </select>
          </label>
          <label>城市或区
            <select disabled={!group} value={areaId} onChange={event => selectArea(event.target.value)}>
              <option value="">请选择</option>
              {group?.areas.map(entry => <option key={entry.id} value={entry.id}>{entry.name}</option>)}
            </select>
          </label>
        </div>
        <p className="waste-note">{area?.context ?? '例如，日本请选新宿区、横滨市或大阪市，不使用全国统一答案。'}</p>
      </section>
      {area && (
        <section className="waste-card" aria-label="物品查询">
          <form onSubmit={event => {
            event.preventDefault();
            if (query.trim()) {
              setFetchError(false);
              setAttempt(value => value + 1);
              setSubmitted(query.trim());
            }
          }}>
            <label>物品名称
              <input value={query} onChange={event => { setQuery(event.target.value); setSubmitted(''); }}
                placeholder="例如：易拉罐、缶、can" maxLength={80} required />
            </label>
            <button type="submit">查怎么扔</button>
          </form>
          <div className="waste-chips" aria-label="已收录的物品">
            {Object.keys(area.rules).map(id => (
              <button type="button" key={id} onClick={() => {
                setFetchError(false);
                setAttempt(value => value + 1);
                setQuery(items[id].label);
                setSubmitted(items[id].label);
              }}>{items[id].label}</button>
            ))}
          </div>
          <div aria-live="polite">
            {result && (
              <div className="waste-result">
                <h2>{result.item} · {result.category}</h2>
                <p>{result.action}</p>
                <a href={result.url} target="_blank" rel="noreferrer">查看当地官方依据</a>
              </div>
            )}
            {hosted && !!submitted && !live && !fetchError && <p>正在查当地规则…</p>}
            {hosted && !!submitted && fetchError && <p role="alert">接口暂时不可用，请重试或打开当地官方指南。</p>}
            {!!submitted && !result && (!hosted || live?.status === 'unknown') && (
              <div className="waste-result">
                <h2>该物品尚未收录</h2>
                <p>不会用其他城市的规则代答。请从下方查看当地官方指南。</p>
              </div>
            )}
          </div>
          <footer>
            <a href={area.guide} target="_blank" rel="noreferrer">当地官方指南</a>
            {area.collection && <a href={area.collection} target="_blank" rel="noreferrer">核对收运时间与地点</a>}
            {area.id === 'jp-yokohama' && <small>
              另含 {Object.keys(yokohamaData.entries).length} 条日文原名查询。数据：<a href={yokohamaData.url}
                target="_blank" rel="noreferrer">横滨市开放数据</a>（{yokohamaData.snapshot}、<a href={yokohamaData.licenseUrl}
                target="_blank" rel="noreferrer">署名许可</a>），已筛选。
            </small>}
            <small>规则核对：{catalogue.reviewedAt}。不提供地址级收运日历。</small>
          </footer>
        </section>
      )}
      <p className="waste-note">试点覆盖有限，不适用于商用、危险品或大件垃圾。</p>
    </main>
  );
}
