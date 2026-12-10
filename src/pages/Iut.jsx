import {useState,useMemo,useRef} from 'react';
import {useLocation,setParam} from '../router';
import {IUTS,psupLink} from '../data';
import {OUTLINE,W,H,project} from '../franceOutline';
import {PageHead,motion,onKey,fmt,norm,Num} from '../ui';

const SORTS={
  nom:['Nom de ville',(a,b)=>a.c.localeCompare(b.c)],
  taux:['Plus accessible d’abord',(a,b)=>(b.taux??-1)-(a.taux??-1)],
  capa:['Plus de places d’abord',(a,b)=>(b.capa??-1)-(a.capa??-1)],
  voeux:['Plus demandé d’abord',(a,b)=>(b.voeux??-1)-(a.voeux??-1)]
};

// L'IUT choisi est dans l'URL (/iut?id=brest).
export default function Iut(){
  const {params}=useLocation();
  const cur=IUTS.find(i=>i.id===params.get('id'))||IUTS[0],id=cur.id;
  const [q,setQ]=useState(''),[sort,setSort]=useState('nom');
  const card=useRef(null);
  const withData=IUTS.filter(i=>i.code);
  const places=withData.reduce((s,i)=>s+i.capa,0),cand=withData.reduce((s,i)=>s+i.voeux,0);
  const list=useMemo(()=>IUTS.filter(i=>norm(i.c+i.n+i.u+i.r).includes(norm(q))).sort(SORTS[sort][1]),[q,sort]);
  // Depuis la carte : la fiche est à côté sur grand écran. Depuis le tableau : on remonte toujours jusqu'à la fiche.
  const pick=(v,fromList)=>{
    setParam('id',v);
    const wide=window.innerWidth>=860;
    if(fromList||!wide)setTimeout(()=>card.current?.scrollIntoView({behavior:motion(),block:fromList&&wide?'center':'start'}),40);
  };
  return(<>
    <PageHead kicker="Choisir" title={`Comparer les ${IUTS.length} IUT`} intro={`En 2025, ${withData.length} formations BMB sur Parcoursup ont offert ${fmt(places)} places pour ${fmt(cand)} candidatures (une même personne peut postuler à plusieurs IUT).`}/>
    <section className="wrap block-s">
      <div className="mapgrid">
        <div className="mapbox">
          <svg viewBox={`0 0 ${W} ${H}`} className="map" role="group" aria-label="Carte des IUT proposant le parcours BMB">
            <path d={OUTLINE} className="land"/>
            {IUTS.map((i,k)=>{const [x,y]=project(i.lo,i.la),on=i.id===id;return <g key={i.id} style={{'--i':k}} tabIndex="0" role="button" aria-label={i.c} aria-pressed={on} className={'pin'+(on?' on':'')} onClick={()=>pick(i.id)} onKeyDown={onKey(()=>pick(i.id))}>
              <circle cx={x} cy={y} r="18" className="hit"/>{on&&<circle cx={x} cy={y} r="10" className="ring"/>}<circle cx={x} cy={y} r={on?10:6.5} className="dot"/>{on&&<text x={x} y={y-16} textAnchor="middle">{i.c.split(' (')[0]}</text>}</g>})}
          </svg>
        </div>
        <div ref={card}><IutCard i={cur}/></div>
      </div>
      <h2 className="mt">Tous les IUT</h2>
      <div className="filters">
        <label className="search"><span className="sr">Filtrer les IUT</span><input type="search" placeholder="Ville, région, université…" value={q} onChange={e=>setQ(e.target.value)}/></label>
        <label className="inline">Trier : <select value={sort} onChange={e=>setSort(e.target.value)}>{Object.entries(SORTS).map(([k,[l]])=><option key={k} value={k}>{l}</option>)}</select></label>
      </div>
      <div className="tablewrap">
        <table className="iuts">
          <caption className="sr">Liste des IUT et chiffres Parcoursup 2025</caption>
          <thead><tr><th scope="col">IUT</th><th scope="col">Places</th><th scope="col">Candidats</th><th scope="col">Taux d’accès</th></tr></thead>
          <tbody>{list.map(i=><tr key={i.id} className={i.id===id?'on':''} onClick={()=>pick(i.id,true)}>
            <th scope="row"><button className="link-row" onClick={e=>{e.stopPropagation();pick(i.id,true)}} aria-pressed={i.id===id}>{i.c}</button><small>{i.r}</small></th>
            <td data-l="Places">{i.code?i.capa:'–'}</td>
            <td data-l="Candidats">{i.code?fmt(i.voeux):'–'}</td>
            <td data-l="Taux d’accès">{i.code?<span className="rate"><span className="track" aria-hidden="true"><span style={{width:i.taux+'%'}}/></span>{i.taux} %</span>:'–'}</td>
          </tr>)}</tbody>
        </table>
        {!list.length&&<p className="empty">Aucun IUT ne correspond à « {q} ».</p>}
      </div>
      <p className="note"><b>Taux d’accès</b> : part des candidats de la phase principale qui ont pu recevoir une proposition. Un taux bas signifie une formation très demandée, pas une formation meilleure. Données : open data Parcoursup, session 2025.</p>
    </section>
  </>);
}

function IutCard({i}){
  const stat=(l,v,pct)=><div className="stat"><dt>{l}</dt><dd>{v}{pct!=null&&<span className="mini"><span style={{width:pct+'%'}}/></span>}</dd></div>;
  return(<article className="detail iutcard" aria-live="polite">
    <div className="swap" key={i.id}>
      <p className="tag">{i.r}</p>
      <h2 className="h3">{i.c}</h2>
      <p className="sub-s">{i.n} · {i.u}</p>
    </div>
    {i.code?<>
      <dl className="stats">
        {stat('Places en 2025',<Num v={i.capa} dur={600}/>)}
        {stat('Candidats',<Num v={fmt(i.voeux)} dur={600}/>)}
        {stat('Taux d’accès',<Num v={i.taux+' %'} dur={600}/>,i.taux)}
        {stat('Bacheliers techno admis',<Num v={i.bt+' %'} dur={600}/>,i.bt)}
        {stat('Admis avec mention B ou TB',<Num v={i.btb+' %'} dur={600}/>,i.btb)}
        {stat('Boursiers admis',<Num v={i.bours+' %'} dur={600}/>,i.bours)}
      </dl>
      {i.id==='lille'&&<p className="callout s">En 2026 : 50 places et 3 935 vœux confirmés. Alternance possible en 3e année.</p>}
      <div className="row"><a className="btn main" target="_blank" rel="noreferrer" href={psupLink(i.code)}>Fiche Parcoursup <span className="sr">(nouvel onglet)</span>↗</a></div>
    </>:<p className="callout s">Listé par l’ONISEP, mais absent des données Parcoursup 2025 pour ce parcours (l’IUT y propose « Sciences de l’aliment et biotechnologie »). Vérifie sur la carte des formations Parcoursup 2027.</p>}
  </article>);
}
