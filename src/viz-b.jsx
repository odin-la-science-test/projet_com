import {useState,useMemo} from 'react';
import {C,f1,rng,big,path,arc,Seg,Slider,Read,Plot,Steps,Quiz,Emo} from './viz-kit';

/* ---------- Physiopathologie : cas cliniques ---------- */
export const Symptoms=()=><>
  <Quiz items={[
    {k:'Cas',q:'Léa, 19 ans, a très soif, urine souvent et a perdu du poids. Quelle analyse faut-il en priorité ?',o:['Glycémie','Plaquettes','Potassium'],a:0,why:'Soif intense, urines abondantes et amaigrissement évoquent un diabète : une glycémie élevée le confirme.'},
    {k:'Cas',q:'Marc, 45 ans, est fatigué, pâle et essoufflé au moindre effort. Quel résultat s’attend-on à trouver ?',o:['CRP basse','Hémoglobine basse','Glycémie basse'],a:1,why:'Ces signes évoquent une anémie : l’hémoglobine est basse, l’oxygène est moins bien transporté.'},
    {k:'Cas',q:'Sofia, 30 ans, a de la fièvre et des brûlures en urinant. Quel examen identifie la bactérie ?',o:['Bilan lipidique','INR','ECBU'],a:2,why:'L’examen cytobactériologique des urines (ECBU) identifie la bactérie et teste les antibiotiques efficaces.'},
    {k:'Cas',q:'Paul, 60 ans, a une douleur dans la poitrine. Quelle analyse aide à confirmer un infarctus ?',o:['Créatinine','Troponine','Lipase'],a:1,why:'La troponine est libérée par le muscle cardiaque abîmé : sa hausse signe une souffrance du cœur.'}]}/>
  <p className="vz-note">Le diagnostic revient au médecin. Le technicien, lui, garantit des résultats fiables et signale les valeurs urgentes.</p>
</>;

/* ---------- Culture cellulaire : confluence et repiquage ---------- */
export function Confluence(){
  const [d,setD]=useState(1),[pass,setPass]=useState(0),conf=Math.min(100,Math.round(10*2**d));
  const cells=useMemo(()=>{const r=rng(21),o=[];for(let i=0;i<3000;i++){const p=[34+r()*206,36+r()*92];if(o.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>10))o.push([...p,r()*180])}return o},[]);
  const n=Math.round(conf/100*cells.length);
  const split=()=>{setD(Math.max(0,Math.round(Math.log2(conf/40)*2)/2));setPass(p=>p+1)};
  return <>
    <svg viewBox="0 0 320 160" className="vz-svg" role="img" aria-label={`Flacon de culture à ${conf} % de confluence`}>
      <path d="M22 24 h222 q8 0 8 8 v20 h40 v48 h-40 v20 q0 8 -8 8 h-222 q-8 0 -8 -8 v-88 q0 -8 8 -8z" fill="#F7DCE0" stroke={C.mut} strokeWidth="2"/>
      <rect x="292" y="58" width="18" height="36" rx="3" fill={C.B}/>
      {cells.slice(0,n).map(([x,y,a],k)=><ellipse key={k} cx={x} cy={y} rx="8" ry="3.6" transform={`rotate(${a} ${x} ${y})`} fill="#BFDCC6" stroke={C.e} strokeWidth=".8"/>)}
    </svg>
    <Slider label="Temps de culture" min={0} max={5} step={.5} value={d} onChange={setD} out={f1(d)+' jour'+(d>=2?'s':'')}/>
    <div className="vz-nav"><button type="button" className="btn small" disabled={conf<50} onClick={split}>Repiquer : 1 flacon → 4</button><span className="vz-mini">Repiquages : {pass}</span></div>
    <Read tone={conf>=95?'ko':conf>=70?'ok':''}>{conf<70?`Confluence ≈ ${conf} % : les cellules se divisent, environ une fois par jour (valeur indicative).`:conf<95?`Confluence ≈ ${conf} % : c’est le bon moment pour repiquer.`:'Confluence 100 % : plus de place. Les cellules arrêtent de se diviser (inhibition de contact) et souffrent : il fallait repiquer avant.'}</Read>
  </>;
}

