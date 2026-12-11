import {useState,useRef} from 'react';
import {SECTEURS,INSERTION} from '../data';
import {CARRIERES,MASTERS,ECOLES} from '../debouches-data';
import {PageHead,motion} from '../ui';
import './Debouches.css';

// Pictogrammes 24×24 au trait, repris de la maquette.
const Svg=({s=20,w=1.8,children})=><svg aria-hidden="true" viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
const DROP=<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>;
const SCOPE=<><path d="m10 3 4 2-3 7-4-2z"/><path d="M12.5 9.5a6 6 0 0 1 3.5 9.5"/><path d="M5 21h14"/><path d="M8 17h5"/></>;
const FLASK=<><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/></>;
const PETRI=<><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.5"/><circle cx="14.5" cy="13" r="2"/><circle cx="10" cy="15.5" r="1"/></>;
const CLIP=<><rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9 5V3h6v2"/><path d="M9 11h6"/><path d="M9 15h4"/></>;
const INFO=<><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.5"/></>;
const CHECK=<path d="m5 12 4.5 4.5L19 7"/>;
const CHEV=<path d="m6 9 6 6 6-6"/>;

// Secteurs de carrière : pictogramme et couleur du pictogramme dans la fiche de poste.
const CAR_LOOK={medical:[DROP,'var(--M)'],recherche:[SCOPE,'var(--B)'],industrie:[FLASK,'var(--S)']};
// Cartes « Où travailler » : pictogramme par secteur (titres de SECTEURS).
const WORK_IC={'Biologie médicale':DROP,'Recherche':SCOPE,'Pharma, biotech, cosmétique':FLASK,'Laboratoires spécialisés':PETRI,'Qualité':CLIP};

export default function Debouches(){
  return(<>
    <PageHead kicker="Se projeter" title="Après le BUT : travailler ou continuer" intro="Les postes concrets, de l’embauche à bac + 3 jusqu’aux postes d’encadrement, et les masters et écoles d’ingénieurs accessibles ensuite."/>
    <div className="pg-debouches">
      <section className="wrap dbx-s dbx-s-ins">
        <div className="dbx-insert">
          <h2>Que deviennent les diplômés de l’IUT de Lille ?</h2>
          <div className="dbx-bar" role="img" aria-label={INSERTION.map(([l,v])=>l+' : '+v+' %').join(', ')}>
            {INSERTION.map(([l,v,d])=><span key={l} style={{flex:v+' 1 0',background:`var(--${d})`}}>{v} %</span>)}
          </div>
          <ul className="dbx-legend">{INSERTION.map(([l,v,d])=><li key={l}><span aria-hidden="true" style={{background:`var(--${d})`}}/>{l} ({v} %)</li>)}</ul>
          <p className="dbx-note">Promotions 2023 et 2024, sources InserJeunes et InserSup, reprises sur la fiche Parcoursup de l’IUT.</p>
        </div>
      </section>

      <section className="wrap dbx-s">
        <div className="dbx-head">
          <h2 className="h2">Évoluer : du premier poste au poste d’encadrement</h2>
          <p className="dbx-sub">Choisis un secteur, puis un échelon pour lire une fiche de poste type. Les missions réelles varient selon l’employeur.</p>
        </div>
        <Carrieres/>
        <div className="dbx-callout">
          <span><Svg>{INFO}</Svg></span>
          <p><b>Bon à savoir :</b> le BUT BMB fait partie des diplômes qui permettent d’être recruté comme technicien·ne de laboratoire de biologie médicale, à l’hôpital ou en laboratoire privé (article L.4352-2 du code de la santé publique).</p>
        </div>
      </section>

      <section className="wrap dbx-s">
        <div className="dbx-head"><h2 className="h2">Où travailler</h2></div>
        <ul className="dbx-sectors dbx-strip">{SECTEURS.map(s=><li key={s.t} className="dbx-card lift" data-reveal>
          <span className="dbx-ic" aria-hidden="true"><Svg s={22}>{WORK_IC[s.t]}</Svg></span>
          <h3>{s.t}</h3>
          <ul>{s.m.map(m=><li key={m}>{m}</li>)}</ul>
          <p className="dbx-foot"><b>Où :</b> {s.w}</p>
        </li>)}</ul>
      </section>

      <section className="wrap dbx-s">
        <div className="dbx-head">
          <h2 className="h2">Continuer : les masters possibles</h2>
          <p className="dbx-sub">Candidature sur dossier via la plateforme nationale Mon Master. Exemples de mentions nationales adaptées à un BUT BMB :</p>
        </div>
        <ul className="dbx-masters dbx-strip">{MASTERS.map(([t,c,d])=><li key={t} className="dbx-card dbx-mcard lift" data-reveal>
          <p className="dbx-tag">Master</p>
          <h3>{t}</h3>
          <p className="dbx-card-p">{c}</p>
          <p className="dbx-foot"><b>Pour devenir :</b> {d}</p>
        </li>)}</ul>
      </section>

      <section className="wrap dbx-s">
        <div className="dbx-head">
          <h2 className="h2">Continuer : les écoles d’ingénieurs</h2>
          <p className="dbx-sub">Après le BUT, on entre en général en 1re année du cycle ingénieur par « admission sur titre » : dossier, parfois entretien. Exemples :</p>
        </div>
        {/* Ordinateur : liste numérotée ouverte */}
        <ol className="dbx-schools d-only">{ECOLES.map(([n,s,d],i)=><li key={n} data-reveal>
          <span className="dbx-num" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
          <div><b>{n}</b><small>{s}</small></div>
          <p>{d}</p>
        </li>)}</ol>
        {/* Téléphone : accordéon */}
        <ol className="dbx-acc m-only">{ECOLES.map(([n,s,d])=><li key={n}>
          <details>
            <summary>
              <span><b>{n}</b><small>{s}</small></span>
              <span className="dbx-chev" aria-hidden="true"><Svg>{CHEV}</Svg></span>
            </summary>
            <p>{d}</p>
          </details>
        </li>)}</ol>
        <p className="dbx-note">Les conditions (dates, places, prérequis) changent chaque année : vérifie toujours sur le site de l’école.</p>
      </section>
    </div>
  </>);
}

