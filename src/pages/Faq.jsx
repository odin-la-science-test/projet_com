import {useState} from 'react';
import {Link} from '../router';
import {FAQ,FAQ_THEMES} from '../data';
import {PageHead,norm} from '../ui';

// Accordéon exclusif : ouvrir une question referme la précédente.
export default function Faq(){
  const [theme,setTheme]=useState('Tout'),[q,setQ]=useState(''),[open,setOpen]=useState(FAQ[0][1]);
  const list=FAQ.filter(([t,qq,a])=>(theme==='Tout'||t===theme)&&norm(qq+' '+a).includes(norm(q)));
  const groups=(theme==='Tout'?FAQ_THEMES:[theme]).map(t=>[t,list.filter(f=>f[0]===t)]).filter(g=>g[1].length);
  const toggle=(qq,e)=>{
    if(e.currentTarget.open)setOpen(qq);
    else setOpen(o=>o===qq?null:o);
  };
  return(<>
    <PageHead kicker="En résumé" title="Foire aux questions" intro={`${FAQ.length} réponses courtes aux questions que tout le monde se pose, classées par thème.`}/>
    <section className="wrap block-s">
      <div className="filters">
        <label className="search"><span className="sr">Rechercher dans la FAQ</span><input type="search" placeholder="Rechercher : stage, bourse, vaccin…" value={q} onChange={e=>setQ(e.target.value)}/></label>
      </div>
      <div className="themes" role="group" aria-label="Thème">
        {['Tout',...FAQ_THEMES].map(t=><button key={t} className={'tchip'+(theme===t?' on':'')} aria-pressed={theme===t} onClick={()=>setTheme(t)}>
          {t}<small>{t==='Tout'?FAQ.length:FAQ.filter(f=>f[0]===t).length}</small></button>)}
      </div>
      {groups.map(([t,items])=><div key={t} className="faqgroup">
        <h2 className="h3">{t}</h2>
        <div className="faq">{items.map(([,qq,a,link])=><details key={qq} name="faq" open={open===qq} onToggle={e=>toggle(qq,e)}>
          <summary>{qq}</summary>
          <div className="faq-a"><p>{a}</p>{link&&<Link className="more" to={link[0]}>{link[1]} →</Link>}</div>
        </details>)}</div>
      </div>)}
      {!list.length&&<p className="empty">Aucune question ne correspond. <button className="link" onClick={()=>{setQ('');setTheme('Tout')}}>Tout afficher</button></p>}
      <p className="callout">Une question sans réponse ici ? Chaque IUT publie ses contacts sur sa fiche Parcoursup : <Link to="/iut">retrouve-les depuis la page des IUT</Link>.</p>
    </section>
  </>);
}
