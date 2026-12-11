import {useState,useEffect,useRef} from 'react';
import {Link,useLocation} from './router';
import {SOURCES,CALENDRIER} from './data';
import {track} from './stats';

export const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const motion=()=>reduced()?'auto':'smooth';
export const onKey=fn=>e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}};
export const fmt=n=>n.toLocaleString('fr-FR');
export const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
export const slug=s=>norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

export const SITE='Les petits génies';

// Ordre de lecture conseillé : sert au menu, au numéro de « lame » et aux liens « page suivante ».
export const PAGES=[
  {to:'/',nav:'Accueil',title:'Accueil'},
  {to:'/pour-moi',nav:'Pour moi ?',title:'Est-ce fait pour moi ?'},
  {to:'/programme',nav:'Programme',title:'Le programme'},
  {to:'/matieres',nav:'Matières',title:'Les matières'},
  {to:'/debouches',nav:'Débouchés',title:'Après le BUT'},
  {to:'/iut',nav:'Les IUT',title:'Comparer les IUT'},
  {to:'/candidater',nav:'Candidater',title:'Candidater en 2027'},
  {to:'/faq',nav:'FAQ',title:'Foire aux questions'}
];
const pageOf=path=>PAGES.find(p=>p.to===path);

/* ---------- Version téléphone : onglets, rubriques, page suivante ---------- */
// Rubriques regroupées sous un même onglet (barre segmentée sous l'en-tête).
const GROUPS={
  formation:[['/programme','Programme'],['/matieres','Matières'],['/pour-moi','Pour moi ?']],
  plus:[['/debouches','Débouchés'],['/faq','Questions']]
};
const groupOf=path=>Object.keys(GROUPS).find(g=>GROUPS[g].some(([to])=>to===path));
// Enchaînement des pages sur téléphone (suit l'ordre des onglets).
const M_NEXT={'/programme':'/matieres','/matieres':'/pour-moi','/pour-moi':'/programme','/iut':'/candidater','/candidater':'/faq','/debouches':'/faq'};

const ico=(paths,sw=1.7)=><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">{paths}</svg>;
const TABS=[
  {to:'/',label:'Accueil',on:p=>p==='/',icon:<path d="M4 11.5 12 4l8 7.5V20h-5v-6H9v6H4z"/>},
  {to:'/programme',label:'Formation',on:p=>groupOf(p)==='formation',icon:<><path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/></>},
  {to:'/iut',label:'IUT',on:p=>p==='/iut',icon:<><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></>},
  {to:'/candidater',label:'Vœux',on:p=>p==='/candidater',icon:<><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M4 10h16"/></>},
  {to:'/debouches',label:'Plus',on:p=>groupOf(p)==='plus',icon:<><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></>}
];

export function TabBar(){
  const {path}=useLocation();
  return(<nav className="tabbar" aria-label="Navigation principale">
    {TABS.map(t=>{const on=t.on(path);return(
      <Link key={t.to} to={t.to} aria-current={on?'page':undefined}><span aria-hidden="true">{ico(t.icon)}</span>{t.label}</Link>
    )})}
  </nav>);
}

/* ---------- Animations ---------- */
// Blocs marqués data-reveal : apparaissent en fondu au défilement, en cascade entre frères.
export function useReveal(key){
  useEffect(()=>{
    if(reduced()||!('IntersectionObserver' in window))return;
    const io=new IntersectionObserver(es=>es.forEach(e=>{
      if(!e.isIntersecting)return;
      const el=e.target;io.unobserve(el);el.classList.add('in');
      // Une fois apparu, on retire les classes pour ne pas gêner les effets de survol.
      const done=ev=>{if(ev.target!==el)return;el.removeEventListener('transitionend',done);el.classList.remove('rv','in');el.style.removeProperty('--d')};
      el.addEventListener('transitionend',done);
    }),{rootMargin:'0px 0px -6% 0px',threshold:.06});
    const t=setTimeout(()=>document.querySelectorAll('main [data-reveal]').forEach(el=>{
      if(el.classList.contains('rv')||el.dataset.revealed)return;
      el.dataset.revealed='1';
      const sib=[...el.parentElement.children].filter(c=>c.hasAttribute('data-reveal'));
      el.style.setProperty('--d',Math.min(sib.indexOf(el),8)*70+'ms');
      el.classList.add('rv');io.observe(el);
    }),0);
    return()=>{clearTimeout(t);io.disconnect()};
  },[key]);
}

// Nombre animé : compte depuis 0 quand il devient visible, puis de l'ancienne à la nouvelle valeur.
const NUM=/\d+(?:[\s ]\d{3})*/g;
const nums=s=>(String(s).match(NUM)||[]).map(m=>+m.replace(/\D/g,""));
const draw=(s,vals)=>{let i=0;return String(s).replace(NUM,()=>fmt(Math.round(vals[i++])))};
export function Num({v,dur=1100}){
  const text=String(v),ref=useRef(null),prev=useRef(null);
  const [shown,setShown]=useState(()=>reduced()?text:draw(text,nums(text).map(()=>0)));
  useEffect(()=>{
    const to=nums(text),from=prev.current||to.map(()=>0);prev.current=to;
    if(reduced()){setShown(text);return}
    let raf,t0;
    const run=()=>{raf=requestAnimationFrame(function step(t){
      t0??=t;const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
      setShown(draw(text,to.map((x,i)=>(from[i]??0)+(x-(from[i]??0))*e)));
      if(k<1)raf=requestAnimationFrame(step);
    })};
    if(!from.some(Boolean)&&ref.current&&'IntersectionObserver' in window){
      const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();run()}});
      io.observe(ref.current);
      return()=>{io.disconnect();cancelAnimationFrame(raf)};
    }
    run();return()=>cancelAnimationFrame(raf);
  },[text]);
  return <span ref={ref}><span aria-hidden="true">{shown}</span><span className="sr">{text}</span></span>;
}

