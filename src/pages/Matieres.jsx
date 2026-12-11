import {useState,useEffect,useRef,lazy,Suspense} from 'react';
import {useLocation,setParam} from '../router';
import {MATIERES,DOMAINS,HOOKS} from '../data';
import {INFO} from '../matieres-info';
import {FICHES,DOM_COLORS} from '../matieres3d';
import {PageHead,motion,norm,slug,reduced} from '../ui';
import {track} from '../stats';
import './Matieres.css';

// Le moteur 3D et ses modèles ne sont chargés qu'à l'ouverture d'une fiche.
const Model3D=lazy(()=>import('./Model3D'));

const ORDER=['F','M','B','S','C'];
const YEARS=['Toutes','BUT 1','BUT 2','BUT 3'];
const DEFAULT='Hématologie';   // fiche ouverte quand l'URL n'en demande aucune

// Une entrée par matière : MATIERES (nom, domaine, années, « en une phrase ») + fiche de la maquette
// (texte, TP, matériel, modèle 3D) + métiers (matieres-info.js) + questions de l'accueil (HOOKS).
const ALL=MATIERES.map(([n,d,y,phrase])=>{
  const f=FICHES[n];
  return {...f,n,d,y,phrase,slug:slug(n),metiers:INFO[n]?.metiers||[],hooks:HOOKS.filter(h=>h[2]===n).map(h=>h[0]),
    search:norm([n,phrase,f.lead,f.viz].join(' '))};
});
const yrs=m=>'BUT '+m.y.join(' · ');

const IcSearch=()=><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>;
const IcClose=()=><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m6 6 12 12"/><path d="M18 6 6 18"/></svg>;
const IcChev=()=><svg className="chev" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#556259" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>;

