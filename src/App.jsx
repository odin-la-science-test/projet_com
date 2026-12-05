import {useState,useMemo} from 'react';
import {HOOKS,EPISODES,MATIERES,DOMAINS,ANNEES,COMPETENCES,SECTEURS,IUTS} from './data';
import {OUTLINE,W,H,project} from './franceOutline';

const smooth=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
const key=fn=>e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}};
const km=(a,b)=>{const r=Math.PI/180,dl=(b.la-a.la)*r,dn=(b.lo-a.lo)*r;const x=Math.sin(dl/2)**2+Math.cos(a.la*r)*Math.cos(b.la*r)*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(x))};

export default function App(){
  const [sel,setSel]=useState(null),[year,setYear]=useState(0),[dom,setDom]=useState('all'),[q,setQ]=useState('');
  const go=n=>{setSel(n);setYear(0);setDom('all');setQ('');setTimeout(()=>document.getElementById('matieres')?.scrollIntoView({behavior:smooth()}),30)};
  const goYear=y=>{setYear(y);setDom('all');setQ('');setSel(null);setTimeout(()=>document.getElementById('matieres')?.scrollIntoView({behavior:smooth()}),30)};
  return(<>
    <header className="nav"><a href="#top" className="brand">Sous la lamelle</a>
      <nav aria-label="Sections">{[['questions','Questions'],['trois-ans','Trois ans'],['matieres','Matières'],['debouches','Débouchés'],['carte','Carte des IUT'],['admission','Admission']].map(([i,l])=><a key={i} href={'#'+i}>{l}</a>)}</nav></header>
    <main id="top">
      <Hero go={go}/>
      <Episodes go={go}/>
      <Annees goYear={goYear} go={go}/>
      <Matieres {...{sel,setSel,year,setYear,dom,setDom,q,setQ,go}}/>
      <Debouches/>
      <Carte/>
      <Admission/>
    </main>
    <footer><p>Contenu : documents de présentation du BUT Génie Biologique parcours BMB (programme national 2022, mis à jour en 2023) et fiche ONISEP. La répartition des matières par année est une synthèse : elle varie selon les semestres et les adaptations de chaque IUT. Vérifie toujours auprès de l’IUT et sur Parcoursup.</p></footer>
  </>);
}

function Hero({go}){
  const [i,setI]=useState(0),h=HOOKS[i];
  return(<section className="hero" id="questions"><div className="field" aria-hidden="true"><i/><i/><i/><i/><i/></div>
    <div className="wrap">
      <p className="lead">BUT Génie Biologique · parcours Biologie Médicale et Biotechnologie</p>
      <h1 aria-live="polite">{h[0]}</h1>
      <p className="tag">Question de {h[1].toLowerCase()}</p>
      <div className="row"><button className="btn main" onClick={()=>go(h[2])}>Où l’apprend-on ?</button><button className="btn" onClick={()=>setI((i+1)%HOOKS.length)}>Question suivante ({i+1}/{HOOKS.length})</button></div>
      <p className="facts">3 ans · bac + 3 · 180 crédits ECTS · grade de licence</p>
    </div></section>);
}

function Episodes({go}){
  return(<section className="wrap block" id="episodes"><h2>Dix épisodes pour entrer dans la biologie</h2>
    <p className="sub">Chaque thème renvoie à la matière du BUT où on l’étudie vraiment.</p>
    <ol className="eps">{EPISODES.map(([t,m],n)=><li key={t}><button onClick={()=>m?go(m):document.getElementById('debouches').scrollIntoView({behavior:smooth()})}><b>{n+1}</b>{t}</button></li>)}</ol></section>);
}

