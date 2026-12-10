import {useState} from 'react';
import * as A from './viz-a';
import * as B from './viz-b';
import {Seg} from './viz-kit';

// Un visuel interactif par matière : [titre, composant, consigne].
const VIZ={
  titration:['Le titrage acide-base',A.Titration,'Fais glisser le curseur pour verser la soude.'],
  biomolecules:['Les 4 familles de molécules du vivant',A.Biomolecules,'Choisis une famille, puis ajoute le réactif.'],
  growth:['La croissance d’une culture bactérienne',A.Growth,'Change la température et avance dans le temps.'],
  cell:['La cellule animale',A.Cell,'Clique sur les éléments du schéma.'],
  systems:['Les organes et leurs analyses',A.Systems,'Clique sur un organe.'],
  microscope:['Le grossissement au microscope',A.Microscope,'Change d’objectif.'],
  dilution:['Les dilutions en série',A.Dilution,'Choisis le nombre de dilutions.'],
  protocol:['Bien utiliser une micropipette',A.Protocol,'Avance étape par étape.'],
  abo:['Déterminer un groupe sanguin',A.Abo,'Choisis un groupe, ou teste-toi avec un échantillon mystère.'],
  smear:['Le frottis sanguin',A.Smear,'Clique sur les cellules.'],
  elisa:['Le test ELISA',A.Elisa,'Avance étape par étape, avec un patient positif ou négatif.'],
  antibio:['Lire un antibiogramme',A.Antibio,'Change de souche et clique sur les disques.'],
  ranges:['Interpréter un résultat d’analyse',A.Ranges,'Choisis une analyse et déplace le résultat.'],
  tissue:['Du prélèvement à la lame',A.Tissue,'Avance étape par étape.'],
  coag:['Surveiller un traitement anticoagulant',A.Coag,'Déplace l’INR du patient.'],
  qpcr:['La PCR en temps réel',A.Qpcr,'Change la quantité de virus.'],
  symptoms:['Des symptômes aux analyses',B.Symptoms,'Réponds aux cas cliniques.'],
  confluence:['Faire pousser des cellules',B.Confluence,'Avance les jours, puis repique au bon moment.'],
  pcr:['La PCR, photocopieuse à ADN',B.Pcr,'Parcours un cycle, puis change le nombre de cycles.'],
  cloning:['Faire produire une protéine par une bactérie',B.Cloning,'Avance étape par étape.'],
  align:['Trouver une mutation',B.Align,'Compare les séquences et clique sur la lettre qui change.'],
  mm:['La vitesse d’une enzyme',B.Mm,'Augmente la quantité de substrat, ajoute un inhibiteur.'],
  dose:['La courbe dose-réponse',B.Dose,'Fais varier la dose.'],
  tox:['Mesurer la toxicité d’un produit',B.Tox,'Clique sur les puits ou déplace le curseur.'],
  production:['Produire une protéine thérapeutique',B.Production,'Avance étape par étape.'],
  threeR:['La règle des 3R',B.ThreeR,'Retourne les cartes.'],
  animalRules:['Le cadre d’un projet avec des animaux',B.AnimalRules,'Avance étape par étape.'],
  ivf:['Le parcours d’une FIV',B.Ivf,'Avance étape par étape.'],
  flash:['Le vocabulaire du labo en anglais',B.Flash,'Retourne la carte, puis dis si tu savais.'],
  report:['Construire un compte rendu',B.Report,'Remets les parties dans l’ordre.'],
  qualityChain:['Le contrôle de qualité',B.QualityChain,'Choisis une situation et lis la carte de contrôle.'],
  ppp:['Construire son projet en 3 ans',B.Ppp,'Avance étape par étape.']
};

export default function Viz({ids}){
  const [k,setK]=useState(0),id=ids[Math.min(k,ids.length-1)],v=VIZ[id];
  if(!v)return null;
  const [t,Comp,hint]=v;
  return <figure className="vz">
    <figcaption><span className="vz-tag">Visuel interactif</span><b>{t}</b><small>{hint}</small></figcaption>
    {ids.length>1&&<Seg label="Choisir le visuel" value={k} onChange={setK} opts={ids.map((x,i)=>[i,VIZ[x][0]])}/>}
    <div className="vz-body" key={id}><Comp/></div>
  </figure>;
}