/* ---------- Calendrier Parcoursup ---------- */
const day=s=>new Date(s+'T00:00:00');
export function calStatus(){
  const t=new Date();t.setHours(0,0,0,0);
  const st=CALENDRIER.map(([a,b])=>t>day(b)?'past':t>=day(a)?'now':'next');
  return {st,next:st.findIndex(s=>s!=='past')};
}
export function dateRange(a,b){
  const o={day:'numeric',month:'long'},y={...o,year:'numeric'};
  return a===b?day(a).toLocaleDateString('fr-FR',y):day(a).toLocaleDateString('fr-FR',o)+' → '+day(b).toLocaleDateString('fr-FR',y);
}

/* ---------- Logo ---------- */
// Pictogramme + « Les petits génies ». light : version claire pour fond sombre.
export function Brandmark({light=false,sep=true}){
  const v=light?'-light':'';
  return(<span className="brandmark" aria-hidden="true">
    <img className="bm-ico" src={`/brand/microscope${v}.webp`} alt="" width="294" height="316"/>
    {sep&&<span className="bm-sep"/>}
    <span className="bm-words">
      <span className="bm-top"><span className="bm-les">Les petits</span><img className="bm-sprig" src={`/brand/sprig${v}.webp`} alt="" width="142" height="146"/></span>
      <span className="bm-gen">génies</span>
    </span>
  </span>);
}
// Logo complet avec la baseline, sur fond sombre (accueil, pied de page).
export function Lockup({small=false,className=''}){
  return(<div role="img" aria-label="Les petits génies, l’actualité du BUT Génie biologique" className={'lockup'+(small?' sm':'')+(className?' '+className:'')}>
    <Brandmark light/>
    <span className="bm-base" aria-hidden="true">L’actualité du BUT Génie biologique</span>
  </div>);
}

