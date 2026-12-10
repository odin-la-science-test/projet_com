import {useState,useMemo} from 'react';
import {C,f1,clamp,rng,pow10,big,path,arc,Seg,Slider,Read,Plot,Steps,Parts} from './viz-kit';

/* ---------- Chimie : titrage acide fort / base forte ---------- */
export function Titration(){
  const [v,setV]=useState(5);
  // 10 mL d'acide chlorhydrique à 0,1 mol/L dosés par de la soude à 0,1 mol/L.
  const ph=V=>{const D=(1-.1*V)/(10+V),h=(D+Math.sqrt(D*D+4e-14))/2;return -Math.log10(h)};
  const p=ph(v),pink=clamp((p-8.2)/1.6,0,1),eq=Math.abs(v-10)<.15;
  const liquid=pink>0?`rgba(214,60,140,${.18+.6*pink})`:'#E3EEF4';
  return <>
    <div className="vz-row">
      <Plot x={[0,20]} y={[0,14]} xl="Soude versée (mL)" yl="pH" xt={[0,5,10,15,20].map(t=>[t,t])} yt={[0,2,4,6,8,10,12,14].map(t=>[t,t])}
        label={`Courbe de titrage : pH ${f1(p)} après ${f1(v)} mL de soude`}>{(sx,sy)=><>
        <line x1={sx(10)} x2={sx(10)} y1={sy(14)} y2={sy(0)} stroke={C.S} strokeDasharray="4 4"/>
        <text x={sx(10)+5} y={sy(13)} className="vz-t" fill={C.S}>Équivalence</text>
        <path d={path(ph,0,20,sx,sy,400)} fill="none" stroke={C.h} strokeWidth="2.5"/>
        <circle cx={sx(v)} cy={sy(p)} r="6" fill={C.M} stroke="#fff" strokeWidth="2"/>
      </>}</Plot>
      <svg viewBox="0 0 120 220" className="vz-svg vz-side" role="img" aria-label={pink>0?'Le mélange est rose : l’indicateur a changé de couleur':'Le mélange est incolore'}>
        <rect x="52" y="6" width="16" height="104" rx="3" fill="#fff" stroke={C.mut}/>
        <rect x="54" y={10+92*(v/20)} width="12" height={Math.max(0,96-92*(v/20))} fill="#D8E9F6"/>
        {[0,1,2,3,4].map(k=><line key={k} x1="52" x2="60" y1={14+k*22} y2={14+k*22} stroke={C.mut}/>)}
        <rect x="56" y="110" width="8" height="14" fill={C.mut}/><rect x="48" y="114" width="24" height="5" rx="2" fill={C.ink}/>
        {v<20&&<circle className="vz-drop" cx="60" cy="132" r="3" fill="#BFD9EE"/>}
        <path d="M18 140 L18 204 Q18 212 26 212 L94 212 Q102 212 102 204 L102 140" fill="none" stroke={C.mut} strokeWidth="2"/>
        <rect x="20" y={196-16-v*.9} width="80" height={16+v*.9+14} rx="6" fill={liquid} style={{transition:'fill .4s'}}/>
      </svg>
    </div>
    <Slider label="Soude versée" min={0} max={20} step={.1} value={v} onChange={setV} out={f1(v)+' mL'}/>
    <Read tone={eq?'ok':''}><b>pH = {f1(p)}</b> · {eq?'Équivalence : tout l’acide a réagi avec la soude (pH 7).':p<7?'La solution est encore acide.':'Excès de soude : la solution est basique, la phénolphtaléine devient rose.'}</Read>
  </>;
}

/* ---------- Biochimie structurale : familles de molécules et tests colorés ---------- */
const BIO=[
  {id:'glu',t:'Glucides',ex:'glucose, amidon, glycogène',role:'source d’énergie et réserve',test:'eau iodée (lugol)',res:'bleu-noir : il y a de l’amidon',c0:'#F1EEE4',c1:'#2B2F5E'},
  {id:'lip',t:'Lipides',ex:'triglycérides, phospholipides, cholestérol',role:'réserve d’énergie, membranes des cellules, hormones',test:'rouge Soudan III',res:'gouttelettes rouge-orangé : il y a des lipides',c0:'#F6F1DD',c1:'#E0612E'},
  {id:'pro',t:'Protéines',ex:'enzymes, anticorps, hémoglobine, collagène',role:'catalyse, transport, défense, structure',test:'réactif du biuret',res:'le bleu vire au violet : il y a des protéines',c0:'#8DB6E0',c1:'#7B3F9E'},
  {id:'adn',t:'Acides nucléiques',ex:'ADN, ARN',role:'stocker et transmettre l’information génétique',test:'diphénylamine, à chaud',res:'coloration bleue : il y a de l’ADN',c0:'#F2F2EE',c1:'#2F5FA8'}];