/* ---------- Génétique et biologie moléculaire : la PCR ---------- */
const Strand=({y,x0=70,x1=300,c})=><g><line x1={x0} x2={x1} y1={y} y2={y} stroke={c} strokeWidth="4" strokeLinecap="round"/>{Array.from({length:Math.floor((x1-x0)/12)},(_,k)=><line key={k} x1={x0+6+k*12} x2={x0+6+k*12} y1={y} y2={y+(y<85?8:-8)} stroke={c} strokeWidth="2"/>)}</g>;
export function Pcr(){
  const [ph,setPh]=useState(0),[n,setN]=useState(30);
  const P=[['Dénaturation',95,'À 95 °C, les deux brins de l’ADN se séparent.'],['Hybridation',60,'Vers 55 à 65 °C, les amorces, de courtes séquences d’ADN, se fixent de part et d’autre de la zone à copier.'],['Élongation',72,'À 72 °C, l’ADN polymérase allonge les amorces : chaque brin est recopié. On a deux molécules au lieu d’une.']];
  const T=P[ph][1];
  return <>
    <Seg label="Étape du cycle" value={ph} onChange={setPh} opts={P.map((p,i)=>[i,(i+1)+'. '+p[0]])}/>
    <svg viewBox="0 0 320 170" className="vz-svg" role="img" aria-label={`${P[ph][0]} à ${T} °C`}>
      <rect x="18" y="18" width="16" height="118" rx="8" fill="#fff" stroke={C.mut} strokeWidth="2"/><circle cx="26" cy="146" r="13" fill={C.M}/>
      <rect x="22" y={136-110*(T-40)/60} width="8" height={110*(T-40)/60+10} fill={C.M} style={{transition:'all .5s'}}/>
      <text x="44" y={140-110*(T-40)/60} className="vz-t b" fill={C.M}>{T} °C</text>
      <g className="swap" key={ph}>
        <Strand y={ph?40:46} c={C.h}/><Strand y={ph?130:124} c={C.B}/>
        {ph>=1&&<><line x1="250" x2="300" y1="56" y2="56" stroke={C.M} strokeWidth="5" strokeLinecap="round"/><line x1="70" x2="120" y1="114" y2="114" stroke={C.S} strokeWidth="5" strokeLinecap="round"/></>}
        {ph===2&&<><line x1="80" x2="250" y1="56" y2="56" stroke={C.M} strokeWidth="5" strokeDasharray="7 3"/><line x1="120" x2="290" y1="114" y2="114" stroke={C.S} strokeWidth="5" strokeDasharray="7 3"/>
          <ellipse cx="80" cy="56" rx="13" ry="9" fill={C.sage}/><ellipse cx="290" cy="114" rx="13" ry="9" fill={C.sage}/><text x="185" y="88" textAnchor="middle" className="vz-t">ADN polymérase</text></>}
        {ph===1&&<text x="185" y="88" textAnchor="middle" className="vz-t">amorces</text>}
      </g>
    </svg>
    <p className="vz-mini">{P[ph][2]}</p>
    <Slider label="Nombre de cycles" min={0} max={40} value={n} onChange={setN} out={n+' cycles'}/>
    <Read>À chaque cycle, le nombre de copies double. En théorie, après {n} cycles, une seule molécule d’ADN donne <b>{big(2**n)} copies</b>. Une PCR dure en général 1 à 2 heures.</Read>
  </>;
}

/* ---------- Génie génétique : clonage d'un gène ---------- */
function Plasmid({cx=150,cy=86,r=52,gap,ins,sw=9}){
  return <g>{gap?<path d={arc(cx,cy,r,16,344)} stroke={C.B} strokeWidth={sw} fill="none"/>:<circle cx={cx} cy={cy} r={r} stroke={C.B} strokeWidth={sw} fill="none"/>}
    <path d={arc(cx,cy,r,130,200)} stroke={C.S} strokeWidth={sw} fill="none"/>
    {ins&&<path d={arc(cx,cy,r,-16,16)} stroke={C.M} strokeWidth={sw+2} fill="none" className="swap"/>}</g>;
}
const Bact=({children})=><g><rect x="40" y="30" width="220" height="110" rx="55" fill="#E6F0E2" stroke={C.e} strokeWidth="3"/><path d="M80 90 q20 -30 40 0 t40 0 t40 0" fill="none" stroke={C.h} strokeWidth="2"/>{children}</g>;
export function Cloning(){
  const sv=(c,l)=><svg viewBox="0 0 300 170" className="vz-svg" role="img" aria-label={l}>{c}</svg>;
  return <Steps label="Faire produire une protéine par une bactérie" steps={[
    {t:'Le plasmide',d:'Un petit cercle d’ADN bactérien. Il porte un gène de résistance à un antibiotique (en jaune) qui servira à trier les bactéries.',art:sv(<><Plasmid/><text x="232" y="150" className="vz-t">gène de résistance</text></>,'Plasmide')},
    {t:'Couper',d:'Une enzyme de restriction coupe le plasmide à un endroit précis, comme des ciseaux moléculaires.',art:sv(<><Plasmid gap/><text x="150" y="30" textAnchor="middle" fontSize="20">✂</text></>,'Plasmide coupé')},
    {t:'Insérer le gène',d:'Le gène d’intérêt, par exemple celui de l’insuline humaine (en rouge), est placé dans l’ouverture. La ligase recolle l’ADN.',art:sv(<><Plasmid gap ins/><text x="150" y="20" textAnchor="middle" className="vz-t b" fill={C.M}>gène de l’insuline</text></>,'Plasmide avec le gène inséré')},
    {t:'Faire entrer le plasmide',d:'C’est la transformation : un choc thermique ou électrique aide le plasmide à entrer dans la bactérie.',art:sv(<Bact><Plasmid cx={215} cy={70} r={16} sw={4} ins/></Bact>,'Bactérie contenant le plasmide')},
    {t:'Trier les bactéries',d:'Sur une boîte contenant l’antibiotique, seules les bactéries qui ont reçu le plasmide survivent et forment des colonies.',art:sv(<><circle cx="150" cy="85" r="74" fill="#EADFB8" stroke={C.mut} strokeWidth="2"/>{[[120,60],[175,70],[140,115],[190,110],[110,95]].map(([x,y])=><circle key={x} cx={x} cy={y} r="7" fill="#F6F0DC" stroke="#B49A5E"/>)}<text x="150" y="166" textAnchor="middle" className="vz-t">gélose + antibiotique</text></>,'Boîte de Petri avec quelques colonies')},
    {t:'Produire la protéine',d:'Cultivées en grand volume, les bactéries fabriquent la protéine. L’insuline humaine est produite de cette façon depuis les années 1980.',art:sv(<Bact><Plasmid cx={215} cy={70} r={16} sw={4} ins/>{Array.from({length:16},(_,k)=><circle key={k} cx={70+(k*37)%170} cy={50+(k*23)%80} r="4" fill={C.M}/>)}</Bact>,'Bactérie produisant la protéine')}]}/>;
}

