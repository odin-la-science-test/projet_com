import {useState,useEffect,useRef,lazy,Suspense} from 'react';
import {useLocation,setParam} from '../router';
import {MATIERES,DOMAINS,HOOKS} from '../data';
import {INFO} from '../matieres-info';
import {PageHead,motion,norm,slug} from '../ui';

// Les visuels interactifs ne sont chargés qu'à l'ouverture d'une matière.
const Viz=lazy(()=>import('../viz'));

// La matière choisie et l'année sont dans l'URL (/matieres?m=hematologie&annee=2) : on peut partager le lien.
export default function Matieres(){
  const {params}=useLocation();
  const year=Number(params.get('annee'))||0,selSlug=params.get('m');
  const [dom,setDom]=useState('all'),[q,setQ]=useState('');
  const detail=useRef(null),chips=useRef(null),first=useRef(true);
  const cur=MATIERES.find(m=>slug(m[0])===selSlug),info=cur&&INFO[cur[0]];
  const list=MATIERES.filter(m=>(!year||m[2].includes(year))&&(dom==='all'||m[1]===dom)&&norm(m[0]+' '+m[3]+' '+(INFO[m[0]]?.d||'')).includes(norm(q)));
  const hooks=cur?HOOKS.filter(h=>h[2]===cur[0]):[];
  const filtered=year||dom!=='all'||q;
  const reset=()=>{setDom('all');setQ('');setParam('annee',null)};
  const narrow=()=>window.innerWidth<920;
  const idx=cur?list.indexOf(cur):-1,prev=idx>0?list[idx-1]:null,next=idx>=0&&idx<list.length-1?list[idx+1]:null;

  // Arrivée avec une matière dans l'URL, sur mobile : on montre directement la fiche.
  useEffect(()=>{if(first.current&&cur&&narrow())setTimeout(()=>detail.current?.scrollIntoView({block:'start'}),60);first.current=false},[]);

  // Sur ordinateur, la liste des matières défile seule pour garder la matière choisie visible.
  useEffect(()=>{const col=chips.current,on=col?.querySelector('.chip.on');if(!on||narrow())return;
    const c=col.getBoundingClientRect(),r=on.getBoundingClientRect();
    if(r.top<c.top||r.bottom>c.bottom)col.scrollTo({top:col.scrollTop+r.top-c.top-col.clientHeight/2+r.height/2,behavior:motion()})},[selSlug]);

  const show=()=>setTimeout(()=>{const el=detail.current;if(!el)return;const top=el.getBoundingClientRect().top;
    if(narrow()||top<0||top>window.innerHeight*.6)el.scrollIntoView({behavior:motion(),block:'start'})},40);
  const pick=m=>{setParam('m',slug(m));show()};
  const close=()=>{setParam('m',null);if(narrow())chips.current?.scrollIntoView({behavior:motion(),block:'start'})};

  return(<>
    <PageHead kicker="Comprendre la formation" title="Les matières, une par une" intro="31 matières réparties en 5 domaines. Pour chacune : ce que c’est, ce qu’on fait en TP, le matériel utilisé, les métiers liés et un visuel interactif pour comprendre en manipulant."/>
    <section className="wrap block-s">
      <div className="filters">
        <label className="search"><span className="sr">Rechercher une matière</span><input type="search" placeholder="Rechercher : ADN, sang, qualité…" value={q} onChange={e=>setQ(e.target.value)}/></label>
        <div className="seg" role="group" aria-label="Année">{[0,1,2,3].map(v=><button key={v} aria-pressed={year===v} className={year===v?'on':''} onClick={()=>setParam('annee',v||null)}>{v?'BUT '+v:'Toutes'}</button>)}</div>
        <label><span className="sr">Domaine</span><select value={dom} onChange={e=>setDom(e.target.value)}><option value="all">Tous les domaines</option>{Object.entries(DOMAINS).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
      </div>
      <p className="count" aria-live="polite">{list.length} matière{list.length>1?'s':''}{filtered&&<> · <button className="link" onClick={reset}>tout afficher</button></>}</p>
      <div className="matgrid">
        <div className="chipcol" ref={chips}>
          <div className="chips">{list.map(m=><button key={m[0]} aria-pressed={m===cur} className={'chip d-'+m[1]+(m===cur?' on':'')} onClick={()=>pick(m[0])}>{m[0]}<small>{m[2].map(y=>'BUT '+y).join(' · ')}</small></button>)}
            {!list.length&&<p className="empty">Aucune matière ne correspond. <button className="link" onClick={reset}>Retirer les filtres</button></p>}</div>
        </div>
        <div ref={detail} className="detailcol">
          {cur?<article key={cur[0]} className={'detail swap d-'+cur[1]} aria-labelledby="mat-title">
            <div className="det-head">
              <p className="tag">{DOMAINS[cur[1]]} · {cur[2].map(y=>'BUT '+y).join(', ')}</p>
              <button className="x" onClick={close} aria-label="Fermer la fiche">×</button>
            </div>
            <h2 className="h3" id="mat-title">{cur[0]}</h2>
            <p className="det-lead">{info.d}</p>
            <Suspense fallback={<div className="vz vz-load" aria-busy="true">Chargement du visuel…</div>}><Viz ids={info.viz}/></Suspense>
            <div className="det-cols">
              <div><h3 className="h5">En TP, tu vas par exemple…</h3><ul className="ticks">{info.tp.map(t=><li key={t}>{t}</li>)}</ul></div>
              <div><h3 className="h5">Le matériel</h3><ul className="skills">{info.outils.map(t=><li key={t}>{t}</li>)}</ul>
                <h3 className="h5">Métiers liés</h3><p className="det-jobs">{info.metiers.join(' · ')}</p></div>
            </div>
            <p className="det-sum"><b>En une phrase :</b> {cur[3]}</p>
            {hooks.map(h=><p key={h[0]} className="q">« {h[0]} »</p>)}
            <div className="det-nav">
              {prev?<button className="np-btn" onClick={()=>pick(prev[0])}><small>← Matière précédente</small>{prev[0]}</button>:<span/>}
              {next&&<button className="np-btn r" onClick={()=>pick(next[0])}><small>Matière suivante →</small>{next[0]}</button>}
            </div>
          </article>:<div className="detail empty-detail"><p><b>Sélectionne une matière</b> pour voir ce qu’on y fait et la manipuler en visuel interactif.</p><ul className="legend">{Object.entries(DOMAINS).map(([k,v])=><li key={k} className={'d-'+k}>{v}</li>)}</ul></div>}
        </div>
      </div>
    </section>
  </>);
}