const hex=(x,y,r)=>Array.from({length:6},(_,k)=>{const a=Math.PI/3*k+Math.PI/6;return(k?'L':'M')+(x+r*Math.cos(a)).toFixed(1)+' '+(y+r*Math.sin(a)).toFixed(1)}).join('')+'Z';
function MolArt({id}){
  if(id==='glu')return <g>{[0,1,2,3,4].map(k=><g key={k}><path d={hex(40+k*52,70+(k%2?14:-14),20)} fill="#F4E2B8" stroke={C.S} strokeWidth="2.5"/>{k<4&&<line x1={58+k*52} y1={70+(k%2?14:-14)} x2={74+k*52} y2={70+(k%2?-14:14)} stroke={C.S} strokeWidth="2.5"/>}</g>)}</g>;
  if(id==='lip')return <g>{Array.from({length:9},(_,k)=><g key={k}>
    {[[22,1],[118,-1]].map(([y,d])=><g key={y}><path d={`M${22+k*30-4} ${y+d*8} q-4 ${d*12} 0 ${d*24} q4 ${d*12} 0 ${d*24}`} fill="none" stroke={C.S} strokeWidth="2"/>
      <path d={`M${22+k*30+4} ${y+d*8} q4 ${d*12} 0 ${d*24} q-4 ${d*12} 0 ${d*24}`} fill="none" stroke={C.S} strokeWidth="2"/><circle cx={22+k*30} cy={y} r="9" fill={C.B}/></g>)}</g>)}
    <text x="150" y="138" className="vz-t" textAnchor="middle">double couche de phospholipides : une membrane</text></g>;
  if(id==='pro'){const pts=Array.from({length:22},(_,k)=>[20+k*12,70+Math.sin(k*.9)*30*Math.cos(k*.18)]);
    return <g><path d={pts.map((p,k)=>(k?'L':'M')+p.join(' ')).join('')} fill="none" stroke={C.line} strokeWidth="3"/>
      {pts.map(([x,y],k)=><circle key={k} cx={x} cy={y} r="7" fill={[C.M,C.B,C.S,C.e][k%4]}/>)}
      <text x="150" y="134" className="vz-t" textAnchor="middle">chaîne d’acides aminés qui se replie</text></g>}
  return <g>{Array.from({length:23},(_,k)=>{const x=16+k*12,a=Math.sin(k*.55)*34,b=-a;
    return <g key={k}><line x1={x} y1={70+a} x2={x} y2={70+b} stroke={k%2?C.M:C.S} strokeWidth="3"/></g>})}
    <path d={path(t=>70+Math.sin((t-16)/12*.55)*34,16,280,v=>v,v=>v)} fill="none" stroke={C.B} strokeWidth="4"/>
    <path d={path(t=>70-Math.sin((t-16)/12*.55)*34,16,280,v=>v,v=>v)} fill="none" stroke={C.h} strokeWidth="4"/></g>;
}
export function Biomolecules(){
  const [id,setId]=useState('glu'),[added,setAdded]=useState(false),m=BIO.find(b=>b.id===id);
  return <>
    <Seg label="Famille de molécules" value={id} onChange={v=>{setId(v);setAdded(false)}} opts={BIO.map(b=>[b.id,b.t])}/>
    <div className="vz-row">
      <svg viewBox="0 0 300 140" className="vz-svg" role="img" aria-label={'Schéma : '+m.t}><MolArt id={id}/></svg>
      <svg viewBox="0 0 70 150" className="vz-svg vz-side" role="img" aria-label={added?'Tube après réactif : '+m.res:'Tube avant le réactif'}>
        <path d="M20 6 L20 126 Q20 144 35 144 Q50 144 50 126 L50 6" fill="#fff" stroke={C.mut} strokeWidth="2"/>
        <path d="M22 50 L22 126 Q22 142 35 142 Q48 142 48 126 L48 50Z" fill={added?m.c1:m.c0} style={{transition:'fill .6s'}}/>
        {added&&id==='lip'&&[60,80,100,118].map((y,k)=><circle key={y} cx={30+k%2*10} cy={y} r="4" fill="#C5361B"/>)}
      </svg>
    </div>
    <p className="vz-mini"><b>Exemples :</b> {m.ex}. <b>Rôle :</b> {m.role}.</p>
    <div className="vz-nav"><button type="button" className="btn small" onClick={()=>setAdded(a=>!a)}>{added?'↺ Tube neuf':'Ajouter le réactif : '+m.test}</button></div>
    <Read tone={added?'ok':''}>{added?<><b>Résultat :</b> {m.res}.</>:'Ajoute le réactif pour voir la réaction colorée qui révèle cette famille.'}</Read>
  </>;
}

/* ---------- Microbiologie : courbe de croissance bactérienne ---------- */
const TEMP={37:[1,20],30:[1.5,30],20:[3,70]}; // latence (h), temps de génération (min) : valeurs indicatives
export function Growth(){
  const [t,setT]=useState(4),[temp,setTemp]=useState(37),[lag,gen]=TEMP[temp];
  const rate=Math.log10(2)/(gen/60),tS=lag+6/rate;
  const logN=x=>x<lag?3:x<tS?3+(x-lag)*rate:x<tS+6?9:9-.15*(x-tS-6);
  const v=logN(t),phase=t<lag?0:t<tS?1:t<tS+6?2:3;
  const PH=[['Latence','les bactéries s’adaptent au milieu, elles ne se divisent pas encore.'],['Croissance exponentielle',`le nombre de bactéries double environ toutes les ${gen} minutes.`],['Phase stationnaire','les nutriments s’épuisent : autant de divisions que de morts.'],['Déclin','les bactéries meurent plus vite qu’elles ne se divisent.']];
  const turb=clamp((v-6.5)/2.5,0,1);
  return <>
    <Seg label="Température" value={temp} onChange={setTemp} opts={[[37,'37 °C'],[30,'30 °C'],[20,'20 °C']]}/>
    <div className="vz-row">
      <Plot x={[0,30]} y={[2,10]} xl="Temps (heures)" yl="Bactéries / mL" xt={[0,6,12,18,24,30].map(x=>[x,x])} yt={[3,5,7,9].map(y=>[y,pow10(y)])}
        label={`Courbe de croissance à ${temp} °C`}>{(sx,sy)=><>
        <path d={path(logN,0,30,sx,sy,300)} fill="none" stroke={C.h} strokeWidth="2.5"/>
        <line x1={sx(t)} x2={sx(t)} y1={sy(10)} y2={sy(2)} stroke={C.M} strokeDasharray="3 3"/>
        <circle cx={sx(t)} cy={sy(v)} r="6" fill={C.M} stroke="#fff" strokeWidth="2"/></>}</Plot>
      <svg viewBox="0 0 70 150" className="vz-svg vz-side" role="img" aria-label={turb>0?'Le bouillon est trouble':'Le bouillon est limpide'}>
        <path d="M20 6 L20 126 Q20 144 35 144 Q50 144 50 126 L50 6" fill="#fff" stroke={C.mut} strokeWidth="2"/>
        <path d="M22 40 L22 126 Q22 142 35 142 Q48 142 48 126 L48 40Z" fill="#F5E9C8"/>
        <path d="M22 40 L22 126 Q22 142 35 142 Q48 142 48 126 L48 40Z" fill="#C9B98F" opacity={turb*.9}/>
      </svg>
    </div>
    <Slider label="Temps d’incubation" min={0} max={30} step={.5} value={t} onChange={setT} out={f1(t)+' h'}/>
    <Read><b>{PH[phase][0]} :</b> {PH[phase][1]} Environ <b>{big(10**v)}</b> bactéries par mL. {turb>0?'Le bouillon est devenu trouble.':''}</Read>
    <p className="vz-note">Valeurs indicatives pour une bactérie comme <i>E. coli</i> en milieu riche.</p>
  </>;
}

/* ---------- Biologie cellulaire : la cellule animale ---------- */
const CELL=[
  {id:'mem',t:'Membrane plasmique',c:'#C9B79C',d:'enveloppe qui délimite la cellule et contrôle ce qui entre et ce qui sort.'},
  {id:'noy',t:'Noyau',c:'#8E6FB5',d:'contient l’ADN, le « programme » de la cellule. Le nucléole, au centre, fabrique les ribosomes.'},
  {id:'re',t:'Réticulum endoplasmique',c:'#4F8FBF',d:'réseau de membranes. Sa partie granuleuse, couverte de ribosomes, fabrique les protéines.'},
  {id:'gol',t:'Appareil de Golgi',c:'#D99A3D',d:'modifie, trie et emballe les protéines avant leur envoi.'},
  {id:'mit',t:'Mitochondrie',c:'#C9643A',d:'centrale énergétique : elle produit l’ATP grâce à la respiration cellulaire.'},
  {id:'lys',t:'Lysosome',c:'#D9737A',d:'petit sac d’enzymes qui digère les déchets et les éléments abîmés.'},
  {id:'rib',t:'Ribosomes',c:'#444',d:'minuscules machines qui lisent l’ARN messager pour assembler les protéines.'}];
