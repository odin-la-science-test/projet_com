import {useEffect,useRef} from 'react';
import {build} from '../models3d';

// Modèle 3D d'une matière, dessiné sur un <canvas> 2D : projection en perspective, tri par profondeur,
// sphères ombrées. Glisser pour tourner, toucher/cliquer une sphère pour choisir sa partie.
// Chargé à la demande (React.lazy) par Matieres.jsx.
const RY=0.6,RX=-0.32;           // angle de vue de départ (« Recentrer » y revient)
const SPEED=0.006;               // rotation automatique, en radians par image à 60 i/s

const tints=new Map();
const shade=(hex,k)=>{
  const id=hex+k;if(tints.has(id))return tints.get(id);
  const n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;
  const f=c=>Math.max(0,Math.min(255,Math.round(k>0?c+(255-c)*k:c*(1+k))));
  const v='rgb('+f(r)+','+f(g)+','+f(b)+')';tints.set(id,v);return v;
};

// fiche : FICHES[…] (+ n) · part : partie mise en avant (-1 = aucune) · explode : 0–100
// spin : rotation automatique · view : compteur, chaque changement recentre la vue · onPick(i) : clic sur une partie
export default function Model3D({fiche,part,explode,spin,view,onPick}){
  const cv=useRef(null),rot=useRef({ry:RY,rx:RX}),drag=useRef(null),proj=useRef(null);
  // La boucle d'animation lit toujours les dernières valeurs.
  const st=useRef(null);st.current={fiche,part,explode,spin,onPick};

  useEffect(()=>{if(view)rot.current={ry:RY,rx:RX}},[view]);

  useEffect(()=>{
    const c=cv.current;if(!c)return;
    let raf=0,on=false,last=0,key='';
    const draw=t=>{
      const {fiche:s,part,explode,spin}=st.current,r=rot.current;
      const dt=last?Math.min(50,t-last):16.7;last=t;
      const cw=c.clientWidth,ch=c.clientHeight;if(!cw||!ch)return;
      const dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(cw*dpr),H=Math.round(ch*dpr);
      if(c.width!==W||c.height!==H){c.width=W;c.height=H}
      if(spin&&!drag.current)r.ry+=SPEED*dt/16.7;
      const k=s.id+'|'+part+'|'+explode+'|'+r.ry.toFixed(4)+'|'+r.rx.toFixed(4)+'|'+W+'x'+H;
      if(k===key)return;key=k;                       // rien n'a bougé : on ne redessine pas
      const m=build(s),ex=explode/100*0.75;
      const ctx=c.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,cw,ch);
      const sc=Math.min(cw,ch)*0.46/(m.ext*(1+ex*0.55)),cy=Math.cos(r.ry),sy=Math.sin(r.ry),cx=Math.cos(r.rx),sx=Math.sin(r.rx),Dp=4.2*m.ext;
      // Écartement le long de la direction de la partie, rotation (y puis x), perspective.
      const pr=(x,y,z,p)=>{const d=m.dirs[p];x+=d[0]*ex;y+=d[1]*ex;z+=d[2]*ex;
        const x1=x*cy+z*sy,z1=-x*sy+z*cy,y1=y*cx-z1*sx,z2=y*sx+z1*cx,q=Dp/(Dp-z2);
        return [cw/2+x1*sc*q,ch/2-y1*sc*q,z2,q]};
      const out=[];
      for(const o of m.it){
        if(o.t===0){const q=pr(o.x,o.y,o.z,o.p);out.push({t:0,x:q[0],y:q[1],z:q[2],r:Math.max(0.8,o.r*sc*q[3]),p:o.p})}
        else{const a=pr(o.a[0],o.a[1],o.a[2],o.p),b=pr(o.b[0],o.b[1],o.b[2],o.p);out.push({t:1,a,b,z:(a[2]+b[2])/2-0.02,w:o.w*Math.max(0.6,sc/190),p:o.p})}
      }
      out.sort((a,b)=>a.z-b.z);
      ctx.lineCap='round';
      for(const o of out){
        const col=s.parts[o.p].c;
        ctx.globalAlpha=part>=0&&part!==o.p?0.13:1;
        if(o.t===1){ctx.strokeStyle=col;ctx.lineWidth=o.w;ctx.beginPath();ctx.moveTo(o.a[0],o.a[1]);ctx.lineTo(o.b[0],o.b[1]);ctx.stroke();continue}
        if(o.r<3)ctx.fillStyle=col;
        else{const gr=ctx.createRadialGradient(o.x-o.r*0.35,o.y-o.r*0.4,o.r*0.08,o.x,o.y,o.r);
          gr.addColorStop(0,shade(col,0.6));gr.addColorStop(0.55,col);gr.addColorStop(1,shade(col,-0.38));ctx.fillStyle=gr}
        ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,6.2832);ctx.fill();
      }
      ctx.globalAlpha=1;proj.current=out;
    };
    const loop=t=>{if(!on)return;draw(t);raf=requestAnimationFrame(loop)};
    const start=()=>{if(on)return;on=true;last=0;raf=requestAnimationFrame(loop)};
    const stop=()=>{on=false;cancelAnimationFrame(raf)};
    // La boucle ne tourne que quand le modèle est à l'écran.
    let io=null;
    if('IntersectionObserver' in window){io=new IntersectionObserver(([e])=>e.isIntersecting?start():stop());io.observe(c)}
    else start();
    return()=>{stop();io?.disconnect()};
  },[]);

  const down=e=>{drag.current={x:e.clientX,y:e.clientY,moved:0};try{e.currentTarget.setPointerCapture(e.pointerId)}catch{/* pointeur déjà relâché */}};
  const move=e=>{const d=drag.current;if(!d)return;
    const dx=e.clientX-d.x,dy=e.clientY-d.y,r=rot.current;
    d.moved+=Math.abs(dx)+Math.abs(dy);d.x=e.clientX;d.y=e.clientY;
    r.ry+=dx*0.01;r.rx=Math.max(-1.4,Math.min(1.4,r.rx-dy*0.01))};
  // Un clic sans glisser choisit la sphère la plus proche de l'œil sous le pointeur.
  const up=e=>{const d=drag.current;drag.current=null;if(!d||d.moved>5||!proj.current)return;
    const c=e.currentTarget,b=c.getBoundingClientRect(),x=e.clientX-b.left-c.clientLeft,y=e.clientY-b.top-c.clientTop;
    let best=-1,bz=-1e9;
    for(const o of proj.current)if(o.t===0&&Math.hypot(o.x-x,o.y-y)<=Math.max(o.r,7)&&o.z>bz){bz=o.z;best=o.p}
    if(best>=0)st.current.onPick(best)};
  const leave=()=>{drag.current=null};

  return <canvas ref={cv} className="cv" role="img"
    aria-label={'Modèle 3D : '+fiche.viz+'. '+fiche.parts.map(p=>p.n).join(', ')+'.'}
    onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={leave}/>;
}
