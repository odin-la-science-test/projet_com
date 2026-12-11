import {useId} from 'react';

// Champ de microscope décoratif du héros de l’accueil (globules, cellules, réticule).
// Généré depuis la maquette (Artboard-lczl / MobileAccueil). Les id du <defs> sont
// préfixés par instance (useId) : deux exemplaires peuvent coexister sans conflit d’url(#…).
export default function HeroField({className}){
  const p='hf'+useId().replace(/[^a-zA-Z0-9_-]/g,''),id=n=>p+'-'+n;
  return(
    <svg aria-hidden="true" viewBox="0 0 600 600" className={className}>
      <defs>
        <radialGradient id={id('champ')} cx="42%" cy="38%" r="70%">
          <stop offset="0" stopColor="#FFFFFF"/>
          <stop offset="0.55" stopColor="#F3EFE6"/>
          <stop offset="1" stopColor="#D9E4D2"/>
        </radialGradient>
        <clipPath id={id('oculaire')}>
          <circle cx="300" cy="300" r="266"/>
        </clipPath>
      </defs>
      <circle cx="300" cy="300" r="296" fill="#0C1A13"/>
      <circle cx="300" cy="300" r="296" fill="none" stroke="#2C4A3A" strokeWidth="2"/>
      <circle cx="300" cy="300" r="266" fill={'url(#'+id('champ')+')'}/>
      <g clipPath={'url(#'+id('oculaire')+')'}>
        <g className="drift d0">
          <circle cx="208" cy="118" r="24" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="208" cy="118" r="10" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="78" cy="319" r="21" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="78" cy="319" r="9" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="265" cy="76" r="18" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="265" cy="76" r="8" fill="#F3D2CA"/>
        </g>
        <g className="drift d3">
          <circle cx="261" cy="470" r="18" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="261" cy="470" r="8" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="156" cy="366" r="26" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="156" cy="366" r="11" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="340" cy="246" r="36" fill="#E9F0E6" stroke="#7FA486" strokeWidth="2"/>
          <circle cx="330" cy="242" r="15" fill="#1E4D36"/>
          <circle cx="349" cy="253" r="13" fill="#1E4D36"/>
          <circle cx="342" cy="233" r="9" fill="#1E4D36"/>
        </g>
        <g className="drift d2">
          <circle cx="464" cy="134" r="23" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="464" cy="134" r="10" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="394" cy="262" r="20" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="394" cy="262" r="8" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="453" cy="403" r="19" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="453" cy="403" r="8" fill="#F3D2CA"/>
        </g>
        <g className="drift d1">
          <circle cx="339" cy="313" r="26" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="339" cy="313" r="11" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="419" cy="190" r="36" fill="#E9F0E6" stroke="#7FA486" strokeWidth="2"/>
          <circle cx="409" cy="185" r="15" fill="#1E4D36"/>
          <circle cx="429" cy="197" r="13" fill="#1E4D36"/>
          <circle cx="421" cy="176" r="9" fill="#1E4D36"/>
        </g>
        <g>
          <circle cx="101" cy="257" r="25" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="101" cy="257" r="10" fill="#F3D2CA"/>
        </g>
        <g className="drift d0">
          <circle cx="387" cy="438" r="23" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="387" cy="438" r="10" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="495" cy="203" r="24" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="495" cy="203" r="10" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="188" cy="241" r="24" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="188" cy="241" r="10" fill="#F3D2CA"/>
        </g>
        <g className="drift d3">
          <circle cx="107" cy="169" r="21" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="107" cy="169" r="9" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="326" cy="499" r="25" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="326" cy="499" r="11" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="161" cy="292" r="23" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="161" cy="292" r="10" fill="#F3D2CA"/>
        </g>
        <g className="drift d2">
          <circle cx="232" cy="334" r="36" fill="#E9F0E6" stroke="#7FA486" strokeWidth="2"/>
          <circle cx="222" cy="330" r="15" fill="#1E4D36"/>
          <circle cx="241" cy="342" r="13" fill="#1E4D36"/>
          <circle cx="234" cy="321" r="9" fill="#1E4D36"/>
        </g>
        <g>
          <circle cx="244" cy="247" r="18" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="244" cy="247" r="8" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="370" cy="72" r="18" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="370" cy="72" r="7" fill="#F3D2CA"/>
        </g>
        <g className="drift d1">
          <circle cx="149" cy="124" r="20" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="149" cy="124" r="9" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="495" cy="359" r="18" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="495" cy="359" r="8" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="282" cy="292" r="18" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="282" cy="292" r="8" fill="#F3D2CA"/>
        </g>
        <g className="drift d0">
          <circle cx="535" cy="315" r="18" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="535" cy="315" r="8" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="441" cy="317" r="25" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="441" cy="317" r="10" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="384" cy="513" r="25" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="384" cy="513" r="10" fill="#F3D2CA"/>
        </g>
        <g className="drift d3">
          <circle cx="325" cy="108" r="17" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="325" cy="108" r="7" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="525" cy="266" r="26" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="525" cy="266" r="11" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="329" cy="448" r="18" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="329" cy="448" r="8" fill="#F3D2CA"/>
        </g>
        <g className="drift d2">
          <circle cx="331" cy="169" r="20" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="331" cy="169" r="8" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="120" cy="412" r="24" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="120" cy="412" r="10" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="337" cy="404" r="18" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="337" cy="404" r="8" fill="#F3D2CA"/>
        </g>
        <g className="drift d1">
          <circle cx="199" cy="435" r="20" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="199" cy="435" r="8" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="466" cy="265" r="22" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="466" cy="265" r="9" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="187" cy="166" r="20" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="187" cy="166" r="8" fill="#F3D2CA"/>
        </g>
        <g className="drift d0">
          <circle cx="279" cy="122" r="21" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="279" cy="122" r="9" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="366" cy="366" r="24" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="366" cy="366" r="10" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="289" cy="396" r="25" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="289" cy="396" r="10" fill="#F3D2CA"/>
        </g>
        <g className="drift d3">
          <circle cx="274" cy="180" r="19" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="274" cy="180" r="8" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="501" cy="406" r="19" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="501" cy="406" r="8" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="204" cy="477" r="17" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="204" cy="477" r="7" fill="#F3D2CA"/>
        </g>
        <g className="drift d2">
          <circle cx="430" cy="476" r="18" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="430" cy="476" r="8" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="393" cy="136" r="20" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="393" cy="136" r="8" fill="#F3D2CA"/>
        </g>
        <g>
          <circle cx="236" cy="534" r="18" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="236" cy="534" r="8" fill="#F3D2CA"/>
        </g>
        <g className="drift d1">
          <circle cx="147" cy="206" r="21" fill="#E3A79C" stroke="#B4483B" strokeOpacity="0.45" strokeWidth="1.5"/>
          <circle cx="147" cy="206" r="9" fill="#F3D2CA"/>
        </g>
        <path d="M34 300h532M300 34v532" stroke="#1E4D36" strokeOpacity="0.3" strokeWidth="1.5"/>
        <path d="M300 60h22" transform="translate(-11 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 84h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 108h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 132h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 156h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 180h22" transform="translate(-11 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 204h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 228h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 252h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 276h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 300h22" transform="translate(-11 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 324h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 348h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 372h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 396h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 420h22" transform="translate(-11 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 444h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 468h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 492h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 516h12" transform="translate(-6 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 540h22" transform="translate(-11 0)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M60 300v22" transform="translate(0 -11)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M84 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M108 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M132 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M156 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M180 300v22" transform="translate(0 -11)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M204 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M228 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M252 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M276 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M300 300v22" transform="translate(0 -11)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M324 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M348 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M372 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M396 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M420 300v22" transform="translate(0 -11)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M444 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M468 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M492 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M516 300v12" transform="translate(0 -6)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
        <path d="M540 300v22" transform="translate(0 -11)" stroke="#1E4D36" strokeOpacity="0.45" strokeWidth="1.5"/>
      </g>
      <circle cx="300" cy="300" r="266" fill="none" stroke="#7FA486" strokeWidth="3"/>
    </svg>
  );
}
