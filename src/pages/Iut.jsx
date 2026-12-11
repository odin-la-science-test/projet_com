import './Iut.css';
import {useState,useMemo,useRef} from 'react';
import {useLocation,setParam} from '../router';
import {IUTS,psupLink} from '../data';
import {VIEW,DEPS,FRANCE,IDF,INSET,PINS,project} from '../france-deps';
import {IUT_EXTRA} from './iut-extra';
import {PageHead,motion,onKey,fmt,norm,Num} from '../ui';
import {track} from '../stats';

const SORTS={
  nom:['Nom de ville',(a,b)=>a.c.localeCompare(b.c)],
  taux:['Plus accessible d’abord',(a,b)=>(b.taux??-1)-(a.taux??-1)],
  capa:['Plus de places d’abord',(a,b)=>(b.capa??-1)-(a.capa??-1)],
  voeux:['Plus demandé d’abord',(a,b)=>(b.voeux??-1)-(a.voeux??-1)]
};

/* ---------- Points de la carte ---------- */
// Position de chaque IUT (relevée sur la maquette, sinon projetée) ; ceux d'Île-de-France sont dessinés dans l'encart.
const r1=v=>Math.round(v*10)/10;
const PTS=IUTS.map(i=>{
  const [x,y,dep,lab,a,dx,dy]=PINS[i.id]||[...project(i.lo,i.la).map(r1),null,i.c.split(' (')[0],'start',10,4];
  const idf=Math.hypot(x-IDF.x,y-IDF.y)<IDF.r;
  const [px,py]=idf?[r1(INSET.cx+INSET.k*(x-INSET.ox)),r1(INSET.cy+INSET.k*(y-INSET.oy))]:[x,y];
  return {i,x,y,px,py,dep,lab,a,dx,dy,idf};
});
const SHADED=new Set(PTS.map(p=>p.dep));
// Fond de carte fixe : créé une seule fois (les départements avec un IUT sont teintés).
const DEP_PATHS=DEPS.map(([c,n,d])=><path key={c} d={d} className={SHADED.has(c)?'on':undefined}><title>{`${n} (${c})`}</title></path>);
const INSET_PATHS=INSET.deps.map(([c,d])=><path key={c} d={d} className={SHADED.has(c)?'on':undefined}/>);

const Ico=({size=20,sw=1.8,children})=><svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
const InfoIco=()=><Ico><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.5"/></Ico>;
const ExtIco=()=><Ico size={18}><path d="M14 5h5v5"/><path d="m19 5-8 8"/><path d="M11 7H6v11h11v-5"/></Ico>;
const SearchIco=()=><Ico><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></Ico>;
const CheckIco=()=><Ico size={14} sw={2.4}><path d="m5 12 4.5 4.5L19 7"/></Ico>;
const PlusIco=()=><Ico sw={2}><path d="M12 5v14"/><path d="M5 12h14"/></Ico>;
const ChevIco=()=><Ico sw={2}><path d="m6 9 6 6 6-6"/></Ico>;

