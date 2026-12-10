export const DOMAINS={F:'Bases scientifiques',M:'Biologie médicale',B:'Biotechnologies et recherche',S:'Spécialisations BMB',C:'Compétences transversales'};

export const FIGURES=[
  ['3 ans','6 semestres, bac + 3'],
  ['180','crédits ECTS (60 par an)'],
  ['2 000 h','de cours, TD et TP'],
  ['600 h','de projets tutorés'],
  ['22 à 26','semaines de stage'],
  ['≈ 970','places dans 19 IUT (2025)']
];

// [question, discipline, matière liée]
export const HOOKS=[
['Pourquoi le sang est-il rouge, mais nos veines paraissent-elles bleues ?','Hématologie','Hématologie'],
['Pourquoi certains antibiotiques ne fonctionnent-ils plus contre certaines bactéries ?','Bactériologie','Bactériologie et mycologie médicales'],
['Comment une cellule sait-elle qu’elle doit devenir une cellule musculaire plutôt qu’une cellule nerveuse ?','Biologie cellulaire','Biologie cellulaire'],
['Pourquoi deux vrais jumeaux peuvent-ils développer des maladies différentes ?','Génétique','Génétique et biologie moléculaire'],
['Peut-on retrouver l’identité d’une personne à partir de quelques cellules ?','Biologie moléculaire','Génétique et biologie moléculaire'],
['Comment sait-on si une cellule est cancéreuse ?','Cytologie','Anatomie et cytologie pathologiques'],
['Pourquoi certaines personnes sont-elles incompatibles lors d’une transfusion sanguine ?','Hématologie','Hématologie'],
['Comment fabrique-t-on des anticorps utilisés dans certains traitements contre le cancer ?','Immunologie','Production et caractérisation de biomolécules'],
['Peut-on étudier une maladie sans avoir besoin d’un patient ?','Biologie cellulaire','Culture cellulaire'],
['Comment une minuscule modification de l’ADN peut-elle avoir des conséquences sur toute une vie ?','Génétique','Génie génétique']];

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
{t:'Les bases',sem:'S1 · S2',o:'Acquérir les connaissances fondamentales en biologie, chimie et physique, et découvrir les techniques de laboratoire.',
 p:['Analyse d’une matrice biologique','Observation microscopique','Examen de première intention en hématologie et immunologie'],
 s:null,alt:'Pas d’alternance en 1re année.'},
{t:'L’approfondissement',sem:'S3 · S4',o:'Devenir progressivement autonome dans la réalisation d’expériences et d’analyses biologiques et médicales.',
 p:['Culture de cellules animales','ECBU (examen cytobactériologique des urines)','Analyses biochimiques et diagnostic d’infections'],
 s:'8 semaines',alt:'À Lille : pas encore. Certains IUT (Montpellier, Nancy-Brabois) ouvrent l’apprentissage dès la 2e année.'},
{t:'La professionnalisation',sem:'S5 · S6',o:'Maîtriser des techniques avancées et savoir les utiliser en contexte professionnel ou de recherche.',
 p:['Étude de l’expression des gènes','Production de biomolécules','Évaluation de la toxicité de substances','Amélioration de la qualité des analyses médicales'],
 s:'14 à 17 semaines',alt:'À Lille : alternance possible (apprentissage ou contrat de professionnalisation). Sur l’année : 16 semaines à l’IUT et 36 en entreprise, par périodes de 2 semaines.'}];

export const COMPETENCES=[['Réaliser des analyses biologiques','Préparer des échantillons, effectuer des dosages et interpréter des résultats.'],['Expérimenter en génie biologique','Concevoir et réaliser des expériences en respectant des protocoles scientifiques.'],['Étudier l’organisme et les cellules','Comprendre les mécanismes physiologiques, cellulaires et pathologiques.'],['Réaliser des examens de biologie médicale','Effectuer des examens en hématologie, microbiologie, biochimie et immunologie.'],['Maîtriser l’ingénierie moléculaire','Manipuler l’ADN, l’ARN, les protéines et les techniques de biologie moléculaire.']];

