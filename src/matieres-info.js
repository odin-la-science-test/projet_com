// Description détaillée de chaque matière : ce que c'est, ce qu'on fait en TP, le matériel, les métiers liés
// et le visuel interactif associé (clé de VIZ dans viz/index.jsx).
export const INFO={
'Chimie générale et organique':{
  d:'La chimie est la boîte à outils du laboratoire : sans elle, impossible de préparer une solution juste ou de comprendre un dosage. On revoit les bases (quantité de matière, concentrations, pH, oxydoréduction) puis la chimie organique, celle des molécules du vivant.',
  tp:['Préparer une solution à une concentration précise (pesée, fiole jaugée)','Réaliser un titrage acide-base et repérer l’équivalence','Mesurer un pH et préparer une solution tampon'],
  outils:['Balance de précision','Burette','pH-mètre','Fiole jaugée'],metiers:['Technicien de contrôle qualité','Technicien de laboratoire médical'],viz:['titration']},
'Biochimie structurale':{
  d:'Glucides, lipides, protéines, acides nucléiques : on étudie la structure des grandes molécules du vivant pour comprendre comment leur forme détermine leur fonction. C’est la base de toutes les analyses biochimiques.',
  tp:['Mettre en évidence glucides et protéines par des réactions colorées','Séparer des molécules par chromatographie','Doser des protéines au spectrophotomètre'],
  outils:['Spectrophotomètre','Chromatographie sur couche mince','Bain-marie'],metiers:['Technicien de recherche','Technicien en biochimie'],viz:['biomolecules']},
'Microbiologie':{
  d:'Le monde des micro-organismes : bactéries, levures, moisissures. On apprend à les cultiver, les observer et les compter, en travaillant de façon stérile pour ne pas contaminer ses cultures… ni soi-même.',
  tp:['Ensemencer une boîte de Petri et isoler des colonies','Réaliser une coloration de Gram et l’observer au microscope','Dénombrer des bactéries par dilutions successives'],
  outils:['Poste de sécurité microbiologique','Étuve à 37 °C','Anse d’ensemencement','Boîtes de Petri'],metiers:['Technicien en microbiologie','Contrôle qualité microbiologique en industrie'],viz:['growth']},
'Biologie cellulaire':{
  d:'La cellule est l’unité de base du vivant. On découvre ses compartiments (noyau, mitochondries, réticulum…), comment elle se divise, communique et meurt. Indispensable pour comprendre les cancers, les cultures cellulaires ou l’immunité.',
  tp:['Observer des cellules au microscope après coloration','Mesurer la taille d’une cellule','Repérer les étapes de la mitose'],
  outils:['Microscope optique','Colorants','Lames et lamelles'],metiers:['Technicien de recherche','Technicien en cytologie'],viz:['cell']},
'Biologie et physiologie':{
  d:'Comment fonctionne un organisme en bonne santé : cœur, reins, poumons, foie, hormones, défenses. Connaître le fonctionnement normal permet ensuite de reconnaître ce qui ne va pas dans des résultats d’analyses.',
  tp:['Mesurer des paramètres physiologiques (fréquence cardiaque, pression artérielle)','Étudier la composition du sang et de l’urine','Analyser des courbes d’expériences de physiologie'],
  outils:['Tensiomètre','Logiciel d’acquisition','Bandelettes urinaires'],metiers:['Technicien de laboratoire médical','Technicien d’essais cliniques'],viz:['systems']},
'Physique':{
  d:'Une physique au service du labo : l’optique pour comprendre le microscope, la lumière pour la spectrophotométrie, la mécanique pour la centrifugeuse. On comprend ce qui se passe dans les appareils utilisés tous les jours.',
  tp:['Régler un microscope et calculer un grossissement','Vérifier la loi de Beer-Lambert au spectrophotomètre','Calculer la force d’une centrifugation'],
  outils:['Microscope','Spectrophotomètre','Centrifugeuse'],metiers:['Technicien de laboratoire','Technicien de plateforme d’imagerie'],viz:['microscope']},
'Mathématiques et statistiques':{
  d:'Les maths du labo : proportionnalité, dilutions, logarithmes (pH, croissance bactérienne) et surtout statistiques, pour décider si un résultat est fiable ou si une différence est réelle.',
  tp:['Calculer une dilution et une concentration finale','Tracer une droite d’étalonnage et lire un résultat','Calculer moyenne et écart-type, faire un test statistique'],
  outils:['Tableur','Calculatrice','Logiciel de statistiques'],metiers:['Tous les métiers de laboratoire'],viz:['dilution']},
'Méthodologie de laboratoire':{
  d:'Comment travailler proprement et de façon fiable : lire un protocole, préparer sa paillasse, utiliser une micropipette, noter ses résultats, gérer les déchets. Ce sont les réflexes qui font un bon technicien.',
  tp:['Vérifier la justesse d’une micropipette par pesée','Rédiger un mode opératoire','Trier les déchets (biologiques, chimiques)'],
  outils:['Micropipettes','Cahier de laboratoire','Équipements de protection'],metiers:['Tous les métiers de laboratoire'],viz:['protocol']},
'Hématologie':{
  d:'L’étude du sang et de ses cellules : globules rouges, globules blancs, plaquettes. On apprend à faire et lire un hémogramme (NFS), à reconnaître les cellules sur un frottis et à déterminer un groupe sanguin, un examen vital avant une transfusion.',
  tp:['Réaliser et colorer un frottis sanguin','Identifier les globules blancs au microscope','Déterminer un groupe ABO et Rhésus'],
  outils:['Automate d’hématologie','Microscope','Réactifs anti-A, anti-B, anti-D'],metiers:['Technicien en hématologie','Technicien à l’Établissement français du sang'],viz:['abo','smear']},
'Immunologie':{
  d:'Comment notre corps se défend : anticorps, lymphocytes, vaccins, allergies. Au labo, on utilise la précision des anticorps pour détecter une infection ou mesurer une hormone, grâce à des tests comme l’ELISA.',
  tp:['Réaliser un test ELISA et lire les absorbances','Rechercher des anticorps dans un sérum (sérologie)','Réaliser un test d’agglutination'],
  outils:['Lecteur de microplaques','Microplaques 96 puits','Laveur de plaques'],metiers:['Technicien en immunologie','Technicien de diagnostic'],viz:['elisa']},
'Bactériologie et mycologie médicales':{
  d:'Trouver la bactérie ou le champignon responsable d’une infection, puis savoir quel antibiotique sera efficace. On suit le parcours complet d’un prélèvement : examen direct, culture, identification, antibiogramme.',
  tp:['Réaliser un ECBU (examen cytobactériologique des urines)','Identifier une bactérie avec une galerie biochimique','Lire un antibiogramme : souche sensible ou résistante'],
  outils:['Milieux de culture sélectifs','Galeries d’identification','Spectromètre de masse MALDI-TOF (grands labos)'],metiers:['Technicien en bactériologie','Technicien en hygiène hospitalière'],viz:['antibio']},
'Biochimie médicale':{
  d:'Les analyses de sang et d’urine les plus prescrites : glycémie, cholestérol, ions, enzymes du foie, marqueurs du rein. On apprend à les doser et à repérer un résultat anormal à signaler au biologiste.',
  tp:['Doser le glucose par méthode enzymatique','Réaliser un ionogramme (sodium, potassium)','Valider une série avec des contrôles de qualité'],
  outils:['Automate de biochimie','Spectrophotomètre','Centrifugeuse'],metiers:['Technicien de laboratoire médical','Technicien de diagnostic'],viz:['ranges']},
'Anatomie et cytologie pathologiques':{
  d:'Observer des tissus et des cellules pour repérer une lésion, en particulier un cancer. Le technicien prépare les prélèvements : il les fixe, les inclut en paraffine, les coupe en tranches de quelques micromètres et les colore pour le médecin pathologiste.',
  tp:['Inclure un fragment de tissu en paraffine','Réaliser des coupes au microtome','Colorer une lame à l’hématoxyline-éosine'],
  outils:['Microtome','Automate de coloration','Microscope'],metiers:['Technicien en anatomie et cytologie pathologiques'],viz:['tissue']},
'Hémostase':{
  d:'Comment le sang coagule pour arrêter un saignement, et pourquoi il ne doit pas coaguler n’importe où. On réalise les bilans de coagulation demandés avant une opération ou pour surveiller un traitement anticoagulant.',
  tp:['Mesurer un taux de prothrombine (TP, INR) et un TCA','Doser le fibrinogène','Suivre l’effet d’un traitement anticoagulant'],
  outils:['Coagulomètre','Tubes citratés','Réactifs de coagulation'],metiers:['Technicien en hémostase','Technicien de laboratoire médical'],viz:['coag']},
'Virologie':{
  d:'Les virus ne se cultivent pas comme les bactéries : on les détecte par leurs gènes (PCR) ou par les anticorps qu’ils provoquent. C’est la discipline des tests de la grippe, des hépatites, du VIH ou du Covid.',
  tp:['Extraire de l’ARN viral','Réaliser une PCR en temps réel et lire un Ct','Interpréter une sérologie virale'],
  outils:['Thermocycleur en temps réel','Poste de sécurité microbiologique','Kits d’extraction'],metiers:['Technicien en virologie','Technicien en biologie moléculaire'],viz:['qpcr']},
'Physiopathologie':{
  d:'Faire le lien entre une maladie, ses symptômes et les résultats d’analyses. Pourquoi la glycémie d’un diabétique est élevée, pourquoi une infection fait monter les globules blancs : on apprend à donner du sens aux chiffres.',
  tp:['Étudier des dossiers de patients fictifs','Relier un bilan sanguin à une maladie','Présenter un cas clinique à l’oral'],
  outils:['Dossiers cliniques','Comptes rendus d’analyses','Bibliographie médicale'],metiers:['Technicien de laboratoire médical','Attaché de recherche clinique (après poursuite d’études)'],viz:['symptoms']},
'Culture cellulaire':{
  d:'Faire vivre des cellules humaines ou animales hors de l’organisme, dans des flacons, sous une hotte stérile. Ces cultures servent à tester des médicaments, produire des vaccins ou étudier des maladies sans recourir à l’animal.',
  tp:['Repiquer une lignée cellulaire (trypsination)','Compter les cellules et mesurer leur viabilité','Congeler et décongeler des cellules'],
  outils:['Poste de sécurité microbiologique','Incubateur à CO₂','Microscope inversé','Cellule de comptage'],metiers:['Technicien de culture cellulaire','Technicien en production de vaccins'],viz:['confluence']},
'Génétique et biologie moléculaire':{
  d:'Lire et manipuler l’ADN : l’extraire, en copier un fragment des milliards de fois par PCR, le visualiser sur un gel. Ces techniques servent au diagnostic des maladies génétiques, aux tests de filiation et à la police scientifique.',
  tp:['Extraire de l’ADN','Amplifier un gène par PCR','Analyser les fragments par électrophorèse sur gel'],
  outils:['Thermocycleur','Cuve d’électrophorèse','Transilluminateur'],metiers:['Technicien en biologie moléculaire','Technicien en génétique médicale'],viz:['pcr']},
'Génie génétique':{
  d:'Modifier le vivant de façon contrôlée : insérer un gène dans un plasmide, le faire exprimer par une bactérie, étudier ce qui se passe quand on l’éteint. C’est ainsi qu’on produit l’insuline ou des protéines thérapeutiques.',
  tp:['Couper et assembler de l’ADN avec des enzymes','Transformer des bactéries avec un plasmide','Sélectionner les bonnes colonies sur milieu avec antibiotique'],
  outils:['Enzymes de restriction et ligase','Thermocycleur','Étuve agitante'],metiers:['Technicien de recherche','Technicien en biotechnologie'],viz:['cloning']},
'Bioinformatique':{
  d:'Utiliser l’ordinateur pour lire le vivant : comparer des séquences d’ADN ou de protéines, chercher une mutation, interroger les grandes bases de données internationales. Indispensable depuis l’arrivée du séquençage à haut débit.',
  tp:['Rechercher une séquence dans une base de données (BLAST)','Aligner deux séquences et repérer une mutation','Construire un arbre phylogénétique simple'],
  outils:['Bases de données NCBI et UniProt','Logiciels d’alignement','Notions de programmation'],metiers:['Technicien de plateforme de séquençage','Bio-informaticien (après un master)'],viz:['align']},
'Biochimie métabolique et enzymologie':{
  d:'Comment la cellule transforme les nutriments en énergie, et le rôle des enzymes qui accélèrent chaque réaction. On mesure leur activité : c’est la base de nombreux dosages médicaux et de procédés industriels.',
  tp:['Mesurer la vitesse d’une réaction enzymatique','Déterminer Km et Vmax d’une enzyme','Étudier l’effet d’un inhibiteur'],
  outils:['Spectrophotomètre','Bain thermostaté','Tableur'],metiers:['Technicien en biochimie','Technicien R&D en biotechnologie'],viz:['mm']},
'Pharmacologie':{
  d:'Comment un médicament agit, à quelle dose il est efficace, comment l’organisme l’élimine. Les techniciens participent aux études précliniques qui précèdent les essais chez l’humain.',
  tp:['Tracer une courbe dose-réponse','Comparer la puissance de deux molécules','Doser un médicament dans un échantillon'],
  outils:['Modèles cellulaires','Lecteur de microplaques','Chromatographie liquide (HPLC)'],metiers:['Technicien en pharmacologie','Technicien d’études précliniques'],viz:['dose']},
'Toxicologie':{
  d:'« C’est la dose qui fait le poison » : on évalue à partir de quelle quantité une substance devient dangereuse. Médicaments, cosmétiques, polluants : tout doit être évalué avant d’être mis sur le marché.',
  tp:['Mesurer la toxicité d’une substance sur des cellules','Déterminer la concentration qui tue 50 % des cellules','Rechercher un toxique dans un échantillon biologique'],
  outils:['Tests de viabilité cellulaire','Lecteur de microplaques','Chromatographie'],metiers:['Technicien en toxicologie','Technicien en sécurité des produits'],viz:['tox']},
'Production et caractérisation de biomolécules':{
  d:'Produire en quantité une protéine, un anticorps ou un vaccin grâce à des cellules ou des bactéries, puis la purifier et vérifier qu’elle est pure et active. C’est le cœur des biomédicaments.',
  tp:['Cultiver des bactéries productrices en fermenteur','Purifier une protéine par chromatographie','Contrôler sa pureté par électrophorèse (SDS-PAGE)'],
  outils:['Bioréacteur','Système de chromatographie','Cuve d’électrophorèse'],metiers:['Technicien de production biopharmaceutique','Technicien de contrôle qualité'],viz:['production']},
'Méthodes alternatives à l’expérimentation animale':{
  d:'Remplacer, réduire, raffiner : la règle des 3R guide la recherche. On découvre les modèles qui limitent le recours aux animaux : cultures cellulaires, organoïdes, organes sur puce, simulations informatiques.',
  tp:['Réaliser un test de toxicité sur cellules','Découvrir la culture en 3D (sphéroïdes)','Exploiter des données de modèles informatiques'],
  outils:['Cultures 3D','Organoïdes','Logiciels de modélisation'],metiers:['Technicien de recherche','Technicien en toxicologie'],viz:['threeR']},
'Physiologie et expérimentation animale':{
  d:'Certaines recherches nécessitent encore des animaux. Elles sont très encadrées : chaque projet est évalué par un comité d’éthique et autorisé par le ministère, et les personnes qui manipulent doivent être formées.',
  tp:['Apprendre à manipuler et contenir un rongeur','Réaliser des prélèvements selon un protocole autorisé','Appliquer les points limites pour éviter la souffrance'],
  outils:['Animalerie agréée','Protocoles autorisés','Fiches de suivi des animaux'],metiers:['Technicien d’animalerie','Technicien d’expérimentation animale'],viz:['animalRules']},
'Assistance médicale à la procréation':{
  d:'Aider des couples à avoir un enfant : préparation des spermatozoïdes, fécondation in vitro (FIV), micro-injection (ICSI), culture des embryons et conservation dans l’azote liquide. Un domaine de très haute précision.',
  tp:['Réaliser un spermogramme','Préparer des spermatozoïdes pour une FIV','Découvrir la congélation des gamètes et des embryons'],
  outils:['Microscope inversé','Incubateurs','Cuves d’azote liquide'],metiers:['Technicien de laboratoire d’AMP'],viz:['ivf']},
'Anglais scientifique':{
  d:'La science s’écrit en anglais : publications, notices d’appareils, protocoles des fournisseurs. On apprend à les lire et à présenter ses résultats en anglais, à l’oral comme à l’écrit.',
  tp:['Résumer un article scientifique','Présenter un poster en anglais','Suivre un protocole rédigé en anglais'],
  outils:['Articles scientifiques','Notices techniques','Présentations orales'],metiers:['Tous, en particulier la recherche et l’industrie'],viz:['flash']},
'Communication':{
  d:'Un résultat mal présenté est un résultat perdu. On apprend à rédiger un compte rendu clair, à faire une présentation orale, à écrire un CV et une lettre de motivation.',
  tp:['Rédiger un compte rendu de TP structuré','Présenter un projet à l’oral','Préparer CV et lettre pour un stage'],
  outils:['Traitement de texte','Logiciel de présentation','Grilles d’évaluation'],metiers:['Tous les métiers'],viz:['report']},
'Qualité et accréditation':{
  d:'Un laboratoire doit prouver que ses résultats sont fiables. Les laboratoires de biologie médicale sont accrédités selon la norme ISO 15189 : chaque étape, du prélèvement au compte rendu, est tracée et contrôlée.',
  tp:['Analyser des contrôles de qualité et repérer une dérive','Rédiger une procédure','Simuler un audit'],
  outils:['Norme ISO 15189','Logiciel de gestion de la qualité','Cartes de contrôle'],metiers:['Assistant qualité','Technicien référent qualité'],viz:['qualityChain']},
'Projet personnel et professionnel':{
  d:'Construire pas à pas son projet : découvrir les métiers, rencontrer des professionnels, préparer ses stages et choisir entre emploi et poursuite d’études.',
  tp:['Interviewer un professionnel','Chercher et décrocher un stage','Construire son portfolio de compétences'],
  outils:['Portfolio','Forums métiers','Réseau des anciens'],metiers:['Tous'],viz:['ppp']}
};
