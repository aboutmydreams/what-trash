import React, { useEffect, useState } from 'react';
import './guide.css';

const STEPS = {
  validate: '验证地区和物品名称',
  region: '只加载选中的市区',
  curated_exact: '查人工核对的词条',
  yokohama_exact: '查横滨官方开放数据',
  official_guide: '没有匹配，返回当地官方入口',
};
const OUTCOMES = {accepted:'通过',matched:'命中',no_match:'未命中',fallback:'回退'};

function Example({children,onClick}) {
  return <button type="button" onClick={onClick}>{children}</button>;
}

export default function BackendPreview() {
  const [data,setData]=useState(null);
  const [area,setArea]=useState('jp-yokohama');
  const [query,setQuery]=useState('空饮料罐');
  const [answer,setAnswer]=useState(null);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  useEffect(()=>{
    const ctrl=new AbortController();
    fetch('/api/regions',{signal:ctrl.signal}).then(async res=>{
      if (!res.ok) throw Error('无法获取地区目录');
      setData(await res.json());
    }).catch(e=>{if(e.name!=='AbortError')setError('地区接口暂不可用，请刷新后重试。');});
    return ()=>ctrl.abort();
  },[]);
  async function run(id=area,input=query) {
    if (!input.trim() || busy) return;
    setArea(id); setQuery(input); setBusy(true); setError(''); setAnswer(null);
    const path='/api/lookup?'+new URLSearchParams({area:id,q:input});
    try {
      const res=await fetch(path);
      const body=await res.json();
      setAnswer({code:res.status,path,body});
    } catch {
      setError('请求未返回有效 JSON，请重试。');
    } finally { setBusy(false); }
  }
  return <main className="waste-guide">
    <header>
      <a href="/">返回查分类</a>
      <h1>看后端怎么判断</h1>
      <p>这里直接向已部署的后端发请求，展示它实际执行的查询步骤和 JSON，不是模拟结果。</p>
    </header>
    <section className="waste-card">
      <form onSubmit={e=>{e.preventDefault();run();}}>
        <label>市或区
          <select value={area} disabled={!data||busy} onChange={e=>{setArea(e.target.value);setAnswer(null);}}>
            {!data && <option value="jp-yokohama">正在读地区目录…</option>}
            {data?.groups.map(g=><optgroup key={g.id} label={g.name}>
              {g.areas.filter(a=>!a.legacy).map(a=><option key={a.id} value={a.id}>{a.name}</option>)}
            </optgroup>)}
          </select>
        </label>
        <label>物品名称
          <input required maxLength={80} disabled={busy} value={query} onChange={e=>{setQuery(e.target.value);setAnswer(null);}} />
        </label>
        <button type="submit" disabled={!data || busy}>{busy?'查询中…':'发请求'}</button>
      </form>
      <div className="waste-chips">
        <Example onClick={()=>run('jp-yokohama','空饮料罐')}>横滨：空饮料罐</Example>
        <Example onClick={()=>run('jp-osaka','空饮料罐')}>大阪：同一只罐</Example>
        <Example onClick={()=>run('jp-yokohama','厚紙')}>横滨：官方词库</Example>
        <Example onClick={()=>run('jp-nagoya','未收录的测试物品')}>名古屋：查不到时</Example>
      </div>
      {data?.counts && <p className="waste-note">{data.counts.areas} 个地区 · {data.counts.curatedRules} 条人工核对规则 · {data.counts.importedRules} 条官方导入词条</p>}
      <div aria-live="polite">
        {error && <p role="alert">{error}</p>}
        {answer && <div className="waste-result">
          <h2>后端返回 HTTP {answer.code}</h2>
          <code>{answer.path}</code>
          {answer.body.rule && <p>{answer.body.rule.category}：{answer.body.rule.action}</p>}
          {answer.body.trace && <ol>{answer.body.trace.map(entry=>
            <li key={entry.step}>{STEPS[entry.step] ?? entry.step}：{OUTCOMES[entry.outcome] ?? entry.outcome}</li>
          )}</ol>}
          {answer.body.source?.url && <a href={answer.body.source.url} target="_blank" rel="noreferrer">官方依据</a>}
          <details><summary>展开实际 JSON</summary><pre className="waste-json">{JSON.stringify(answer.body,null,2)}</pre></details>
        </div>}
      </div>
    </section>
  </main>;
}
