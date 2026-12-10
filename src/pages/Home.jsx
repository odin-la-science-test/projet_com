import {useState} from 'react';
import {Link} from '../router';
import {FIGURES,HOOKS,CALENDRIER,INSERTION} from '../data';
import {slug,calStatus,dateRange,Num} from '../ui';

const PATHS=[
  ['/pour-moi','Je me demande si c’est pour moi','6 points à vérifier en 1 minute'],
  ['/programme','Je veux savoir ce qu’on y apprend','Les 3 années, les stages, l’alternance'],
  ['/iut','Je compare les IUT','Places, demandes, taux d’accès'],
  ['/candidater','Je prépare mes vœux 2027','Dates, critères du jury, conseils']
];

export default function Home(){
  const [i,setI]=useState(0),h=HOOKS[i];
  const {st,next}=calStatus(),c=CALENDRIER[next];
  return(<>
    <section className="hero">
      <div className="field" aria-hidden="true"><i/><i/><i/><i/><i/></div>
      <div className="wrap">
        <img className="hero-logo" src="/logo-full.webp" alt="Sous la Lamelle, l’actualité du BUT Génie biologique" width="400" height="124"/>
        <p className="lead">BUT Génie biologique · parcours <abbr title="Biologie médicale et biotechnologie">BMB</abbr></p>
        <h1 tabIndex="-1" id="page-title">Analyser le vivant pour soigner, chercher, produire.</h1>
        <p className="intro">Le parcours <b>Biologie médicale et biotechnologie</b> forme en 3 ans des techniciens de laboratoire : analyses médicales à l’hôpital, recherche, industrie pharmaceutique. Ce guide rassemble ce qu’il faut savoir pour choisir, comparer les IUT et candidater.</p>
        <ul className="figs">{FIGURES.map(([n,l])=><li key={l}><b><Num v={n}/></b><span>{l}</span></li>)}</ul>
        <h2 className="h-paths">Par où commencer ?</h2>
        <ul className="paths">{PATHS.map(([to,t,d])=><li key={to}><Link to={to}><b>{t}</b><span>{d}</span><i aria-hidden="true">→</i></Link></li>)}</ul>
      </div>
    </section>

    <section className="wrap block-s">
      <div className="home-grid">
        <aside className="qcard" aria-label="Une question pour se lancer">
          <p className="tag">Une question de {h[1].toLowerCase()}</p>
          <p className="q-big swap" key={i} aria-live="polite">{h[0]}</p>
          <div className="row">
            <Link className="btn main" to={'/matieres?m='+slug(h[2])}>Où l’apprend-on ?</Link>
            <button className="btn ghost" onClick={()=>setI((i+1)%HOOKS.length)}>Autre question <small>{i+1}/{HOOKS.length}</small></button>
          </div>
        </aside>
        {c&&<Link to="/candidater" className="nextstep">
          <p className="tag">{st[next]==='now'?'En ce moment sur Parcoursup':'Prochaine étape Parcoursup'}</p>
          <p className="ns-date">{dateRange(c[0],c[1])}</p>
          <p className="ns-t">{c[2]}</p>
          <span className="more">Voir tout le calendrier →</span>
        </Link>}
      </div>

      <h2 className="mt">Le parcours en bref</h2>
      <div className="grid3 brief">
        <article className="card">
          <h3>Ce qu’on y fait</h3>
          <p>Beaucoup de TP en petits groupes : hémogramme, culture de bactéries et de cellules, PCR, dosages. 31 matières, de la chimie à la bioinformatique.</p>
          <Link className="more" to="/matieres">Explorer les matières →</Link>
        </article>
        <article className="card">
          <h3>Pour qui</h3>
          <p>Bacs général (SVT, physique-chimie, maths conseillés), STL, ST2S ou STAV. Sélection sur dossier via Parcoursup, avec 50 % de places visées pour les bacs technologiques.</p>
          <Link className="more" to="/pour-moi">Vérifier si c’est pour moi →</Link>
        </article>
        <article className="card">
          <h3>Et après</h3>
          <p>À l’IUT de Lille, {INSERTION[0][1]} % des diplômés sont en emploi salarié et {INSERTION[1][1]} % poursuivent leurs études (master, école d’ingénieurs).</p>
          <Link className="more" to="/debouches">Voir les débouchés →</Link>
        </article>
      </div>
    </section>
  </>);
}
