import {CALENDRIER,JURY,CONSEILS} from '../data';
import {PageHead,calStatus,dateRange} from '../ui';
import './Candidater.css';

const Check=()=><svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg>;

const QUI=[
  ['Bacs :','général, STL, ST2S ou STAV.'],
  ['Bac général :','spécialités conseillées SVT, physique-chimie, mathématiques.'],
  ['Bac techno :','STL recommandé (toutes spécialités), ST2S possible.'],
  ['Places priorisées :','en BUT, l’objectif est 50 % de bacheliers technologiques par établissement.'],
  ['Langue :','anglais en LV1 ; niveau B2 en français exigé.']
];

export default function Candidater(){
  // Étapes passées / en cours / à venir, calculées à la date du jour ; next = première étape non terminée.
  const {st,next}=calStatus();
  const pill=k=>st[k]==='now'?'En cours':'Prochaine étape';
  const done=k=>st[k]==='past'&&<span className="sr">Étape terminée : </span>;
  const nx=CALENDRIER[next];
  return(<>
    <PageHead kicker="Agir" title="Candidater en 2027" intro="Tout se passe sur Parcoursup. Voici le calendrier officiel, ce que regarde le jury et comment préparer ton dossier."/>
    <div className="pg-cand">
      <section className="wrap cd-cal">
        <h2 className="h2">Le calendrier Parcoursup 2027</h2>
        {/* Ordinateur : frise complète, l'étape à venir dans une carte blanche */}
        <ol className="cd-tl d-only">{CALENDRIER.map((c,k)=><li key={c[2]} className={st[k]+(k===next?' on':'')}>
          <time dateTime={c[0]}>{dateRange(c[0],c[1])}</time>
          <div className="cd-tl-body">
            <span className="cd-dot" aria-hidden="true"/>
            <div className="cd-tl-txt">
              <div className="cd-tl-head"><b>{done(k)}{c[2]}</b>{k===next&&<em>{pill(k)}</em>}</div>
              <span>{c[3]}</span>
            </div>
          </div>
        </li>)}</ol>
        {/* Téléphone : carte « Prochaine étape », puis les autres étapes numérotées */}
        {nx&&<div className="cd-next m-only">
          <em>{pill(next)}</em>
          <time dateTime={nx[0]}>{dateRange(nx[0],nx[1])}</time>
          <b>{nx[2]}</b>
          <span>{nx[3]}</span>
        </div>}
        <ol className="cd-steps m-only">{CALENDRIER.map((c,k)=>k===next?null:<li key={c[2]} className={st[k]}>
          <span className="cd-mk" aria-hidden="true"><span>{st[k]==='past'?<Check/>:k+1}</span><i/></span>
          <div className="cd-step">
            <time dateTime={c[0]}>{dateRange(c[0],c[1])}</time>
            <b>{done(k)}{c[2]}</b>
            <span>{c[3]}</span>
          </div>
        </li>)}</ol>
      </section>

      <div className="wrap cd-duo">
        <section className="cd-who" data-reveal>
          <h2 className="h2">Qui peut candidater ?</h2>
          <ul>{QUI.map(([b,t])=><li key={b}><span className="cd-ic" aria-hidden="true"><Check/></span><span><b>{b}</b> {t}</span></li>)}</ul>
        </section>
        <section className="cd-jury" data-reveal>
          <div className="cd-jury-head">
            <h2 className="h2">Ce que regarde le jury</h2>
            <p>Grille de l’IUT de Lille pour 2026. Chaque IUT publie la sienne sur sa fiche Parcoursup.</p>
          </div>
          <ul>{JURY.map(([t,p,d])=><li key={t}>
            <div className="cd-jh"><b>{t}</b><span>{p} %</span></div>
            <div className="cd-bar" aria-hidden="true"><span style={{width:p+'%'}}/></div>
            <p>{d}</p>
          </li>)}</ul>
        </section>
      </div>

      <section className="wrap cd-tips" data-reveal>
        <h2 className="h2">5 conseils pour ton projet de formation motivé</h2>
        <ol className="cd-snap">{CONSEILS.map((c,k)=><li key={c}><span aria-hidden="true">{k+1}</span><p>{c}</p></li>)}</ol>
      </section>

      <section className="wrap cd-prat" data-reveal>
        {/* Titre visible sur téléphone seulement (lu par les lecteurs d'écran sur ordinateur) */}
        <h2 className="h2">En pratique</h2>
        <div className="cd-snap cd-cards">
          <article className="lift"><h3>Coût</h3><p><b>178 €</b> de droits d’inscription par an à Lille, 0 € pour les boursiers, plus la CVEC. L’alternance est gratuite pour l’apprenti·e.</p></article>
          <article className="lift"><h3>Entrer en 2e ou 3e année</h3><p>Hors Parcoursup, sur dossier. À Lille : sur <a href="https://ecandidat.univ-lille.fr" target="_blank" rel="noreferrer">ecandidat.univ-lille.fr</a> pour les candidats français et européens.</p></article>
          <article className="lift"><h3>Contact à Lille</h3><p>Département Génie biologique, avenue Paul Langevin, 59650 Villeneuve-d’Ascq.<br/>Accueil : <a href="tel:+33359632270">03 59 63 22 70</a><br/><a href="mailto:iut-biologie@univ-lille.fr">iut-biologie@univ-lille.fr</a></p></article>
        </div>
      </section>
    </div>
  </>);
}