// [affirmation, bloquant à Lille ?]
export const CHECK=[
  ['J’aime les TP : manipuler, mesurer, observer au microscope.',false],
  ['La biologie et la chimie ne me font pas peur, même avec des calculs.',false],
  ['Suivre un protocole à la lettre et noter chaque résultat me convient.',false],
  ['Je peux travailler en équipe et être présent·e à tous les cours (assiduité obligatoire).',false],
  ['J’accepte de manipuler des animaux de laboratoire, dans un cadre réglementé.',true,'la manipulation d’animaux'],
  ['Je peux être à jour des vaccinations exigées (dont hépatite B et tuberculose).',true,'la mise à jour des vaccinations']
];

export const SECTEURS=[
  {t:'Biologie médicale',ic:'🩸',m:['Technicien·ne de laboratoire médical','Technicien·ne en hématologie, microbiologie ou biochimie'],w:'Hôpitaux et CHU, laboratoires privés d’analyses médicales, centres de transfusion.'},
  {t:'Recherche',ic:'🔬',m:['Technicien·ne de recherche','Assistant·e ingénieur','Assistant·e de chercheur'],w:'Universités, CNRS, Inserm, Inrae, Institut Pasteur.'},
  {t:'Pharma, biotech, cosmétique',ic:'🧪',m:['Technicien·ne de production','Contrôle qualité','Recherche et développement'],w:'Industries pharmaceutiques, entreprises de biotechnologie et de cosmétique.'},
  {t:'Laboratoires spécialisés',ic:'🧫',m:['Anatomie et cytologie pathologiques','Toxicologie','Assistance médicale à la procréation'],w:'Laboratoires d’anatomopathologie, de toxicologie, centres de PMA.'},
  {t:'Qualité',ic:'📋',m:['Auditeur·rice qualité','Assistant·e qualité'],w:'Tous les laboratoires accrédités (norme ISO 15189) et les industries de santé.'}
];

export const POURSUITES=[
  ['Licence professionnelle ou générale','Pour se spécialiser dans une autre branche de la biologie.'],
  ['Master','Biologie-santé, biotechnologies, masters professionnels de santé (ex. ILIS à Lille). Candidature sur la plateforme Mon Master.'],
  ['École d’ingénieurs','Réseau Polytech, UTC… en formation initiale ou en alternance, sur dossier.']
];

// IUT de Lille, promotions 2023 et 2024 (InserJeunes / InserSup), via la fiche Parcoursup
export const INSERTION=[['En emploi salarié',42,'M'],['En poursuite d’études',36,'F'],['Autre situation',22,'C']];

// Calendrier officiel Parcoursup 2027 (parcoursup.gouv.fr/calendrier)
export const CALENDRIER=[
  ['2026-12-17','2026-12-17','Ouverture de la carte des formations','Tu peux consulter toutes les fiches formation 2027.'],
  ['2027-01-18','2027-03-11','Inscription et formulation des vœux','Jusqu’au jeudi 11 mars inclus. Pense aux portes ouvertes en parallèle.'],
  ['2027-03-12','2027-04-01','Dossier et confirmation des vœux','Dernier jour : jeudi 1er avril 2027. Un vœu non confirmé est perdu.'],
  ['2027-06-01','2027-06-03','Premières réponses des formations','Début de la phase d’admission : tu reçois les réponses et tu choisis.'],
  ['2027-06-04','2027-06-07','Classement des vœux en attente','Du vendredi 4 au lundi 7 juin.'],
  ['2027-06-10','2027-09-09','Phase complémentaire','Du 10 juin au 9 septembre, pour les formations qui ont encore des places.'],
  ['2027-07-06','2027-07-10','Résultats du bac et inscription','Le 6 juillet ; la phase principale se termine le samedi 10 juillet.']
];

// Grille de l’IUT de Lille pour la session 2026 (fiche Parcoursup)
export const JURY=[
  ['Résultats scolaires',60,'Notes de sciences (SVT, physique-chimie, maths) et de technologie en 1re et terminale : critère « essentiel ». Français (épreuves anticipées) : important. Anglais et résultats du supérieur : complémentaires.'],
  ['Savoir-être',20,'Assiduité, volontarisme, esprit d’équipe, concentration : ce que disent les appréciations des bulletins.'],
  ['Méthodes de travail',10,'Critère jugé « important ».'],
  ['Motivation et projet',10,'Cohérence de ton projet avec la formation.']
];

