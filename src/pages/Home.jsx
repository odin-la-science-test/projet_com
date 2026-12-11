import {useState} from 'react';
import {Link} from '../router';
import {FIGURES,HOOKS,CALENDRIER,INSERTION} from '../data';
import {slug,calStatus,Num,Lockup} from '../ui';
import HeroField from './HeroField';
import './Home.css';

// Icônes 24×24 de la maquette (trait).
const Ico=({s=22,w=1.8,children})=><svg aria-hidden="true" viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
const I={
  person:<><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6"/></>,
  book:<><path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/></>,
  pin:<><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></>,
  cal:<><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M4 10h16"/></>,
  flask:<><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/></>,
  up:<><path d="M6 18 18 6"/><path d="M9 6h9v9"/></>,
  arrow:<><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  chev:<path d="m6 9 6 6 6-6"/>
};

const PATHS=[
  ['/pour-moi','Je me demande si c’est pour moi','6 points à vérifier en 1 minute',I.person],
  ['/programme','Je veux savoir ce qu’on y apprend','Les 3 années, les stages, l’alternance',I.book],
  ['/iut','Je compare les IUT','Places, demandes, taux d’accès',I.pin],
  ['/candidater','Je prépare mes vœux 2027','Dates, critères du jury, conseils',I.cal]
];

const BRIEF=[
  [I.flask,'Ce qu’on y fait','Beaucoup de TP en petits groupes : hémogramme, culture de bactéries et de cellules, PCR, dosages. 31 matières, de la chimie à la bioinformatique.','/matieres','Explorer les matières →'],
  [I.person,'Pour qui','Bacs général (SVT, physique-chimie, maths conseillés), STL, ST2S ou STAV. Sélection sur dossier via Parcoursup, avec 50 % de places visées pour les bacs technologiques.','/pour-moi','Vérifier si c’est pour moi →'],
  [I.up,'Et après',`À l’IUT de Lille, ${INSERTION[0][1]} % des diplômés sont en emploi salarié et ${INSERTION[1][1]} % poursuivent leurs études (master, école d’ingénieurs).`,'/debouches','Voir les débouchés →']
];

// Dates du calendrier Parcoursup (« 2026-12-17 »).
const day=s=>new Date(s+'T00:00:00');
const fr=(s,o)=>day(s).toLocaleDateString('fr-FR',o);
const longDate=s=>fr(s,{day:'numeric',month:'long',year:'numeric'}).replace(/^1 /,'1er ');