// L'IUT choisi est dans l'URL (/iut?id=brest).
export default function Iut(){
  const {params}=useLocation();
  const cur=IUTS.find(i=>i.id===params.get('id'))||IUTS[0],id=cur.id;
  const [q,setQ]=useState(''),[sort,setSort]=useState('nom');
  const card=useRef(null);
  const withData=IUTS.filter(i=>i.code);
  const places=withData.reduce((s,i)=>s+i.capa,0),cand=withData.reduce((s,i)=>s+i.voeux,0);
  const list=useMemo(()=>IUTS.filter(i=>norm(i.c+i.n+i.u+i.r).includes(norm(q))).sort(SORTS[sort][1]),[q,sort]);
  // Depuis la carte : la fiche est à côté sur grand écran. Depuis la liste : on remonte toujours jusqu'à la fiche.
  const pick=(v,fromList)=>{
    setParam('id',v);
    track('IUT consulté',{iut:IUTS.find(x=>x.id===v)?.c||v});
    const wide=window.innerWidth>=860;
    if(fromList||!wide)setTimeout(()=>card.current?.scrollIntoView({behavior:motion(),block:fromList&&wide?'center':'start'}),40);
  };
  return(<>
    <PageHead kicker="Choisir" title={`Comparer les ${IUTS.length} IUT`} intro={`En 2025, ${withData.length} formations BMB sur Parcoursup ont offert ${fmt(places)} places pour ${fmt(cand)} candidatures (une même personne peut postuler à plusieurs IUT).`}/>
    <div className="pg-iut">
      <section className="wrap iut-top">
        <div className="iut-grid">
          <div className="mapbox">
            <IutMap id={id} onPick={pick}/>
            <ul className="legend">
              <li><span aria-hidden="true" className="sw-dep"/>Département avec un IUT</li>
              <li><span aria-hidden="true" className="sw-dot"/>IUT</li>
              <li><span aria-hidden="true" className="sw-dot sel"/>IUT sélectionné</li>
            </ul>
          </div>
          <IutCard i={cur} cardRef={card}/>
        </div>
      </section>

      <section className="wrap iut-all" data-reveal>
        <details className="acc">
          <summary>
            <h2 className="h2">Tous les IUT</h2>
            <span className="count m-only">{IUTS.length}</span>
            <span className="pm d-only" aria-hidden="true"><PlusIco/></span>
            <span className="chev m-only" aria-hidden="true"><ChevIco/></span>
          </summary>
          <div className="acc-body">
            <div className="filters">
              <label className="search">
                <span className="sr">Filtrer les IUT</span>
                <span className="s-ico"><SearchIco/></span>
                <input type="search" placeholder="Ville, région, université…" value={q} onChange={e=>setQ(e.target.value)}/>
              </label>
              <label className="sort">Trier :
                <select value={sort} onChange={e=>setSort(e.target.value)}>{Object.entries(SORTS).map(([k,[l]])=><option key={k} value={k}>{l}</option>)}</select>
              </label>
            </div>

            {/* Ordinateur : tableau */}
            <div className="tablewrap d-only">
              <table className="iuts">
                <caption className="sr">Liste des IUT et chiffres Parcoursup 2025</caption>
                <thead><tr><th scope="col">IUT</th><th scope="col">Places</th><th scope="col">Candidats</th><th scope="col">Taux d’accès</th></tr></thead>
                <tbody>{list.map(i=>{const on=i.id===id;return(
                  <tr key={i.id} className={on?'on':undefined} onClick={()=>pick(i.id,true)}>
                    <th scope="row"><div className="nm">
                      <button type="button" aria-pressed={on} onClick={e=>{e.stopPropagation();pick(i.id,true)}}>{i.c}</button>
                      <small>{i.r}</small>
                    </div></th>
                    <td>{i.code?<span className="mono">{i.capa}</span>:<span className="mono none">–</span>}</td>
                    <td>{i.code?<span className="mono">{fmt(i.voeux)}</span>:<span className="mono none">–</span>}</td>
                    <td>{i.code?<div className="rate">
                      <span className="track" aria-hidden="true"><span style={{width:i.taux+'%'}}/></span>
                      <span className="mono">{i.taux} %</span>
                    </div>:<span className="mono none">–</span>}</td>
                  </tr>)})}</tbody>
              </table>
            </div>

            {/* Téléphone : liste de boutons */}
            <ul className="ilist m-only">{list.map(i=><li key={i.id}>
              <button type="button" aria-pressed={i.id===id} onClick={()=>pick(i.id,true)}>
                <span className="il-txt">
                  <b>{i.c}</b>
                  <small className="il-reg">{i.r}</small>
                  {i.code&&<small className="il-num">{fmt(i.capa)} places · {fmt(i.voeux)} candidats</small>}
                </span>
                {i.code?<span className="il-rate">
                  <b>{i.taux} %</b>
                  <span className="bar" aria-hidden="true"><span style={{width:i.taux+'%'}}/></span>
                  <small>taux d’accès</small>
                </span>:<span className="il-none">–</span>}
              </button>
            </li>)}</ul>

            {!list.length&&<p className="empty">Aucun IUT ne correspond à « {q} ».</p>}
            <p className="note"><b>Taux d’accès</b> : part des candidats de la phase principale qui ont pu recevoir une proposition. Un taux bas signifie une formation très demandée, pas une formation meilleure. Données : open data Parcoursup, session 2025.</p>
          </div>
        </details>
      </section>
    </div>
  </>);
}

/* ---------- Carte ---------- */
function IutMap({id,onPick}){
  const sel=PTS.find(p=>p.i.id===id);
  const pin=p=>{const on=p.i.id===id,go=()=>onPick(p.i.id);return(
    <g key={p.i.id} className="pin" tabIndex="0" role="button" aria-label={p.i.c} aria-pressed={on} onClick={go} onKeyDown={onKey(go)}>
      <circle className="hit" cx={p.px} cy={p.py} r="15"/>
      <circle className="dot" cx={p.px} cy={p.py} r="5.5"><title>{p.i.c}</title></circle>
      {!on&&<text className={'lab'+(p.idf?' ilab':'')} x={r1(p.px+p.dx)} y={r1(p.py+p.dy)} textAnchor={p.a}>{p.lab}</text>}
    </g>)};
  const {cx,cy,r,k,ox,oy}=INSET;
  return(<svg viewBox={`0 0 ${VIEW[0]} ${VIEW[1]}`} className="map" role="group" aria-label={`Carte des départements de France avec les ${IUTS.length} IUT proposant le parcours BMB`}>
    <defs><clipPath id="iut-idf"><circle cx={cx} cy={cy} r={r}/></clipPath></defs>
    <g aria-hidden="true">
      <g className="deps">{DEP_PATHS}</g>
      <path className="france" d={FRANCE}/>
      <circle className="dash" cx={IDF.x} cy={IDF.y} r={IDF.r}/>
      {PTS.filter(p=>p.idf).map(p=><circle key={p.i.id} className={'mini'+(p.i.id===id?' on':'')} cx={p.x} cy={p.y} r="2.5"/>)}
    </g>
    {PTS.filter(p=>!p.idf).map(pin)}
    {sel&&!sel.idf&&<Picked p={sel}/>}
    <g>
      <g aria-hidden="true">
        <circle className="inset-bg" cx={cx} cy={cy} r={r}/>
        <g clipPath="url(#iut-idf)"><g className="deps thin" transform={`translate(${cx} ${cy}) scale(${k}) translate(${-ox} ${-oy})`}>
          {INSET_PATHS}
        </g></g>
        <circle className="dash" cx={cx} cy={cy} r={r}/>
      </g>
      {PTS.filter(p=>p.idf).map(pin)}
      {sel?.idf&&<Picked p={sel}/>}
      <text className="idf-lab" x={cx} y={cy-r-10} textAnchor="middle" aria-hidden="true">ÎLE-DE-FRANCE</text>
    </g>
  </svg>);
}