function Annees({goYear,go}){
  const [y,setY]=useState(0),a=ANNEES[y];
  const counts=useMemo(()=>{const c={};MATIERES.filter(m=>m[2].includes(y+1)).forEach(m=>c[m[1]]=(c[m[1]]||0)+1);return c},[y]);
  const tot=Object.values(counts).reduce((s,v)=>s+v,0);
  return(<section className="wrap block" id="trois-ans"><h2>Le contenu des trois ans</h2>
    <p className="sub">À l’IUT de Lille : environ 2 000 h d’enseignement et 600 h de projets, avec cours, TD, TP, SAÉ et stages.</p>
    <div className="steps" role="tablist">{ANNEES.map((x,n)=><button key={n} role="tab" aria-selected={n===y} className={n===y?'on':''} onClick={()=>setY(n)}><span>{n+1}</span>{x.t.split(' · ')[1]}</button>)}</div>
    <div className="panel" role="tabpanel"><h3>{a.t}</h3><p>{a.o}</p>
      <div className="bar" aria-label="Répartition des matières">{Object.keys(DOMAINS).filter(d=>counts[d]).map(d=><span key={d} className={'d-'+d} style={{flex:counts[d]}} title={DOMAINS[d]+' : '+counts[d]}>{counts[d]}</span>)}</div>
      <ul className="legend">{Object.keys(DOMAINS).map(d=><li key={d} className={'d-'+d}>{DOMAINS[d]}</li>)}</ul>
      <p><b>{tot} matières</b> au programme cette année.</p>
      <div className="cols"><div><h4>Mises en pratique</h4><ul>{a.p.map(p=><li key={p}>{p}</li>)}</ul></div>
        <div><h4>Stage</h4><p>{a.s||'Pas de stage long : projets et SAÉ en laboratoire.'}</p><button className="btn" onClick={()=>goYear(y+1)}>Voir les matières de BUT {y+1}</button></div></div></div>
    <h3 className="mt">Les 5 compétences visées</h3>
    <dl className="comp">{COMPETENCES.map(([t,d])=><div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>);
}

function Matieres({sel,setSel,year,setYear,dom,setDom,q,setQ,go}){
  const list=MATIERES.filter(m=>(!year||m[2].includes(year))&&(dom==='all'||m[1]===dom)&&m[0].toLowerCase().includes(q.toLowerCase()));
  const cur=MATIERES.find(m=>m[0]===sel);
  const hooks=cur?HOOKS.filter(h=>h[2]===cur[0]):[];
  return(<section className="wrap block" id="matieres"><h2>Explorer les matières</h2>
    <div className="filters"><input type="search" placeholder="Rechercher une matière" value={q} onChange={e=>setQ(e.target.value)} aria-label="Rechercher une matière"/>
      <div className="seg">{[0,1,2,3].map(y=><button key={y} className={year===y?'on':''} onClick={()=>setYear(y)}>{y?'BUT '+y:'Toutes'}</button>)}</div>
      <select value={dom} onChange={e=>setDom(e.target.value)} aria-label="Domaine"><option value="all">Tous les domaines</option>{Object.entries(DOMAINS).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></div>
    <div className="chips">{list.map(m=><button key={m[0]} className={'chip d-'+m[1]+(m[0]===sel?' on':'')} onClick={()=>setSel(m[0])}>{m[0]}</button>)}{!list.length&&<p>Aucune matière ne correspond. Retire un filtre.</p>}</div>
    {cur?<article className={'detail d-'+cur[1]}><h3>{cur[0]}</h3><p className="tag">{DOMAINS[cur[1]]} · {cur[2].map(y=>'BUT '+y).join(', ')}</p><p><b>En pratique :</b> {cur[3]}</p>
      {hooks.map(h=><p key={h[0]} className="q">« {h[0]} »</p>)}
      <button className="btn" onClick={()=>setSel(null)}>Fermer</button></article>:<p className="hint">Choisis une matière pour voir ce qu’on y fait.</p>}</section>);
}

function Debouches(){
  const [s,setS]=useState('med'),cur=SECTEURS.find(x=>x.id===s);
  const place=(arr,x)=>arr.map((o,i)=>({...o,x,y:(i+1)*420/(arr.length+1)}));
  const nodes=[...place(SECTEURS.filter(x=>x.k==='pro'),130),...place(SECTEURS.filter(x=>x.k==='etu'),630)];
  return(<section className="wrap block" id="debouches"><h2>Débouchés professionnels et poursuites d’études</h2>
    <p className="sub">Le BUT prépare à l’insertion directe ou à la poursuite d’études. Clique sur une branche.</p>
    <svg viewBox="0 0 760 420" className="flow" role="group" aria-label="Schéma des débouchés">
      {nodes.map(n=>{const l=n.x<380,x1=l?n.x+95:n.x-95;return <path key={n.id} className={'edge'+(n.id===s?' on':'')} d={`M380 210C${l?270:490} 210 ${l?260:500} ${n.y} ${x1} ${n.y}`}/>})}
      <circle cx="380" cy="210" r="62" className="core"/><text x="380" y="206" textAnchor="middle" className="ct">BUT GB</text><text x="380" y="226" textAnchor="middle" className="ct">BMB</text>
      <text x="130" y="18" textAnchor="middle" className="cap">Vie professionnelle</text><text x="630" y="18" textAnchor="middle" className="cap">Études</text>
      {nodes.map(n=><g key={n.id} tabIndex="0" role="button" aria-pressed={n.id===s} className={'node '+n.k+(n.id===s?' on':'')} onClick={()=>setS(n.id)} onKeyDown={key(()=>setS(n.id))} transform={`translate(${n.x-95} ${n.y-23})`}><rect width="190" height="46" rx="23"/><text x="95" y="28" textAnchor="middle">{n.l}</text></g>)}
    </svg>
    <div className="panel"><h3>{cur.t}</h3><ul>{cur.m.map(m=><li key={m}>{m}</li>)}</ul></div></section>);
}

function Carte(){
  const [id,setId]=useState('lille'),[q,setQ]=useState('');
  const lille=IUTS[0];
  const list=useMemo(()=>IUTS.map(i=>({...i,d:Math.round(km(lille,i))})).sort((a,b)=>a.d-b.d).filter(i=>(i.c+i.n+i.u).toLowerCase().includes(q.toLowerCase())),[q]);
  const cur=IUTS.find(i=>i.id===id),dist=Math.round(km(lille,cur));
  return(<section className="wrap block" id="carte"><h2>Où faire le BMB en France ?</h2>
    <p className="sub">{IUTS.length} IUT proposent le BUT Génie Biologique parcours BMB d’après l’ONISEP (liste consultée le 5 décembre 2026).</p>
    <div className="mapgrid">
      <svg viewBox={`0 0 ${W} ${H}`} className="map" role="group" aria-label="Carte des IUT"><path d={OUTLINE} className="land"/>
        {IUTS.map(i=>{const [x,y]=project(i.lo,i.la);const on=i.id===id;return <g key={i.id} tabIndex="0" role="button" aria-label={i.c} aria-pressed={on} className={'pin'+(on?' on':'')+(i.id==='lille'?' home':'')} onClick={()=>setId(i.id)} onKeyDown={key(()=>setId(i.id))}><circle cx={x} cy={y} r="16" className="hit"/><circle cx={x} cy={y} r={on?9:6} className="dot"/>{on&&<text x={x} y={y-14} textAnchor="middle">{i.c}</text>}</g>})}</svg>
      <div>
        <article className="detail"><h3>{cur.c}</h3><p>{cur.n}<br/>{cur.u}</p><p className="tag">{cur.id==='lille'?'IUT de référence de ce site':'À '+dist+' km de Lille à vol d’oiseau'}</p>
          <a className="btn" target="_blank" rel="noreferrer" href={'https://duckduckgo.com/?q='+encodeURIComponent('BUT Génie biologique BMB '+cur.n)}>Trouver le site de l’IUT</a></article>
        <input type="search" placeholder="Filtrer par ville ou université" value={q} onChange={e=>setQ(e.target.value)} aria-label="Filtrer les IUT"/>
        <ul className="iuts">{list.map(i=><li key={i.id}><button className={i.id===id?'on':''} onClick={()=>setId(i.id)}><span>{i.c}</span><em>{i.id==='lille'?'ici':i.d+' km'}</em></button></li>)}</ul></div></div>
    <p className="note">Source : <a target="_blank" rel="noreferrer" href="https://www.onisep.fr/ressources/univers-formation/formations/post-bac/but-genie-biologique-parcours-biologie-medicale-et-biotechnologie">fiche ONISEP du parcours BMB</a>. Les ouvertures et capacités changent d’une année à l’autre : confirme sur Parcoursup.</p></section>);
}

function Admission(){
  return(<section className="wrap block" id="admission"><h2>Candidater</h2>
    <div className="cols3">
      <div><h4>Bacs concernés</h4><p>Bac général, STL, ST2S ou STAV.</p></div>
      <div><h4>Spécialités conseillées</h4><p>SVT, biologie-écologie, mathématiques, physique-chimie, sciences de l’ingénieur.</p></div>
      <div><h4>Sélection</h4><p>Sur dossier scolaire via Parcoursup, parfois avec tests ou entretien de motivation. Le parcours se choisit dès la 1re année.</p></div></div></section>);
}