/* ---------- Bioinformatique : repérer une mutation ---------- */
const NORM='GTGCATCTGACTCCTGAGGAGAAG',MUT='GTGCATCTGACTCCTGTGGAGAAG',POS=16,HL=5;
const AA=['His','Leu','Thr','Pro','Glu','Glu','Lys'];
export function Align(){
  const [found,setFound]=useState(false),[wrong,setWrong]=useState(null);
  const row=(seq,click)=><div className="vz-seq">{Array.from({length:8},(_,c)=><span key={c} className={'cod'+(found&&c===HL?' hl':'')}>
    {seq.slice(c*3,c*3+3).split('').map((l,j)=>{const i=c*3+j;return click?<button key={j} type="button" className={'b-'+l+(wrong===i?' no':'')+(found&&i===POS?' yes':'')} aria-label={`Lettre ${i+1} : ${l}`} onClick={()=>{if(i===POS){setFound(true);setWrong(null)}else setWrong(i)}}>{l}</button>:<i key={j} className={'b-'+l}>{l}</i>})}
    {found&&<small>{click&&c===HL?'Val':AA[c]}</small>}</span>)}</div>;
  return <>
    <p className="vz-lbl">Personne sans la maladie</p>{row(NORM)}
    <p className="vz-lbl">Patient</p>{row(MUT,true)}
    <Read tone={found?'ok':wrong!==null?'ko':''}>{found?<>Trouvé : <b>GAG devient GTG</b>. Une seule lettre change, et l’acide glutamique (Glu) est remplacé par la valine (Val). C’est la mutation de l’hémoglobine S, à l’origine de la drépanocytose, la maladie génétique la plus fréquente en France.</>
      :wrong!==null?'Cette lettre est identique dans les deux séquences. Cherche encore.':<>Voici le début du gène de la β-globine, une partie de l’hémoglobine. Compare les deux séquences et clique sur la lettre qui diffère chez le patient. <button type="button" className="link" onClick={()=>setFound(true)}>Voir la solution</button></>}</Read>
  </>;
}

/* ---------- Enzymologie : Michaelis-Menten ---------- */
export function Mm(){
  const [s,setS]=useState(4),[inh,setInh]=useState(false),K=inh?6:2,v=x=>100*x/(K+x);
  return <>
    <Seg label="Inhibiteur" value={inh} onChange={setInh} opts={[[false,'Sans inhibiteur'],[true,'Avec inhibiteur compétitif']]}/>
    <Plot x={[0,20]} y={[0,110]} xl="Substrat [S] (mmol/L)" yl="Vitesse (% Vmax)" xt={[0,5,10,15,20].map(x=>[x,x])} yt={[0,25,50,75,100].map(y=>[y,y])} label={`Vitesse ${Math.round(v(s))} % de Vmax`}>{(sx,sy)=><>
      <line x1={sx(0)} x2={sx(20)} y1={sy(100)} y2={sy(100)} stroke={C.S} strokeDasharray="5 4"/><text x={sx(19.6)} y={sy(100)-5} textAnchor="end" className="vz-t" fill={C.S}>Vmax</text>
      <path d={path(x=>100*x/((inh?2:6)+x),0,20,sx,sy)} fill="none" stroke={C.line} strokeWidth="2"/>
      <path d={path(v,0,20,sx,sy)} fill="none" stroke={inh?C.M:C.h} strokeWidth="3"/>
      <path d={`M${sx(0)} ${sy(50)} H${sx(K)} V${sy(0)}`} fill="none" stroke={C.mut} strokeDasharray="3 3"/><text x={sx(K)} y={sy(0)-6} textAnchor="middle" className="vz-t b">Km</text>
      <circle cx={sx(s)} cy={sy(v(s))} r="6" fill={C.M} stroke="#fff" strokeWidth="2"/></>}</Plot>
    <Slider label="Concentration en substrat" min={0} max={20} step={.5} value={s} onChange={setS} out={f1(s)+' mmol/L'}/>
    <Read>Vitesse = <b>{Math.round(v(s))} % de Vmax</b>. {inh?'L’inhibiteur compétitif occupe le site actif : il faut plus de substrat pour aller aussi vite (Km passe de 2 à 6 mmol/L), mais Vmax ne change pas.':'Km = 2 mmol/L : la concentration qui donne la moitié de la vitesse maximale. Plus Km est petit, plus l’enzyme « aime » son substrat.'}</Read>
  </>;
}

