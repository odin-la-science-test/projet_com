import {useState} from 'react';
import {Link} from '../router';
import {CHECK} from '../data';
import {PageHead,Num} from '../ui';
import './PourMoi.css';

const ico=paths=><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths}</svg>;

// Ce qui t'attend concrètement : [titre, texte, icône]
const EXPECT=[
  ['Un rythme soutenu','2 000 h de cours, TD et TP sur 3 ans, plus 600 h de projets. L’assiduité est obligatoire et tout est évalué en contrôle continu.',
    <><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M4 10h16"/></>],
  ['Le labo au quotidien','Les TP se font en petits groupes : il faut aimer manipuler, suivre un protocole et rédiger des comptes rendus.',
    <><path d="m10 3 4 2-3 7-4-2z"/><path d="M12.5 9.5a6 6 0 0 1 3.5 9.5"/><path d="M5 21h14"/><path d="M8 17h5"/></>],
  ['Des conditions d’admission','Manipulations sur animaux de laboratoire et vaccinations obligatoires (tuberculose, hépatite B, DTP, typhoïde) à l’IUT de Lille.',
    <><rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9 5V3h6v2"/><path d="M9 11h6"/><path d="M9 15h4"/></>]
];

export default function PourMoi(){
  const [c,setC]=useState(()=>CHECK.map(()=>false));
  const n=c.filter(Boolean).length,tot=CHECK.length,blocks=CHECK.filter((x,k)=>x[1]&&!c[k]);
  const toggle=k=>setC(c.map((v,j)=>j===k?!v:v));
  let msg,cta=null;
  if(!n)msg='Coche ce qui te correspond.';
  else if(n===tot){msg='Tout est coché : le parcours BMB semble fait pour toi.';cta=['/iut','Comparer les IUT']}
  else if(n>=4){msg='Bon profil : regarde le programme en détail pour confirmer.';cta=['/programme','Voir le programme']}
  else{msg='Quelques doutes : explore les matières et les métiers avant de décider, ou regarde aussi les autres parcours du BUT Génie biologique.';cta=['/matieres','Explorer les matières']}
  return(<>
    <PageHead kicker="Se poser les bonnes questions" title="Est-ce fait pour moi ?" intro="Ce n’est pas un test officiel : juste six points concrets à vérifier avant de candidater."/>
    <div className="pg-pourmoi">
      <section className="wrap pm-test">
        <fieldset className="pm-list">
          <legend className="sr">Ce qui me correspond</legend>
          {CHECK.map(([t,b],k)=><label key={t} className={'pm-opt'+(c[k]?' on':'')}>
            <input type="checkbox" checked={c[k]} onChange={()=>toggle(k)}/>
            <span className="pm-n" aria-hidden="true">{String(k+1).padStart(2,'0')}</span>
            <span className="pm-t"><span>{t}</span>{b&&<>{' '}<em>Exigé</em></>}</span>
          </label>)}
        </fieldset>
        {/* Ordinateur : carte verte à côté de la liste. Téléphone : barre de score collante en bas, conseils en dessous. */}
        <div className="pm-side">
          <div className="pm-score" aria-live="polite">
            <p className="pm-big"><Num v={n} dur={400}/><span className="pm-of"> / {tot}</span></p>
            <div className="pm-body">
              <div className="pm-segs" role="img" aria-label={n+' sur '+tot}>{CHECK.map((x,k)=><span key={k} className={k<n?'on':undefined}/>)}</div>
              <p className="pm-msg">{msg}</p>
            </div>
          </div>
          <div className="pm-more" aria-live="polite">
            {n>0&&blocks.length>0&&<p className="pm-warn"><b>À vérifier :</b> {blocks.map(b=>b[2]).join(' et ')} {blocks.length>1?'sont exigées':'est exigée'} à l’IUT de Lille : vérifie les conditions de chaque IUT sur sa fiche Parcoursup.</p>}
            {cta&&<Link className="pm-cta" to={cta[0]}>{cta[1]}</Link>}
          </div>
        </div>
      </section>

      <section className="wrap pm-expect">
        <h2 className="h2">Ce qui t’attend concrètement</h2>
        <div className="pm-cards">
          {EXPECT.map(([t,d,i])=><article key={t} className="pm-card lift" data-reveal>
            <span className="pm-ico" aria-hidden="true">{ico(i)}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>)}
        </div>
      </section>
    </div>
  </>);
}
