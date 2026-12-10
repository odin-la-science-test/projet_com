import {CALENDRIER,JURY,CONSEILS} from '../data';
import {PageHead,calStatus,dateRange} from '../ui';

export default function Candidater(){
  const {st,next}=calStatus();
  return(<>
    <PageHead kicker="Agir" title="Candidater en 2027" intro="Tout se passe sur Parcoursup. Voici le calendrier officiel, ce que regarde le jury et comment préparer ton dossier."/>
    <section className="wrap block-s">
      <h2>Le calendrier Parcoursup 2027</h2>
      <ol className="cal">{CALENDRIER.map((c,k)=><li key={c[2]} className={st[k]+(k===next?' focus':'')}>
        <time dateTime={c[0]}>{dateRange(c[0],c[1])}</time>
        <b>{c[2]}{k===next&&<em>{st[k]==='now'?'En cours':'Prochaine étape'}</em>}</b>
        <span>{c[3]}</span>
      </li>)}</ol>

      <div className="grid2 mt">
        <div>
          <h2>Qui peut candidater ?</h2>
          <ul className="ticks">
            <li><b>Bacs :</b> général, STL, ST2S ou STAV.</li>
            <li><b>Bac général :</b> spécialités conseillées SVT, physique-chimie, mathématiques.</li>
            <li><b>Bac techno :</b> STL recommandé (toutes spécialités), ST2S possible.</li>
            <li><b>Places priorisées :</b> en BUT, l’objectif est 50 % de bacheliers technologiques par établissement.</li>
            <li><b>Langue :</b> anglais en LV1 ; niveau B2 en français exigé.</li>
          </ul>
        </div>
        <div>
          <h2>Ce que regarde le jury</h2>
          <p className="note">Grille de l’IUT de Lille pour 2026. Chaque IUT publie la sienne sur sa fiche Parcoursup.</p>
          <ul className="jury">{JURY.map(([t,p,d])=><li key={t}><div className="jhead"><b>{t}</b><span>{p} %</span></div><div className="jbar"><span style={{width:p+'%'}}/></div><p>{d}</p></li>)}</ul>
        </div>
      </div>

      <h2 className="mt">5 conseils pour ton projet de formation motivé</h2>
      <ol className="tips">{CONSEILS.map(c=><li key={c}>{c}</li>)}</ol>

      <div className="grid3 mt">
        <div className="card"><h3 className="h4">Coût</h3><p><b className="hl">178 €</b> de droits d’inscription par an à Lille, 0 € pour les boursiers, plus la CVEC. L’alternance est gratuite pour l’apprenti·e.</p></div>
        <div className="card"><h3 className="h4">Entrer en 2e ou 3e année</h3><p>Hors Parcoursup, sur dossier. À Lille : sur <a href="https://ecandidat.univ-lille.fr" target="_blank" rel="noreferrer">ecandidat.univ-lille.fr</a> pour les candidats français et européens.</p></div>
        <div className="card"><h3 className="h4">Contact à Lille</h3><p>Département Génie biologique, avenue Paul Langevin, 59650 Villeneuve-d’Ascq.<br/>Accueil : <a href="tel:+33359632270">03 59 63 22 70</a><br/><a href="mailto:iut-biologie@univ-lille.fr">iut-biologie@univ-lille.fr</a></p></div>
      </div>
    </section>
  </>);
}
