import {useState} from 'react';

// Briques communes aux visuels interactifs des matières.
export const C={h:'#1E4D36',e:'#4C7A55',sage:'#7FA486',glass:'#E9F0E6',ink:'#152A1F',mut:'#556259',line:'#D5DFD2',paper:'#F7F9F5',
  M:'#B4483B',B:'#2B7A84',S:'#9A6B14',blood:'#C2413B',rbc:'#E7A3A0',violet:'#6E3C8C'};
export const f1=(v,d=1)=>Number(v).toLocaleString('fr-FR',{maximumFractionDigits:d,minimumFractionDigits:d});
export const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
// Générateur pseudo-aléatoire déterministe : le dessin est le même à chaque affichage.
export const rng=seed=>{let s=seed;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}};
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
export const pow10=n=>'10'+String(n).replace(/./g,c=>SUP[c]||c);
// 2 400 000 → « 2,4 millions »
export const big=n=>{
  if(n<1e6)return Math.round(n).toLocaleString('fr-FR');
  const u=[[1e12,'mille milliards'],[1e9,'milliard'],[1e6,'million']].find(([v])=>n>=v);
  const x=n/u[0],t=x>=100?Math.round(x).toLocaleString('fr-FR'):f1(x,x<10?1:0);
  return t+' '+u[1]+(u[1].endsWith('on')||u[1]==='milliard'?(x>=2?'s':''):'');
};
export const path=(f,a,b,sx,sy,n=160)=>Array.from({length:n+1},(_,i)=>{const v=a+(b-a)*i/n;return(i?'L':'M')+sx(v).toFixed(1)+' '+sy(f(v)).toFixed(1)}).join('');
// Arc de cercle : angles en degrés, 0 = en haut, sens horaire.
export const arc=(cx,cy,r,a0,a1)=>{
  const p=a=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)],[x0,y0]=p(a0),[x1,y1]=p(a1);
  return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};

export function Seg({label,opts,value,onChange}){
  return <div className="vz-seg" role="group" aria-label={label}>{opts.map(([v,t])=>
    <button key={String(v)} type="button" aria-pressed={value===v} className={value===v?'on':''} onClick={()=>onChange(v)}>{t}</button>)}</div>;
}
export function Slider({label,value,min,max,step=1,onChange,out}){
  return <label className="vz-sl"><span>{label}</span>
    <input type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(+e.target.value)} style={{'--pct':((value-min)/(max-min)*100)+'%'}}/>
    <output>{out}</output></label>;
}
export const Read=({children,tone})=><p className={'vz-read'+(tone?' '+tone:'')} aria-live="polite">{children}</p>;

// Repère avec axes : children reçoit les fonctions d'échelle (sx, sy).
export function Plot({w=360,h=220,x,y,xl,yl,xt=[],yt=[],label,children}){
  const L=44,R=12,T=12,B=38,[x0,x1]=x,[y0,y1]=y;
  const sx=v=>L+(v-x0)/(x1-x0)*(w-L-R),sy=v=>T+(1-(v-y0)/(y1-y0))*(h-T-B),my=(T+h-B)/2;
  return <svg viewBox={`0 0 ${w} ${h}`} className="vz-svg" role="img" aria-label={label}>
    {yt.map(([v,t])=><g key={'y'+v}><line x1={L} x2={w-R} y1={sy(v)} y2={sy(v)} stroke={C.line} strokeDasharray="2 4"/><text x={L-6} y={sy(v)+4} textAnchor="end" className="vz-t">{t}</text></g>)}
    {xt.map(([v,t])=><text key={'x'+v} x={sx(v)} y={h-B+16} textAnchor="middle" className="vz-t">{t}</text>)}
    <line x1={L} x2={L} y1={T} y2={h-B} stroke={C.mut}/><line x1={L} x2={w-R} y1={h-B} y2={h-B} stroke={C.mut}/>
    <text x={(L+w-R)/2} y={h-4} textAnchor="middle" className="vz-t b">{xl}</text>
    <text x={12} y={my} transform={`rotate(-90 12 ${my})`} textAnchor="middle" className="vz-t b">{yl}</text>
    {children(sx,sy)}
  </svg>;
}

// Déroulé en étapes avec une illustration par étape.
export function Steps({steps,label,extra}){
  const [i,setI]=useState(0),s=steps[Math.min(i,steps.length-1)],n=steps.length;
  return <div className="vz-steps">
    {extra}
    <div className="vz-art swap" key={i}>{s.art}</div>
    <ol className="vz-dots" aria-label={label}>{steps.map((x,k)=><li key={k}>
      <button type="button" aria-label={(k+1)+'. '+x.t} aria-current={k===i?'step':undefined} className={k===i?'on':k<i?'done':''} onClick={()=>setI(k)}>{k+1}</button></li>)}</ol>
    <div className="vz-stxt" aria-live="polite"><b>{i+1}. {s.t}</b><p>{s.d}</p></div>
    <div className="vz-nav">
      <button type="button" className="btn small ghost" disabled={!i} onClick={()=>setI(i-1)}>← Précédent</button>
      {i<n-1?<button type="button" className="btn small" onClick={()=>setI(i+1)}>Étape suivante →</button>
        :<button type="button" className="btn small ghost" onClick={()=>setI(0)}>↺ Recommencer</button>}
    </div>
  </div>;
}

// Schéma cliquable : chaque zone du dessin et chaque pastille affichent l'explication.
export function Parts({items,w,h,label,prompt,draw,maxw}){
  const [sel,setSel]=useState(null),it=items.find(p=>p.id===sel);
  const hit=id=>({className:'vz-hit'+(sel===id?' on':''),onClick:()=>setSel(id)});
  return <div>
    <svg viewBox={`0 0 ${w} ${h}`} className={'vz-svg'+(sel?' has-sel':'')} style={maxw?{maxWidth:maxw,margin:'0 auto'}:undefined} role="img" aria-label={label}>{draw(hit)}</svg>
    <div className="vz-pills" role="group" aria-label="Éléments du schéma">{items.map(p=>
      <button key={p.id} type="button" aria-pressed={sel===p.id} className={sel===p.id?'on':''} onClick={()=>setSel(p.id)}>
        {p.c&&<i style={{background:p.c}}/>}{p.t}</button>)}</div>
    <Read>{it?<><b>{it.t} :</b> {it.d}</>:prompt}</Read>
  </div>;
}

export function Quiz({items}){
  const [i,setI]=useState(0),[pick,setPick]=useState(null),it=items[i],ok=pick===it.a;
  return <div className="vz-quiz">
    <p className="vz-q"><span>{it.k||'Question'} {i+1}/{items.length}</span>{it.q}</p>
    <div className="vz-opts">{it.o.map((o,k)=><button key={o} type="button" disabled={pick!==null}
      className={pick===null?'':k===it.a?'good':k===pick?'bad':'dim'} onClick={()=>setPick(k)}>{o}</button>)}</div>
    {pick!==null&&<Read tone={ok?'ok':'ko'}><b>{ok?'Bonne réponse.':'Pas tout à fait.'}</b> {it.why}</Read>}
    {pick!==null&&<div className="vz-nav end"><button type="button" className="btn small" onClick={()=>{setPick(null);setI((i+1)%items.length)}}>{i<items.length-1?'Question suivante →':'↺ Recommencer'}</button></div>}
  </div>;
}

export const Emo=({e,t})=><div className="vz-emo"><span aria-hidden="true">{e}</span>{t&&<small>{t}</small>}</div>;
