export const DOMAINS={F:'Bases scientifiques',M:'Biologie médicale',B:'Biotechnologies et recherche',S:'Spécialisations BMB',C:'Compétences transversales'};
// [question, discipline, matière liée]
export const HOOKS=[
['Pourquoi le sang est-il rouge, mais nos veines paraissent-elles bleues ?','Hématologie','Hématologie'],
['Pourquoi certains antibiotiques ne fonctionnent-ils plus contre certaines bactéries ?','Bactériologie','Bactériologie et mycologie médicales'],
['Comment une cellule sait-elle qu’elle doit devenir une cellule musculaire plutôt qu’une cellule nerveuse ?','Biologie cellulaire','Biologie cellulaire'],
['Pourquoi deux vrais jumeaux peuvent-ils développer des maladies différentes ?','Génétique','Génétique et biologie moléculaire'],
['Peut-on retrouver l’identité d’une personne à partir de quelques cellules ?','Biologie moléculaire','Génétique et biologie moléculaire'],
['Comment les scientifiques peuvent-ils savoir si une cellule est cancéreuse ?','Cytologie','Anatomie et cytologie pathologiques'],
['Pourquoi certaines personnes sont-elles incompatibles lors d’une transfusion sanguine ?','Hématologie','Hématologie'],
['Comment fabrique-t-on des anticorps utilisés dans certains traitements contre le cancer ?','Immunologie','Production et caractérisation de biomolécules'],
['Peut-on étudier une maladie sans avoir besoin d’un patient ?','Biologie cellulaire','Culture cellulaire'],
['Comment une minuscule modification de l’ADN peut-elle avoir des conséquences sur toute une vie ?','Génétique','Génie génétique']];
export const EPISODES=[['Le sang','Hématologie'],['Les bactéries','Bactériologie et mycologie médicales'],['L’ADN','Génétique et biologie moléculaire'],['Les cellules','Biologie cellulaire'],['Le système immunitaire','Immunologie'],['Les virus','Virologie'],['Les médicaments','Pharmacologie'],['L’expérimentation animale','Physiologie et expérimentation animale'],['Les biotechnologies','Production et caractérisation de biomolécules'],['Les métiers après le BUT',null]];
// [nom, domaine, années, application]
export const MATIERES=[
['Chimie générale et organique','F',[1],'Préparer des solutions, ajuster un pH, réaliser des dosages.'],
['Biochimie structurale','F',[1],'Identifier et caractériser des molécules biologiques.'],
['Microbiologie','F',[1],'Réaliser des cultures bactériennes et observer des micro-organismes.'],
['Biologie cellulaire','F',[1,2],'Observer des cellules au microscope et comprendre leur fonctionnement.'],
['Biologie et physiologie','F',[1],'Comprendre le fonctionnement normal d’un organisme pour repérer ses dysfonctionnements.'],
['Physique','F',[1],'Comprendre les microscopes et les appareils d’analyse.'],
['Mathématiques et statistiques','F',[1],'Calculer des dilutions et juger si une différence observée est significative.'],
['Méthodologie de laboratoire','F',[1,2],'Préparer une expérience, respecter les protocoles, garantir la fiabilité des résultats.'],
['Hématologie','M',[1,2],'Réaliser un hémogramme, observer un frottis, effectuer un groupage ABO/Rhésus.'],
['Immunologie','M',[1,2],'Réaliser des examens sérologiques, rechercher des anticorps ou des antigènes.'],
['Bactériologie et mycologie médicales','M',[2],'Identifier un agent infectieux à partir d’un prélèvement : Gram, culture, antibiogramme.'],
['Biochimie médicale','M',[1,2],'Analyser sang et urines : glucose, cholestérol, enzymes, paramètres rénaux et hépatiques.'],
['Anatomie et cytologie pathologiques','M',[2],'Préparer des tissus, observer des préparations et repérer des lésions tumorales.'],
['Hémostase','M',[2],'Évaluer la coagulation et suivre les troubles hémorragiques ou thrombotiques.'],
['Virologie','M',[3],'Rechercher des agents viraux par techniques moléculaires et sérologiques.'],
['Physiopathologie','M',[2,3],'Relier mécanismes cellulaires, symptômes et résultats d’examens.'],
['Culture cellulaire','B',[2],'Cultiver des cellules animales en conditions stériles sous poste de sécurité.'],
['Génétique et biologie moléculaire','B',[2],'Extraire l’ADN, faire une PCR, rechercher une anomalie génétique.'],
['Génie génétique','B',[3],'Cloner, utiliser des plasmides et étudier la fonction d’un gène.'],
['Bioinformatique','B',[3],'Comparer des séquences, exploiter des résultats de séquençage.'],
['Biochimie métabolique et enzymologie','B',[2],'Mesurer l’activité d’une enzyme et étudier une voie métabolique.'],
['Pharmacologie','B',[2,3],'Étudier l’efficacité et la toxicité d’une molécule, participer à des études précliniques.'],
['Toxicologie','B',[3],'Évaluer la toxicité d’une substance et contrôler la sécurité de nouvelles molécules.'],
['Production et caractérisation de biomolécules','B',[3],'Produire, purifier et caractériser des protéines, anticorps et biomédicaments.'],
['Méthodes alternatives à l’expérimentation animale','B',[3],'Tester des molécules sur modèles cellulaires, organoïdes ou in silico.'],
['Physiologie et expérimentation animale','S',[1,2],'Participer à des protocoles de recherche dans le respect de la réglementation et de l’éthique.'],
['Assistance médicale à la procréation','S',[2],'Découvrir la FIV, l’ICSI et la conservation des gamètes et embryons.'],
['Anglais scientifique','C',[1,2,3],'Lire des publications, présenter des résultats à l’international.'],
['Communication','C',[1,2,3],'Rédiger des comptes rendus et présenter oralement des résultats.'],
['Qualité et accréditation','C',[3],'Normes, traçabilité et accréditation des laboratoires (ISO 15189).'],
['Projet personnel et professionnel','C',[1,2,3],'Construire son projet, préparer stages, candidatures et poursuites d’études.']];
export const ANNEES=[
{t:'BUT 1 · Les bases',o:'Acquérir les connaissances fondamentales en biologie, chimie et physique, et découvrir les techniques de laboratoire.',p:['Analyse d’une matrice biologique','Observation microscopique','Examen de première intention en hématologie et immunologie'],s:null},
{t:'BUT 2 · L’approfondissement',o:'Devenir progressivement autonome dans la réalisation d’expériences et d’analyses biologiques et médicales.',p:['Culture de cellules animales','ECBU (examen cytobactériologique des urines)','Analyses biochimiques et diagnostic d’infections'],s:'Stage de 8 semaines (IUT de Lille)'},
{t:'BUT 3 · La professionnalisation',o:'Maîtriser des techniques avancées et savoir les utiliser en contexte professionnel ou de recherche.',p:['Étude de l’expression des gènes','Production de biomolécules','Évaluation de la toxicité de substances','Amélioration de la qualité des analyses médicales'],s:'Stage de 14 semaines (IUT de Lille)'}];
export const COMPETENCES=[['Réaliser des analyses biologiques','Préparer des échantillons, effectuer des dosages et interpréter des résultats.'],['Expérimenter en génie biologique','Concevoir et réaliser des expériences en respectant des protocoles scientifiques.'],['Étudier l’organisme et les cellules','Comprendre les mécanismes physiologiques, cellulaires et pathologiques.'],['Réaliser des examens de biologie médicale','Effectuer des examens en hématologie, microbiologie, biochimie et immunologie.'],['Maîtriser l’ingénierie moléculaire','Manipuler l’ADN, l’ARN, les protéines et les techniques de biologie moléculaire.']];
export const SECTEURS=[
{id:'med',k:'pro',l:'Biologie médicale',t:'Laboratoires de biologie médicale',m:['Technicien de laboratoire médical','Technicien en analyses biomédicales','Technicien en hématologie ou microbiologie']},
{id:'rech',k:'pro',l:'Recherche',t:'Laboratoires de recherche',m:['Assistant ingénieur','Technicien de recherche','Technicien en biologie moléculaire ou cellulaire']},
{id:'pharma',k:'pro',l:'Pharma & biotech',t:'Industries pharmaceutiques et biotechnologiques',m:['Technicien de production','Contrôle qualité','Recherche et développement','Développement de biomédicaments']},
{id:'spe',k:'pro',l:'Labos spécialisés',t:'Laboratoires spécialisés',m:['Technicien en anatomie et cytologie pathologiques','Laboratoire de toxicologie','Laboratoire d’assistance médicale à la procréation']},
{id:'master',k:'etu',l:'Master',t:'Poursuite en master',m:['Master biologie-santé','Master biotechnologies','Autres domaines scientifiques spécialisés']},
{id:'ing',k:'etu',l:'École d’ingénieurs',t:'Admission en école d’ingénieurs',m:['Admissions envisageables après le BUT']},
{id:'ecole',k:'etu',l:'École spécialisée',t:'École spécialisée',m:['Poursuite possible en école spécialisée']}];
// id, ville, IUT, université, lon, lat
export const IUTS=[
['lille','Villeneuve-d’Ascq (Lille)','IUT de Lille – Cité scientifique','Université de Lille',3.1366,50.6086],
['tours','Tours','IUT de Tours','Université de Tours',0.7000,47.3640],
['quimper','Quimper','IUT de Quimper','Université de Brest',-4.1020,47.9960],
['montpellier','Montpellier','IUT de Montpellier','Université de Montpellier',3.8449,43.6347],
['laval','Laval','IUT de Laval','Le Mans Université',-0.7690,48.0700],
['angers','Angers','IUT d’Angers-Cholet','Université d’Angers',-0.5630,47.4780],
['creteil','Créteil','IUT de Créteil-Vitry (site de Créteil)','Université Paris-Est Créteil',2.4550,48.7900],
['aubiere','Aubière (Clermont-Ferrand)','IUT Clermont Auvergne – site de Clermont-Ferrand','Université Clermont Auvergne',3.1140,45.7590],
['bobigny','Bobigny','IUT de Bobigny (département GB)','Université Sorbonne Paris Nord',2.4400,48.9090],
['brest','Brest','IUT de Brest-Morlaix – site de Brest','Université de Brest',-4.4860,48.3900],
['larochelle','La Rochelle','IUT de La Rochelle','La Rochelle Université',-1.1520,46.1600],
['lagarde','La Garde (Toulon)','IUT de Toulon – site de La Garde','Université de Toulon',6.0100,43.1240],
['dijon','Dijon','IUT Dijon-Auxerre-Nevers – site de Dijon','Université Bourgogne Europe',5.0410,47.3220],
['limoges','Limoges','IUT du Limousin','Université de Limoges',1.2610,45.8330],
['caen','Caen','IUT Grand Ouest Normandie – pôle de Caen','Université de Caen Normandie',-0.3710,49.1820],
['villeurbanne','Villeurbanne (Lyon)','IUT Lyon 1 – site de Villeurbanne Doua','Université Claude Bernard Lyon 1',4.8790,45.7670],
['nancy','Villers-lès-Nancy','IUT Nancy-Brabois','Université de Lorraine',6.1550,48.6650],
['cergy','Cergy-Pontoise','IUT de Cergy-Pontoise – site Saint-Martin (Pontoise)','CY Cergy Paris Université',2.0750,49.0370],
['yutz','Yutz (Thionville)','IUT Thionville-Yutz','Université de Lorraine',6.1950,49.3550],
['evreux','Évreux','IUT d’Évreux','Université de Rouen Normandie',1.1510,49.0240]
].map(([id,c,n,u,lo,la])=>({id,c,n,u,lo,la}));
