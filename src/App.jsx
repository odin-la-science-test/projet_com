import {useEffect,useRef} from 'react';
import {useLocation,Link} from './router';
import {Nav,Footer,NextPrev,TabBar,PAGES,SITE,useReveal} from './ui';
import Home from './pages/Home';
import PourMoi from './pages/PourMoi';
import Programme from './pages/Programme';
import Matieres from './pages/Matieres';
import Debouches from './pages/Debouches';
import Iut from './pages/Iut';
import Candidater from './pages/Candidater';
import Faq from './pages/Faq';

const ROUTES={'/':Home,'/pour-moi':PourMoi,'/programme':Programme,'/matieres':Matieres,'/debouches':Debouches,'/iut':Iut,'/candidater':Candidater,'/faq':Faq};
const FULL=SITE+' · BUT Génie biologique BMB';

export default function App(){
  const {path}=useLocation(),Page=ROUTES[path]||NotFound;
  const first=useRef(true);
  useReveal(path);
  // À chaque changement de page : titre de l'onglet, retour en haut, focus sur le titre visible (lecteurs d'écran).
  useEffect(()=>{
    const p=PAGES.find(x=>x.to===path);
    document.title=path==='/'?FULL:(p?p.title:'Page introuvable')+' · '+FULL;
    if(first.current){first.current=false;return}
    window.scrollTo({top:0,behavior:'instant'});
    [...document.querySelectorAll('[data-page-title]')].find(h=>h.offsetParent!==null)?.focus({preventScroll:true});
  },[path]);
  return(<>
    <a className="skip" href="#contenu">Aller au contenu</a>
    <Nav/>
    <main id="contenu" key={path} tabIndex="-1">
      <Page/>
      {Page!==NotFound&&<NextPrev/>}
    </main>
    <Footer/>
    <TabBar/>
  </>);
}

function NotFound(){
  return(<section className="wrap notfound">
    <p className="kick">Erreur 404</p>
    <h1 className="h2" tabIndex="-1" data-page-title>Cette page n’existe pas.</h1>
    <p>Le lien est peut-être ancien. Voici les pages du guide :</p>
    <ul>{PAGES.map(p=><li key={p.to}><Link to={p.to}>{p.title}</Link></li>)}</ul>
  </section>);
}
