import {useEffect,useRef} from 'react';
import {useLocation,Link} from './router';
import {Nav,Footer,NextPrev,ToTop,PAGES,useReveal} from './ui';
import Home from './pages/Home';
import PourMoi from './pages/PourMoi';
import Programme from './pages/Programme';
import Matieres from './pages/Matieres';
import Debouches from './pages/Debouches';
import Iut from './pages/Iut';
import Candidater from './pages/Candidater';
import Faq from './pages/Faq';

const ROUTES={'/':Home,'/pour-moi':PourMoi,'/programme':Programme,'/matieres':Matieres,'/debouches':Debouches,'/iut':Iut,'/candidater':Candidater,'/faq':Faq};
const SITE='Sous la Lamelle · BUT Génie biologique BMB';

export default function App(){
  const {path}=useLocation(),Page=ROUTES[path]||NotFound;
  const first=useRef(true);
  useReveal(path);
  // À chaque changement de page : titre de l'onglet, retour en haut, focus sur le titre (lecteurs d'écran).
  useEffect(()=>{
    const p=PAGES.find(x=>x.to===path);
    document.title=path==='/'?SITE:(p?p.title:'Page introuvable')+' · '+SITE;
    if(first.current){first.current=false;return}
    window.scrollTo({top:0,behavior:'instant'});
    document.getElementById('page-title')?.focus({preventScroll:true});
  },[path]);
  return(<>
    <a className="skip" href="#contenu">Aller au contenu</a>
    <Nav/>
    <main id="contenu" key={path}>
      <Page/>
      {Page!==NotFound&&<NextPrev/>}
    </main>
    <Footer/>
    <ToTop/>
  </>);
}

function NotFound(){
  return(<section className="wrap notfound">
    <p className="kicker">Erreur 404</p>
    <h1 tabIndex="-1" id="page-title">Cette page n’existe pas.</h1>
    <p>Le lien est peut-être ancien. Voici les pages du guide :</p>
    <ul className="paths">{PAGES.map(p=><li key={p.to}><Link to={p.to}><b>{p.title}</b><i aria-hidden="true">→</i></Link></li>)}</ul>
  </section>);
}