// La matière choisie et l'année sont dans l'URL (/matieres?m=hematologie&annee=2) : on peut partager le lien.
export default function Matieres(){
  const {params}=useLocation();
  const year=Number(params.get('annee'))||0,mParam=params.get('m');
  const [dom,setDom]=useState('all'),[q,setQ]=useState('');
  const [closed,setClosed]=useState(false);              // fiche fermée avec × (l'URL n'a alors plus de ?m=)
  const [spin,setSpin]=useState(()=>!reduced());          // pas de rotation automatique si l'animation est réduite
  const cur=mParam!=null?ALL.find(m=>m.slug===mParam)||null:closed?null:ALL.find(m=>m.n===DEFAULT);
  const [open,setOpen]=useState(()=>cur?.d||'M');        // domaine déplié (ordinateur)
  const detail=useRef(null),strips=useRef(null),first=useRef(true);

  const nq=norm(q.trim());
  const list=ALL.filter(m=>(!year||m.y.includes(year))&&(dom==='all'||m.d===dom)&&(!nq||m.search.includes(nq)));
  const by=Object.fromEntries(ORDER.map(d=>[d,list.filter(m=>m.d===d)]));
  const doms=ORDER.filter(d=>by[d].length);
  const filtered=year||dom!=='all'||q;
  const reset=()=>{setDom('all');setQ('');setParam('annee',null)};

  // Matière précédente / suivante : dans la liste filtrée si elle contient la fiche, sinon dans les 31 ; on boucle.
  const seq=cur&&list.length>1&&list.includes(cur)?list:ALL,i=cur?seq.indexOf(cur):-1;
  const prev=cur&&seq[(i+seq.length-1)%seq.length],next=cur&&seq[(i+1)%seq.length];

  const narrow=()=>window.innerWidth<=760;
  const show=()=>setTimeout(()=>{const el=detail.current;if(!el)return;const top=el.getBoundingClientRect().top;
    if(narrow()||top<0||top>window.innerHeight*.6)el.scrollIntoView({behavior:motion(),block:'start'})},40);
  const pick=m=>{setClosed(false);setParam('m',m.slug);show();track('Matière ouverte',{matiere:m.n})};
  const close=()=>{
    const s=cur.slug;setClosed(true);setParam('m',null);
    // Le focus revient sur la matière qu'on vient de fermer (ou sur le message qui remplace la fiche).
    const b=[...document.querySelectorAll('.pg-matieres [data-m="'+s+'"]')].find(el=>el.offsetParent!==null);
    if(b)b.focus();else setTimeout(()=>detail.current?.querySelector('.mt-none')?.focus(),0);
  };

  // Arrivée avec une matière dans l'URL (lien de l'accueil, de la FAQ…) : on montre directement la fiche.
  useEffect(()=>{if(mParam&&cur)setTimeout(()=>detail.current?.scrollIntoView({block:'start'}),60)},[]);
  // Le domaine de la matière affichée se déplie.
  useEffect(()=>{if(cur)setOpen(cur.d)},[cur?.n]);
  // Si les filtres vident le domaine déplié, on déplie le premier domaine qui a des résultats.
  useEffect(()=>{if(open&&!by[open].length&&doms.length)setOpen(doms[0])},[q,year,dom]);
  // Téléphone : la carte de la matière choisie défile jusqu'à être visible dans sa rangée.
  useEffect(()=>{
    const root=strips.current,b=root?.offsetParent&&root.querySelector('[aria-pressed="true"]');
    if(b){const s=b.parentElement,r=b.getBoundingClientRect(),sr=s.getBoundingClientRect();
      if(r.left<sr.left||r.right>sr.right)s.scrollBy({left:r.left-sr.left-20,behavior:first.current?'auto':motion()})}
    first.current=false;
  },[cur?.n,year,dom,nq]);

  const chip=m=>{const on=m===cur;return(
    <button key={m.n} type="button" className="chip" data-m={m.slug} aria-pressed={on} onClick={()=>pick(m)} style={{'--dot':DOM_COLORS[m.d][0]}}>
      <span className="dot" aria-hidden="true"/><span>{m.n}</span><small>{yrs(m)}</small>
    </button>)};
  const card=m=>{const on=m===cur;return(
    <button key={m.n} type="button" className="card" data-m={m.slug} aria-pressed={on} onClick={()=>pick(m)} style={{'--dot':DOM_COLORS[m.d][0]}}>
      <span>{m.n}</span><small><span aria-hidden="true"/>{yrs(m)}</small>
    </button>)};

  return(<>
    <PageHead kicker="Comprendre la formation" title="Les matières, une par une"
      intro="31 matières réparties en 5 domaines. Pour chacune : ce que c’est, ce qu’on fait en TP, le matériel utilisé, les métiers liés et un visuel interactif pour comprendre en manipulant."
      mIntro="31 matières réparties en 5 domaines. Touche une matière pour ouvrir sa fiche et son activité 3D."/>
    <div className="pg-matieres">
      <section className="wrap mt-pick">
        <div className="mt-filters">
          <label className="mt-search">
            <span className="sr">Rechercher une matière</span>
            <span className="mt-sic"><IcSearch/></span>
            <input type="search" placeholder="Rechercher : ADN, sang, qualité…" value={q} onChange={e=>setQ(e.target.value)}/>
          </label>
          <div className="mt-years" role="group" aria-label="Année">
            {YEARS.map((t,y)=><button key={t} type="button" aria-pressed={year===y} onClick={()=>setParam('annee',y||null)}>{t}</button>)}
          </div>
          <label className="mt-dom">
            <span className="sr">Domaine</span>
            <select value={dom} onChange={e=>{const v=e.target.value;setDom(v);if(v!=='all')setOpen(v)}}>
              <option value="all">Tous les domaines</option>
              {ORDER.map(d=><option key={d} value={d}>{DOMAINS[d]}</option>)}
            </select>
          </label>
        </div>
        <p className="mt-count" aria-live="polite">{list.length} matière{list.length>1?'s':''}{filtered&&<> · <button type="button" className="mt-link" onClick={reset}>tout afficher</button></>}</p>
        {!list.length&&<p className="mt-empty">Aucune matière ne correspond. <button type="button" className="mt-link" onClick={reset}>Retirer les filtres</button></p>}
        {/* Ordinateur : un domaine déplié à la fois */}
        {!!list.length&&<div className="mt-doms d-only">
          {doms.map(d=><details key={d} className="dom" name="domaine" open={open===d}
            onToggle={e=>{const o=e.currentTarget.open;setOpen(c=>o?d:c===d?null:c)}}>
            <summary>
              <span className="dot" aria-hidden="true" style={{background:DOM_COLORS[d][0]}}/>
              <b>{DOMAINS[d]}</b><span className="n">{by[d].length}</span><IcChev/>
            </summary>
            <div className="chips">{by[d].map(chip)}</div>
          </details>)}
        </div>}
      </section>

      {/* Téléphone : une rangée de cartes qui défile par domaine */}
      {!!list.length&&<section className="m-only mt-strips" ref={strips}>
        {doms.map(d=><div key={d} className="strip-grp">
          <div className="strip-h">
            <span aria-hidden="true" style={{background:DOM_COLORS[d][0]}}/>
            <b>{DOMAINS[d]}</b><span>{by[d].length}</span>
          </div>
          <div className="strip" role="group" aria-label={DOMAINS[d]}>{by[d].map(card)}</div>
        </div>)}
      </section>}

      <section className="wrap mt-detail" ref={detail}>
        {cur?<Fiche key={cur.n} m={cur} prev={prev} next={next} pick={pick} close={close} spin={spin} setSpin={setSpin}/>
          :<p className="mt-none" tabIndex="-1">Choisis une matière ci-dessus pour ouvrir sa fiche et son activité 3D.</p>}
      </section>
    </div>
  </>);
}