/* ---------- Pharmacologie : courbe dose-réponse ---------- */
export function Dose(){
  const [ld,setLd]=useState(0),A=x=>100/(1+10**(0-x)),B=x=>70/(1+10**(1-x)),dose=10**ld;
  return <>
    <Plot x={[-2,3]} y={[0,105]} xl="Dose (µM, échelle logarithmique)" yl="Effet (%)" xt={[[-2,'0,01'],[-1,'0,1'],[0,'1'],[1,'10'],[2,'100'],[3,'1000']]} yt={[0,25,50,75,100].map(y=>[y,y])} label="Courbes dose-réponse des molécules A et B">{(sx,sy)=><>
      <path d={path(A,-2,3,sx,sy)} fill="none" stroke={C.h} strokeWidth="3"/><path d={path(B,-2,3,sx,sy)} fill="none" stroke={C.M} strokeWidth="3"/>
      <path d={`M${sx(0)} ${sy(50)} V${sy(0)}`} stroke={C.h} strokeDasharray="3 3"/><path d={`M${sx(1)} ${sy(35)} V${sy(0)}`} stroke={C.M} strokeDasharray="3 3"/>
      <line x1={sx(ld)} x2={sx(ld)} y1={sy(105)} y2={sy(0)} stroke={C.mut}/>
      <circle cx={sx(ld)} cy={sy(A(ld))} r="5.5" fill={C.h} stroke="#fff" strokeWidth="2"/><circle cx={sx(ld)} cy={sy(B(ld))} r="5.5" fill={C.M} stroke="#fff" strokeWidth="2"/>
      <text x={sx(2.6)} y={sy(A(2.6))-8} textAnchor="middle" className="vz-t b" fill={C.h}>A</text><text x={sx(2.6)} y={sy(B(2.6))-8} textAnchor="middle" className="vz-t b" fill={C.M}>B</text></>}</Plot>
    <Slider label="Dose" min={-2} max={3} step={.05} value={ld} onChange={setLd} out={(dose<1?f1(dose,2):Math.round(dose).toLocaleString('fr-FR'))+' µM'}/>
    <Read>Effet de A : <b>{Math.round(A(ld))} %</b> · effet de B : <b>{Math.round(B(ld))} %</b>. A est plus <b>puissante</b> (la moitié de son effet dès 1 µM, contre 10 µM pour B) et plus <b>efficace</b> (effet maximal de 100 % contre 70 %).</Read>
  </>;
}

/* ---------- Toxicologie : test de viabilité ---------- */
const CONC=[0,1,3,10,30,100,300,1000],via=c=>100/(1+(c/50)**1.5);
export function Tox(){
  const [i,setI]=useState(4),c=CONC[i],v=via(c);
  return <>
    <svg viewBox="0 0 340 74" className="vz-svg" role="group" aria-label="Rangée de puits, de la plus faible à la plus forte concentration">
      {CONC.map((x,k)=><g key={x} className="vz-hit" style={{cursor:'pointer'}} onClick={()=>setI(k)}>
        <circle cx={22+k*42} cy="26" r="17" fill="#F2E39B" stroke={k===i?C.M:C.mut} strokeWidth={k===i?3:1}/>
        <circle cx={22+k*42} cy="26" r="15" fill="#6E2F96" opacity={via(x)/100*.9}/>
        <text x={22+k*42} y="64" textAnchor="middle" className="vz-t">{x?x.toLocaleString('fr-FR'):'témoin'}</text></g>)}
    </svg>
    <Plot h={190} x={[0,3]} y={[0,105]} xl="Concentration (µM, échelle logarithmique)" yl="Cellules vivantes (%)" xt={[[0,'1'],[1,'10'],[2,'100'],[3,'1000']]} yt={[0,50,100].map(y=>[y,y])} label="Courbe de viabilité">{(sx,sy)=><>
      <path d={path(x=>via(10**x),0,3,sx,sy)} fill="none" stroke="#6E2F96" strokeWidth="3"/>
      <path d={`M${sx(0)} ${sy(50)} H${sx(Math.log10(50))} V${sy(0)}`} fill="none" stroke={C.S} strokeDasharray="3 3"/><text x={sx(Math.log10(50))+4} y={sy(54)} className="vz-t b" fill={C.S}>CI50 = 50 µM</text>
      {c>0&&<circle cx={sx(Math.log10(c))} cy={sy(v)} r="6" fill={C.M} stroke="#fff" strokeWidth="2"/>}</>}</Plot>
    <Slider label="Puits" min={0} max={7} value={i} onChange={setI} out={c?c.toLocaleString('fr-FR')+' µM':'témoin'}/>
    <Read tone={v<50?'ko':''}>{c?<><b>{c.toLocaleString('fr-FR')} µM</b> : {Math.round(v)} % de cellules vivantes. {v<50?'Au-delà de la CI50 : la majorité des cellules sont mortes.':''}</>:'Témoin sans produit : 100 % de cellules vivantes, la référence.'}</Read>
    <p className="vz-note">Test MTT : les cellules vivantes transforment un réactif jaune en cristaux violets. Plus le puits est violet, plus il reste de cellules vivantes.</p>
  </>;
}