export default function Home(){
  const [i,setI]=useState(0),h=HOOKS[i];
  const {st,next}=calStatus(),c=CALENDRIER[next];
  // Étape en cours ou à venir : grand numéro du jour de début ; si l'étape dure plusieurs jours, on précise la fin.
  const ns=c&&{
    kick:st[next]==='now'?'En ce moment sur Parcoursup':'Prochaine étape Parcoursup',
    d:day(c[0]).getDate(),
    my:fr(c[0],{month:'long',year:'numeric'}),
    myShort:fr(c[0],{month:'short',year:'numeric'}),
    until:c[0]!==c[1]?'Jusqu’au '+longDate(c[1]):null,
    t:c[2]
  };

  return(<div className="pg-home">
    {/* Héros : bandeau sombre (ordinateur), carte arrondie (téléphone) */}
    <section className="hero">
      <div className="wrap hero-in">
        <div className="hero-row">
          <div className="hero-txt">
            <Lockup className="hero-lockup d-only"/>
            <p className="hero-kick m-only">L’actualité du BUT Génie biologique</p>
            <p className="hero-title">BUT Génie biologique · parcours <abbr title="Biologie médicale et biotechnologie">BMB</abbr></p>
            <h1 tabIndex="-1" data-page-title>Analyser le vivant pour soigner, chercher, produire.</h1>
            <p className="hero-intro">Le parcours <b>Biologie médicale et biotechnologie</b> forme en 3 ans des techniciens de laboratoire : analyses médicales à l’hôpital, recherche, industrie pharmaceutique.<span className="d-only"> Ce guide rassemble ce qu’il faut savoir pour choisir, comparer les IUT et candidater.</span></p>
            <Link className="hero-btn m-only" to="/pour-moi">Est-ce fait pour moi ?<Ico s={20} w={2}>{I.arrow}</Ico></Link>
          </div>
          <div className="hero-field" aria-hidden="true"><HeroField/></div>
        </div>
        <ul className="figs d-only">{FIGURES.map(([n,l])=><li key={l}><b><Num v={n}/></b><span>{l}</span></li>)}</ul>
      </div>
    </section>

    {/* Prochaine étape, version compacte (téléphone) */}
    {ns&&<Link to="/candidater" className="m-ns m-only">
      <span className="m-ns-date"><b>{ns.d}</b><small>{ns.myShort}</small></span>
      <span className="m-ns-txt">
        <small>{ns.kick}</small>
        <b>{ns.t}</b>
        {ns.until&&<span className="m-ns-until">{ns.until}</span>}
        <span className="m-ns-more">Voir tout le calendrier →</span>
      </span>
    </Link>}

    {/* Chiffres clés en bandeau défilant (téléphone) */}
    <section className="m-sec m-only">
      <h2 className="h2" id="home-chiffres">En chiffres</h2>
      <ul className="m-figs snap" tabIndex="0" aria-labelledby="home-chiffres">
        {FIGURES.map(([n,l])=><li key={l}><b><Num v={n}/></b><span>{l}</span></li>)}
      </ul>
    </section>

    <section className="wrap sec">
      <h2 className="h2">Par où commencer ?</h2>
      <ul className="paths d-only">
        {PATHS.map(([to,t,d],k)=><li key={to} data-reveal>
          <Link to={to} className="lift">
            <span className="p-num" aria-hidden="true">{String(k+1).padStart(2,'0')}</span>
            <b>{t}</b>
            <span className="p-d">{d}</span>
            <span className="p-go" aria-hidden="true">→</span>
          </Link>
        </li>)}
      </ul>
      <ul className="m-paths m-only">
        {PATHS.map(([to,t,d,ic])=><li key={to} data-reveal>
          <Link to={to}>
            <span className="ico" aria-hidden="true"><Ico>{ic}</Ico></span>
            <span className="mp-txt"><b>{t}</b><span>{d}</span></span>
            <span className="mp-go"><Ico s={20} w={2}>{I.arrow}</Ico></span>
          </Link>
        </li>)}
      </ul>
    </section>

    <section className="wrap qrow">
      <aside className="qcard" aria-label="Une question pour se lancer" data-reveal>
        <p className="qc-tag">Une question de {h[1].toLowerCase()}</p>
        <p className="qc-q" aria-live="polite"><span className="swap" key={i}>{h[0]}</span></p>
        <div className="qc-act">
          <Link className="qc-btn main" to={'/matieres?m='+slug(h[2])}>Où l’apprend-on ?</Link>
          <button type="button" className="qc-btn" onClick={()=>setI((i+1)%HOOKS.length)}>Autre question <small>{i+1}/{HOOKS.length}</small></button>
        </div>
      </aside>
      {ns&&<Link to="/candidater" className="ns lift d-only" data-reveal>
        <p className="ns-k"><Ico s={18}>{I.cal}</Ico>{ns.kick}</p>
        <p className="ns-date"><span className="ns-day">{ns.d}</span><span className="ns-my">{ns.my}</span></p>
        <p className="ns-t">{ns.t}</p>
        {ns.until&&<p className="ns-until">{ns.until}</p>}
        <span className="ns-more">Voir tout le calendrier →</span>
      </Link>}
    </section>

    <section className="wrap sec">
      <h2 className="h2">Le parcours en bref</h2>
      <div className="brief snap">
        {BRIEF.map(([ic,t,p,to,l])=><article key={to} className="lift" data-reveal>
          <span className="ico" aria-hidden="true"><Ico>{ic}</Ico></span>
          <h3>{t}</h3>
          <p>{p}</p>
          <Link to={to}>{l}</Link>
        </article>)}
      </div>
    </section>

    {/* À propos (téléphone : le pied de page n'est pas affiché) */}
    <details className="about m-only">
      <summary>À propos de ce guide<span className="chev"><Ico s={20}>{I.chev}</Ico></span></summary>
      <p>Guide indépendant sur le BUT Génie biologique, parcours Biologie médicale et biotechnologie. Les chiffres changent chaque année : vérifie toujours sur la fiche Parcoursup de l’IUT avant de faire tes vœux. La répartition des matières par année est une synthèse et varie selon les IUT.</p>
    </details>
  </div>);
}