// Fiche d'une matière (recréée à chaque changement : la partie choisie et l'écartement repartent de zéro).
function Fiche({m,prev,next,pick,close,spin,setSpin}){
  const [part,setPart]=useState(-1),[explode,setExplode]=useState(0),[view,setView]=useState(0);
  const [dc,dt]=DOM_COLORS[m.d],pp=part>=0?m.parts[part]:null;
  const toggle=i=>setPart(p=>p===i?-1:i);
  return(<article className="fiche swap" aria-labelledby="mat-title" style={{'--dc':dc,'--dt':dt}}>
    <div className="fiche-bar"/>
    <div className="fiche-in">
      <div className="fiche-head">
        <div className="fiche-tt">
          <p className="fiche-tag"><span aria-hidden="true"/>{DOMAINS[m.d]} · {m.y.map(y=>'BUT '+y).join(', ')}</p>
          <h2 id="mat-title">{m.n}</h2>
        </div>
        <p className="fiche-lead">{m.lead}</p>
        <button className="x" type="button" aria-label="Fermer la fiche" onClick={close}><IcClose/></button>
      </div>

      <div className="fiche-cols">
        <figure className="viz">
          <figcaption><span>Activité 3D interactive</span><b>{m.viz}</b></figcaption>
          <Suspense fallback={<div className="cv cv-load" aria-busy="true">Chargement du modèle 3D…</div>}>
            <Model3D fiche={m} part={part} explode={explode} spin={spin} view={view} onPick={toggle}/>
          </Suspense>
          <div className="parts" role="group" aria-label="Parties du modèle">
            {m.parts.map((p,i)=><button key={p.n} type="button" className="pill" aria-pressed={part===i} onClick={()=>toggle(i)}>
              <span aria-hidden="true" style={{background:p.c}}/>{p.n}
            </button>)}
          </div>
          <p className="part-desc" aria-live="polite">
            <b>{pp?pp.n:'À toi de jouer'}</b> · {pp?pp.d:'Fais tourner le modèle avec la souris ou le doigt, puis clique sur une partie pour savoir ce que c’est.'}
          </p>
          <div className="ctrls">
            <label><span>Écarter<span className="d-only"> les parties</span></span>
              <input type="range" min="0" max="100" step="1" value={explode} onChange={e=>setExplode(+e.target.value)}/>
            </label>
            <div className="ctrl-btns">
              <button type="button" className="pill" onClick={()=>setSpin(s=>!s)}>{spin?'Arrêter la rotation':'Relancer la rotation'}</button>
              <button type="button" className="pill" onClick={()=>{setView(v=>v+1);setExplode(0);setPart(-1)}}>Recentrer</button>
            </div>
          </div>
        </figure>

        <div className="side">
          <div className="blk">
            <h3>En TP, tu vas par exemple…</h3>
            <ul className="tp">{m.tp.map(t=><li key={t}><span aria-hidden="true"/><span>{t}</span></li>)}</ul>
          </div>
          <div className="blk">
            <h3>Le matériel</h3>
            <ul className="mat">{m.mat.map(t=><li key={t}>{t}</li>)}</ul>
          </div>
          <div className="extra">
            {m.metiers.length>0&&<div className="jobs"><h3>Métiers liés</h3><p>{m.metiers.join(' · ')}</p></div>}
            <p className="phrase"><b>En une phrase :</b> {m.phrase}</p>
            {m.hooks.length>0&&<div className="quotes">{m.hooks.map(h=><p key={h}>« {h} »</p>)}</div>}
          </div>
        </div>
      </div>

      <div className="fiche-nav">
        <button type="button" className="prev" onClick={()=>pick(prev)}>
          <small><span className="d-only">← Matière précédente</span><span className="m-only">← Précédente</span></small>{prev.n}
        </button>
        <button type="button" className="next" onClick={()=>pick(next)}>
          <small><span className="d-only">Matière suivante →</span><span className="m-only">Suivante →</span></small>{next.n}
        </button>
      </div>
    </div>
  </article>);
}
