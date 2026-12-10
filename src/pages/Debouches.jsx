import {useState,useRef} from 'react';
import {SECTEURS,INSERTION} from '../data';
import {CARRIERES,MASTERS,ECOLES} from '../debouches-data';
import {PageHead,motion} from '../ui';

export default function Debouches(){
  return(<>
    <PageHead kicker="Se projeter" title="Après le BUT : travailler ou continuer" intro="Les postes concrets, de l’embauche à bac + 3 jusqu’aux postes d’encadrement, et les masters et écoles d’ingénieurs accessibles ensuite."/>
    <section className="wrap block-s">
      <div className="insert">
        <h2 className="h3">Que deviennent les diplômés de l’IUT de Lille ?</h2>
        <div className="stack" role="img" aria-label={INSERTION.map(([l,v])=>l+' : '+v+' %').join(', ')}>{INSERTION.map(([l,v,d])=><span key={l} className={'d-'+d} style={{flex:v}}>{v} %</span>)}</div>
        <ul className="legend">{INSERTION.map(([l,v,d])=><li key={l} className={'d-'+d}>{l} ({v} %)</li>)}</ul>
        <p className="note">Promotions 2023 et 2024, sources InserJeunes et InserSup, reprises sur la fiche Parcoursup de l’IUT.</p>
      </div>

      <h2 className="mt">Évoluer : du premier poste au poste d’encadrement</h2>
      <p className="sub">Choisis un secteur, puis un échelon pour lire une fiche de poste type. Les missions réelles varient selon l’employeur.</p>
      <Carrieres/>
      <p className="callout"><b>Bon à savoir :</b> le BUT BMB fait partie des diplômes qui permettent d’être recruté comme technicien·ne de laboratoire de biologie médicale, à l’hôpital ou en laboratoire privé (article L.4352-2 du code de la santé publique).</p>

      <h2 className="mt">Où travailler</h2>
      <ul className="cards">{SECTEURS.map(s=><li key={s.t} className="card">
        <h3 className="h4"><span aria-hidden="true">{s.ic}</span> {s.t}</h3>
        <ul>{s.m.map(m=><li key={m}>{m}</li>)}</ul>
        <p className="where"><b>Où :</b> {s.w}</p>
      </li>)}</ul>

      <h2 className="mt">Continuer : les masters possibles</h2>
      <p className="sub">Candidature sur dossier via la plateforme nationale Mon Master. Exemples de mentions nationales adaptées à un BUT BMB :</p>
      <ul className="masters">{MASTERS.map(([t,c,d])=><li key={t} className="card">
        <p className="tag">Master</p>
        <h3 className="h4">{t}</h3>
        <p>{c}</p>
        <p className="where"><b>Pour devenir :</b> {d}</p>
      </li>)}</ul>

      <h2 className="mt">Continuer : les écoles d’ingénieurs</h2>
      <p className="sub">Après le BUT, on entre en général en 1re année du cycle ingénieur par « admission sur titre » : dossier, parfois entretien. Exemples :</p>
      <ol className="schools">{ECOLES.map(([n,s,d])=><li key={n}><div><b>{n}</b><small>{s}</small></div><p>{d}</p></li>)}</ol>
      <p className="note">Les conditions (dates, places, prérequis) changent chaque année : vérifie toujours sur le site de l’école.</p>
    </section>
  </>);
}

function Carrieres(){
  const [sid,setSid]=useState(CARRIERES[0].id),[k,setK]=useState(0),fiche=useRef(null);
  const sec=CARRIERES.find(c=>c.id===sid),step=sec.steps[k],n=sec.steps.length;
  const choose=i=>{setK(i);if(window.innerWidth<860)setTimeout(()=>fiche.current?.scrollIntoView({behavior:motion(),block:'start'}),40)};
  return(<div className="career">
    <div className="sectors" role="tablist" aria-label="Secteur">
      {CARRIERES.map(c=><button key={c.id} role="tab" aria-selected={c.id===sid} className={c.id===sid?'on':''} onClick={()=>{setSid(c.id);setK(0)}}>
        <span aria-hidden="true">{c.ic}</span>{c.t}</button>)}
    </div>
    <div className="career-grid">
      <div className="ladder" key={sid}>
        <p className="ladder-top" aria-hidden="true">↑ Évolution</p>
        <ol>{sec.steps.map((s,i)=><li key={s.t} style={{'--k':i,'--n':n}}>
          <button className={'rung'+(i===k?' on':'')} aria-pressed={i===k} onClick={()=>choose(i)}>
            <span className="lvlno">{i+1}</span><span><b>{s.t}</b><small>{s.lvl}</small></span>
          </button>
        </li>)}</ol>
        <p className="ladder-where"><b>Employeurs :</b> {sec.where}</p>
      </div>
      <article ref={fiche} className="jobcard swap" key={sid+k} aria-live="polite">
        <div className="job-head">
          <span className="job-badge">Fiche de poste type</span>
          <span className="job-lvl">Échelon {k+1} sur {n} · {step.lvl}</span>
        </div>
        <h3>{step.t}</h3>
        <p className="job-meta"><span aria-hidden="true">{sec.ic}</span> {sec.t}</p>
        <dl className="job-acces"><dt>Accès</dt><dd>{step.acces}</dd></dl>
        <h4>Missions principales</h4>
        <ul className="ticks">{step.missions.map(m=><li key={m}>{m}</li>)}</ul>
        <h4>Compétences attendues</h4>
        <ul className="skills">{step.skills.map(s=><li key={s}>{s}</li>)}</ul>
        <div className="job-nav">
          <button className="btn small ghost" disabled={k===0} onClick={()=>choose(k-1)}>↓ Échelon précédent</button>
          <button className="btn small" disabled={k===n-1} onClick={()=>choose(k+1)}>Échelon suivant ↑</button>
        </div>
      </article>
    </div>
    {sec.note&&<p className="note">{sec.note}</p>}
  </div>);
}