/* ---------- Navigation ---------- */
export function Nav(){
  const {path}=useLocation(),group=groupOf(path);
  return(<>
    <header className="topbar">
      <div className="topbar-in">
        <Link to="/" className="home-link" aria-label="Les petits génies, accueil"><Brandmark/></Link>
        <nav aria-label="Pages" className="mainnav">
          {PAGES.slice(1).map(p=><Link key={p.to} to={p.to} className="navlink" aria-current={path===p.to?'page':undefined}>{p.nav}</Link>)}
          <Link to="/candidater" className="cta" onClick={()=>track('Bouton Vœux 2027')}>Vœux 2027</Link>
        </nav>
      </div>
    </header>
    <header className="m-head">
      <Link to="/" className="home-link" aria-label="Les petits génies, accueil"><Brandmark sep={false}/></Link>
      <Link to="/candidater" className="cta" onClick={()=>track('Bouton Vœux 2027')}>Vœux 2027</Link>
    </header>
    {group&&<nav className="rubriques" aria-label="Rubriques">
      {GROUPS[group].map(([to,l])=><Link key={to} to={to} aria-current={path===to?'page':undefined}>{l}</Link>)}
    </nav>}
  </>);
}

// En-tête de page : fil d'Ariane + titre + numéro de « lame » (ordinateur), version compacte (téléphone).
export function PageHead({kicker,title,intro,mIntro}){
  const {path}=useLocation(),i=PAGES.findIndex(x=>x.to===path),p=PAGES[i];
  const n=String(i+1).padStart(2,'0'),tot=String(PAGES.length).padStart(2,'0');
  return(<>
    <header className="phead">
      <div className="wrap phead-in">
        <nav aria-label="Fil d’Ariane" className="crumbs"><Link to="/">Accueil</Link><span aria-hidden="true">/</span><span aria-current="page">{p?.nav}</span></nav>
        <div className="phead-row">
          <div className="phead-txt">
            {kicker&&<p className="kick">{kicker}</p>}
            <h1 tabIndex="-1" data-page-title>{title}</h1>
            {intro&&<p className="phead-intro">{intro}</p>}
          </div>
          <div className="lame" aria-hidden="true">
            <div className="lame-lbl"><span>LAME</span><b>{n}<small>/{tot}</small></b></div>
            <div className="lame-spec"><span><i/><i/><i/><i/></span></div>
          </div>
        </div>
      </div>
    </header>
    <div className="m-phead">
      {kicker&&<p className="kick">{kicker}</p>}
      <h1 tabIndex="-1" data-page-title>{title}</h1>
      {(mIntro||intro)&&<p>{mIntro||intro}</p>}
    </div>
  </>);
}

const arrow=ico(<><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,2);
export function NextPrev(){
  const {path}=useLocation(),i=PAGES.findIndex(p=>p.to===path);
  if(i<0)return null;
  const prev=PAGES[i-1],next=PAGES[i+1],mn=pageOf(M_NEXT[path]);
  return(<>
    <nav className="wrap nextprev" aria-label="Pages voisines">
      {prev?<Link to={prev.to} className="np prev lift"><small>← Précédent</small><b>{prev.title}</b></Link>:<div/>}
      {next?<Link to={next.to} className="np next lift"><small>Suivant →</small><b>{next.title}</b></Link>:<div/>}
    </nav>
    {mn&&<Link to={mn.to} className="m-next"><span><small>Suivant</small>{mn.title}</span>{arrow}</Link>}
  </>);
}

export function Footer(){
  return(<footer className="foot">
    <div className="wrap foot-in">
      <div className="foot-col">
        <Lockup small/>
        <p>Guide indépendant sur le BUT Génie biologique, parcours Biologie médicale et biotechnologie. Les chiffres changent chaque année : vérifie toujours sur la fiche Parcoursup de l’IUT avant de faire tes vœux. La répartition des matières par année est une synthèse et varie selon les IUT.</p>
      </div>
      <div className="foot-col">
        <h2>Pages</h2>
        <ul>{PAGES.map(p=><li key={p.to}><Link to={p.to}>{p.title}</Link></li>)}</ul>
      </div>
      <div className="foot-col">
        <h2>Sources (décembre 2026)</h2>
        <ul>{SOURCES.map(([l,u])=><li key={u}><a href={u} target="_blank" rel="noreferrer">{l}</a></li>)}</ul>
      </div>
    </div>
  </footer>);
}
