import {useState} from 'react';
import {Link} from '../router';
import {CHECK} from '../data';
import {PageHead,Num} from '../ui';

export default function PourMoi(){
  const [c,setC]=useState(()=>CHECK.map(()=>false));
  const n=c.filter(Boolean).length,blocks=CHECK.filter((x,k)=>x[1]&&!c[k]);
  const toggle=k=>setC(c.map((v,j)=>j===k?!v:v));
  let msg,cta=null;
  if(!n)msg='Coche ce qui te correspond.';
  else if(n===CHECK.length){msg='Tout est coché : le parcours BMB semble fait pour toi.';cta=['/iut','Comparer les IUT']}
  else if(n>=4){msg='Bon profil : regarde le programme en détail pour confirmer.';cta=['/programme','Voir le programme']}
  else{msg='Quelques doutes : explore les matières et les métiers avant de décider, ou regarde aussi les autres parcours du BUT Génie biologique.';cta=['/matieres','Explorer les matières']}
  return(<>
    <PageHead kicker="Se poser les bonnes questions" title="Est-ce fait pour moi ?" intro="Ce n’est pas un test officiel : juste six points concrets à vérifier avant de candidater."/>
    <section className="wrap block-s">
      <div className="grid2">
        <fieldset className="check">
          <legend className="sr">Ce qui me correspond</legend>
          {CHECK.map(([t,b],k)=><label key={t} className={c[k]?'on':''}><input type="checkbox" checked={c[k]} onChange={()=>toggle(k)}/><span>{t}{b&&<em> Exigé</em>}</span></label>)}
        </fieldset>
        <div className="verdict" aria-live="polite">
          <div className="meter" role="img" aria-label={n+' sur '+CHECK.length}><span style={{width:(n/CHECK.length*100)+'%'}}/></div>
          <p className="big"><Num v={n} dur={400}/> / {CHECK.length}</p>
          <p>{msg}</p>
          {n>0&&blocks.length>0&&<p className="warn"><b>À vérifier :</b> {blocks.map(b=>b[2]).join(' et ')} {blocks.length>1?'sont exigées':'est exigée'} à l’IUT de Lille : vérifie les conditions de chaque IUT sur sa fiche Parcoursup.</p>}
          {cta&&<Link className="btn main" to={cta[0]}>{cta[1]}</Link>}
        </div>
      </div>
      <h2 className="mt">Ce qui t’attend concrètement</h2>
      <div className="grid3">
        <div className="card"><h3>Un rythme soutenu</h3><p>2 000 h de cours, TD et TP sur 3 ans, plus 600 h de projets. L’assiduité est obligatoire et tout est évalué en contrôle continu.</p></div>
        <div className="card"><h3>Le labo au quotidien</h3><p>Les TP se font en petits groupes : il faut aimer manipuler, suivre un protocole et rédiger des comptes rendus.</p></div>
        <div className="card"><h3>Des conditions d’admission</h3><p>Manipulations sur animaux de laboratoire et vaccinations obligatoires (tuberculose, hépatite B, DTP, typhoïde) à l’IUT de Lille.</p></div>
      </div>
    </section>
  </>);
}
