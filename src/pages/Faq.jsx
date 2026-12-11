import {useState} from 'react';
import {Link} from '../router';
import {FAQ,FAQ_THEMES,SOURCES} from '../data';
import {PageHead,norm} from '../ui';
import './Faq.css';

const IcSearch=()=><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>;
const IcChev=({sw=2})=><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>;
const IcPlus=()=><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>;
const IcInfo=()=><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.5"/></svg>;
const plural=(n,w)=>n+' '+w+(n>1?'s':'');

export default function Faq(){
  const [q,setQ]=useState('');
  const [open,setOpen]=useState(FAQ[0][1]);        // question ouverte
  const [theme,setTheme]=useState(FAQ_THEMES[0]);  // thème déplié
  const [shut,setShut]=useState([]);               // thèmes repliés à la main pendant une recherche
  const s=norm(q.trim());
  const list=FAQ.filter(([,qq,a])=>norm(qq+' '+a).includes(s));
  const groups=FAQ_THEMES.map(t=>[t,list.filter(f=>f[0]===t)]).filter(g=>g[1].length);
  const search=v=>{setQ(v);setShut([])};
  // Accordéon exclusif : ouvrir une question referme la précédente.
  const toggle=(qq,e)=>{
    if(e.currentTarget.open)setOpen(qq);
    else setOpen(o=>o===qq?null:o);
  };
  // Thèmes : un seul déplié à la fois. Pendant une recherche, tous les thèmes trouvés sont dépliés.
  const toggleTheme=(t,e)=>{
    if(e.target!==e.currentTarget)return; // événement venu d'une question
    const o=e.currentTarget.open;
    if(s)setShut(x=>o?x.filter(y=>y!==t):x.includes(t)?x:[...x,t]);
    else if(o)setTheme(t);
    else setTheme(x=>x===t?null:x);
  };
  return(<>
    <PageHead kicker="En résumé" title="Foire aux questions" intro={`${FAQ.length} réponses courtes aux questions que tout le monde se pose, classées par thème.`}/>
    <div className="pg-faq">
      <div className="wrap fq-search">
        <label>
          <span className="sr">Rechercher dans la FAQ</span>
          <span className="fq-sic"><IcSearch/></span>
          <input type="search" placeholder="Rechercher : stage, bourse, vaccin…" value={q} onChange={e=>search(e.target.value)}/>
        </label>
      </div>

      <section className="wrap fq-body">
        <p className="sr" aria-live="polite">{s?(list.length?plural(list.length,'question')+(list.length>1?' trouvées':' trouvée'):'Aucune question ne correspond.'):''}</p>
        {groups.length>0&&<div className="fq-themes">{groups.map(([t,items])=>
          <details key={t} className="fq-theme" name={s?undefined:'theme'} open={s?!shut.includes(t):theme===t} onToggle={e=>toggleTheme(t,e)}>
            <summary>
              <h2>{t}</h2>
              <span className="fq-n">{items.length}<span className="fq-nw">{' '+(items.length>1?'questions':'question')}</span></span>
              <span className="fq-chev" aria-hidden="true"><IcChev/></span>
            </summary>
            <div className="fq-qs">{items.map(([,qq,a,link])=><details key={qq} className="fq-q" name="faq" open={open===qq} onToggle={e=>toggle(qq,e)}>
              <summary><span>{qq}</span><span className="fq-pm" aria-hidden="true"><IcPlus/></span></summary>
              <div className="fq-a"><p>{a}</p>{link&&<Link to={link[0]}>{link[1]} →</Link>}</div>
            </details>)}</div>
          </details>)}</div>}
        {!list.length&&<p className="fq-empty">Aucune question ne correspond. <button type="button" onClick={()=>search('')}>Tout afficher</button></p>}

        <div className="fq-note" data-reveal>
          <span aria-hidden="true"><IcInfo/></span>
          <p>Une question sans réponse ici ? Chaque IUT publie ses contacts sur sa fiche Parcoursup : <Link to="/iut">retrouve-les depuis la page des IUT</Link>.</p>
        </div>

        {/* Téléphone : pas de pied de page, les sources sont repliées en bas de la dernière page */}
        <details className="fq-src m-only">
          <summary>Sources (décembre 2026)<span className="fq-src-chev" aria-hidden="true"><IcChev sw={1.8}/></span></summary>
          <ul>{SOURCES.map(([l,u])=><li key={u}><a href={u} target="_blank" rel="noreferrer">{l}</a></li>)}</ul>
        </details>
      </section>
    </div>
  </>);
}
