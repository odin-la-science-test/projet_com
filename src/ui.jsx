import {useState,useEffect,useRef} from 'react';
import {Link,useLocation} from './router';
import {SOURCES,CALENDRIER} from './data';

export const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const motion=()=>reduced()?'auto':'smooth';
export const onKey=fn=>e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}};
export const fmt=n=>n.toLocaleString('fr-FR');
export const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
export const slug=s=>norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

// Ordre de lecture conseillé : sert au menu et aux liens « page suivante ».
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

/* ---------- Animations ---------- */
// Blocs qui apparaissent en fondu quand on les fait défiler, en cascade dans un même groupe.
const REVEAL=[
  '.hero .wrap>:not(ul):not(.hero-logo)','.figs>li','.paths>li','.phead .wrap>*',
  '.block-s>h2','.grid2>*','.grid3>*','.home-grid>*','.cards>li','.comp>li','.steps3>li','.tips>li',
  '.cal>li','.jury>li','.faq>details','.insert','.callout','.mapgrid>*','.timeline','.panel',
  '.filters','.tablewrap','.matgrid','.nextprev>*','.notfound>*','.sectors','.career-grid>*','.masters>li','.schools>li','.themes','.faqgroup>h2','.mat-layout'
].join(',');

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
    document.querySelectorAll('main '+REVEAL.split(',').join(',main ')).forEach(el=>{
      if(el.classList.contains('rv'))return;
      const i=Array.prototype.indexOf.call(el.parentElement.children,el);
      el.style.setProperty('--d',Math.min(i,8)*70+'ms');
      el.classList.add('rv');io.observe(el);
    });
    return()=>io.disconnect();
  },[key]);
}

// Nombre animé : compte depuis 0 quand il devient visible, puis de l'ancienne à la nouvelle valeur.
const NUM=/\d+(?:[\s ]\d{3})*/g;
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

/* ---------- Navigation ---------- */
export function Nav(){
  const [open,setOpen]=useState(false),{path}=useLocation(),bar=useRef(null),head=useRef(null);
  useEffect(()=>{
    let raf=0;
    const f=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
      const max=document.documentElement.scrollHeight-innerHeight;
      bar.current?.style.setProperty('--p',max>0?Math.min(1,scrollY/max):0);
      head.current?.classList.toggle('scrolled',scrollY>8);
    })};
    f();window.addEventListener('scroll',f,{passive:true});window.addEventListener('resize',f);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',f);window.removeEventListener('resize',f)};
  },[path]);
  useEffect(()=>setOpen(false),[path]);
  useEffect(()=>{
    if(!open)return;
    const close=e=>e.key==='Escape'&&setOpen(false);
    window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);
  },[open]);
  return(<header className="nav" ref={head}>
    <Link to="/" className="brand" aria-label="Sous la Lamelle, accueil"><img src="/logo.webp" alt="" width="141" height="40"/></Link>
    <button className="burger" aria-expanded={open} aria-controls="menu" onClick={()=>setOpen(!open)}>
      <span className="sr">Menu</span><i/><i/><i/>
    </button>
    <nav id="menu" aria-label="Pages" className={open?'open':''}>
      {PAGES.slice(1).map(p=><Link key={p.to} to={p.to} className={path===p.to?'on':''} aria-current={path===p.to?'page':undefined}>{p.nav}</Link>)}
      <Link to="/candidater" className="cta">Vœux 2027</Link>
    </nav>
    <span className="progress" ref={bar} aria-hidden="true"/>
  </header>);
}

export function PageHead({title,intro,kicker}){
  const {path}=useLocation(),p=PAGES.find(x=>x.to===path);
  return(<header className="phead">
    <div className="wrap">
      <nav aria-label="Fil d’Ariane" className="crumbs"><Link to="/">Accueil</Link><span aria-hidden="true"> / </span><span aria-current="page">{p?.nav}</span></nav>
      {kicker&&<p className="kicker">{kicker}</p>}
      <h1 tabIndex="-1" id="page-title">{title}</h1>
      {intro&&<p className="pintro">{intro}</p>}
    </div>
  </header>);
}

export function NextPrev(){
  const {path}=useLocation(),i=PAGES.findIndex(p=>p.to===path);
  if(i<0)return null;
  const prev=PAGES[i-1],next=PAGES[i+1];
  return(<nav className="wrap nextprev" aria-label="Pages voisines">
    {prev?<Link to={prev.to} className="np prev"><small>← Précédent</small><b>{prev.title}</b></Link>:<span/>}
    {next&&<Link to={next.to} className="np next"><small>Suivant →</small><b>{next.title}</b></Link>}
  </nav>);
}

export function ToTop(){
  const [show,setShow]=useState(false);
  useEffect(()=>{const f=()=>setShow(window.scrollY>900);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[]);
  return <button className={'totop'+(show?' show':'')} onClick={()=>window.scrollTo({top:0,behavior:motion()})} aria-label="Revenir en haut" tabIndex={show?0:-1}>↑</button>;
}

export function Footer(){
  return(<footer>
    <div className="wrap fgrid">
      <div>
        <img className="flogo" src="/logo-full-light.webp" alt="Sous la Lamelle, l’actualité du BUT Génie biologique" width="240" height="74" loading="lazy"/>
        <p>Guide indépendant sur le BUT Génie biologique, parcours Biologie médicale et biotechnologie. Les chiffres changent chaque année : vérifie toujours sur la fiche Parcoursup de l’IUT avant de faire tes vœux. La répartition des matières par année est une synthèse et varie selon les IUT.</p>
      </div>
      <div>
        <h2>Pages</h2>
        <ul className="flinks">{PAGES.map(p=><li key={p.to}><Link to={p.to}>{p.title}</Link></li>)}</ul>
      </div>
      <div>
        <h2>Sources (décembre 2026)</h2>
        <ul>{SOURCES.map(([l,u])=><li key={u}><a href={u} target="_blank" rel="noreferrer">{l}</a></li>)}</ul>
      </div>
    </div>
  </footer>);
}