export const CONSEILS=[
  'Parle d’une expérience concrète : un TP qui t’a plu, un stage d’observation, une visite de labo ou une journée portes ouvertes.',
  'Montre que tu sais ce qui t’attend : beaucoup de TP, la rigueur des protocoles, les manipulations animales, les vaccinations.',
  'Cite ce qui te plaît dans le parcours BMB (analyses médicales, recherche, biotech) plutôt qu’une phrase générale sur « la biologie ».',
  'Personnalise chaque vœu : nomme l’IUT et ce qu’il propose (alternance, stage à l’étranger, localisation).',
  'Soigne l’assiduité et l’attitude en terminale : le savoir-être compte pour 20 % de la note à Lille.'
];

// [thème, question, réponse, lien interne facultatif [chemin, libellé]]
export const FAQ_THEMES=['La formation','Admission','Coût et vie étudiante','Après le BUT'];
export const FAQ=[
  ['La formation','Quelle différence avec un BTS ?','Le BTS se prépare en 2 ans (bac + 2). Le BUT dure 3 ans et donne 180 crédits ECTS (bac + 3), avec 22 à 26 semaines de stage. Il permet de travailler directement ou de poursuivre en master ou en école d’ingénieurs.'],
  ['La formation','Quels sont les autres parcours du BUT Génie biologique ?','Il existe 5 parcours : Biologie médicale et biotechnologie (BMB), Agronomie, Diététique et nutrition, Sciences de l’aliment et biotechnologie, Sciences de l’environnement et écotechnologies. Tous les IUT ne proposent pas tous les parcours.'],
  ['La formation','Comment sont organisés les stages ?','À l’IUT de Lille : 8 semaines en 2e année et 14 à 17 semaines en 3e année, en laboratoire hospitalier, privé, de recherche ou en entreprise. Au niveau national, le BUT compte 22 à 26 semaines de stage.'],
  ['La formation','C’est quoi une SAÉ ?','Une « situation d’apprentissage et d’évaluation » : un projet ou une mise en situation professionnelle (par exemple une série d’analyses complète, du prélèvement au compte rendu) qui sert à évaluer tes compétences.'],
  ['La formation','Va-t-on manipuler des animaux ?','Oui : la formation comprend des manipulations sur animaux de laboratoire, dans un cadre réglementé et éthique. Une matière est aussi consacrée aux méthodes alternatives (cultures cellulaires, organoïdes, modèles in silico).',['/matieres?m=methodes-alternatives-a-l-experimentation-animale','Voir la matière']],
  ['La formation','Est-ce difficile de réussir ?','À Lille, sur les années précédentes (données de l’ancien DUT) : 75,8 % des étudiants passent en 2e année et 64,8 % obtiennent le diplôme en 2 ou 3 ans. L’assiduité est obligatoire et l’évaluation se fait en contrôle continu.'],
  ['La formation','Peut-on partir à l’étranger ?','Oui, le stage peut se faire à l’étranger, avec un financement Erasmus possible (IUT de Lille).'],
  ['Admission','Quels bacs sont acceptés ?','Bac général (SVT, physique-chimie et maths conseillés), STL, ST2S ou STAV. En BUT, l’objectif est de réserver 50 % des places aux bacheliers technologiques.'],
  ['Admission','Avec un bac pro, c’est possible ?','Le parcours n’est pas fermé, mais en 2025 aucune des 19 formations BMB n’a admis de bachelier professionnel d’après les données Parcoursup.'],
  ['Admission','Combien de vœux puis-je faire ?','Sur Parcoursup, jusqu’à 10 vœux (et 10 de plus en apprentissage). Chaque IUT qui t’intéresse compte comme un vœu : vise plusieurs IUT pour multiplier tes chances.',['/iut','Comparer les IUT']],
  ['Admission','Quelles vaccinations sont obligatoires ?','À l’IUT de Lille, il faut s’engager à être à jour pour : tuberculose (IDR positive), diphtérie, tétanos, poliomyélite, typhoïde et hépatite B. Vérifie la liste de chaque IUT sur sa fiche Parcoursup. Le vaccin contre l’hépatite B demande plusieurs injections : anticipe.'],
  ['Admission','Que mettre dans le projet de formation motivé ?','Des éléments concrets : une expérience de labo, une journée portes ouvertes, ce qui t’attire dans le parcours BMB et dans l’IUT visé. Évite les phrases générales.',['/candidater','Lire les 5 conseils']],
  ['Admission','Et si je veux entrer directement en 2e ou 3e année ?','C’est possible hors Parcoursup, sur dossier : à Lille via ecandidat.univ-lille.fr pour les candidats français ou européens.'],
  ['Coût et vie étudiante','Combien ça coûte ?','À l’IUT de Lille : 178 € de droits d’inscription par an, rien pour les boursiers, plus la CVEC à régler avant l’inscription.'],
  ['Coût et vie étudiante','Peut-on avoir une bourse ?','Oui, la formation ouvre droit aux bourses sur critères sociaux. La demande se fait auprès du Crous (dossier social étudiant), en même temps que Parcoursup.'],
  ['Coût et vie étudiante','Peut-on faire le BUT en alternance ?','Oui, à partir de la 2e ou de la 3e année selon l’IUT. À Lille, c’est en 3e année : 16 semaines à l’IUT, 36 en entreprise, par périodes de 2 semaines. L’apprenti·e est salarié·e et ne paie pas de frais de formation.'],
  ['Après le BUT','Peut-on travailler comme technicien de laboratoire médical juste après ?','Oui. Le diplôme fait partie de ceux qui permettent d’être recruté comme technicien de laboratoire de biologie médicale, à l’hôpital comme en laboratoire privé (article L.4352-2 du code de la santé publique).',['/debouches','Voir les fiches de poste']],
  ['Après le BUT','Peut-on devenir biologiste médical ?','Non, pas avec le BUT : le métier de biologiste médical est réservé aux médecins et aux pharmaciens spécialisés en biologie médicale. Le technicien travaille avec lui : il réalise les analyses, le biologiste valide et interprète les résultats.'],
  ['Après le BUT','Peut-on évoluer vers un poste d’encadrement ?','Oui. À l’hôpital, après 4 ans d’exercice, un technicien de laboratoire peut préparer le diplôme de cadre de santé (10 mois en institut de formation des cadres de santé). Dans la recherche ou l’industrie, on évolue par concours, expérience ou poursuite d’études.',['/debouches','Voir les évolutions']],
  ['Après le BUT','Peut-on entrer en école d’ingénieurs ?','Oui, par admission sur titre (dossier, parfois entretien). Par exemple : ENSTBB (Bordeaux INP), Polytech Clermont en génie biologique, Sup’Biotech. Les conditions changent d’une école à l’autre.',['/debouches','Voir les écoles et masters']]
];

