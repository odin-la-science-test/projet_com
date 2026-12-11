// Statistiques de fréquentation avec Umami Cloud (sans cookie, tableau de bord sur umami.is).
// Colle ici le « Website ID » donné par Umami ; tant qu'il est vide, rien n'est envoyé.
export const UMAMI_ID='f38f97cd-07b0-460a-a86c-c2951f187f18';

export function loadStats(){
  if(!UMAMI_ID||typeof document==='undefined'||location.hostname==='localhost'||location.hostname==='127.0.0.1')return;
  const s=document.createElement('script');
  s.defer=true;s.src='https://cloud.umami.is/script.js';s.dataset.websiteId=UMAMI_ID;
  document.head.appendChild(s);
}

// Évènement personnalisé (sans effet si Umami n'est pas chargé).
export const track=(name,data)=>{try{window.umami?.track(name,data)}catch{}};