// IUT sélectionné : point rouge cerclé et étiquette sombre (plus grande sur téléphone, où la carte est réduite).
// L'étiquette passe à gauche du point si elle sortirait de la carte.
function Picked({p}){
  const {px:x,py:y}=p,name=p.i.c.split(' (')[0];
  const pill=(cls,w,h,dy)=>{const left=x+21+w>VIEW[0],rx=r1(left?x-21-w:x+21);return(
    <g className={'pill '+cls}><rect x={rx} y={r1(y-h/2)} width={w} height={h} rx={h/2}/><text x={r1(rx+w/2)} y={r1(y+dy)} textAnchor="middle">{name}</text></g>)};
  return(<g className="picked" aria-hidden="true">
    <circle className="ring" cx={x} cy={y} r="17"/>
    <circle className="red" cx={x} cy={y} r="9"/>
    {pill('d-only',Math.round(name.length*6.95+32),28,4.5)}
    {pill('m-only',Math.round(name.length*10.1+40),40,6.5)}
  </g>);
}

/* ---------- Fiche de l'IUT choisi ---------- */
function IutCard({i,cardRef}){
  const x=IUT_EXTRA[i.id]||{};
  const stat=(l,v,pct)=><div className="stat"><dt>{l}</dt><dd><span>{v}</span>{pct!=null&&<span className="bar" aria-hidden="true"><span style={{width:pct+'%'}}/></span>}</dd></div>;
  const note=i.code?x.note:'Listé par l’ONISEP, mais absent des données Parcoursup 2025 pour ce parcours (l’IUT y propose « Sciences de l’aliment et biotechnologie »). Vérifie sur la carte des formations Parcoursup 2027.';
  return(<article className="card" ref={cardRef} aria-live="polite">
    <div className="card-head swap" key={i.id}>
      <p className="reg"><span aria-hidden="true"/>{i.r}</p>
      <h2>{i.c}</h2>
      <p className="sub">{i.n} · {i.u}</p>
    </div>
    {i.code&&<dl className="stats">
      {stat('Places en 2025',<Num v={i.capa} dur={600}/>)}
      {stat('Candidats',<Num v={fmt(i.voeux)} dur={600}/>)}
      {stat('Taux d’accès',<Num v={i.taux+' %'} dur={600}/>,i.taux)}
      {stat('Bacheliers techno admis',<Num v={i.bt+' %'} dur={600}/>,i.bt)}
      {stat('Admis avec mention B ou TB',<Num v={i.btb+' %'} dur={600}/>,i.btb)}
      {stat('Boursiers admis',<Num v={i.bours+' %'} dur={600}/>,i.bours)}
    </dl>}
    {note&&<div className="info"><span><InfoIco/></span><p>{note}</p></div>}
    {x.vie&&<div className="vie">
      <h3 className="sub-h">Vivre et étudier sur place</h3>
      <dl>{x.vie.map(([l,v,n])=><div key={l}><dt>{l}</dt><dd className="v">{v}</dd>{n&&<dd className="n">{n}</dd>}</div>)}</dl>
    </div>}
    {x.contraintes&&<div className="cons">
      <h3 className="sub-h">Contraintes à connaître</h3>
      <ul>{x.contraintes.map(t=><li key={t}><span className="b-d" aria-hidden="true"/><span className="b-m" aria-hidden="true"><CheckIco/></span><span>{t}</span></li>)}</ul>
    </div>}
    {x.sources&&<p className="src">{x.sources}</p>}
    {i.code&&<a className="psup" data-umami-event="Fiche Parcoursup" data-umami-event-iut={i.c} target="_blank" rel="noreferrer" href={psupLink(i.code)}>Fiche Parcoursup <span className="sr">(nouvel onglet)</span><ExtIco/></a>}
  </article>);
}