// Données Parcoursup 2025 (open data) : code formation, places, candidats, taux d’accès,
// % de bacheliers technologiques, % mention Bien ou Très bien, % de boursiers parmi les admis néobacheliers
export const IUTS=[
['lille','Villeneuve-d’Ascq (Lille)','IUT de Lille – Cité scientifique','Université de Lille','Hauts-de-France',3.1365,50.6136,6892,44,3391,24,58,68,34],
['tours','Tours','IUT de Tours','Université de Tours','Centre-Val de Loire',0.7021,47.4077,4868,50,2736,28,58,62,5],
['quimper','Quimper','IUT de Quimper','Université de Bretagne Occidentale','Bretagne',-4.0975,47.9807,3880,63,1589,53,26,28,11],
['montpellier','Montpellier','IUT de Montpellier-Sète','Université de Montpellier','Occitanie',3.8511,43.6362,4528,52,4096,19,57,82,20],
['laval','Laval','IUT de Laval','Le Mans Université','Pays de la Loire',-0.7580,48.0856,6232,78,2007,57,37,30,13],
['angers','Angers','IUT d’Angers-Cholet','Université d’Angers','Pays de la Loire',-0.6021,47.4816,5866,42,2823,9,49,64,10],
['creteil','Créteil','IUT de Créteil-Vitry','Université Paris-Est Créteil','Île-de-France',2.4445,48.7890,11512,52,3938,19,59,47,34],
['aubiere','Aubière (Clermont-Ferrand)','IUT Clermont Auvergne','Université Clermont Auvergne','Auvergne-Rhône-Alpes',3.1085,45.7620,7600,104,2987,33,42,59,14],
['bobigny','Bobigny','IUT de Bobigny','Université Sorbonne Paris Nord','Île-de-France',2.4191,48.9139,24404,28,2320,9,60,55,20],
['brest','Brest','IUT de Brest-Morlaix','Université de Bretagne Occidentale','Bretagne',-4.5038,48.3989,3839,56,1737,38,50,56,10],
['larochelle','La Rochelle','IUT de La Rochelle','La Rochelle Université','Nouvelle-Aquitaine',-1.1515,46.1413,3056,58,2123,20,50,59,7],
['lagarde','La Garde (Toulon)','IUT de Toulon','Université de Toulon','Provence-Alpes-Côte d’Azur',6.0175,43.1367,10358,55,1760,29,49,68,23],
['dijon','Dijon','IUT de Dijon-Auxerre-Nevers','Université Bourgogne Europe','Bourgogne-Franche-Comté',5.0688,47.3110,3238,52,2698,22,48,73,18],
['limoges','Limoges','IUT du Limousin','Université de Limoges','Nouvelle-Aquitaine',1.2610,45.8330,null],
['caen','Caen','IUT Grand Ouest Normandie','Université de Caen Normandie','Normandie',-0.3661,49.2123,2855,40,1926,37,57,74,17],
['villeurbanne','Villeurbanne (Lyon)','IUT Lyon 1 – Doua','Université Claude Bernard Lyon 1','Auvergne-Rhône-Alpes',4.8824,45.7860,8278,45,4174,11,56,81,22],
['nancy','Villers-lès-Nancy','IUT Nancy-Brabois','Université de Lorraine','Grand Est',6.1508,48.6598,6305,54,2229,36,44,61,14],
['cergy','Pontoise (Cergy)','IUT de Cergy-Pontoise','CY Cergy Paris Université','Île-de-France',2.0846,49.0427,11621,54,2039,14,55,39,25],
['yutz','Yutz (Thionville)','IUT Thionville-Yutz','Université de Lorraine','Grand Est',6.1743,49.3501,39041,13,826,31,54,54,38],
['evreux','Évreux','IUT d’Évreux','Université de Rouen Normandie','Normandie',1.1351,49.0177,3719,28,719,50,48,17,24]
].map(([id,c,n,u,r,lo,la,code,capa,voeux,taux,bt,btb,bours])=>({id,c,n,u,r,lo,la,code,capa,voeux,taux,bt,btb,bours}));

export const psupLink=code=>`https://dossierappel.parcoursup.fr/Candidats/public/fiches/afficherFicheFormation?g_ta_cod=${code}&typeBac=0&originePc=0`;

export const SOURCES=[
  ['Calendrier Parcoursup 2027','https://www.parcoursup.gouv.fr/calendrier'],
  ['Données Parcoursup 2025 (open data du ministère)','https://data.enseignementsup-recherche.gouv.fr/explore/dataset/fr-esr-parcoursup/'],
  ['Fiche Parcoursup du BUT GB BMB, IUT de Lille',psupLink(6892)],
  ['Parcours BMB sur le site de l’IUT de Lille','https://iut.univ-lille.fr/les-departements/genie-biologique/parcours/biologie-medicale-et-biotechnologie-bmb'],
  ['Fiche formation de l’Université de Lille','https://formation.univ-lille.fr/fr/offre-de-formation/but-BUT/bachelor-universitaire-de-technologie-genie-biologique-MG081521/biologie-medicale-et-biotechnologie-MX081523.html'],
  ['Fiche ONISEP du parcours BMB','https://www.onisep.fr/ressources/univers-formation/formations/post-bac/but-genie-biologique-parcours-biologie-medicale-et-biotechnologie']
];
