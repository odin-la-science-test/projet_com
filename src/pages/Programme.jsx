import {useState,useMemo,useRef} from 'react';
import {Link} from '../router';
import {MATIERES,DOMAINS,ANNEES,COMPETENCES} from '../data';
import {PageHead} from '../ui';

export default function Programme(){
  const [y,setY]=useState(0),a=ANNEES[y],tabs=useRef([]);
  const counts=useMemo(()=>{const c={};MATIERES.filter(m=>m[2].includes(y+1)).forEach(m=>c[m[1]]=(c[m[1]]||0)+1);return c},[y]);
  const tot=Object.values(counts).reduce((s,v)=>s+v,0);
  const keyNav=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();const n=(y+d+3)%3;setY(n);tabs.current[n]?.focus()};
  return(<>
    <PageHead kicker="Comprendre la formation" title="Le programme, année par année" intro="2 000 h de cours, TD et TP en petits groupes, 600 h de projets, un portfolio. Évaluation par compétences, en contrôle continu, assiduité obligatoire."/>
    <section className="wrap block-s">
      <div className="timeline" role="tablist" aria-label="Années" onKeyDown={keyNav}>
        {ANNEES.map((x,n)=><button key={n} ref={el=>tabs.current[n]=el} role="tab" id={'tab-'+n} aria-controls="panel-annee" aria-selected={n===y} tabIndex={n===y?0:-1} className={n===y?'on':''} onClick={()=>setY(n)}>
          <span className="yr">BUT {n+1}</span><span className="tt">{x.t}</span><span className="sm">{x.sem}{x.s?' · stage '+x.s:''}</span>
        </button>)}
      </div>
      <div className="panel" role="tabpanel" id="panel-annee" aria-labelledby={'tab-'+y}>
        <div className="swap" key={y}>
        <p className="obj">{a.o}</p>
        <div className="grid3">
          <div><h3 className="h4">Mises en pratique</h3><ul className="ticks">{a.p.map(p=><li key={p}>{p}</li>)}</ul></div>
          <div><h3 className="h4">Stage</h3><p>{a.s?<><b className="hl">{a.s}</b> en laboratoire ou en entreprise (durée à l’IUT de Lille).</>:'Pas de stage long : projets et SAÉ (situations d’apprentissage et d’évaluation) en laboratoire.'}</p></div>
          <div><h3 className="h4">Alternance</h3><p>{a.alt}</p></div>
        </div>
        <h3 className="h4 mt-s">{tot} matières cette année</h3>
        <div className="bar" aria-hidden="true">{Object.keys(DOMAINS).filter(d=>counts[d]).map(d=><span key={d} className={'d-'+d} style={{flex:counts[d]}}>{counts[d]}</span>)}</div>
        <ul className="legend">{Object.keys(DOMAINS).filter(d=>counts[d]).map(d=><li key={d} className={'d-'+d}>{DOMAINS[d]} : {counts[d]}</li>)}</ul>
        <Link className="btn" to={'/matieres?annee='+(y+1)}>Voir les matières de BUT {y+1}</Link>
        </div>
      </div>

      <h2 className="mt">Les 5 compétences du diplôme</h2>
      <ol className="comp">{COMPETENCES.map(([t,d])=><li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>

      <h2 className="mt">Comment on est évalué</h2>
      <div className="grid3">
        <div className="card"><h3 className="h4">Par compétences</h3><p>60 crédits ECTS à valider chaque année, 180 au total. On valide des compétences plutôt que des matières isolées.</p></div>
        <div className="card"><h3 className="h4">En contrôle continu</h3><p>Les notes s’accumulent tout au long de l’année : TP, comptes rendus, projets et SAÉ.</p></div>
        <div className="card"><h3 className="h4">Avec un portfolio</h3><p>Il rassemble tes réalisations et montre ta progression d’une année à l’autre.</p></div>
      </div>
    </section>
  </>);
}