/* ---------- Production de biomolécules ---------- */
const Sv=({l,children})=><svg viewBox="0 0 300 170" className="vz-svg" role="img" aria-label={l}>{children}</svg>;
export function Production(){
  return <Steps label="Produire une protéine thérapeutique" steps={[
    {t:'Culture en bioréacteur',d:'Des cellules (bactéries, levures ou cellules de mammifère) fabriquent la protéine dans une cuve où température, pH et oxygène sont contrôlés en continu.',art:<Sv l="Bioréacteur"><rect x="100" y="24" width="100" height="130" rx="16" fill="#EEF3F5" stroke={C.mut} strokeWidth="3"/><rect x="103" y="56" width="94" height="95" rx="12" fill="#F4D9A8"/><line x1="150" y1="10" x2="150" y2="130" stroke={C.ink} strokeWidth="3"/><rect x="132" y="96" width="36" height="6" fill={C.ink}/><rect x="132" y="124" width="36" height="6" fill={C.ink}/>{[[118,140],[182,120],[124,90],[176,76]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4" fill="#fff" className="vz-bub"/>)}<text x="214" y="70" className="vz-t">37 °C</text><text x="214" y="90" className="vz-t">pH 7,0</text><text x="214" y="110" className="vz-t">O₂ 40 %</text></Sv>},
    {t:'Récolte',d:'On sépare les cellules du milieu de culture par centrifugation ou filtration pour récupérer la protéine.',art:<Sv l="Tube centrifugé"><path d="M120 20 h60 v100 l-30 40 l-30 -40z" fill="#fff" stroke={C.mut} strokeWidth="2.5"/><path d="M122 50 h56 v68 l-28 38 l-28 -38z" fill="#F7E7BF"/><path d="M138 134 h24 l-12 18z" fill="#B78B4A"/><text x="196" y="80" className="vz-t">surnageant</text><text x="170" y="150" className="vz-t">culot de cellules</text></Sv>},
    {t:'Purification',d:'La chromatographie retient la protéine voulue, puis la libère seule, débarrassée des autres molécules.',art:<Sv l="Colonne de chromatographie"><rect x="130" y="14" width="40" height="120" rx="6" fill="#fff" stroke={C.mut} strokeWidth="2.5"/><rect x="133" y="40" width="34" height="90" fill="#E7EEE4"/><rect x="133" y="62" width="34" height="10" fill={C.M} className="vz-desc"/><rect x="133" y="96" width="34" height="6" fill={C.S} opacity=".6"/><path d="M146 134 h8 v12 h-8z" fill={C.mut}/><circle cx="150" cy="154" r="3" fill={C.M}/><text x="180" y="70" className="vz-t">protéine</text></Sv>},
    {t:'Contrôle qualité',d:'Électrophorèse SDS-PAGE : une seule bande à la bonne taille signifie que la protéine est pure. On vérifie aussi son activité et l’absence de contaminants.',art:<Sv l="Gel d’électrophorèse"><rect x="70" y="16" width="160" height="140" rx="4" fill="#E9EEF4" stroke={C.mut}/>{[30,46,64,86,112,138].map(y=><rect key={y} x="84" y={y} width="34" height="3" fill="#3D5A80"/>)}{[34,42,55,61,70,80,92,104,118,130].map(y=><rect key={y} x="133" y={y} width="34" height="3" fill="#3D5A80" opacity=".7"/>)}<rect x="182" y="70" width="34" height="5" fill="#1F3A5F"/><text x="101" y="168" textAnchor="middle" className="vz-t">taille</text><text x="150" y="168" textAnchor="middle" className="vz-t">avant</text><text x="199" y="168" textAnchor="middle" className="vz-t">après</text></Sv>},
    {t:'Mise en flacons',d:'La protéine est formulée, répartie en flacons stériles et contrôlée une dernière fois avant la libération des lots.',art:<Sv l="Flacons">{[0,1,2,3].map(k=><g key={k}><rect x={66+k*46} y="60" width="30" height="74" rx="5" fill="#EEF4F8" stroke={C.mut} strokeWidth="2"/><rect x={70+k*46} y="46" width="22" height="14" fill={C.B}/><rect x={69+k*46} y="96" width="24" height="36" rx="3" fill="#F4E8C8"/><rect x={69+k*46} y="80" width="24" height="10" fill="#fff" stroke={C.line}/></g>)}</Sv>}]}/>;
}

/* ---------- Méthodes alternatives : la règle des 3R ---------- */
const R3=[['Remplacer','🧫','Utiliser une méthode sans animal dès qu’elle existe : cultures cellulaires, organoïdes, modèles informatiques.'],
  ['Réduire','📉','Utiliser le moins d’animaux possible : expériences mieux conçues, statistiques adaptées, partage des données.'],
  ['Raffiner','🤲','Limiter la douleur et le stress : anesthésie, cages enrichies, points limites pour arrêter avant toute souffrance inutile.']];
export function ThreeR(){
  const [o,setO]=useState([]),flip=i=>setO(x=>x.includes(i)?x.filter(y=>y!==i):[...x,i]);
  return <>
    <div className="vz-flip3">{R3.map(([t,e,d],i)=><button key={t} type="button" className={'vz-card'+(o.includes(i)?' on':'')} aria-expanded={o.includes(i)} onClick={()=>flip(i)}>
      <span className="in"><span className="f"><span className="e" aria-hidden="true">{e}</span><b>{t}</b><small>Retourner</small></span><span className="b"><b>{t}</b>{d}</span></span></button>)}</div>
    <Read>{o.length===3?'Les 3R sont inscrits dans la directive européenne 2010/63/UE, qui encadre l’utilisation des animaux en recherche.':'Clique sur chaque carte pour découvrir les 3R.'}</Read>
  </>;
}

/* ---------- Expérimentation animale : le cadre réglementaire ---------- */
export const AnimalRules=()=><Steps label="Le cadre d’un projet avec des animaux" steps={[
  {t:'Rédiger le projet',d:'Objectifs, méthodes, nombre d’animaux justifié et application de la règle des 3R.',art:<Emo e="📝"/>},
  {t:'Avis d’un comité d’éthique',d:'Un comité d’éthique en expérimentation animale évalue le projet : bénéfice attendu contre contraintes imposées aux animaux.',art:<Emo e="⚖️"/>},
  {t:'Autorisation du ministère',d:'Le projet ne peut commencer qu’après l’autorisation du ministère chargé de la recherche.',art:<Emo e="🏛️"/>},
  {t:'Un personnel formé',d:'Toute personne qui manipule les animaux doit avoir suivi une formation réglementaire.',art:<Emo e="🎓"/>},
  {t:'Soins et points limites',d:'Hébergement adapté, suivi quotidien et « points limites » : on arrête l’expérience avant toute souffrance inutile.',art:<Emo e="🐁"/>}]}/>;

/* ---------- Assistance médicale à la procréation ---------- */
const Sperm=({x,y,a=0})=><g transform={`rotate(${a} ${x} ${y})`}><ellipse cx={x} cy={y} rx="4" ry="2.8" fill="#4B6C8F"/><path d={`M${x+4} ${y} q6 -4 10 0 t10 0`} stroke="#4B6C8F" strokeWidth="1.4" fill="none"/></g>;
export function Ivf(){
  const sv=(l,c)=><svg viewBox="0 0 300 170" className="vz-svg" role="img" aria-label={l}>{c}</svg>;
  const egg=(x,y,r=40)=><g><circle cx={x} cy={y} r={r+7} fill="#FFF6E5" stroke="#E2C98F" strokeWidth="4"/><circle cx={x} cy={y} r={r} fill="#F5E4C8"/></g>;
  return <Steps label="Le parcours d’une fécondation in vitro" steps={[
    {t:'Stimulation',d:'Un traitement hormonal fait mûrir plusieurs follicules dans les ovaires, avec un suivi par échographie et prises de sang.',art:sv('Ovaire et follicules',<><ellipse cx="150" cy="85" rx="90" ry="58" fill="#F2C7C2"/>{[[110,70,14],[160,60,18],[190,100,12],[130,110,16],[175,130,9]].map(([x,y,r])=><circle key={x} cx={x} cy={y} r={r} fill="#FBE8D6" stroke="#D89A8C" strokeWidth="2"/>)}</>)},
    {t:'Ponction des ovocytes',d:'Sous anesthésie, les ovocytes sont aspirés avec une fine aiguille. Au laboratoire, le technicien les repère au microscope.',art:sv('Aiguille de ponction',<><ellipse cx="110" cy="85" rx="70" ry="50" fill="#F2C7C2"/><circle cx="120" cy="80" r="20" fill="#FBE8D6" stroke="#D89A8C" strokeWidth="2"/><line x1="128" y1="80" x2="290" y2="20" stroke="#8B98A5" strokeWidth="4"/><circle cx="250" cy="120" r="30" fill="#EEF4F8" stroke={C.mut} strokeWidth="2"/><circle cx="250" cy="120" r="7" fill="#F5E4C8" stroke="#E2C98F" strokeWidth="2"/></>)},
    {t:'Préparation du sperme',d:'Le sperme est préparé pour ne garder que les spermatozoïdes les plus mobiles.',art:sv('Tube de préparation',<><path d="M120 14 h60 v110 l-30 36 l-30 -36z" fill="#fff" stroke={C.mut} strokeWidth="2.5"/><rect x="122" y="30" width="56" height="40" fill="#E3F0F8"/><path d="M122 70 h56 v52 l-28 34 l-28 -34z" fill="#F1EDE2"/>{[[136,42,-20],[160,50,10],[146,58,-5]].map(([x,y,a])=><Sperm key={x} x={x} y={y} a={a}/>)}{[[138,96,40],[158,110,80],[148,126,120],[162,88,160]].map(([x,y,a])=><Sperm key={x} x={x} y={y} a={a}/>)}<text x="190" y="52" className="vz-t">les plus mobiles</text></>)},
    {t:'Fécondation',d:'FIV classique : ovocytes et spermatozoïdes sont réunis dans une boîte. ICSI : un seul spermatozoïde est injecté directement dans l’ovocyte.',art:sv('Micro-injection dans un ovocyte',<>{egg(150,85)}<rect x="30" y="76" width="66" height="18" rx="9" fill="#D7DEE3"/><path d="M200 85 L290 70 L290 100z" fill="#D7DEE3"/><line x1="160" y1="85" x2="200" y2="85" stroke="#9AA7AE" strokeWidth="3"/><Sperm x={176} y={85}/><text x="250" y="124" textAnchor="middle" className="vz-t">ICSI</text></>)},
    {t:'Culture des embryons',d:'Les embryons se développent 2 à 6 jours dans un incubateur qui reproduit les conditions du corps.',art:sv('Embryon à 2, 4 cellules puis blastocyste',<>{[[60,2],[150,4],[240,0]].map(([x,n])=><g key={x}>{egg(x,80,32)}{n===2&&<><circle cx={x-12} cy="80" r="14" fill="#EBD3AE"/><circle cx={x+12} cy="80" r="14" fill="#EBD3AE"/></>}{n===4&&[[-10,-10],[10,-10],[-10,10],[10,10]].map(([dx,dy])=><circle key={dx+'/'+dy} cx={x+dx} cy={80+dy} r="10" fill="#EBD3AE"/>)}{n===0&&<><circle cx={x} cy="80" r="26" fill="#FBF3E4" stroke="#EBD3AE" strokeWidth="6"/><circle cx={x-10} cy="72" r="9" fill="#EBD3AE"/></>}<text x={x} y="144" textAnchor="middle" className="vz-t">{n===2?'jour 2 : 2 à 4 cellules':n===4?'jour 3 : 6 à 8 cellules':'jour 5 : blastocyste'}</text></g>)}</>)},
    {t:'Transfert ou congélation',d:'Un embryon est transféré dans l’utérus ; les autres peuvent être congelés dans l’azote liquide, à −196 °C.',art:sv('Cuve d’azote liquide',<><rect x="105" y="40" width="90" height="110" rx="18" fill="#DDE8EF" stroke={C.mut} strokeWidth="3"/><rect x="125" y="22" width="50" height="22" rx="4" fill="#9FB3C2"/><text x="150" y="104" textAnchor="middle" fontSize="28">❄</text><text x="210" y="100" className="vz-t b">−196 °C</text></>)}]}/>;
}

/* ---------- Anglais scientifique : cartes de vocabulaire ---------- */
const FL=[['Paillasse','Lab bench'],['Poste de sécurité microbiologique','Biosafety cabinet'],['Étuve','Incubator'],['Éprouvette graduée','Graduated cylinder'],['Centrifugeuse','Centrifuge'],['Culot','Pellet'],['Surnageant','Supernatant'],['Prélèvement sanguin','Blood sample'],['Frottis','Smear'],['Écouvillon','Swab'],['Solution tampon','Buffer'],['Gants','Gloves']];
export function Flash(){
  const [i,setI]=useState(0),[f,setF]=useState(false),[known,setKnown]=useState([]);
  const next=k=>{if(k!==undefined)setKnown(x=>k?[...new Set([...x,i])]:x.filter(y=>y!==i));setF(false);setI((i+1)%FL.length)};
  return <>
    <button type="button" className={'vz-flash'+(f?' on':'')} aria-label={f?`${FL[i][0]} se dit ${FL[i][1]}`:`Comment dit-on ${FL[i][0]} en anglais ? Clique pour retourner.`} onClick={()=>setF(!f)}>
      <span className="in"><span className="f"><small>Français</small><b>{FL[i][0]}</b><em>Clique pour voir la traduction</em></span><span className="b"><small>English</small><b lang="en">{FL[i][1]}</b></span></span></button>
    <div className="vz-nav">
      {f?<><button type="button" className="btn small ghost" onClick={()=>next(false)}>À revoir</button><button type="button" className="btn small" onClick={()=>next(true)}>Je savais ✓</button></>
        :<button type="button" className="btn small ghost" onClick={()=>next()}>Passer →</button>}
      <span className="vz-mini">Carte {i+1}/{FL.length} · {known.length} sue{known.length>1?'s':''}</span>
    </div>
  </>;
}

/* ---------- Communication : structurer un compte rendu ---------- */
const REP=[['Titre et objectif','ce qu’on cherche à montrer ou à mesurer.'],['Principe','la réaction ou la méthode utilisée, en quelques lignes.'],['Matériel et méthodes','tout ce qu’il faut pour refaire l’expérience à l’identique.'],['Résultats','les mesures, tableaux et graphiques, sans les interpréter.'],['Discussion','ce que signifient les résultats, leurs limites, les sources d’erreur.'],['Conclusion','la réponse à l’objectif de départ, en une ou deux phrases.']];
const MIX=[3,0,5,2,4,1];
export function Report(){
  const [done,setDone]=useState(0),[bad,setBad]=useState(null);
  const pick=k=>{if(k===done){setDone(done+1);setBad(null)}else setBad(k)};
  return <>
    <div className="vz-report">
      <ol className="doc" aria-label="Ton compte rendu">{REP.map(([t,d],k)=><li key={t} className={k<done?'set swap':''}>{k<done?<><b>{t}</b> : {d}</>:<span>…</span>}</li>)}</ol>
      <div className="vz-opts col">{MIX.filter(k=>k>=done).map(k=><button key={k} type="button" className={bad===k?'bad':''} onClick={()=>pick(k)}>{REP[k][0]}</button>)}</div>
    </div>
    <Read tone={done===6?'ok':bad!==null?'ko':''}>{done===6?<>Bravo : c’est l’ordre attendu dans un compte rendu scientifique. <button type="button" className="link" onClick={()=>{setDone(0);setBad(null)}}>Recommencer</button></>:bad!==null?`Pas encore : « ${REP[bad][0]} » vient plus tard. Quelle partie suit directement ?`:'Clique sur les parties dans l’ordre où elles apparaissent dans un compte rendu.'}</Read>
  </>;
}

/* ---------- Qualité : carte de contrôle ---------- */
const BASE=[.3,-.8,1.1,-.2,.6,-1.4,.9,.1,-.5,1.3,-.9,.4,-.1,.8,-1.2,.5,-.3,1,-.7,.2];
const MODES={ok:BASE,drift:BASE.map((z,i)=>i<12?z:[.6,1,1.3,1.7,2.15,2.4,2.6,2.9][i-12]),err:BASE.map((z,i)=>i===15?3.4:z)};
export function QualityChain(){
  const [m,setM]=useState('ok'),Z=MODES[m];
  const bad=Z.map((z,i)=>Math.abs(z)>3||(i>0&&((z>2&&Z[i-1]>2)||(z<-2&&Z[i-1]<-2)))||(i<19&&((z>2&&Z[i+1]>2)||(z<-2&&Z[i+1]<-2))));
  const alert=bad.some(Boolean);
  return <>
    <Seg label="Situation" value={m} onChange={setM} opts={[['ok','Série normale'],['drift','Dérive progressive'],['err','Erreur ponctuelle']]}/>
    <Plot x={[.5,20.5]} y={[-4,4]} xl="Contrôles successifs" yl="Écart à la moyenne" xt={[1,5,10,15,20].map(x=>[x,x])} yt={[[-3,'−3 ET'],[-2,'−2 ET'],[0,'moyenne'],[2,'+2 ET'],[3,'+3 ET']]} label={alert?'Carte de contrôle avec une alerte':'Carte de contrôle sans alerte'}>{(sx,sy)=><>
      {[2,-2].map(y=><line key={y} x1={sx(.5)} x2={sx(20.5)} y1={sy(y)} y2={sy(y)} stroke="#E0A23A" strokeWidth="1.5"/>)}
      {[3,-3].map(y=><line key={y} x1={sx(.5)} x2={sx(20.5)} y1={sy(y)} y2={sy(y)} stroke={C.M} strokeWidth="1.5"/>)}
      <line x1={sx(.5)} x2={sx(20.5)} y1={sy(0)} y2={sy(0)} stroke={C.h}/>
      <path d={Z.map((z,i)=>(i?'L':'M')+sx(i+1)+' '+sy(z)).join('')} fill="none" stroke={C.mut} strokeWidth="1.5"/>
      {Z.map((z,i)=><circle key={i} cx={sx(i+1)} cy={sy(z)} r={bad[i]?6:4} fill={bad[i]?C.M:C.h} stroke="#fff" strokeWidth="1.5" style={{transition:'cy .5s'}}/>)}</>}</Plot>
    <Read tone={alert?'ko':'ok'}>{m==='ok'?'Les contrôles restent autour de la moyenne, sans dépasser ±2 écarts-types : la série est validée, les résultats des patients peuvent partir.':m==='drift'?'Les derniers contrôles glissent vers le haut et deux d’affilée dépassent +2 écarts-types : la série est bloquée. Cause possible : réactif qui se dégrade, calibration à refaire.':'Un contrôle dépasse 3 écarts-types : la série est rejetée. On cherche la cause (bulle, erreur de pipetage, réactif) avant de relancer.'}</Read>
    <p className="vz-note">Chaque série d’analyses passe avec des échantillons de contrôle de valeur connue. Les règles de Westgard disent quand bloquer.</p>
  </>;
}

/* ---------- Projet personnel et professionnel ---------- */
export const Ppp=()=><Steps label="Construire son projet en 3 ans" steps={[
  {t:'Se connaître',d:'BUT 1 : repérer ses goûts, ses points forts, ce qu’on attend d’un métier.',art:<Emo e="🔎" t="BUT 1"/>},
  {t:'Découvrir les métiers',d:'BUT 1 : interviews de professionnels, visites, forums, rencontres avec d’anciens étudiants.',art:<Emo e="🗣️" t="BUT 1"/>},
  {t:'Premier stage',d:'BUT 2 : plusieurs semaines en laboratoire pour découvrir le terrain.',art:<Emo e="🧪" t="BUT 2"/>},
  {t:'Choisir sa voie',d:'BUT 2 : secteur médical, recherche ou industrie ; alternance ou non ; emploi ou poursuite d’études.',art:<Emo e="🧭" t="BUT 2"/>},
  {t:'Stage long ou alternance',d:'BUT 3 : la plus longue période en milieu professionnel, souvent un tremplin vers l’emploi.',art:<Emo e="🎓" t="BUT 3"/>},
  {t:'Après le diplôme',d:'Candidater à un poste, ou poursuivre en licence professionnelle, en master ou en école d’ingénieurs.',art:<Emo e="🚀" t="Après"/>}]}/>;