function Carrieres(){
  const [sid,setSid]=useState(CARRIERES[0].id),[k,setK]=useState(0);
  const ladder=useRef(null),card=useRef(null),prevBtn=useRef(null),nextBtn=useRef(null);
  const sec=CARRIERES.find(c=>c.id===sid),step=sec.steps[k],n=sec.steps.length;
  const [ic,col]=CAR_LOOK[sid]||[];
  const lvl=`Échelon ${k+1} sur ${n} · ${step.lvl}`;
  const pickSector=id=>{setSid(id);setK(0)};
  // Onglets : flèches gauche/droite, Début, Fin.
  const onTabKey=e=>{
    const i=CARRIERES.findIndex(c=>c.id===sid),last=CARRIERES.length-1;
    const j={ArrowRight:i===last?0:i+1,ArrowLeft:i===0?last:i-1,Home:0,End:last}[e.key];
    if(j===undefined)return;
    e.preventDefault();
    pickSector(CARRIERES[j].id);
    document.getElementById('dbx-tab-'+CARRIERES[j].id)?.focus();
  };
  // Échelon choisi. Quand la fiche est sous l'échelle (téléphone, fenêtre étroite), on l'amène à l'écran.
  const choose=i=>{
    setK(i);
    setTimeout(()=>{
      const c=card.current,l=ladder.current;if(!c||!l)return;
      const top=c.getBoundingClientRect().top;
      if(top>=l.getBoundingClientRect().bottom-1&&(top<70||top>window.innerHeight*.6))c.scrollIntoView({behavior:motion(),block:'start'});
    },40);
  };
  // Échelon précédent / suivant : si le bouton devient inactif, le focus passe à l'autre.
  const move=d=>{
    const j=k+d;choose(j);
    const other=j===0?nextBtn:j===n-1?prevBtn:null;
    if(other)setTimeout(()=>other.current?.focus({preventScroll:true}),0);
  };
  return(<>
    <div className="dbx-tabs" role="tablist" aria-label="Secteur" onKeyDown={onTabKey}>
      {CARRIERES.map(c=>{const on=c.id===sid;return(
        <button key={c.id} id={'dbx-tab-'+c.id} type="button" role="tab" aria-selected={on} aria-controls="dbx-panel" tabIndex={on?0:-1} className="dbx-tab" onClick={()=>pickSector(c.id)}>
          <Svg>{CAR_LOOK[c.id]?.[0]}</Svg>{c.t}
        </button>)})}
    </div>
    <div className="dbx-grid" id="dbx-panel" role="tabpanel" aria-labelledby={'dbx-tab-'+sid}>
      <div className="dbx-ladder" ref={ladder}>
        <p className="kick" aria-hidden="true">↑ Évolution</p>
        {/* Échelon le plus élevé en haut */}
        <ol className="dbx-rungs" reversed key={sid}>
          {sec.steps.map((s,i)=><li key={s.t} style={{'--i':i}}>
            <button type="button" className="dbx-rung" aria-pressed={i===k} onClick={()=>choose(i)}>
              <span className="dbx-no">{i+1}</span>
              <span className="dbx-rung-t"><b>{s.t}</b><small>{s.lvl}</small></span>
            </button>
          </li>).reverse()}
        </ol>
        <p className="dbx-where"><b>Employeurs :</b> {sec.where}</p>
      </div>
      <article className="dbx-job" ref={card} aria-live="polite">
        <div className="dbx-job-in swap" key={sid+'-'+k}>
          <div className="dbx-job-head">
            <span className="dbx-badge">Fiche de poste type</span>
            <span className="dbx-step d-only">{lvl}</span>
          </div>
          <div className="dbx-job-title">
            <span className="dbx-step m-only">{lvl}</span>
            <h3>{step.t}</h3>
            <p className="dbx-job-sec"><span style={{color:col}}><Svg s={18}>{ic}</Svg></span>{sec.t}</p>
          </div>
          <dl className="dbx-acces"><dt>Accès</dt><dd>{step.acces}</dd></dl>
          <div className="dbx-blk">
            <h4>Missions principales</h4>
            <ul className="dbx-missions">{step.missions.map(m=><li key={m}>
              <span className="dbx-tick" aria-hidden="true"><Svg s={14} w={2.4}>{CHECK}</Svg></span><span>{m}</span>
            </li>)}</ul>
          </div>
          <div className="dbx-blk">
            <h4>Compétences attendues</h4>
            <ul className="dbx-skills">{step.skills.map(s=><li key={s}>{s}</li>)}</ul>
          </div>
        </div>
        <div className="dbx-job-nav">
          <button ref={prevBtn} type="button" disabled={k===0} onClick={()=>move(-1)}><span className="d-only">↓ Échelon précédent</span><span className="m-only">↓ Précédent</span></button>
          <button ref={nextBtn} type="button" disabled={k===n-1} onClick={()=>move(1)}><span className="d-only">Échelon suivant ↑</span><span className="m-only">Suivant ↑</span></button>
        </div>
      </article>
    </div>
    {sec.note&&<p className="dbx-note">{sec.note}</p>}
  </>);
}
