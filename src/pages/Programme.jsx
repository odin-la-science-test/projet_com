import {useState,useMemo,useRef} from 'react';
import {Link} from '../router';
import {MATIERES,DOMAINS,ANNEES,COMPETENCES} from '../data';
import {PageHead,motion} from '../ui';
import './Programme.css';

// Puce des « mises en pratique » : anneau sur ordinateur, coche dans une pastille sur téléphone.
const tick=<svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg>;

const EVAL=[
  ['A','Par compétences','60 crédits ECTS à valider chaque année, 180 au total. On valide des compétences plutôt que des matières isolées.'],
  ['B','En contrôle continu','Les notes s’accumulent tout au long de l’année : TP, comptes rendus, projets et SAÉ.'],
  ['C','Avec un portfolio','Il rassemble tes réalisations et montre ta progression d’une année à l’autre.']
];

export default function Programme(){
  const [y,setY]=useState(0),a=ANNEES[y],tabs=useRef([]);
  const counts=useMemo(()=>{const c={};MATIERES.filter(m=>m[2].includes(y+1)).forEach(m=>c[m[1]]=(c[m[1]]||0)+1);return c},[y]);
  const tot=Object.values(counts).reduce((s,v)=>s+v,0),doms=Object.keys(DOMAINS).filter(d=>counts[d]);
  // Sur téléphone les années défilent horizontalement : on garde l'onglet choisi visible.
  const pick=n=>{setY(n);tabs.current[n]?.scrollIntoView({block:'nearest',inline:'nearest',behavior:motion()})};
  const keyNav=e=>{
    const L=ANNEES.length,k=e.key;
    const n=k==='ArrowRight'?(y+1)%L:k==='ArrowLeft'?(y+L-1)%L:k==='Home'?0:k==='End'?L-1:-1;
    if(n<0)return;
    e.preventDefault();pick(n);tabs.current[n]?.focus({preventScroll:true});
  };
  return(<>
    <PageHead kicker="Comprendre la formation" title="Le programme, année par année" intro="2 000 h de cours, TD et TP en petits groupes, 600 h de projets, un portfolio. Évaluation par compétences, en contrôle continu, assiduité obligatoire."/>
    <div className="pg-programme">
      <section className="wrap pg-years">
        <div className="pg-tabs" role="tablist" aria-label="Années" onKeyDown={keyNav}>
          {ANNEES.map((x,n)=><button key={n} ref={el=>tabs.current[n]=el} type="button" role="tab" id={'annee-tab-'+n} aria-controls="annee-panel" aria-selected={n===y} tabIndex={n===y?0:-1} className={'pg-tab'+(n===y?' on':'')} onClick={()=>pick(n)}>
            <span className="pg-yr">BUT {n+1}</span>
            <span className="pg-tt">{x.t}</span>
            <span className="pg-sm">{x.sem}{x.s?' · stage '+x.s:''}</span>
          </button>)}
        </div>
        <div className="pg-panel" role="tabpanel" id="annee-panel" aria-labelledby={'annee-tab-'+y}>
          <div className="pg-panel-in swap" key={y}>
            <p className="pg-lead">{a.o}</p>
            <div className="pg-cols">
              <div>
                <h3>Mises en pratique</h3>
                <ul className="pg-ticks">{a.p.map(p=><li key={p}><span className="pg-tick" aria-hidden="true">{tick}</span><span>{p}</span></li>)}</ul>
              </div>
              <div>
                <h3>Stage</h3>
                <p>{a.s?<><b>{a.s}</b> en laboratoire ou en entreprise (durée à l’IUT de Lille).</>:'Pas de stage long : projets et SAÉ (situations d’apprentissage et d’évaluation) en laboratoire.'}</p>
              </div>
              <div>
                <h3>Alternance</h3>
                <p>{a.alt}</p>
              </div>
            </div>
            <div className="pg-mat">
              <h3>{tot} matières cette année</h3>
              <div className="pg-bar" aria-hidden="true">{doms.map(d=><span key={d} style={{flex:counts[d]+' 1 0',background:'var(--'+d+')'}}>{counts[d]}</span>)}</div>
              <ul className="pg-legend">{doms.map(d=><li key={d}><span aria-hidden="true" style={{background:'var(--'+d+')'}}/>{DOMAINS[d]} : {counts[d]}</li>)}</ul>
              <Link className="pg-btn" to={'/matieres?annee='+(y+1)}>Voir les matières de BUT {y+1}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap pg-sec">
        <h2 className="h2">Les 5 compétences du diplôme</h2>
        <ol className="pg-comp">
          {COMPETENCES.map(([t,d],k)=><li key={t} className="lift" data-reveal>
            <span className="pg-num" aria-hidden="true">{k+1}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </li>)}
        </ol>
      </section>

      <section className="wrap pg-sec">
        <h2 className="h2">Comment on est évalué</h2>
        <div className="pg-eval">
          {EVAL.map(([l,t,d])=><article key={l} className="lift" data-reveal>
            <span className="pg-letter" aria-hidden="true">{l}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>)}
        </div>
      </section>
    </div>
  </>);
}