export function Cell(){
  const dots=useMemo(()=>{const r=rng(7);return Array.from({length:40},()=>[60+r()*230,40+r()*150]).filter(([x,y])=>Math.hypot(x-150,y-108)>52)},[]);
  return <Parts items={CELL} w={340} h={220} label="Schéma d’une cellule animale" prompt="Clique sur un élément du schéma ou sur une pastille pour savoir à quoi il sert." draw={hit=><>
    <ellipse cx="170" cy="110" rx="155" ry="96" fill="#F7F1E6"/>
    <g {...hit('rib')}>{dots.map(([x,y],k)=><circle key={k} cx={x} cy={y} r="2.2" fill="#444"/>)}</g>
    <g {...hit('re')} fill="none" stroke="#4F8FBF" strokeWidth="3">{[0,1,2].map(k=><path key={k} d={`M${206+k*11} ${62-k*4} q16 22 0 46 q-16 22 0 48`}/>)}</g>
    <g {...hit('gol')} fill="none" stroke="#D99A3D" strokeWidth="5" strokeLinecap="round">{[0,1,2,3].map(k=><path key={k} d={`M${248+k*9} ${42+k*2} q22 24 0 52`}/>)}</g>
    <g {...hit('mit')}>{[[80,160,-20],[270,160,25],[95,62,30]].map(([x,y,a])=><g key={x} transform={`rotate(${a} ${x} ${y})`}>
      <ellipse cx={x} cy={y} rx="26" ry="12" fill="#F2B48F" stroke="#C9643A" strokeWidth="2.5"/>
      <path d={`M${x-18} ${y} l6 -7 l6 14 l6 -14 l6 14 l6 -14 l6 7`} fill="none" stroke="#C9643A" strokeWidth="1.6"/></g>)}</g>
    <g {...hit('lys')}>{[[215,178],[130,186],[300,108]].map(([x,y])=><circle key={x} cx={x} cy={y} r="8" fill="#EFA3A8" stroke="#D9737A" strokeWidth="2"/>)}</g>
    <g {...hit('noy')}><circle cx="150" cy="108" r="44" fill="#D8C8EA" stroke="#8E6FB5" strokeWidth="3"/><circle cx="156" cy="104" r="13" fill="#7E5AA6"/></g>
    <ellipse {...hit('mem')} cx="170" cy="110" rx="155" ry="96" fill="none" stroke="#C9B79C" strokeWidth="7" pointerEvents="stroke"/>
  </>}/>;
}

/* ---------- Biologie et physiologie : organes et analyses ---------- */
const ORG=[
  {id:'coe',t:'Cœur',c:C.blood,d:'pompe le sang dans tout le corps. Analyses liées : troponine (infarctus), BNP (insuffisance cardiaque).'},
  {id:'pou',t:'Poumons',c:'#E39A9A',d:'font passer l’oxygène dans le sang et rejettent le CO₂. Analyse liée : gaz du sang.'},
  {id:'foi',t:'Foie',c:'#8E4A3A',d:'transforme les nutriments, élimine les toxiques, fabrique les facteurs de coagulation. Analyses : transaminases, bilirubine, TP.'},
  {id:'pan',t:'Pancréas',c:'#D9B04F',d:'produit l’insuline qui régule la glycémie, et des enzymes digestives. Analyses : glycémie, HbA1c, lipase.'},
  {id:'rei',t:'Reins',c:'#A9473E',d:'filtrent le sang et fabriquent l’urine. Analyses : créatinine, urée, ionogramme, examen des urines.'}];
export function Systems(){
  return <Parts items={ORG} w={260} h={300} maxw={260} label="Silhouette humaine avec les principaux organes" prompt="Clique sur un organe : à quoi il sert, et quelles analyses le surveillent." draw={hit=><>
    <circle cx="130" cy="36" r="24" fill="#EFE5D8"/><rect x="120" y="56" width="20" height="14" fill="#EFE5D8"/>
    <path d="M78 72 Q130 60 182 72 L196 150 L186 156 L176 104 L180 220 L80 220 L84 104 L74 156 L64 150Z" fill="#EFE5D8"/>
    <path d="M84 220 L86 296 L120 296 L128 226 L132 226 L140 296 L174 296 L176 220Z" fill="#EFE5D8"/>
    <g {...hit('pou')}><ellipse cx="110" cy="112" rx="19" ry="32" fill="#E39A9A"/><ellipse cx="150" cy="112" rx="19" ry="32" fill="#E39A9A"/></g>
    <g {...hit('coe')}><path d="M134 116 c-8-12 -24-4 -16 8 l16 16 l16-16 c8-12 -8-20 -16-8z" fill={C.blood}/></g>
    <g {...hit('foi')}><path d="M88 150 Q118 138 150 148 Q146 168 108 172 Q88 170 88 150Z" fill="#8E4A3A"/></g>
    <g {...hit('pan')}><ellipse cx="142" cy="178" rx="24" ry="6" fill="#D9B04F" transform="rotate(-12 142 178)"/></g>
    <g {...hit('rei')}><ellipse cx="104" cy="196" rx="9" ry="14" fill="#A9473E"/><ellipse cx="156" cy="196" rx="9" ry="14" fill="#A9473E"/></g>
  </>}/>;
}

