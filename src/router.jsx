// Routeur minimal basé sur l'API History : une vraie URL par page, sans dépendance.
import {useSyncExternalStore} from 'react';

const listeners=new Set();
const notify=()=>listeners.forEach(l=>l());
window.addEventListener('popstate',notify);

const subscribe=cb=>{listeners.add(cb);return()=>listeners.delete(cb)};
const snapshot=()=>location.pathname+location.search;

export function navigate(to,{replace=false}={}){
  if(to===snapshot())return;
  history[replace?'replaceState':'pushState'](null,'',to);
  notify();
}

export function useLocation(){
  const full=useSyncExternalStore(subscribe,snapshot);
  const [path,query='']=full.split('?');
  return {path:path.replace(/\/+$/,'')||'/',params:new URLSearchParams(query)};
}

// Met à jour un paramètre de l'URL sans créer d'entrée d'historique (filtres, sélection).
export function setParam(key,value){
  const p=new URLSearchParams(location.search);
  value==null||value===''?p.delete(key):p.set(key,value);
  const q=p.toString();
  navigate(location.pathname+(q?'?'+q:''),{replace:true});
}

export function Link({to,onClick,...rest}){
  return <a href={to} {...rest} onClick={e=>{
    onClick?.(e);
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||rest.target)return;
    e.preventDefault();navigate(to);
  }}/>;
}