/* ---------- Physique : grossissement du microscope ---------- */
export function Microscope(){
  const [o,setO]=useState(40),s=o/100;
  return <>
    <Seg label="Objectif" value={o} onChange={setO} opts={[4,10,40,100].map(v=>[v,'×'+v])}/>
    <div className="vz-row center">
      <svg viewBox="0 0 220 220" className="vz-svg vz-scope" role="img" aria-label={`Vue au grossissement ×${o*10}`}>
        <defs><clipPath id="vzfield"><circle cx="110" cy="110" r="100"/></clipPath>
          <pattern id="vzrbc" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform={`translate(110 110) scale(${s})`}>
            <circle cx="11" cy="11" r="9" fill={C.rbc}/><circle cx="11" cy="11" r="4" fill="#F4CFCC"/>
            <circle cx="33" cy="31" r="9" fill={C.rbc}/><circle cx="33" cy="31" r="4" fill="#F4CFCC"/></pattern></defs>
        <g clipPath="url(#vzfield)">
          <rect width="220" height="220" fill="#FBF3EF"/><rect width="220" height="220" fill="url(#vzrbc)" style={{transition:'all .4s'}}/>
          <g transform={`translate(110 110) scale(${s}) translate(-96 -100)`}><circle cx="96" cy="100" r="15" fill="#E6D9EE"/>{[[90,96],[98,92],[102,102]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5.5" fill={C.violet}/>)}</g>
        </g>
        <circle cx="110" cy="110" r="100" fill="none" stroke={C.ink} strokeWidth="8"/>
      </svg>
    </div>
    <Read><b>Grossissement total = objectif ×{o} × oculaire ×10 = ×{o*10}.</b> Champ observé : environ {f1(18/o,o>=40?2:1)} mm de diamètre. {o===100?'Objectif à immersion : on dépose une goutte d’huile entre la lame et l’objectif.':o<=10?'Idéal pour repérer la zone à observer.':'On distingue les globules rouges (environ 7 µm) et un globule blanc.'}</Read>
  </>;
}

/* ---------- Mathématiques : dilutions en série ---------- */
export function Dilution(){
  const [n,setN]=useState(3),col=10**(7-n);
  const dots=useMemo(()=>{const r=rng(3);return Array.from({length:500},()=>{const a=r()*Math.PI*2,d=Math.sqrt(r())*50;return[60+d*Math.cos(a),60+d*Math.sin(a)]})},[]);
  const ok=col>=30&&col<=300;
  return <>
    <div className="vz-row">
      <svg viewBox="0 0 360 140" className="vz-svg" role="img" aria-label={`Dilution en série jusqu’à ${pow10(-n)}`}>
        {Array.from({length:8},(_,k)=>{const x=14+k*44,on=k<=n;return <g key={k} opacity={on?1:.25}>
          {k>0&&<path d={`M${x-28} 24 q14 -14 28 0`} fill="none" stroke={on?C.e:C.line} strokeWidth="1.6"/>}
          <path d={`M${x} 30 L${x} 104 Q${x} 116 ${x+10} 116 Q${x+20} 116 ${x+20} 104 L${x+20} 30`} fill="#fff" stroke={C.mut} strokeWidth="1.5"/>
          <path d={`M${x+1.5} 60 L${x+1.5} 104 Q${x+1.5} 114 ${x+10} 114 Q${x+18.5} 114 ${x+18.5} 104 L${x+18.5} 60Z`} fill="#C9A86A" opacity={Math.max(.06,.9*.62**k)}/>
          <text x={x+10} y="134" textAnchor="middle" className="vz-t">{k?pow10(-k):'pur'}</text></g>})}
        <text x="36" y="12" className="vz-t">1 mL dans 9 mL d’eau à chaque fois</text>
      </svg>
      <svg viewBox="0 0 120 120" className="vz-svg vz-side" role="img" aria-label={`Boîte de Petri : ${col>300?'trop de colonies':col+' colonies'}`}>
        <circle cx="60" cy="60" r="56" fill="#F3E6BE" stroke={C.mut} strokeWidth="2"/>
        {dots.slice(0,Math.min(col,500)).map(([x,y],k)=><circle key={k} cx={x} cy={y} r={col>300?1.6:2.6} fill="#E9DFC6" stroke="#B49A5E" strokeWidth=".8"/>)}
      </svg>
    </div>
    <Slider label="Nombre de dilutions au 1/10" min={1} max={7} value={n} onChange={setN} out={pow10(-n)}/>
    <Read tone={ok?'ok':'ko'}>Le tube {pow10(-n)} contient {big(10**(8-n))} bactéries par mL (départ : 100 millions/mL). En étalant 0,1 mL, on attend <b>{col>300?'plus de 300 colonies : impossible à compter, il faut diluer plus.':col<30?`${col} colonie${col>1?'s':''} : trop peu pour un résultat fiable.`:`${col} colonies : boîte comptable (entre 30 et 300).`}</b></Read>
  </>;
}

/* ---------- Méthodologie : la micropipette ---------- */
function Pipette({pl=0,tip=false,liq=0,where,ejected}){
  const py=[0,12,20][pl];
  return <svg viewBox="0 0 300 210" className="vz-svg" role="img" aria-label="Micropipette">
    <rect x="102" y={6+py} width="16" height="22" rx="4" fill={C.ink} style={{transition:'y .4s'}}/>
    <path d="M94 28 h32 v96 q0 10 -8 16 l-4 8 h-8 l-4 -8 q-8 -6 -8 -16z" fill="#E8EEF0" stroke={C.mut} strokeWidth="2"/>
    <rect x="100" y="52" width="20" height="26" rx="3" fill="#fff" stroke={C.mut}/><text x="110" y="70" textAnchor="middle" className="vz-t b">100</text>
    <text x="134" y="70" className="vz-t">µL</text>
    {tip&&<g><path d="M104 148 h12 l-4 50 h-4z" fill="#F3F7FB" stroke="#9FB3C2" strokeWidth="1.5"/>{liq>0&&<path d="M106 170 h8 l-2 27 h-4z" fill="#5B8DEF"/>}</g>}
    {ejected&&<path className="swap" d="M196 150 h12 l-4 46 h-4z" fill="#F3F7FB" stroke="#9FB3C2" strokeWidth="1.5" transform="rotate(25 202 170)"/>}
    {where==='src'&&<g><path d="M80 176 v26 q0 6 6 6 h48 q6 0 6 -6 v-26" fill="none" stroke={C.mut} strokeWidth="2"/><rect x="82" y="186" width="56" height="20" fill="#5B8DEF" opacity=".55"/><text x="150" y="202" className="vz-t">tube à prélever</text></g>}
    {where==='dst'&&<g><path d="M86 168 v34 q0 6 6 6 h36 q6 0 6 -6 v-34" fill="none" stroke={C.mut} strokeWidth="2"/><rect x="88" y="196" width="40" height="10" fill="#5B8DEF" opacity=".55"/><text x="146" y="202" className="vz-t">tube de destination</text></g>}
    {where==='bin'&&<g><path d="M180 160 h44 l-6 46 h-32z" fill="#F6E3B4" stroke={C.S} strokeWidth="2"/><text x="202" y="186" textAnchor="middle" fontSize="14">☣</text></g>}
    {pl>0&&<text x="160" y={20+py} className="vz-t" fill={C.M}>{pl===1?'1er cran':'2e cran'}</text>}
  </svg>;
}
export function Protocol(){
  return <Steps label="Utiliser une micropipette" steps={[
    {t:'Régler le volume',d:'On tourne la molette jusqu’au volume voulu, ici 100 µL, sans sortir de la plage de la pipette.',art:<Pipette/>},
    {t:'Mettre un cône neuf',d:'On enfonce la pipette dans un cône stérile, sans le toucher avec les doigts.',art:<Pipette tip/>},
    {t:'Appuyer au premier cran',d:'Piston enfoncé jusqu’à la première résistance, puis on plonge le cône de quelques millimètres dans le liquide.',art:<Pipette tip pl={1} where="src"/>},
    {t:'Relâcher doucement',d:'Le piston remonte lentement : le liquide monte dans le cône. Trop vite, on fait des bulles.',art:<Pipette tip liq={1} where="src"/>},
    {t:'Distribuer jusqu’au deuxième cran',d:'Cône contre la paroi du tube, on appuie au premier cran puis jusqu’au second pour chasser la dernière goutte.',art:<Pipette tip pl={2} where="dst"/>},
    {t:'Éjecter le cône',d:'Le cône usagé part dans la poubelle adaptée : déchets biologiques s’il a touché un échantillon.',art:<Pipette where="bin" ejected/>}]}/>;
}

/* ---------- Hématologie : groupes sanguins et frottis ---------- */
const GROUPS=['O-','O+','A-','A+','B-','B+','AB-','AB+'];
const ag=g=>({A:g.startsWith('A'),B:g.includes('B'),D:g.endsWith('+')});
const give=(d,r)=>{const a=ag(d),b=ag(r);return(!a.A||b.A)&&(!a.B||b.B)&&(!a.D||b.D)};
const gn=g=>g.replace('-','−');
function Well({x,label,tint,agg}){
  const r=rng(x+11),cl=Array.from({length:7},()=>[x+(r()-.5)*44,62+(r()-.5)*44,4+r()*6]);
  return <g><circle cx={x} cy="62" r="34" fill={agg?tint:'#D9655F'} stroke={C.mut} strokeWidth="2"/>
    {agg&&cl.map(([cx,cy,rr],k)=><circle key={k} cx={cx} cy={cy} r={rr} fill="#8E1D1A"/>)}
    <text x={x} y="116" textAnchor="middle" className="vz-t b">{label}</text></g>;
}
export function Abo(){
  const [g,setG]=useState('A+'),[mys,setMys]=useState(null),[guess,setGuess]=useState(null);
  const shown=mys||g,a=ag(shown);
  const newMys=()=>{let m;do m=GROUPS[Math.floor(Math.random()*8)];while(m===mys);setMys(m);setGuess(null)};
  return <>
    <div className="vz-seg-row"><Seg label="Mode" value={mys?'q':'e'} onChange={v=>v==='q'?newMys():(setMys(null),setGuess(null))} opts={[['e','Explorer'],['q','Échantillon mystère']]}/></div>
    <svg viewBox="0 0 330 124" className="vz-svg" role="img" aria-label={`Réactions : anti-A ${a.A?'agglutination':'rien'}, anti-B ${a.B?'agglutination':'rien'}, anti-D ${a.D?'agglutination':'rien'}`}>
      <Well x={60} label="anti-A" tint="#C7D6F2" agg={a.A}/><Well x={165} label="anti-B" tint="#F4E6A8" agg={a.B}/><Well x={270} label="anti-D (Rhésus)" tint="#EDEDED" agg={a.D}/>
    </svg>
    <p className="vz-mini">Agglutination (amas rouges) = l’antigène est présent sur les globules rouges.</p>
    <div className="vz-seg grid4" role="group" aria-label={mys?'Ta réponse':'Groupe sanguin'}>{GROUPS.map(x=><button key={x} type="button"
      aria-pressed={mys?guess===x:g===x} className={(mys?guess===x:g===x)?'on':''} onClick={()=>mys?setGuess(x):setG(x)}>{gn(x)}</button>)}</div>
    {mys?<Read tone={guess?guess===mys?'ok':'ko':''}>{!guess?'Lis les trois puits, puis choisis le groupe de l’échantillon.':guess===mys?<>Bravo, c’est <b>{gn(mys)}</b>. <button type="button" className="link" onClick={newMys}>Autre échantillon</button></>:<>Non : regarde chaque puits. Anti-A {a.A?'agglutine':'n’agglutine pas'}, anti-B {a.B?'agglutine':'n’agglutine pas'}, anti-D {a.D?'agglutine':'n’agglutine pas'}.</>}</Read>
    :<Read><b>Groupe {gn(g)}</b> · Peut recevoir des globules rouges de : {GROUPS.filter(d=>give(d,g)).map(gn).join(', ')}. Peut en donner à : {GROUPS.filter(r=>give(g,r)).map(gn).join(', ')}.</Read>}
  </>;
}
const SMEAR=[
  {id:'rbc',t:'Hématies',c:C.rbc,d:'les globules rouges transportent l’oxygène grâce à l’hémoglobine. Environ 4 à 6 millions par mm³ chez l’adulte.'},
  {id:'neu',t:'Polynucléaire neutrophile',c:'#A784C2',d:'le plus nombreux des globules blancs (40 à 75 %). Noyau en plusieurs lobes. Il détruit les bactéries et augmente lors d’une infection bactérienne.'},
  {id:'lym',t:'Lymphocyte',c:'#4B2A78',d:'20 à 40 % des globules blancs. Gros noyau rond. Fabrique les anticorps (lymphocytes B) ou tue les cellules infectées (lymphocytes T).'},
  {id:'mon',t:'Monocyte',c:'#8D86B8',d:'2 à 10 %. La plus grande cellule du sang, noyau en forme de haricot. Devient macrophage dans les tissus.'},
  {id:'eos',t:'Polynucléaire éosinophile',c:'#E2954A',d:'1 à 5 %. Granulations orangées. Augmente lors des allergies et des infections par des parasites.'},
  {id:'plt',t:'Plaquettes',c:'#7E5AA6',d:'fragments de cellules (150 000 à 400 000 par mm³) qui forment le clou plaquettaire pour arrêter un saignement.'}];
export function Smear(){
  const W=[[70,70,18],[236,58,14],[270,160,20],[122,166,17]];
  const rbc=useMemo(()=>{const r=rng(5),o=[];for(let i=0;i<400&&o.length<70;i++){const p=[14+r()*312,14+r()*192];if(W.every(([x,y,rr])=>Math.hypot(p[0]-x,p[1]-y)>rr+12)&&o.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>19))o.push(p)}return o},[]);
  return <Parts items={SMEAR} w={340} h={220} label="Frottis sanguin coloré" prompt="Clique sur une cellule du frottis pour l’identifier, comme un technicien au microscope." draw={hit=><>
    <rect width="340" height="220" rx="12" fill="#FBF1EE"/>
    <g {...hit('rbc')}>{rbc.map(([x,y],k)=><g key={k}><circle cx={x} cy={y} r="9" fill={C.rbc}/><circle cx={x} cy={y} r="3.6" fill="#F4CFCC"/></g>)}</g>
    <g {...hit('neu')}><circle cx="70" cy="70" r="18" fill="#EBDDE8"/>{[[62,66],[70,62],[78,70],[70,77]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="5.5" fill={C.violet}/>)}</g>
    <g {...hit('lym')}><circle cx="236" cy="58" r="14" fill="#BFD2EA"/><circle cx="237" cy="58" r="11.5" fill="#4B2A78"/></g>
    <g {...hit('mon')}><circle cx="270" cy="160" r="20" fill="#DAD7E8"/><path d="M256 154 q14 -14 28 0 q4 12 -6 18 q-8 -8 -16 0 q-10 -6 -6 -18z" fill="#6F5596"/></g>
    <g {...hit('eos')}><circle cx="122" cy="166" r="17" fill="#F4C994"/>{Array.from({length:14},(_,k)=><circle key={k} cx={122+Math.cos(k*2.4)*11} cy={166+Math.sin(k*2.4)*11} r="2" fill="#E07A26"/>)}<circle cx="116" cy="164" r="6" fill={C.violet}/><circle cx="129" cy="168" r="6" fill={C.violet}/></g>
    <g {...hit('plt')}>{[[190,118],[40,176],[312,96],[176,36]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="3" fill="#7E5AA6"/><circle cx={x+5} cy={y+3} r="2.4" fill="#7E5AA6"/><circle cx={x+1} cy={y+6} r="2" fill="#7E5AA6"/></g>)}</g>
  </>}/>;
}

/* ---------- Immunologie : test ELISA ---------- */
function ElisaArt({s,pos}){
  const X=[70,110,150,190,230];
  return <svg viewBox="0 0 300 180" className="vz-svg" role="img" aria-label="Coupe d’un puits de microplaque">
    {s>=3&&<rect x="42" y="40" width="216" height="110" fill={pos?'#5B8DEF':'#EEF3F7'} opacity={pos?.5:1} className="swap"/>}
    <path d="M40 20 V150 H260 V20" fill="none" stroke={C.mut} strokeWidth="3"/>
    {X.map(x=><g key={x}>
      <path d={`M${x} 150 V132 M${x} 132 L${x-9} 118 M${x} 132 L${x+9} 118`} stroke={C.B} strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      {s>=1&&pos&&<circle cx={x} cy="110" r="7" fill={C.S}/>}
      {s>=2&&pos&&<g><path d={`M${x-9} 100 L${x} 88 L${x+9} 100 M${x} 88 V72`} stroke={C.h} strokeWidth="3.5" fill="none" strokeLinecap="round"/><circle cx={x} cy="66" r="6" fill={C.M}/></g>}
      {s>=3&&pos&&<g fill="#1F4FC4">{[[-14,-18],[12,-24],[2,-34]].map(([dx,dy])=><circle key={dx} cx={x+dx} cy={66+dy} r="3"/>)}</g>}
    </g>)}
    {s===1&&!pos&&<text x="150" y="60" textAnchor="middle" className="vz-t">rien ne s’accroche</text>}
    <text x="270" y="140" className="vz-t">{s>=3?'':'anticorps'}</text>
  </svg>;
}
export function Elisa(){
  const [pos,setPos]=useState(true);
  const plate=<svg viewBox="0 0 330 110" className="vz-svg" role="img" aria-label="Rangée de puits après lecture">
    {[.05,.12,.25,.45,.7,.95].map((a,k)=><g key={k}><circle cx={26+k*40} cy="44" r="16" fill="#5B8DEF" opacity={a} stroke={C.mut}/><text x={26+k*40} y="80" textAnchor="middle" className="vz-t">S{k+1}</text></g>)}
    <circle cx="266" cy="44" r="16" fill="#EEF3F7" stroke={C.mut}/><text x="266" y="80" textAnchor="middle" className="vz-t">témoin −</text>
    <circle cx="306" cy="44" r="16" fill="#5B8DEF" opacity={pos?.75:.04} stroke={C.M} strokeWidth="2.5"/><text x="306" y="80" textAnchor="middle" className="vz-t b">patient</text>
    <text x="126" y="104" textAnchor="middle" className="vz-t">gamme d’étalonnage : quantités connues</text>
  </svg>;
  return <Steps label="Les étapes d’un test ELISA" extra={<Seg label="Échantillon" value={pos} onChange={setPos} opts={[[true,'Patient positif'],[false,'Patient négatif']]}/>} steps={[
    {t:'Anticorps de capture',d:'Le fond de chaque puits est tapissé d’anticorps qui reconnaissent la molécule recherchée.',art:<ElisaArt s={0} pos={pos}/>},
    {t:'Ajout de l’échantillon',d:pos?'La molécule recherchée (antigène) est présente : elle s’accroche aux anticorps.':'L’antigène est absent : rien ne s’accroche, tout part au lavage.',art:<ElisaArt s={1} pos={pos}/>},
    {t:'Anticorps de détection',d:'Après lavage, un second anticorps porteur d’une enzyme se fixe sur l’antigène, en « sandwich ».',art:<ElisaArt s={2} pos={pos}/>},
    {t:'Substrat coloré',d:pos?'L’enzyme transforme le substrat : le puits se colore.':'Pas d’enzyme dans le puits : il reste incolore.',art:<ElisaArt s={3} pos={pos}/>},
    {t:'Lecture',d:'Le lecteur de microplaques mesure l’absorbance. Comparée à la gamme, elle donne la quantité d’antigène.',art:plate}]}/>;
}

/* ---------- Bactériologie : antibiogramme ---------- */
const ATB=[['AMX','Amoxicilline',19,[24,6]],['CTX','Céfotaxime',20,[28,25]],['GEN','Gentamicine',17,[21,20]],['CIP','Ciprofloxacine',22,[29,14]]];
export function Antibio(){
  const [st,setSt]=useState(0),[sel,setSel]=useState(0),k=2.6,P=[[78,78],[182,78],[78,182],[182,182]];
  const [code,name,seuil,ds]=ATB[sel],d=ds[st],S=d>=seuil;
  return <>
    <Seg label="Souche" value={st} onChange={setSt} opts={[[0,'Souche A'],[1,'Souche B']]}/>
    <div className="vz-row center">
      <svg viewBox="0 0 260 260" className="vz-svg vz-dish" role="img" aria-label={`Antibiogramme : ${ATB.map(a=>a[1]+' '+a[3][st]+' mm').join(', ')}`}>
        <circle cx="130" cy="130" r="122" fill="#E9D49A" stroke={C.mut} strokeWidth="3"/>
        {ATB.map((a,i)=><g key={a[0]} onClick={()=>setSel(i)} className="vz-hit" style={{cursor:'pointer'}}>
          <circle cx={P[i][0]} cy={P[i][1]} r={a[3][st]/2*k} fill="#FBF3DC" style={{transition:'r .5s'}}/>
          <circle cx={P[i][0]} cy={P[i][1]} r="9" fill="#fff" stroke={i===sel?C.M:C.mut} strokeWidth={i===sel?3:1}/>
          <text x={P[i][0]} y={P[i][1]+3} textAnchor="middle" fontSize="6.5" fontWeight="700" fill={C.ink}>{a[0]}</text></g>)}
        {d>6&&<g pointerEvents="none"><line x1={P[sel][0]-d/2*k} x2={P[sel][0]+d/2*k} y1={P[sel][1]+14} y2={P[sel][1]+14} stroke={C.M} strokeWidth="2"/><text x={P[sel][0]} y={P[sel][1]+26} textAnchor="middle" className="vz-t b" fill={C.M}>{d} mm</text></g>}
      </svg>
    </div>
    <div className="vz-seg" role="group" aria-label="Antibiotique">{ATB.map((a,i)=><button key={a[0]} type="button" aria-pressed={i===sel} className={i===sel?'on':''} onClick={()=>setSel(i)}>{a[1]}</button>)}</div>
    <Read tone={S?'ok':'ko'}><b>{name} ({code})</b> : {d<=6?'aucune zone d’inhibition':'zone de '+d+' mm'}. Seuil : {seuil} mm → <b>{S?'Sensible : cet antibiotique peut être efficace.':'Résistante : cet antibiotique ne marchera pas.'}</b></Read>
    <p className="vz-note">Seuils donnés pour l’exemple. Les vrais seuils dépendent de la bactérie et de l’antibiotique (recommandations du CA-SFM/EUCAST).</p>
  </>;
}

/* ---------- Biochimie médicale : valeurs usuelles ---------- */
const AN=[
  {id:'glu',t:'Glycémie à jeun',u:'g/L',min:.3,max:2.5,st:.01,lo:.7,hi:1.1,dec:2,v:.95,low:'Hypoglycémie : malaise, sueurs. Résultat à signaler rapidement.',high:v=>v>=1.26?'Au-delà de 1,26 g/L sur deux prélèvements : diabète.':'Hyperglycémie modérée à jeun : à surveiller.'},
  {id:'k',t:'Potassium',u:'mmol/L',min:2,max:7.5,st:.1,lo:3.5,hi:5,dec:1,v:4.2,low:'Hypokaliémie : fatigue, crampes, troubles du rythme cardiaque.',high:()=>'Hyperkaliémie : danger pour le cœur. Le technicien vérifie d’abord que le tube n’est pas hémolysé, ce qui fausse le résultat vers le haut.'},
  {id:'na',t:'Sodium',u:'mmol/L',min:120,max:160,st:1,lo:135,hi:145,dec:0,v:140,low:'Hyponatrémie : souvent un excès d’eau ; confusion si elle est sévère.',high:()=>'Hypernatrémie : souvent une déshydratation.'},
  {id:'crp',t:'CRP',u:'mg/L',min:0,max:200,st:1,lo:0,hi:5,dec:0,v:3,low:'',high:v=>v>100?'Très élevée : forte inflammation, souvent une infection bactérienne.':'Élevée : inflammation ou infection en cours.'}];
export function Ranges(){
  const [id,setId]=useState('glu'),[vals,setVals]=useState(()=>Object.fromEntries(AN.map(a=>[a.id,a.v])));
  const a=AN.find(x=>x.id===id),v=vals[id],pc=x=>(x-a.min)/(a.max-a.min)*100;
  const st=v<a.lo?'bas':v>a.hi?'haut':'ok';
  return <>
    <Seg label="Analyse" value={id} onChange={setId} opts={AN.map(x=>[x.id,x.t])}/>
    <div className="vz-gauge" role="img" aria-label={`${a.t} : ${f1(v,a.dec)} ${a.u}, valeurs usuelles ${f1(a.lo,a.dec)} à ${f1(a.hi,a.dec)}`}>
      <div className="vz-track"><span className="lo" style={{width:pc(a.lo)+'%'}}/><span className="ok" style={{left:pc(a.lo)+'%',width:(pc(a.hi)-pc(a.lo))+'%'}}/><span className="hi" style={{left:pc(a.hi)+'%'}}/></div>
      <b className={'vz-needle '+st} style={{left:pc(v)+'%'}}>{f1(v,a.dec)}</b>
      <div className="vz-scale"><span>{f1(a.min,a.dec)}</span><span style={{left:pc(a.lo)+'%'}}>{a.lo>a.min?f1(a.lo,a.dec):''}</span><span style={{left:pc(a.hi)+'%'}}>{f1(a.hi,a.dec)}</span><span className="r">{f1(a.max,a.dec)}</span></div>
    </div>
    <Slider label={`Résultat du patient (${a.u})`} min={a.min} max={a.max} step={a.st} value={v} onChange={x=>setVals(s=>({...s,[id]:x}))} out={f1(v,a.dec)+' '+a.u}/>
    <Read tone={st==='ok'?'ok':'ko'}>{st==='ok'?`Dans les valeurs usuelles (${f1(a.lo,a.dec)} à ${f1(a.hi,a.dec)} ${a.u}).`:st==='bas'?a.low:a.high(v)}</Read>
    <p className="vz-note">Valeurs usuelles de l’adulte, données à titre indicatif : chaque laboratoire indique les siennes sur le compte rendu.</p>
  </>;
}

/* ---------- Anatomie et cytologie pathologiques ---------- */
const Tis=({children,l})=><svg viewBox="0 0 300 170" className="vz-svg" role="img" aria-label={l}>{children}</svg>;
export function Tissue(){
  const cells=useMemo(()=>{const r=rng(9);return Array.from({length:26},()=>[40+r()*220,30+r()*110,9+r()*5])},[]);
  return <Steps label="Le parcours d’un prélèvement en anatomie pathologique" steps={[
    {t:'Réception du prélèvement',d:'Biopsie ou pièce opératoire, identifiée avec soin : une erreur d’étiquette peut avoir de graves conséquences.',art:<Tis l="Cassette contenant un fragment de tissu"><rect x="90" y="40" width="120" height="90" rx="8" fill="#F0F3F5" stroke={C.mut} strokeWidth="2"/>{[0,1,2,3,4].map(k=><rect key={k} x="104" y={52+k*14} width="92" height="5" rx="2" fill="#DDE4E8"/>)}<path d="M132 78 q18 -16 34 0 q6 14 -10 18 q-22 4 -24 -18z" fill="#D98C8C"/><rect x="220" y="60" width="50" height="22" rx="3" fill="#fff" stroke={C.mut}/><text x="245" y="75" textAnchor="middle" className="vz-t">ID ✓</text></Tis>},
    {t:'Fixation',d:'Plongé dans le formol, le tissu est figé tel qu’il était, sans se dégrader.',art:<Tis l="Pot de formol"><path d="M110 40 h80 v100 q0 10 -10 10 h-60 q-10 0 -10 -10z" fill="#EAF3F6" stroke={C.mut} strokeWidth="2"/><rect x="104" y="30" width="92" height="14" rx="4" fill={C.B}/><path d="M136 100 q14 -12 28 0 q4 12 -8 14 q-18 4 -20 -14z" fill="#D98C8C"/><text x="150" y="70" textAnchor="middle" className="vz-t">formol</text></Tis>},
    {t:'Inclusion en paraffine',d:'Le tissu est déshydraté puis imprégné de paraffine chaude, qui durcit en un bloc facile à couper.',art:<Tis l="Bloc de paraffine"><rect x="96" y="60" width="108" height="70" rx="4" fill="#F1E4C3" stroke={C.S} strokeWidth="2"/><path d="M130 90 q18 -14 36 0 q6 14 -10 18 q-22 4 -26 -18z" fill="#C97F7F"/><rect x="90" y="130" width="120" height="16" rx="3" fill="#DDE4E8" stroke={C.mut}/></Tis>},
    {t:'Coupe au microtome',d:'Le bloc est coupé en rubans de 3 à 5 micromètres d’épaisseur, déposés sur une lame de verre.',art:<Tis l="Microtome et ruban de coupes"><rect x="30" y="50" width="70" height="50" rx="4" fill="#F1E4C3" stroke={C.S} strokeWidth="2"/><path d="M100 104 L150 104 L100 116z" fill="#9AA7AE"/>{[0,1,2,3,4].map(k=><rect key={k} x={150+k*26} y="100" width="24" height="10" fill="#F6ECD3" stroke={C.S} strokeWidth=".8"/>)}<text x="210" y="136" textAnchor="middle" className="vz-t">rubans de 3 à 5 µm</text></Tis>},
    {t:'Coloration',d:'Hématoxyline-éosine : noyaux en violet, cytoplasmes en rose. D’autres colorations ciblent des éléments précis.',art:<Tis l="Lame colorée"><rect x="40" y="60" width="220" height="56" rx="4" fill="#EEF4F6" stroke={C.mut} strokeWidth="2"/><rect x="40" y="60" width="50" height="56" fill="#fff" stroke={C.mut}/><text x="65" y="92" textAnchor="middle" className="vz-t">HE</text><ellipse cx="170" cy="88" rx="56" ry="20" fill="#E9A6C0"/>{[0,1,2,3,4,5,6].map(k=><circle key={k} cx={130+k*13} cy={84+(k%2)*8} r="3.5" fill="#5A3D8A"/>)}</Tis>},
    {t:'Lecture par le pathologiste',d:'Le médecin pathologiste observe la lame et pose le diagnostic, par exemple tumeur bénigne ou maligne.',art:<Tis l="Tissu vu au microscope"><defs><clipPath id="vztis"><circle cx="150" cy="85" r="78"/></clipPath></defs><g clipPath="url(#vztis)"><rect width="300" height="170" fill="#F3C6D8"/>{cells.map(([x,y,r],k)=><g key={k}><circle cx={x} cy={y} r={r+5} fill="#EBAFC8"/><circle cx={x} cy={y} r={r*.55} fill="#5A3D8A"/></g>)}</g><circle cx="150" cy="85" r="78" fill="none" stroke={C.ink} strokeWidth="6"/></Tis>}]}/>;
}

/* ---------- Hémostase : surveiller un traitement anticoagulant (INR) ---------- */
export function Coag(){
  const [v,setV]=useState(2.5),a=x=>-90+(clamp(x,1,6)-1)/5*180;
  const zones=[[1,2,'#5B8DEF'],[2,3,'#4C9A5A'],[3,5,'#E0A23A'],[5,6,C.M]];
  const st=v<2?['Sous la cible : le sang coagule encore trop, risque de caillot (thrombose). Le médecin peut augmenter la dose.','ko']:v<=3?['Dans la cible (2 à 3) : le traitement est efficace.','ok']:v<=5?['Au-dessus de la cible : risque de saignement. Le médecin adapte la dose.','ko']:['Très élevé : risque hémorragique important. Le laboratoire prévient le médecin sans attendre.','ko'];
  return <>
    <div className="vz-row center">
      <svg viewBox="0 0 260 176" className="vz-svg vz-dial" role="img" aria-label={`INR ${f1(v)}`}>
        {zones.map(([x0,x1,c])=><path key={x0} d={arc(130,130,100,a(x0),a(x1))} stroke={c} strokeWidth="22" fill="none"/>)}
        {[1,2,3,4,5,6].map(x=>{const r=a(x)*Math.PI/180;return <text key={x} x={130+122*Math.sin(r)} y={134-122*Math.cos(r)} textAnchor="middle" className="vz-t">{x}</text>})}
        <g style={{transform:`rotate(${a(v)}deg)`,transformOrigin:'130px 130px',transition:'transform .4s'}}><line x1="130" y1="130" x2="130" y2="44" stroke={C.ink} strokeWidth="4" strokeLinecap="round"/></g>
        <circle cx="130" cy="130" r="9" fill={C.ink}/><text x="130" y="170" textAnchor="middle" className="vz-big">INR {f1(v)}</text>
      </svg>
    </div>
    <Slider label="INR du patient" min={1} max={6} step={.1} value={v} onChange={setV} out={f1(v)}/>
    <Read tone={st[1]}><b>INR {f1(v)}</b> · {st[0]}</Read>
    <p className="vz-note">Sans traitement, l’INR est proche de 1. La cible de 2 à 3 vaut pour la plupart des traitements par anticoagulants AVK ; elle peut être plus haute, par exemple avec une valve cardiaque mécanique.</p>
  </>;
}

/* ---------- Virologie : PCR en temps réel ---------- */
export function Qpcr(){
  const [L,setL]=useState(4),ct=x=>38-3.32*x,F=(c,x)=>1/(1+Math.exp(-(c-(ct(x)+3.52))/1.6));
  return <>
    <Plot x={[0,45]} y={[0,1.05]} xl="Cycles" yl="Fluorescence" xt={[0,10,20,30,40].map(x=>[x,x])} yt={[]} label={L?`Courbe d’amplification, Ct ${f1(ct(L))}`:'Pas d’amplification'}>{(sx,sy)=><>
      {[1,2,3,4,5,6,7].filter(x=>x!==L).map(x=><path key={x} d={path(c=>F(c,x),0,45,sx,sy)} fill="none" stroke={C.line} strokeWidth="1.5"/>)}
      <line x1={sx(0)} x2={sx(45)} y1={sy(.1)} y2={sy(.1)} stroke={C.S} strokeDasharray="4 4"/><text x={sx(44)} y={sy(.1)-5} textAnchor="end" className="vz-t" fill={C.S}>seuil</text>
      {L?<><path d={path(c=>F(c,L),0,45,sx,sy)} fill="none" stroke={C.M} strokeWidth="3"/><line x1={sx(ct(L))} x2={sx(ct(L))} y1={sy(.1)} y2={sy(0)} stroke={C.M} strokeDasharray="3 3"/><circle cx={sx(ct(L))} cy={sy(.1)} r="5" fill={C.M}/><text x={sx(ct(L))} y={sy(0)-6} textAnchor="middle" className="vz-t b" fill={C.M}>Ct</text></>
        :<line x1={sx(0)} x2={sx(45)} y1={sy(.02)} y2={sy(.02)} stroke={C.M} strokeWidth="3"/>}
    </>}</Plot>
    <Slider label="Quantité de virus dans l’échantillon" min={0} max={7} value={L} onChange={setL} out={L?pow10(L)+' copies':'aucune'}/>
    <Read tone={L?'':'ok'}>{L?<>Avec {big(10**L)} copies au départ, la courbe franchit le seuil au cycle <b>Ct = {f1(ct(L))}</b>. Plus il y a de virus, plus le Ct est bas : environ 3,3 cycles de moins quand la quantité est multipliée par 10.</>:<>Aucune amplification : <b>résultat négatif</b>.</>}</Read>
  </>;
}
